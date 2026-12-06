---
title: "Microsoft Teams: breakout rooms in meetings with up to 1,000 attendees"
slug: "microsoft-teams-breakout-rooms-up-to-1-000-attendees-in-teams-meetings"
roadmapId: 560320
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Organisers can use breakout rooms in Teams meetings of up to 1,000 attendees, up from 300, with up to 100 rooms. It is on by default under existing meeting policies; no admin action is required beyond updating guidance."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Breakout rooms come with Teams meetings, which the Teams service description lists for Teams Business and Enterprise plans. MC1330891 says nothing about licensing for the larger capacity."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","breakout-rooms","meeting-policy","meeting-controls","powershell","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 560320"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560320"
    kind: "roadmap"
  - title: "MC1330891: (Updated) Microsoft Teams: Breakout rooms now supported in meetings with up to 1,000 attendees"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1330891"
    kind: "message-center"
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Plan for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/plan-meetings"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage meeting and events policies in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-overview"
    kind: "learn"
  - title: "Whether users with the meeting policy can use breakout rooms (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-breakout-room-support-on-teams-rooms-on-android"]
controls:
  - governs: "Whether users with the meeting policy can use breakout rooms"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowBreakoutRooms $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Default True. Listed as PowerShell-only in the Teams settings and policies reference. Switches breakout rooms off entirely, not only for large meetings."
  - governs: "Setting that limits breakout rooms by meeting size"
    scope: "tenant"
    ui: null
    api: null
    note: "Only the on/off AllowBreakoutRooms parameter is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-17T22:12:56"
changes:
  - date: "2026-12-06"
    note: "New briefing: breakout rooms in Teams meetings rise from 300 to 1,000 attendees, on by default under the PowerShell-only AllowBreakoutRooms policy."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "5ca9db7948e125e9bdac2437c69caae7"
---

## What's changing

Breakout rooms in Microsoft Teams meetings now work in meetings with up to 1,000 attendees. Microsoft's notice MC1330891 gives the previous limit as 300 attendees and says organisers can create up to 100 breakout rooms per meeting, so they no longer need to keep a meeting small to use breakout rooms.

The notice says the feature is enabled by default and respects existing Teams meeting policies, and that there is no change to the breakout room experience for meetings under the previous 300-attendee limit. Microsoft's [Meetings and events feature and capacity comparison](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) page now reads: "Users can use breakout rooms in meetings and events with up to 1,000 attendees. If the number of attendees increases to above 1,000, breakout rooms aren't supported."

The roadmap item is **Rolling out** with a target of July CY2026, for General Availability and Targeted Release, on Desktop and Mac, in Worldwide, GCC, GCC High and DoD. MC1330891 (updated 3 November 2026) gives a later window: Targeted Release from early July 2026 to late July 2026, and General Availability (Worldwide, GCC, GCCH and DoD) from mid-August 2026 (previously July), expected to complete by end of November 2026 (previously end of October). The notice sets no act-by date.

## Why it matters

For most tenants this removes a workaround rather than adding a risk. Organisers who split large trainings, all-hands sessions or classes into separate meetings to stay under 300 people can now run one meeting. Because the change is on by default, organisers whose meeting policy allows breakout rooms get the larger capacity without any admin action, and internal guides that quote the 300-attendee limit become wrong.

The support load is in the edge cases. Breakout rooms stop being supported once a meeting passes 1,000 attendees, and the same comparison page gives interactive meeting capacity as 1,000 on Enterprise plans and 300 on Business plans. Expect questions from organisers whose meeting grows past 1,000, or who are on a Business plan, about why breakout rooms are missing.

## Risk assessment

**Data exposure**
- No change in kind: breakout rooms already exist, and this change raises how many attendees a meeting can have while using them.

**Security & identity**
- No change described: MC1330891 says the feature respects existing Teams meeting policies and describes no new access path.

**Autonomy & actions**
- No change: breakout rooms are created and run by the organiser; nothing acts on its own.

**Change & support**
- Organisers of meetings that grow past 1,000 attendees lose breakout room support, per the comparison page footnote. Tell them before large sessions.
- Training material and internal guidance that cite the 300-attendee limit go out of date; MC1330891 suggests updating them.

## Cost and licensing

- **Licence:** breakout rooms are part of Teams meetings. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Meetings as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. MC1330891 says nothing about licensing for the larger capacity.
- **Plan differences:** the [comparison page](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) gives interactive participants in meetings as 1,000 on Enterprise plans and 300 on Business plans. How this interacts with the 1,000-attendee breakout room limit for Business-plan organisers is not stated.
- **Indirect cost:** admin and adoption time to update organiser guidance and training material.

## Scope

- **Who:** meeting organisers and participants in Microsoft Teams, per MC1330891. Breakout rooms are governed by the `AllowBreakoutRooms` meeting policy setting.
- **Limits:** up to 1,000 attendees and up to 100 breakout rooms per meeting (MC1330891); breakout rooms aren't supported above 1,000 attendees (comparison page).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Platforms:** Desktop and Mac, per the roadmap record.
- **Rollout:** Targeted Release in July 2026; General Availability from mid-August 2026, expected to complete by end of November 2026 (MC1330891).

