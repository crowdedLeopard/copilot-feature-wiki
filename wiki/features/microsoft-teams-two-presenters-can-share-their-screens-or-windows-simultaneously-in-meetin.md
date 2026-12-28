---
title: "Microsoft Teams: two presenters can share screens or windows at the same time in meetings"
slug: "microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin"
roadmapId: 80239
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Simultaneous sharing by two presenters in Teams meetings will be on by default, with rollout now set for February 2027. Admins get a tenant-level control and organisers a meeting option; tell users and support teams."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Manage Teams licenses page says that, except for joining Teams meetings anonymously, each user must have a Teams license before they can use Teams. No requirement specific to simultaneous sharing is published at the time of writing (December 2026)."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","meeting-policy","screen-sharing","adoption"]
sources:
  - title: "Microsoft 365 Roadmap 80239"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=80239"
    kind: "roadmap"
  - title: "MC1528014: (Updated) Microsoft Teams: Two presenters can share their screens or windows simultaneously in meetings"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1528014"
    kind: "message-center"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
videos: []
related: ["screen-sharing","meeting-policy","microsoft-teams-multiple-screen-shares-in-teams-rooms-on-windows","microsoft-teams-see-two-shared-screens-side-by-side-in-teams-rooms","microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari"]
controls:
  - governs: "Whether Multiple Screenshare options are available to organisers with a meeting policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMultipleScreenshare $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Learn does not say this is the control MC1528014 describes, and says the setting has no effect until the feature is fully released."
  - governs: "Whether a user can share a desktop and window in a meeting (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode SingleApplication"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy. Governs whether a user can share at all; it does not determine how many presenters share at once."
  - governs: "Default for who can present in new meetings (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting join & lobby > Who can present"
      docs: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -DesignatedPresenterRoleMode EveryoneInCompanyUserOverride"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Sets the default, not an enforced value: organisers can change it unless a sensitivity label enforces one. It decides who may present, not how many share at once."
confidence: "medium"
created: "2026-11-18"
updated: "2026-12-08"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-11-18"
    note: "First briefing for this roadmap item, built from the roadmap record, MC1528014 and the Set-CsTeamsMeetingPolicy reference."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: removed an unsupported claim about caps, named the organiser role for the per-meeting option, described the Multiple VBSS meeting options, and raised impact to high."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: Screen sharing mode note now states what Learn says it governs; licensing is now Teams licensing (included), with only a simultaneous-sharing requirement unpublished; removed an organiser-option check with no controls row."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Extended the Screen sharing mode admin path to end at the setting; roadmap dates and release phase now match the record (preview January CY2027, target February CY2027, General Availability and Preview)."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-08"
    note: "MC1528014 moved rollout from December 2026 to February 2027, now matching the roadmap target; added the Who can present meeting policy control and pointed the ScreenSharingMode call at the cmdlet reference."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
version: 5
verification:
  status: "verified"
  date: "2026-12-28"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 58
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fee64334e1a0a4166e9b214160d0d54d"
---

## What's changing

Two presenters will be able to share a screen or window at the same time in a Teams meeting, and participants will see both shared content streams at once. The roadmap item describes the purpose as making it easier to compare and discuss content from different presenters. Microsoft Learn has no page for this feature yet, so what follows about its behaviour is the description in the roadmap item and in Microsoft's notice.

Microsoft's notice MC1528014 (updated 8 December 2026) says the capability will be enabled for all meetings by default, allowing a second presenter to start sharing without requiring the first presenter to stop. It says meeting organisers will also have a meeting option to control whether multiple presenters can share simultaneously in an individual meeting, and that organisations will have tenant-level admin control to determine whether simultaneous sharing is available to their users. The notice sets no act-by date.

The roadmap item (ID 80239) lists the status as In development, with a preview date of January CY2027 and a target of February CY2027, for General Availability and Preview, on Desktop and Web, in the Worldwide (Standard Multi-Tenant) cloud. MC1528014 now says General Availability (Worldwide) will begin rolling out in February 2027 (previously early December 2026) and is expected to complete in February 2027 (previously mid-December 2026), so the notice and the roadmap target now agree.

## Why it matters

The default changes for every meeting on Microsoft's schedule. If nobody acts, the notice says simultaneous sharing is enabled for all meetings when it rolls out in February 2027, so presenters, attendees and the service desk meet the new behaviour at the same time. The move from December 2026 gives about two more months to prepare.

The decision is whether that default suits each part of the organisation. In meetings where accidental exposure matters, such as finance reviews or customer calls, a second presenter can put content on screen while the first is still presenting. Decide whether to leave it on and brief organisers on the per-meeting option, or to restrict it through the tenant-level control once Microsoft confirms which setting that is.

## Risk assessment

**Data exposure**
- A second presenter can start sharing while the first is still sharing, so two presenters' content is on screen at once. The existing **Screen sharing mode** meeting policy setting decides whether a user can share a desktop and window at all, and **Who can present** sets the default for who presents in new meetings; neither Learn page describes any effect on how many presenters share at once.
- MC1528014 states "No compliance considerations identified." Neither the notice nor the roadmap item describes new data being stored or processed.

**Security & identity**
- No change to identity or authentication is described. The notice does not say which meeting roles can be the second presenter; confirm that before assuming the presenter role is the only gate.

**Autonomy & actions**
- No change: sharing is started by a person in the meeting, and neither source describes automated or agent-driven sharing.

