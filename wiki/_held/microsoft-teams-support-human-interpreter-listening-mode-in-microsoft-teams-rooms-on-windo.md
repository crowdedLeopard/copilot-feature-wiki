---
title: "Microsoft Teams Rooms on Windows: listen to human interpreters in meetings with language interpretation"
slug: "microsoft-teams-support-human-interpreter-listening-mode-in-microsoft-teams-rooms-on-windo"
roadmapId: 562050
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Windows rooms with a Teams Rooms Pro licence can select an interpreter language in meetings where the organiser turned on language interpretation. No admin action is needed; check Pro licences and the organiser policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Teams and Surface Devices"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Teams Rooms release notes mark this as a feature available only with a Teams Rooms Pro licence on the room. Microsoft Learn's admin pages do not state which licence a meeting organiser needs to turn on language interpretation."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","teams","meeting-policy","translation","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 562050"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562050"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Plan for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/plan-meetings"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Whether organisers can turn on language interpretation in Meeting options (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Which room resource accounts hold a Teams Rooms Pro licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which room resource accounts hold a Teams Rooms Pro licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-interpreter-agent-support-in-teams-rooms-on-windows","meeting-policy","licensing"]
controls:
  - governs: "Whether organisers can turn on language interpretation in Meeting options"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -LiveInterpretationEnabledType Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "PowerShell-only per the Teams settings reference. Default DisabledUserOverride lets organisers turn it on per meeting; applies to the organiser's policy, not the room."
  - governs: "Which room resource accounts hold a Teams Rooms Pro licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Listening mode is a Teams Rooms Pro feature. Needs at least License Administrator or User Administrator."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-12-08"
    note: "New briefing: human interpreter listening mode in Teams Rooms on Windows, a Teams Rooms Pro feature, with the organiser meeting policy setting and licence assignment controls."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 37 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the Governance controls note that said a room's access to listening mode depends only on the organiser's policy; it now says what LiveInterpretationEnabledType governs."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 38 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 40
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "03c20b0f09fbfa21f12e58883c642d2f"
---

## What's changing

People in a Microsoft Teams Rooms on Windows room can now listen to a human interpreter during a Teams meeting, in a language they choose. This works in meetings where the organiser has turned on language interpretation in Meeting options and named the interpreters.

The Teams Rooms release notes list **Human interpreter listening mode support** in Teams Rooms on Windows version 5.6.135.0, published 27 May 2026. They say participants in the room "can now have professional interpreters listen in and translate the meeting in their selected language in real-time", and that the languages, pre-set by the meeting organiser, can be selected and changed by participants. The release notes mark the feature as available only with a Teams Rooms Pro licence.

This is the human interpretation feature, in which people the organiser designates act as interpreters. It is separate from the AI-based Interpreter agent, which the release notes added to Teams Rooms on Windows in version 5.5.129.0 (see [/features/microsoft-teams-interpreter-agent-support-in-teams-rooms-on-windows/](/features/microsoft-teams-interpreter-agent-support-in-teams-rooms-on-windows/)).

The roadmap item is **Launched**, with a target of July CY2026, for general availability in Worldwide, GCC, GCC High and DoD. The release notes date the room app version that carries it to May 2026, earlier than the roadmap's target month.

## Why it matters

For organisations that run interpreted hybrid meetings, this lets the people sitting in a meeting room choose an interpreter language from the room itself, provided the room runs version 5.6.135.0 or later and holds a Teams Rooms Pro licence. Rooms on Teams Rooms Basic do not get it, so the licence mix across rooms decides where interpreted meetings can be held.

Nothing changes for a room unless an organiser turns on language interpretation for a meeting and someone in the room picks a language. The decisions for administrators are which rooms need Pro, and whether organisers should be allowed to turn on interpretation at all, which is set in the organiser's Teams meeting policy through PowerShell.

## Risk assessment

**Data exposure**
- No change described: the room plays interpreter audio from a meeting it has already joined. The release notes describe no new storage or data source.

**Security & identity**
- No change described: interpreters are designated by the organiser for the meeting, and the release notes add no new sign-in or permission for the room.

**Autonomy & actions**
- No change: participants select and change the language; nothing acts on its own.

**Change & support**
- The release notes make listening mode a Teams Rooms Pro feature introduced in version 5.6.135.0, so rooms on Teams Rooms Basic or an earlier app version are not covered, which may look like a fault to meeting organisers. The release notes describe languages being selected and changed by participants, but not how a room handles people in it who need different languages at the same time; confirm this before promising it for a meeting.
- Microsoft's planning page says administrators have no control over language interpretation, while the PowerShell reference documents a meeting policy setting that stops organisers turning it on. Expect questions from service desks about which applies.

## Cost and licensing

