---
title: "Microsoft Teams: light mode and other display modes for PowerPoint Live presenters"
slug: "microsoft-teams-powerpoint-live-light-theme-support"
roadmapId: 567469
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Presenters using PowerPoint Live in Teams meetings can choose light, dark, classic or high contrast mode. Microsoft says no admin action is required; consider telling regular presenters."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Teams service description lists \"Screen sharing PowerPoint Audio/Video Desktop\" as available in Teams Business and Enterprise plans, GCC, GCC High, DoD and Education. Microsoft publishes no licence specific to the display modes."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","powerpoint","accessibility","user-experience","meeting-policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 567469"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567469"
    kind: "roadmap"
  - title: "MC1462473: (Updated) Microsoft Teams: PowerPoint Live introduces light mode for presenters"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1462473"
    kind: "message-center"
  - title: "Present from PowerPoint Live in Microsoft Teams"
    url: "https://support.microsoft.com/office/present-from-powerpoint-live-in-microsoft-teams-28b20e74-7165-499c-9bd4-0ad975d448ad"
    kind: "docs"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["meeting-policy"]
controls:
  - governs: "Whether a user can share PowerPoint presentations with PowerPoint Live in meetings (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > PowerPoint Live"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowPowerPointSharing $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy; external participants inherit the organiser's policy. Governs PowerPoint Live presenting as a whole, not the display mode."
  - governs: "Which display mode PowerPoint Live presenters use, or whether light mode is offered"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for the presenter display mode at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-30"
roadmapModified: "2026-09-01T23:00:02"
changes:
  - date: "2026-11-29"
    note: "New briefing: PowerPoint Live light mode for presenters, rolling out with General Availability expected to complete by late November 2026."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Updated the rollout window to MC1462473's 30 November revision (General Availability now expected to complete by late January 2027, notice ends 1 March 2027) and added the PowerPoint Live support article as a source."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 56 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 52
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "b51f164651b84a7c49d54f2b4bddae4b"
---

## What's changing

PowerPoint Live, the Teams meeting feature that presents a PowerPoint file directly in the meeting rather than as a screen share, gains a light mode for presenters. According to the roadmap item and Microsoft's notice MC1462473, presenters can choose from light, dark, classic or high contrast mode while presenting, and the roadmap item says the choice is "based on their preferences and system settings".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is Microsoft's description in the roadmap item and the notice. The notice states that the change "does not alter presentation content or attendee viewing experiences" and that no admin action is required: the option reaches presenters as it rolls out, and each presenter selects the mode.

The roadmap item is **Rolling out**, with a target of September CY2026, for General Availability and Targeted Release on Desktop, Mac and Web, in Worldwide, GCC, GCC High and DoD. MC1462473 (last updated 30 November 2026) gives a later window: Targeted release from early September 2026, expected to complete by late October 2026 (previously early September); General Availability (Worldwide, GCC, GCC High, DoD) from early September 2026, expected to complete by late January 2027 (previously late November 2026). The notice sets no act-by date.

## Why it matters

This is a presenter-side appearance change with an accessibility angle: high contrast and light modes give presenters with visual needs, or in bright rooms, a view that suits them. It does not touch data, identity or spend. The practical effect for a service owner is support load: presenters who notice a different-looking PowerPoint Live view may ask the helpdesk whether attendees see the same thing, and Microsoft's notice says they do not.

If nobody acts, the option arrives for presenters on Desktop, Mac and Web as the rollout completes. Microsoft recommends informing users who regularly present in Teams meetings; that is the whole of the work.

## Risk assessment

**Data exposure**
- No change: Microsoft's notice says the display mode does not alter presentation content or what attendees see. Who can present with PowerPoint Live at all stays governed by the existing **PowerPoint Live** meeting policy setting (row 1).

**Security & identity**
- No change: the mode is a presenter's display choice, and Microsoft describes no new permission, sign-in or sharing behaviour.

**Autonomy & actions**
- No change: nothing acts on its own.

**Change & support**
- Presenters may see PowerPoint Live in a different mode from the one they are used to. The roadmap says the choice follows "preferences and system settings", but Microsoft has not described whether the mode is picked up automatically from the presenter's theme, so expect some "why does my presenter view look different" questions.
- Microsoft Learn documents no admin setting to set or restrict the display mode at the time of writing (November 2026), so communication with presenters is the practical lever (row 2).

## Cost and licensing

- **Licence:** the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists "Screen sharing PowerPoint Audio/Video Desktop" as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. The display modes are an option inside PowerPoint Live presenting; Microsoft publishes no licence specific to them, and neither the roadmap item nor MC1462473 mentions one.
- **Meter:** Microsoft documents no meter for this feature.
- **Indirect costs:** a short communication to regular presenters and a helpdesk note.

## Scope

