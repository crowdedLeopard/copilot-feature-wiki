---
title: "Microsoft Teams: voice and face enrolment dashboard in the Teams admin center"
slug: "microsoft-teams-voice-and-face-enrollment-dashboard-for-admins"
roadmapId: 506750
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams administrators can see voice and face profile enrolment and delete users' profiles in the Teams admin center. Enrolment behaviour and defaults do not change; decide who may delete profiles."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Teams and Surface Devices","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "review"
licensing:
  model: "included"
  notes: "Teams requires a Teams licence; Microsoft has not published a dashboard-specific licence requirement. Recognition in Teams Rooms is exclusive to devices with a Teams Rooms Pro licence."
audiences: ["m365-admin","service-owner","compliance","security"]
tags: ["teams","voice-and-face-recognition","speaker-attribution","teams-rooms","privacy","powershell","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 506750"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=506750"
    kind: "roadmap"
  - title: "Overview and configuration of voice and face enrollment"
    url: "https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Enable People Recognition on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Get-CsTeamsAIPolicy (MicrosoftTeams)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsaipolicy"
    kind: "learn"
  - title: "Whether users can actively enrol a face profile in Teams Recognition settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy"
    kind: "learn"
  - title: "Which users receive a custom Teams AI policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsaipolicy"
    kind: "learn"
videos: []
related: ["voice-and-face-recognition","microsoft-teams-express-voice-enrollment-in-microsoft-teams","microsoft-teams-express-face-enrollment","microsoft-teams-simplified-device-settings-for-voice-and-face-recognition-on-teams-rooms-o"]
controls:
  - governs: "Whether users can actively enrol a face profile in Teams Recognition settings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity Global -EnrollFace Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy"
    note: "Default value Enabled. Learn says the Teams AI policy is accessible only through PowerShell. Use a named policy identity instead of Global for a subset of users."
  - governs: "Whether users can actively enrol a voice profile in Teams Recognition settings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity Global -EnrollVoice Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy"
    note: "Default value Enabled. Does not turn off express voice enrolment, which is set separately."
  - governs: "Whether users can create a voice profile from in-meeting audio (express voice enrolment)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity Global -PassiveVoiceEnrollment Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy"
    note: "Default value Enabled. Set both EnrollVoice and PassiveVoiceEnrollment to Disabled to turn off voice enrolment completely."
  - governs: "Which users receive a custom Teams AI policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsAIPolicy -PolicyName <policy name> -Identity <user>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsaipolicy"
    note: "The reference also documents -Group with -Rank for groups and -Global for the tenant."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-21T23:00:01"
changes:
  - date: "2026-12-01"
    note: "New briefing: launched enrolment dashboard in the Teams admin center, with the Teams AI policy cmdlets that decide who can enrol."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the Teams admin roles statement: Teams Reader has read-only access across the Teams admin center. Licensing now states the Teams licence requirement; linked the Get-CsTeamsAIPolicy reference."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 69 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-04"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 66
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "9c5ec4f5fb67d4de2ae3d045a5ec6944"
---

## What's changing

The Teams admin center now has a dashboard showing how many people in the organisation have enrolled a voice or face profile, with metrics over time. Microsoft Learn says administrators can use the Teams admin center to view end-user voice and face enrolment status and can delete end-user voice and face profiles and enrolment data from there. Administrators cannot export a user's enrolment data from the Teams admin center; export stays with the user.

Microsoft frames the dashboard as a readiness view for features that depend on enrolment: speaker attribution, voice isolation and face-based room experiences. Learn states that the capability does not change default feature availability or enrolment behaviour, and that existing policies and end-user controls stay the same. The roadmap item and Learn describe the dashboard as available to administrators now, and neither describes a setting to turn it on.

The roadmap item is **Launched** for General Availability, with a target of March CY2026, on Desktop, Teams and Surface Devices, and Web. The Teams admin release notes list the dashboard under April 08, 2026.

## Why it matters

Voice and face profiles are biometric data, and Learn states that by default enrolment is enabled for all users, who then choose whether to enrol. The dashboard shows how many staff hold a profile, which is useful both for planning Teams Rooms recognition and for privacy or works council questions about who has enrolled.

The change that needs a decision is deletion. A Teams administrator can now remove a user's profile, and the user must then enrol again before speaker attribution or room recognition works for them. Expect requests from privacy teams to use this for leavers or data subject requests, and decide who is allowed to act on them. If nobody acts, enrolment carries on exactly as before.

## Risk assessment

**Data exposure**
- The dashboard shows administrators who has enrolled a biometric profile. Learn says administrators cannot export end-user voice or face data from the Teams admin center, so the exposure is enrolment status, not the profiles themselves.
- Learn states voice data is stored in the Office 365 trusted compliance store; this does not change.

**Security & identity**
- Anyone with the Teams Administrator role, which covers everything in the Teams admin center, can delete users' profiles. Microsoft documents Teams Reader as having read-only access across the Teams admin center, subject to listed exceptions that do not name this dashboard; it cannot update anything.

**Autonomy & actions**
- No change: the dashboard takes no action on its own. Deletion is a manual administrator action, and the user must re-enrol to continue using features that rely on the profile.

**Change & support**
- Users whose profile is deleted lose speaker attribution and room recognition until they enrol again, which can generate helpdesk calls if deletions are not communicated.

## Cost and licensing

Teams requires a Teams licence: Manage Teams licenses states that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams licence before they can use Teams. Microsoft has not published a dashboard-specific licence requirement. The voice and face enrolment page describes voice and face recognition as a feature in Microsoft Teams Enterprise and names no separate licence for the admin view. No meter is documented for the dashboard at the time of writing (December 2026).

The features the dashboard reports readiness for carry their own licensing: Enable People Recognition on Teams Rooms states that recognition is exclusive to Microsoft Teams Rooms devices with a Teams Rooms Pro licence. The indirect cost here is admin time to review enrolment and handle deletion requests.

## Scope

- **Who sees it:** administrators in the Teams admin center. The Teams Administrator role covers everything in the Teams admin center and associated PowerShell controls.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) and GCC. Learn states voice and face enrolments are available only up to GCC and not in GCC High or DoD.
- **Platforms:** Desktop, Teams and Surface Devices, and Web, as the roadmap item lists them.
- **What it does not change:** enrolment settings are still set through the Teams AI policy (`CsTeamsAIPolicy`), which Learn says is accessible only through PowerShell. Recognition in Teams Rooms is a separate configuration.

