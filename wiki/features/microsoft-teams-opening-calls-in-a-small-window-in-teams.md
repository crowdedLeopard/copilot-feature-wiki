---
title: "Microsoft Teams: view incoming calls in a small window"
slug: "microsoft-teams-opening-calls-in-a-small-window-in-teams"
roadmapId: 482747
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams adds a user setting to show incoming calls in a small, resizable window instead of the larger Teams screen. Microsoft says it is on by default and needs no admin action; brief users and helpdesk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says that, except for joining Teams meetings anonymously, each user must have a Teams license before using Teams. No licence or meter specific to the small call window is published at the time of writing (December 2026)."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 482747"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=482747"
    kind: "roadmap"
  - title: "MC1045221: (Updated) Microsoft Teams: New user setting to view incoming calls in a small window"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1045221"
    kind: "message-center"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "Routing inbound calls"
    url: "https://learn.microsoft.com/microsoftteams/inbound-call-routing"
    kind: "learn"
videos: []
related: ["microsoft-teams-pop-out-calls-into-a-new-browser-window","microsoft-teams-minimized-meeting-window-enhancements"]
controls:
  - governs: "Admin setting for showing incoming Teams calls in a small window"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or calling policy parameter for this window at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-05-08T23:00:31"
changes:
  - date: "2026-12-07"
    note: "New briefing: MC1045221 says the small incoming-call window is on by default and expected rollout to complete in all listed clouds by end of October 2026; no admin control is documented."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "886845a3e06b2bad47643dc59b83da91"
---

## What's changing

Teams gets a setting that lets users view incoming calls in a small window, so a call does not take over the larger Teams screen while they are working. The roadmap item describes this as "Allowing users to open calls in a small window to reduce disruptions in Teams."

Microsoft's notice MC1045221 says users will be able to take a call in the small window and continue to see what they were working on before the call, and that both the large and small windows are resizable. The post says "This feature will be on by default", and also describes it as a setting that users can turn on. It says the rollout happens automatically with no admin action required before the rollout. Microsoft Learn has no page for this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's and the post's description.