**Change & support**
- The capability is on by default for all meetings, so expect questions from organisers and attendees about two streams on screen and who started the second one. The notice asks administrators to inform users and support teams about the new experience.
- The roadmap lists Desktop and Web only. Microsoft has not said how the second stream appears on Teams mobile, so support teams should not promise parity there. Viewing two shared screens in Teams Rooms is covered by separate roadmap items for [Teams Rooms on Windows](/features/microsoft-teams-multiple-screen-shares-in-teams-rooms-on-windows/) and [Teams Rooms on Android](/features/microsoft-teams-see-two-shared-screens-side-by-side-in-teams-rooms/).

## Cost and licensing

Microsoft's Manage Teams licenses page says that, except for joining Teams meetings anonymously, each user in the organisation must have a Teams license before they can use Teams. Simultaneous sharing is a Teams meeting capability, and no licence requirement or meter specific to it is published at the time of writing (December 2026).

The known cost is indirect: admin time to review meeting policies, and communication to users and support teams, as the notice recommends.

## Scope

**Who and where.** The roadmap item lists the Worldwide (Standard Multi-Tenant) cloud only, and the Desktop and Web platforms. It does not list the US Government clouds; that is a record fact, not a statement that the feature is unavailable there.

**Rollout.** Per MC1528014, General Availability (Worldwide) begins rolling out in February 2027 and is expected to complete in February 2027. The roadmap item gives a preview date of January CY2027, a target of February CY2027 and the status In development; treat these as Microsoft's targets. The notice gives no separate preview window.

**Who configures it.** The notice describes a tenant-level admin control and a per-meeting option for organisers, but does not name the administrator role for the tenant-level control. The Set-CsTeamsMeetingPolicy reference documents an AllowMultipleScreenshare meeting policy parameter, covered in the controls table, but does not tie it to this roadmap item.

## Governance guidance

### Before rollout
- Tell the service desk and meeting organisers about simultaneous sharing before the February 2027 rollout window that MC1528014 gives, as the notice recommends.
- Review the **Screen sharing mode** setting in each meeting policy (Teams admin center > Meetings > Meeting policies > policy > Content sharing > Screen sharing mode), because it decides whether users can share a desktop and window at all.
- Review the **Who can present** default in meeting policies used by teams that present sensitive material, since it sets who presents in new meetings.
- Decide which meeting policies should not offer simultaneous sharing, so they are ready if Microsoft confirms that AllowMultipleScreenshare is the tenant-level control.

### At rollout
- Check MC1528014 in Message center for further timeline changes; its rollout has already moved from December 2026 to February 2027.
- Set AllowMultipleScreenshare on the policies you chose once the Set-CsTeamsMeetingPolicy reference no longer says the setting has no effect.

### After rollout
- Collect service desk tickets about two simultaneous shares and update the guidance given to users.
- Brief organisers of sensitive meetings on the per-meeting option once Microsoft documents where it appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Multiple Screenshare options are available to organisers with a meeting policy</strong><br><small>User</small><br><small class="controls__note">Learn does not say this is the control MC1528014 describes, and says the setting has no effect until the feature is fully released.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowMultipleScreenshare $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user can share a desktop and window in a meeting (existing control)</strong><br><small>User</small><br><small class="controls__note">Per-user policy. Governs whether a user can share at all; it does not determine how many presenters share at once.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode SingleApplication</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default for who can present in new meetings (existing control)</strong><br><small>User</small><br><small class="controls__note">Sets the default, not an enforced value: organisers can change it unless a sensitivity label enforces one. It decides who may present, not how many share at once.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting join &amp; lobby › Who can present <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -DesignatedPresenterRoleMode EveryoneInCompanyUserOverride</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center path for the multiple-screenshare setting at the time of writing (December 2026). The notice describes a tenant-level control but gives no location for it.

The Set-CsTeamsMeetingPolicy reference says AllowMultipleScreenshare "controls whether Multiple Screenshare is on or off for the entire tenant or for a particular user": $true makes the Multiple VBSS meeting options available and enabled for the organiser, and $false hides them. It also notes that the feature "has not been fully released yet, so the setting will have no effect". The reference does not tie the parameter to roadmap item 80239, so confirm that it is the control the notice means before relying on it.

Screen sharing mode and Who can present are today's controls. Screen sharing mode is a per-user policy that decides whether a user can share a desktop and window; Who can present specifies the default for new meetings rather than enforcing it. Neither page describes any effect on how many presenters share at once.

## Open questions

- Which setting is the tenant-level control that MC1528014 describes, and is it the AllowMultipleScreenshare meeting policy parameter? Watch Message center and the Set-CsTeamsMeetingPolicy page.
- Will the control appear in the Teams admin center, where, and which admin role can change it?
- If the tenant-level control is off, can an organiser's meeting option still allow simultaneous sharing, or does the policy win?
- How will the January CY2027 preview reach tenants before the February 2027 rollout, and does it carry the same default?
- Will Teams mobile show both shared streams, given the roadmap lists Desktop and Web only?

<!-- rationale
risk: Low. It adds a second shared stream in meetings among people who can already present; Microsoft's notice MC1528014 identifies no compliance considerations and describes a tenant-level admin control and an organiser meeting option.
cost: Low. Teams meetings come with the Teams licence each user already needs, and no meter or separate licence is published for this feature at the time of writing (December 2026); the known cost is admin time and user communication.
impact: High. Microsoft's notice says the capability will be enabled for all meetings by default, so every presenter and attendee sees the changed sharing behaviour.
-->