## Governance guidance

### Before rollout
- Decide which administrators may delete users' voice and face profiles, and record that decision with your privacy or data protection lead.
- Run [Get-CsTeamsAIPolicy](https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsaipolicy) to confirm whether EnrollVoice, EnrollFace and PassiveVoiceEnrollment are still at their default of Enabled for the Global policy.
- Agree with HR and privacy teams when a profile should be deleted by an administrator, for example on a data subject request.

### At rollout
- Open the dashboard in the Teams admin center and compare enrolment numbers with the rooms licensed for Teams Rooms Pro recognition.
- Set EnrollFace, EnrollVoice or PassiveVoiceEnrollment to Disabled with Set-CsTeamsAIPolicy where the organisation does not want biometric enrolment, then assign a custom policy with Grant-CsTeamsAIPolicy to the users or groups it should cover.

### After rollout
- Tell users before deleting their profile that they must enrol again to keep speaker attribution and room recognition.
- Review the dashboard after policy changes to confirm enrolment trends match what the policy allows.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can actively enrol a face profile in Teams Recognition settings</strong><br><small>User</small><br><small class="controls__note">Default value Enabled. Learn says the Teams AI policy is accessible only through PowerShell. Use a named policy identity instead of Global for a subset of users.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity Global -EnrollFace Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can actively enrol a voice profile in Teams Recognition settings</strong><br><small>User</small><br><small class="controls__note">Default value Enabled. Does not turn off express voice enrolment, which is set separately.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity Global -EnrollVoice Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create a voice profile from in-meeting audio (express voice enrolment)</strong><br><small>User</small><br><small class="controls__note">Default value Enabled. Set both EnrollVoice and PassiveVoiceEnrollment to Disabled to turn off voice enrolment completely.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity Global -PassiveVoiceEnrollment Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users receive a custom Teams AI policy</strong><br><small>User</small><br><small class="controls__note">The reference also documents -Group with -Rank for groups and -Global for the tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsAIPolicy -PolicyName &lt;policy name&gt; -Identity &lt;user&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The dashboard itself has no documented setting: Learn describes viewing enrolment status and deleting profiles in the Teams admin center, but gives no navigation path for the dashboard at the time of writing (December 2026). Microsoft Learn documents no PowerShell cmdlet or Graph operation for reading enrolment status or deleting a profile at the time of writing.