The roadmap record gives status Rolling out, a target of May CY2025, release phases General Availability and Targeted Release, and platforms Desktop and Mac. MC1045221 (updated 22 September 2026, Microsoft's end date 30 November 2026) applies the message to Teams on Windows desktop, Teams on Mac desktop, Teams for the web and Teams for iOS/Android, and gives this schedule:

- Targeted Release: begin rolling out early May 2025, expected to complete by mid-May 2025.
- General Availability (Worldwide): begin rolling out mid-March 2026 (previously mid-January), expected to complete by late March 2026.
- General Availability (GCC): begin rolling out early April 2026 (previously early February), expected to complete by mid-April 2026.
- General Availability (GCC High, DoD): begin rolling out early May 2026 (previously early February), expected to complete by end of October 2026 (previously mid-September).

The post sets no act-by date.

## Why it matters

This changes how incoming calls appear to Teams users without an administrator choosing it: MC1045221 says the feature will be on by default and rolls out automatically by the dates above, and the post expected it to complete in every cloud the record lists by end of October 2026. The effect is on user expectations and helpdesk calls, not on data or spend. Users who are used to the full Teams screen opening for a call may report the smaller window as a fault or miss it on a busy screen.

Microsoft Learn documents no admin setting for the window at the time of writing (December 2026), so the work is communication, which is what the post suggests: tell users where the setting is described and that the window can be resized, and give helpdesk an answer for users who ask why their call window is smaller.

## Risk assessment

**Data exposure**
- No change described: the roadmap item and MC1045221 describe a different window size for calls the user already receives, and neither mentions new data being read or shared.

**Security & identity**
- No change described: neither source mentions permissions, sign-in or identity behaviour.

**Autonomy & actions**
- No change: the user still chooses whether to take the call; the post describes no automated action.

**Change & support**
- MC1045221 says the feature is on by default and also that users can turn the setting on. Which of those a user meets on arrival decides whether they see the small window without doing anything; test it on a managed device before briefing users.
- Microsoft Learn documents no admin setting for the window at the time of writing (December 2026), so helpdesk has no documented control to set it for a user or group; the post describes it as a user setting.
- The roadmap lists Desktop and Mac, while the post covers Windows desktop, Mac desktop, web and iOS/Android. Expect questions about why behaviour differs between a user's devices.

## Cost and licensing

The roadmap record and MC1045221 name no licence, meter or charge for this feature. Microsoft Learn says that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams license before they can use Teams ([Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access)). A licence or meter specific to the small call window is not yet published at the time of writing (December 2026).

The only cost the sources show is indirect: notifying users and updating relevant documentation, as MC1045221 suggests.

## Scope

- **Users:** Teams users who receive calls. Each needs a Teams licence to use Teams.
- **Platforms:** the roadmap record lists Desktop and Mac; MC1045221 applies to Teams on Windows desktop, Teams on Mac desktop, Teams for the web and Teams for iOS/Android.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record, with the post's separate rollout windows for each.
- **Rollout:** Targeted Release from early May 2025, then General Availability from mid-March 2026 (Worldwide) to end of October 2026 (GCC High, DoD), per MC1045221. The roadmap status is Rolling out.
- **Admin roles:** none named; the post asks for no admin configuration.

## Governance guidance

### Before rollout
- Confirm which rollout window in MC1045221 applies to your cloud; for Worldwide tenants General Availability was expected to complete by late March 2026.
- Update user guides and helpdesk scripts for Teams calling to describe the small incoming-call window and that both windows can be resized, as MC1045221 suggests.

### At rollout
- Take a test call on a managed Windows and Mac device to see whether the small window appears without anyone turning the setting on, and record what users see.
- Tell users where the setting is and how to resize the call window.

### After rollout
- Group helpdesk tickets about call windows by platform, so differences between desktop, web and mobile show up.
- Watch Message center and the Teams calling policy documentation for an admin setting for the window.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting for showing incoming Teams calls in a small window</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or calling policy parameter for this window at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No admin control for the small incoming-call window is documented, so the table shows that gap. MC1045221 says no admin action is required before rollout and asks for no setting to be changed.

The calling policy setting **Open apps in browser for incoming PSTN calls** (Teams admin center > Voice > Calling policies) and its PowerShell parameter -PopoutForIncomingPstnCalls are a different feature: they control whether apps are automatically opened in the browser for incoming PSTN calls, not the size of the Teams call window.

## Open questions

- Is the small window on for users when it arrives, as MC1045221's "on by default" says, or does each user turn it on, as the post's description of the setting suggests? Watch for a support article or a further update to MC1045221.
- Will an admin setting or calling policy parameter govern the small call window for a user or group? Watch Message center and the Set-CsTeamsCallingPolicy reference.
- Does the setting apply to outgoing calls and meetings, or only incoming calls as the post describes?
- Is the feature available on Teams for the web and mobile, as the post says, when the roadmap lists only Desktop and Mac?

<!-- rationale
risk: Low. The window presents calls the user already receives in Teams; Microsoft's notice describes no new data access, and Microsoft Learn documents no admin setting for it.
cost: Low. Each user needs a Teams licence to use Teams; no licence or meter specific to this window is published, so the only cost shown is time to brief users and helpdesk.
impact: Medium. Teams users who receive calls on desktop see a new way incoming calls are presented, and Microsoft's notice says the feature will be on by default.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: contextual PSTN setting path / admin-path: Open apps in browser for incoming PSTN calls is located at Teams admin center > Voice > Calling policies. | Found: The Open apps in browser for incoming PSTN calls setting, located in the Teams admin center at Voice > Calling policies, controls whether apps are automatically opened in the browser for incoming PSTN calls to your users. | Fix: Replace the contextual path with 'Teams admin center > Voice > Calling policies > policy > Edit > Open apps in browser for incoming PSTN calls'. The already-cited https://learn.microsoft.com/microsoftteams/teams-calling-policy documents selecting the policy and Edit. | Source: https://learn.microsoft.com/microsoftteams/inbound-call-routing
- [contradicted, minor] front matter: impact; rationale: impact / consistency: Medium impact fits this on-by-default change to incoming-call presentation. | Found: Page: impact: "medium"; rationale: "Microsoft's notice says the feature will be on by default." Standard: impact high means "most users, or a change to default behaviour." | Fix: Set impact to 'high' and replace the impact rationale with 'High. This changes default incoming-call presentation for Teams users; MC1045221 says the feature will be on by default.'
-->