## Governance guidance

### Before rollout
- Check the `AllowBreakoutRooms` value in the meeting policies assigned to organisers who run large meetings, using Set-CsTeamsMeetingPolicy, since the larger capacity follows existing meeting policies.
- Update internal guidance and training material that reference the 300-attendee breakout room limit, as MC1330891 suggests.
- Tell meeting organisers and training owners about the 1,000-attendee and 100-room limits.

### At rollout
- Confirm with a pilot organiser on Teams desktop that breakout rooms appear in a meeting of more than 300 attendees.
- Warn organisers of very large sessions that breakout rooms aren't supported once attendance passes 1,000.

### After rollout
- Triage reports of missing breakout rooms against the 1,000-attendee limit and the organiser's `AllowBreakoutRooms` value before escalating to Microsoft.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users with the meeting policy can use breakout rooms</strong><br><small>User</small><br><small class="controls__note">Default True. Listed as PowerShell-only in the Teams settings and policies reference. Switches breakout rooms off entirely, not only for large meetings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowBreakoutRooms $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting that limits breakout rooms by meeting size</strong><br><small>Tenant</small><br><small class="controls__note">Only the on/off AllowBreakoutRooms parameter is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The [Teams settings and policies reference](https://learn.microsoft.com/microsoftteams/settings-policies-reference) lists `AllowBreakoutRooms` (default True) under "PowerShell-only audio & video meeting policies", so it has no Teams admin center toggle. Microsoft's [Plan for Teams meetings](https://learn.microsoft.com/microsoftteams/plan-meetings) page, by contrast, describes breakout rooms as "No control" for admins; the two pages disagree, and the cmdlet reference documents the parameter. `AllowBreakoutRooms` turns breakout rooms on or off as a whole; Microsoft Learn documents no setting that limits breakout rooms by meeting size at the time of writing (December 2026). The parameter is set through the MicrosoftTeams PowerShell module.

## Open questions

- Does the 1,000-attendee breakout room limit apply to organisers on Business plans, whose interactive meeting capacity the comparison page gives as 300? Watch the comparison page.
- Is `AllowBreakoutRooms` applied per organiser or per participant? The cmdlet reference does not say.
- Will Microsoft add a setting to keep breakout rooms to smaller meetings, separate from switching them off? Watch Message center.
- Will web and mobile clients get the larger capacity? The roadmap lists only Desktop and Mac.

<!-- rationale
risk: Low. The change raises a capacity limit on an existing feature, and Microsoft's notice MC1330891 says it respects existing Teams meeting policies, including the AllowBreakoutRooms setting that switches breakout rooms off.
cost: Low. Breakout rooms are part of Teams meetings, which the Teams service description lists for Business and Enterprise plans; the cost the sources show is time to update training material and organiser guidance.
impact: Medium. Organisers and trainers who run meetings of more than 300 people notice; meetings under the previous 300-attendee limit see no change to the breakout room experience.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing in breakout rooms acts on its own. | Found: Searched: 'Teams breakout rooms created managed organizer automatic room timer capacity increase 1000'; read Plan for Teams meetings and excerpts from archived release notes and ACS breakout rooms. Sources document user controls and configured automation, not this blanket assertion. | Fix: Remove '; nothing acts on its own', leaving 'Breakout rooms are created and run by the organiser.'
- [contradicted, blocker] Governance guidance: Before rollout, first bullet / command: Administrators can check the AllowBreakoutRooms value using Set-CsTeamsMeetingPolicy. | Found: The Get-CsTeamsMeetingPolicy cmdlet enables you to return information about all the meeting policies that have been configured for use in your organization. | Fix: Replace the first checklist bullet with 'Check the AllowBreakoutRooms value in the meeting policies assigned to organisers who run large meetings, using Get-CsTeamsMeetingPolicy -Identity <policy name>, since the larger capacity follows existing meeting policies.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsmeetingpolicy. Keep the controls table's Set command unchanged: it correctly disables the feature. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsmeetingpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Risk assessment; Scope; Governance guidance / behaviour: The comparison page says breakout rooms are not supported when attendee numbers exceed 1,000. | Found: Users can use breakout rooms in meetings and events with up to 1,000 attendees. If the number of attendees increases to above 1,000, breakout rooms aren't supported. | Fix: After the comparison-page quotation, add: 'The Limits and specifications for Microsoft Teams page additionally says that creating breakout rooms automatically limits meeting or event attendance to 1,000; Microsoft describes the threshold differently on these two pages.' Cite https://learn.microsoft.com/microsoftteams/limits-specifications-teams. Its text is: 'Additionally, creating breakout rooms in a meeting or event automatically limits the number of attendees to 1,000.' | Source: https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison
-->