**Licence.** The Teams Rooms release notes mark human interpreter listening mode as a feature "available only with Teams Rooms Pro license". Teams Rooms licences are assigned to the room's resource account, and the Teams Rooms licences page says Teams Rooms Pro can be bought through the Microsoft 365 admin center or another sales channel.

**Meter.** The release notes name no charge or meter for this feature.

**Organiser licence.** Microsoft Learn's admin pages do not state which licence an organiser needs to turn on language interpretation; the Teams Premium licensing page does not list it.

**Indirect costs.** Admin time to check room licences and app versions, and to brief organisers and interpreters on how rooms take part.

## Scope

- **Rooms:** Teams Rooms on Windows on version 5.6.135.0 or later, with a Teams Rooms Pro licence. The Teams Rooms licences page lists Pro for Commercial, Education, Non-Profit, GCC, GCC-High and DoD segments.
- **Meetings:** those in which the organiser has turned on language interpretation in Meeting options.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform:** Teams and Surface Devices, per the record. The record and release notes name Teams Rooms on Windows only.
- **Updates:** the release notes say Teams Rooms app updates happen through the Pro Management Portal or manually.
- **Roles:** assigning licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Identify rooms that host multilingual meetings and check which licence each room resource account holds (Microsoft 365 admin center > Billing > Licenses).
- Decide whether organisers may turn on language interpretation, and if not, set LiveInterpretationEnabledType to Disabled in their Teams meeting policy with Set-CsTeamsMeetingPolicy.
- Check which Teams Rooms on Windows devices run version 5.6.135.0 or later.

### At rollout
- Assign Teams Rooms Pro to the room resource accounts that need listening mode, where they hold Basic.
- Tell organisers who run interpreted meetings that Pro-licensed Windows rooms can now select an interpreter language.

### After rollout
- Test a meeting with interpretation turned on from a Pro-licensed room before relying on it for a live event.
- Track service desk reports from rooms that do not show the option and check each room's licence and app version.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can turn on language interpretation in Meeting options</strong><br><small>User</small><br><small class="controls__note">PowerShell-only per the Teams settings reference. Default DisabledUserOverride lets organisers turn it on per meeting; applies to the organiser's policy, not the room.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -LiveInterpretationEnabledType Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which room resource accounts hold a Teams Rooms Pro licence</strong><br><small>User</small><br><small class="controls__note">Listening mode is a Teams Rooms Pro feature. Needs at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft documents no Teams admin center setting for language interpretation: the settings reference lists LiveInterpretationEnabledType among the PowerShell-only meeting policy settings. Its default, DisabledUserOverride, lets organisers turn interpretation on for a meeting.
- LiveInterpretationEnabledType governs whether the meeting organiser can turn on language interpretation in Meeting options.
- The Plan for Teams meetings page lists "No control" for admins over language interpretation; the Set-CsTeamsMeetingPolicy reference says Disabled "prevents the option to be enabled in Meeting Options". Test the setting before relying on it.
- Licence assignment needs at least the License Administrator or User Administrator role.

## Open questions

- Which licence does a meeting organiser need to turn on language interpretation? Watch the Teams Premium licensing page and Message center.
- How does a room handle in-room participants who need different interpretation languages in the same meeting? Watch the Teams Rooms release notes.
- Will Teams Rooms on Android get human interpreter listening mode? Watch the Microsoft 365 roadmap.
- Does a Teams Rooms Pro Management Portal setting govern listening mode on individual rooms? Watch the Teams Rooms release notes.

<!-- rationale
risk: Low. The room gains a way to listen to interpreter audio that the organiser has already set up in Meeting options; the release notes describe no new data source or room-side admin action.
cost: Low. The Teams Rooms release notes make it a Teams Rooms Pro feature and name no separate charge, so the cost is admin time, plus Pro licences for any Basic rooms that need it.
impact: Low. Only people in Pro-licensed Teams Rooms on Windows rooms who join meetings where the organiser has turned on language interpretation notice the change.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The cost rating is low even though its rationale includes purchasing Pro licences for Basic rooms that need listening mode. | Found: cost: "low" ... cost: Low. The Teams Rooms release notes make it a Teams Rooms Pro feature and name no separate charge, so the cost is admin time, plus Pro licences for any Basic rooms that need it. | Fix: Set cost to "medium". Replace the cost rationale with: "Medium. Human interpreter listening mode requires Teams Rooms Pro; upgrading Basic rooms that need it adds licence costs as well as admin time." The standard defines low as indirect cost only, which excludes the licence purchases this rationale includes.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: distinction from Interpreter agent / behaviour: Human language interpretation is separate from the AI-based Interpreter agent. | Found: Interpreter performs real-time speech-to-speech (STS) translation using Azure Cognitive Services, supporting multi-speaker, mixed-language conversations in Teams meetings. | Fix: Add https://learn.microsoft.com/microsoftteams/interpreter-agent-teams to sources for the description of the separate AI-based Interpreter agent. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
-->
