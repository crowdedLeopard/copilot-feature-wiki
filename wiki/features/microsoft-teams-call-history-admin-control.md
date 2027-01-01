---
title: "Microsoft Teams: admin control over whether Teams calls and meetings appear in iPhone call logs"
slug: "microsoft-teams-call-history-admin-control"
roadmapId: 503106
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The roadmap lists an admin control, marked Launched, over whether Teams meetings and calls appear in users' iPhone call logs. Microsoft Learn does not yet document where it is set or its default, so admins have nothing to configure from the docs yet."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["iOS"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Teams calling overview states that all users licensed for Teams can make calls to other Teams users. Nothing specific to this call log control is published."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["teams","ios","mobile","privacy","admin-controls","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Call history Admin control"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503106"
    kind: "roadmap"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsMobilityPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy"
    kind: "learn"
  - title: "Teams calling overview"
    url: "https://learn.microsoft.com/microsoftteams/cloud-voice-landing-page"
    kind: "learn"
  - title: "Manage Collaboration Experiences in Teams for iOS and Android With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
videos: []
related: ["microsoft-teams-upgraded-call-history-in-teams-calls-app","microsoft-purview-data-lifecycle-management-dlm-retention-support-microsoft-teams-call-log"]
controls:
  - governs: "Whether Teams meetings and calls appear in users' iPhone call logs"
    scope: "other"
    ui: null
    api: null
    note: "Described by roadmap item 503106 (Launched). Microsoft Learn documents no admin path or cmdlet for it at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-13T22:00:48"
changes:
  - date: "2026-12-02"
    note: "New briefing: roadmap control for Teams entries in iPhone call logs, marked Launched; Microsoft Learn documents no path, cmdlet or default yet."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: removed the claim that the iPhone call log belongs to the Phone app, named the Teams Administrator role from Microsoft's Teams admin roles page, and reworded the risk and impact rationales."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 33 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 43
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "534cf7b706bb4bea6620c9022a3a54d8"
---

## What's changing

The roadmap item states that Teams admins can now control whether Teams meetings and calls appear in users' iPhone call logs.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not documented which policy holds the setting, which values it takes, what it is set to on arrival, or whether it affects entries already in a user's call log.

The roadmap item is marked **Launched**, in General Availability, with a target of October CY2025. It lists iOS as the platform and Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD as clouds. At the time of writing (December 2026), the Teams settings and policies reference and the Teams admin release notes on Microsoft Learn do not mention it.

## Why it matters

For organisations that treat who-called-whom as sensitive, or that let people use personal iPhones for work calls, a switch that keeps Teams calls and meetings out of users' iPhone call logs is a privacy and records decision, and the roadmap says admins now have one.

Microsoft has not stated what happens on arrival, and no source says existing behaviour on iPhones changes. The practical problem is that an item marked Launched has no documented location, so an administrator who wants to use the control cannot yet do so from Microsoft Learn alone.

## Risk assessment

**Data exposure**
- The roadmap describes Teams meetings and calls appearing in users' iPhone call logs. Confirm with your mobile device team how entries in the iPhone call log are kept and backed up before deciding. Microsoft Learn documents no admin setting for this at the time of writing (December 2026); see the controls table.

**Security & identity**
- No change: the roadmap describes nothing that alters sign-in, permissions or identity.

**Autonomy & actions**
- No change: the control decides what is listed in a call log; it takes no action of its own.

**Change & support**
- Users who see Teams calls in their iPhone call log today may ask why they disappear, or appear, if the organisation sets the control. Microsoft has not stated whether changing it affects entries already in the log.
- With no documented path, the service desk cannot point to a setting when users ask why their call log differs from a colleague's.

## Cost and licensing

**Licence.** Microsoft's [Teams calling overview](https://learn.microsoft.com/microsoftteams/cloud-voice-landing-page) states that all users licensed for Teams can make calls to other Teams users. Microsoft has not published a licence requirement specific to this call log control.

**Meter.** No meter is documented for this control.

**Indirect costs.** Admin time to locate the setting once Microsoft documents it, to agree the decision with privacy and records owners, and to tell iPhone users what changes.

## Scope

- **Users:** Teams users on iPhone, per the roadmap's iOS platform listing. The roadmap names iPhone call logs and does not mention iPad or Android.
- **Who configures it:** the roadmap says Teams admins. Microsoft documents that the Teams Administrator role can access everything in the Microsoft Teams admin center and associated PowerShell controls ([Use Microsoft Teams administrator roles to manage Teams](https://learn.microsoft.com/microsoftteams/using-admin-roles)). Microsoft has not documented the admin centre page for this control.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Status:** Launched, General Availability, target October CY2025.
- **Prerequisites:** not stated.

## Governance guidance

### Before rollout
- Decide with your privacy and records owners whether Teams calls and meetings should appear in iPhone call logs in your organisation, and whether the answer differs for personal and corporate iPhones.
- Ask Microsoft support or your account team which Teams policy holds the setting and what its default is, since the roadmap marks it Launched but Microsoft Learn does not document it.

### At rollout
- Test the setting on a few iPhones before applying it broadly, and check whether existing call log entries change.
- Tell iPhone users what will appear in their call log and why, before the setting reaches them.

### After rollout
- Recheck the Teams settings and policies reference and the Teams admin release notes for the documented path and PowerShell parameter, and record them in your configuration baseline.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Teams meetings and calls appear in users' iPhone call logs</strong><br><small class="controls__note">Described by roadmap item 503106 (Launched). Microsoft Learn documents no admin path or cmdlet for it at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre path or PowerShell parameter for this control at the time of writing (December 2026). The Teams admin center's Calling policies and Mobility policies, as the settings reference lists them, have no setting for iPhone call logs, and neither `Set-CsTeamsCallingPolicy` nor `Set-CsTeamsMobilityPolicy` lists such a parameter. Microsoft's Intune guidance for Teams on iOS documents app configuration keys for accounts, sign-in and notifications, none for call logs. Microsoft documents that the Teams Administrator role can access everything in the Microsoft Teams admin center and associated PowerShell controls ([Use Microsoft Teams administrator roles to manage Teams](https://learn.microsoft.com/microsoftteams/using-admin-roles)).

## Open questions

- Which policy in the Teams admin center holds the iPhone call log setting, and which PowerShell cmdlet and parameter set it? Watch the Teams settings and policies reference.
- What is the setting on arrival: do Teams calls and meetings appear in iPhone call logs unless an admin turns this off, or the reverse?
- Is the control assigned per user through a policy, or set once for the tenant?
- Does changing the setting remove Teams entries already in a user's iPhone call log?
- Does it apply to iPad, or only to iPhone as the roadmap describes?

<!-- rationale
risk: Low. This is a new control and no source says existing behaviour on iPhones changes; the exposure it addresses is Teams call and meeting entries in users' iPhone call logs.
cost: Low. The only cost the sources show is admin time to find and decide on the setting; Teams calling comes with a Teams licence, and nothing specific to this control is published.
impact: Low. The roadmap describes an administrator control for iPhone call logs; Microsoft has not stated its default or whether existing behaviour changes.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The control takes no action of its own. | Found: Searched: "Teams" "iPhone" "call logs"; "Teams" "Call history Admin control"; Microsoft Teams iPhone call logs admin control CallKit calling policy default 503106. Read roadmap and cited Learn pages; none states the absence of autonomous actions. | Fix: Replace 'No change: the control decides what is listed in a call log; it takes no action of its own.' with 'No change: the control decides what is listed in a call log.'
-->