- **Users:** presenters who share PowerPoint content using PowerPoint Live in Teams meetings, as MC1462473 describes them. Attendees' viewing experience does not change, according to the notice.
- **Policy:** the PowerPoint Live meeting policy setting is per user; a user under a policy with it off can't share PowerPoint presentations in meetings but can still view those shared by others. External participants, including anonymous, guest and external access users, inherit the meeting organiser's policy.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop, Mac and Web, per the roadmap record.
- **Rollout:** Targeted Release and General Availability; see What's changing for the notice's window.
- **Roles:** no admin configuration is required for this feature.

## Governance guidance

### Before rollout
- Send regular presenters a short note, as MC1462473 recommends, naming the four display modes (light, dark, classic, high contrast) and stating that attendees' view does not change.
- Add a helpdesk article entry so agents can answer "my PowerPoint Live view looks different" calls by pointing to the presenter's mode choice.
- Check which meeting policies have **PowerPoint Live** turned off (row 1), so you know which users can't present with PowerPoint Live and won't meet the display modes.

### At rollout
- Confirm with a Targeted Release presenter on Desktop, Mac and Web that the mode choice appears and that attendees see the slides unchanged.
- Point users who need high contrast to the new mode through your accessibility or disability network.

### After rollout
- Update internal guides for presenting from PowerPoint Live in Teams to mention the display mode choice.
- Watch Message center for an update to MC1462473 before its end date of 1 March 2027, and the Teams meeting policy documentation for any display-mode setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user can share PowerPoint presentations with PowerPoint Live in meetings (existing control)</strong><br><small>User</small><br><small class="controls__note">Per-user policy; external participants inherit the organiser's policy. Governs PowerPoint Live presenting as a whole, not the display mode.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › PowerPoint Live <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowPowerPointSharing $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which display mode PowerPoint Live presenters use, or whether light mode is offered</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for the presenter display mode at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **PowerPoint Live** meeting policy setting decides whether a user can present with PowerPoint Live at all; it does not choose the display mode. It is a per-user policy, and external participants inherit the meeting organiser's policy. Microsoft's guidance on sensitive meetings says PowerPoint Live can be managed through admin policies, but not through templates or sensitivity labels, nor by the meeting organiser, so it applies to users and groups rather than to specific meetings. Turning it off to avoid the new modes would remove PowerPoint Live presenting for those users, which is out of proportion to a cosmetic change.

## Open questions

- Does PowerPoint Live pick the presenter's mode automatically from the Teams or operating-system theme, or does each presenter select it every time? Watch MC1462473 and the PowerPoint Live support article.
- Will Microsoft add a Teams meeting policy setting or `Set-CsTeamsMeetingPolicy` parameter to set or restrict the display mode? Watch the content sharing meeting policy page.
- Will the display modes reach the Teams mobile apps or Teams Rooms? The roadmap record lists only Desktop, Mac and Web.

<!-- rationale
risk: Low. Microsoft's notice MC1462473 says the change does not alter presentation content or attendee viewing experiences; it changes only how the presenter's view looks.
cost: Low. The only cost shown is the time to tell presenters; the Teams service description lists PowerPoint sharing in every Teams plan, and no licence specific to the display modes is published.
impact: Low. Only presenters who share slides with PowerPoint Live notice the new display mode choice; attendees' view is unchanged, according to Microsoft's notice.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: The change does not touch data. | Found: Searched: "PowerPoint Live" light mode data permissions identity autonomous actions no charge. Opened PowerPoint Live support, content sharing and sensitive presentation guidance; MC1462473 states unchanged presentation content, not that no data is touched. | Fix: Replace 'It does not touch data, identity or spend.' with 'Microsoft's notice says the change does not alter presentation content or attendee viewing experiences.'
- [unsupported, major] Why it matters / behaviour: The change does not touch identity. | Found: Searched: "PowerPoint Live" light mode data permissions identity autonomous actions no charge. Opened PowerPoint Live support, content sharing and sensitive presentation guidance; no passage states that the new display modes do not touch identity. | Fix: Replace 'It does not touch data, identity or spend.' with 'Microsoft's notice says the change does not alter presentation content or attendee viewing experiences.'
- [unsupported, blocker] Why it matters / cost: The change does not affect spend. | Found: Searched: Teams PowerPoint Live light mode licensing price meter; "PowerPoint Live" light mode data permissions identity autonomous actions no charge. Opened Teams service description and Teams Premium licensing; no passage states that the display-mode change cannot affect spend. | Fix: Replace 'It does not touch data, identity or spend.' with 'Microsoft's notice says the change does not alter presentation content or attendee viewing experiences.' Retain the narrower statement in Cost and licensing that Microsoft documents no meter for this feature.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts on its own as part of the change. | Found: Searched: "PowerPoint Live" light mode data permissions identity autonomous actions no charge. Opened PowerPoint Live support, content sharing and sensitive presentation guidance; MC1462473 describes presenter selections but does not state the categorical absence of autonomous actions. | Fix: Replace 'No change: nothing acts on its own.' with 'Microsoft's notice describes presenters selecting a display mode and identifies no autonomous actions.'
-->