The controls above decide what the dashboard will show, because they govern whether users can enrol at all. Learn says the Teams AI policy is accessible only through PowerShell. Express voice enrolment (PassiveVoiceEnrollment) operates independently of EnrollVoice, so the cmdlet reference says to set both to Disabled to turn off voice enrolment completely. Users keep the ability to delete their own profile even after an administrator turns enrolment off. Recognition in Teams Rooms is configured separately; see Enable People Recognition on Teams Rooms. Related: [/concepts/voice-and-face-recognition/](/concepts/voice-and-face-recognition/).

## Open questions

- Where in the Teams admin center navigation does the dashboard sit, and does it show users by name or only counts? Watch the voice and face enrolment Learn page.
- Which Teams admin roles other than Teams Administrator, such as Teams Communications Administrator, can delete users' voice and face profiles from the dashboard?
- Is an administrator's deletion of a user's profile recorded in the Microsoft Purview audit log, and under which activity name?
- Will Microsoft publish a PowerShell or Graph operation to read enrolment status or delete profiles in bulk, for example for leavers?

<!-- rationale
risk: Low. Microsoft Learn says the capability does not change default availability or enrolment behaviour; the one new power is an administrator deleting a user's voice and face profiles, which forces re-enrolment.
cost: Low. The only cost the sources show is admin time to review the dashboard; Teams requires a Teams licence and Microsoft has not published a dashboard-specific licence requirement.
impact: Low. Only Teams administrators see the dashboard; users notice it when an administrator deletes their profile and they must enrol again.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / default: By default enrollment is enabled for all users, without a tenant-license qualification. | Found: Voice and face enrollment is disabled for all tenants with Education licenses. | Fix: Replace 'Learn states that by default enrolment is enabled for all users, who then choose whether to enrol' with 'Learn states that enrolment is enabled by default for users in non-Education tenants, who still choose whether to enrol; enrolment is disabled for all tenants with Education licences.' Cite https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition. | Source: https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The dashboard takes no action on its own. | Found: Searched: Teams voice face enrollment dashboard automatic actions administrator deletion audit activity. Opened voice-and-face-recognition and teams-admin on Learn. They describe administrator viewing and deletion, but do not state that the dashboard never takes autonomous action. | Fix: Remove 'No change: the dashboard takes no action on its own.' Retain the following sentence about administrator deletion and re-enrollment.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; Governance controls table; Governance guidance: Before rollout / default: PassiveVoiceEnrollment has a default value of Enabled. | Found: This setting is typically enabled by default; however any organization that previously had EnrollVoice set to disabled will see a one-time manual state duplication so that both EnrollVoice and PassiveVoiceEnrollment will have the same state when launching this new functionality. | Fix: Replace 'Default value Enabled.' in controls[2].note and the rendered row with 'Default value Enabled; at express voice enrolment launch, organisations with EnrollVoice already Disabled inherited Disabled for PassiveVoiceEnrollment.' In Governance guidance: Before rollout, replace the Get-CsTeamsAIPolicy bullet with 'Run Get-CsTeamsAIPolicy to review EnrollVoice, EnrollFace and PassiveVoiceEnrollment in the Global policy. Their parameter defaults are Enabled, but PassiveVoiceEnrollment inherited Disabled where EnrollVoice was already Disabled at express voice enrolment launch.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy
- [contradicted, minor] Governance guidance: At rollout and After rollout; Governance controls / consistency: The governance checklist's dashboard-review steps have corresponding controls-table rows. | Found: Checklist: 'Open the dashboard in the Teams admin center' and 'Review the dashboard after policy changes'. The table covers only EnrollFace, EnrollVoice, PassiveVoiceEnrollment and custom AI policy assignment. | Fix: Remove the 'Open the dashboard in the Teams admin center and compare enrolment numbers with the rooms licensed for Teams Rooms Pro recognition' bullet under At rollout and the 'Review the dashboard after policy changes to confirm enrolment trends match what the policy allows' bullet under After rollout. Retain the descriptive dashboard prose; do not add a control row.
-->
