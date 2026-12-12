---
title: "Microsoft Teams: step-by-step Together mode flow with meeting toolbar icons"
slug: "microsoft-teams-together-mode-new-flow"
roadmapId: 470427
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac get a guided Together mode flow (set up the scene, assign seats, apply for everyone) with toolbar icons. Microsoft says the function does not change. Brief users and helpdesk; no admin switch for Together mode is documented."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Teams: the Teams service description lists Meetings as available in Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. No licence, price or meter specific to Together mode or its new flow is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","meeting-policy","meeting-controls","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Together Mode New Flow"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=470427"
    kind: "roadmap"
  - title: "Together Mode"
    url: "https://learn.microsoft.com/azure/communication-services/how-tos/calling-sdk/together-mode"
    kind: "learn"
  - title: "Release notes for Government Channel releases"
    url: "https://learn.microsoft.com/officeupdates/governmentchannel"
    kind: "learn"
  - title: "Manage who can present and request control in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
videos: []
related: ["meeting-policy"]
controls:
  - governs: "Whether Together mode or its new flow is available to users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Teams admin center setting or PowerShell parameter for Together mode at the time of writing (December 2026)."
  - governs: "Who joins meetings as a presenter, and so can start Together mode for everyone"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Who can present"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -DesignatedPresenterRoleMode OrganizerOnlyUserOverride"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Sets the default organisers see in Meeting options; organisers can change it. Default is Everyone. Does not switch Together mode off."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-04-04T00:15:21"
changes:
  - date: "2026-12-12"
    note: "New briefing: Together mode's guided setup flow, who can apply it for everyone, and the absence of an admin switch."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 44 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 39
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "e23e7baac3ed39ae13c877f8072aef23"
---

## What's changing

Microsoft plans a simpler, step-by-step flow for Together mode in Teams meetings. Together mode is the meeting view that, in Microsoft's words, creates "a unified view that places everyone in a shared background". The roadmap item states that the new flow takes the user from beginning to end through setting up the scene, assigning the seats and applying the view for everyone in the call, with icons on the meeting toolbar giving access to each next step. It also states that "the function itself does not change".

Microsoft Learn does not describe the new flow yet, so what follows about it is the roadmap's description. Microsoft's existing documentation does describe who drives Together mode today. The Government Channel release notes say that meeting organisers and presenters can start Together mode for all participants, and that organisers can assign seats. The Azure Communication Services page on Together Mode says that only Microsoft 365 users who are organisers, co-organisers or presenters can change the scene or the seat assignment, and only from the Teams client.

The roadmap item's status is **Rolling out**, with a target of February CY2025, for General Availability and Targeted Release, on Desktop and Mac. Its description opens with "After further review, this feature continues rolling out"; the record was last modified on 4 April 2025.

## Why it matters

This is a change to how users reach an existing feature, not to what the feature can see or do, so the work for a service owner is communication. People who run training sessions, all-hands meetings or team meetings in Together mode will find the setup steps in a new place on the meeting toolbar, and internal guides and screenshots will go out of date. Microsoft has not stated whether the new flow arrives without admin action; no source says that Together mode's behaviour changes.

One existing setting is worth knowing about. Presenters can start Together mode for everyone, and the default **Who can present** value in a Teams meeting policy is **Everyone**, under which every participant joins as a presenter. In meetings that keep that default, any participant can apply the view for the whole meeting; the roadmap item says the new toolbar icons make each step easier to reach.

## Risk assessment

**Data exposure**
- No change: the roadmap item states the function itself does not change, and Together mode shows the video participants already share in the meeting.

**Security & identity**
- Who can apply Together mode for everyone depends on the meeting role. With **Who can present** at its default of **Everyone**, every participant joins as a presenter, so any of them can start Together mode for all. The **Who can present** meeting policy setting sets the default organisers see; organisers can still change it in Meeting options.
- Microsoft's pages differ on seat assignment: the Government Channel release notes name meeting organisers, while the Azure Communication Services page names organisers, co-organisers and presenters.

**Autonomy & actions**
- No change: the flow is driven by a person in the meeting, step by step.

**Change & support**
- Users who know the current Together mode steps will meet new toolbar icons. Expect questions about the new steps until internal guides are updated. Microsoft Learn documents no admin setting to turn Together mode or its new flow off at the time of writing (December 2026).

## Cost and licensing

**Licence.** Together mode is part of Teams meetings. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists **Meetings** as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. That table does not name Together mode, and no licence specific to Together mode or its new flow is published.

**Meter.** No meter or charge is documented for this feature at the time of writing.

**Indirect costs.** Admin and adoption time: updating how-to guides and screenshots, and briefing the helpdesk.

## Scope

- **Who:** anyone using Together mode in Teams meetings. Per Microsoft's existing pages, organisers and presenters can start Together mode for all participants, and changes to scene and seats are made from the Teams client.
- **Platforms:** Desktop and Mac, as the roadmap item lists them. The item does not list web or mobile.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Release phase:** General Availability and Targeted Release.
- **Prerequisites:** none stated beyond Teams meetings.

## Governance guidance

### Before rollout
- Check the **Who can present** value in each Teams meeting policy (Teams admin center > Meetings > Meeting policies > policy > Content sharing), because presenters can start Together mode for everyone.
- Tell the helpdesk and frequent Together mode organisers that setting up the scene, assigning seats and applying the view for everyone will move to step-by-step meeting toolbar icons.
- List the internal guides, training decks and screenshots that show the current Together mode steps.

### At rollout
- Test the new flow in a meeting on a Teams desktop client and on a Mac, confirming that scene, seat assignment and apply-for-everyone work as before.
- Update the guides listed before rollout with the new toolbar icons.

### After rollout
- Review helpdesk tickets that mention Together mode for confusion about the new steps.
- Watch Message center and the Teams meeting policy reference for any admin setting for Together mode.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Together mode or its new flow is available to users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Teams admin center setting or PowerShell parameter for Together mode at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who joins meetings as a presenter, and so can start Together mode for everyone</strong><br><small>User</small><br><small class="controls__note">Sets the default organisers see in Meeting options; organisers can change it. Default is Everyone. Does not switch Together mode off.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Who can present <a href="https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -DesignatedPresenterRoleMode OrganizerOnlyUserOverride</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no meeting policy setting or Set-CsTeamsMeetingPolicy parameter for Together mode at the time of writing (December 2026), so the first row is empty on both sides.

**Who can present** does not turn Together mode off. It decides who joins as a presenter, which is one of the roles that can start Together mode for everyone. The policy sets the default value organisers see in Meeting options, affects all meetings and events including Meet Now meetings, and organisers can change it per meeting. In PowerShell, the `OrganizerOnlyUserOverride` value makes only the organiser a presenter.

## Open questions

- Does the new flow change who can assign seats: organisers only, as the Government Channel release notes say, or organisers, co-organisers and presenters, as the Azure Communication Services page says? Watch the Together mode support article and Message center.
- Will Microsoft add a meeting policy setting to turn Together mode off or limit who can apply it for everyone? Watch the Set-CsTeamsMeetingPolicy reference.
- Will the new flow reach Teams on the web or mobile, which the roadmap item does not list?
- Does the new flow reach Targeted Release users first, and has general rollout finished? The record, last modified in April 2025, still shows Rolling out.

<!-- rationale
risk: Low. The roadmap item states that the Together mode function itself does not change; only the steps for setting up the scene, assigning seats and applying it for everyone are reorganised.
cost: Low. Together mode is part of Teams meetings, which the Teams service description lists for Business, Enterprise, Education and US Government plans; no separate licence or meter is published, so the cost is communication and helpdesk time.
impact: Low. Only people who use Together mode in Teams meetings on desktop and Mac notice, and what changes is how the view is set up, not what it does.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; Why it matters; Change & support; Governance guidance / availability: Teams desktop and Mac users will get the new Together mode flow and should prepare to use its new toolbar icons. | Found: Beginning June 30th, the Together mode experience will no longer be available. | Fix: Replace the summary with 'The roadmap records a guided Together mode flow, but Microsoft announced retirement beginning June 30, 2026. Check Message center for removal timing by platform and cloud.' Cite the retirement announcement and remove instructions to prepare for or test the new flow as an upcoming release. | Source: https://techcommunity.microsoft.com/blog/microsoft365insiderblog/goodbye-together-mode-hello-simplified-meeting-layouts-in-microsoft-teams/4519312
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; rationale: cost / absence: No licence specific to Together mode or its new flow is published. | Found: Teams users need a Teams Premium license to use custom Together Mode scenes. | Fix: Narrow the statement in licensing notes, prose and rationale to 'No licence specific to the new guided flow is published.' Do not claim that no licensing requirement has been published for Together mode generally. | Source: https://learn.microsoft.com/azure/communication-services/whats-new#august-2024
- [contradicted, blocker] Scope: Prerequisites / absence: No Together mode prerequisites are stated beyond Teams meetings. | Found: Teams users need a Teams Premium license to use custom Together Mode scenes. | Fix: Remove the Prerequisites bullet. Its broad absence claim overlooks the published custom-scene licence requirement and the role restrictions already stated elsewhere on the page. | Source: https://learn.microsoft.com/azure/communication-services/whats-new#august-2024
- [unsupported, blocker] Open questions: seat assignment / role: The Government Channel release notes say that only organisers can assign Together mode seats. | Found: Searched: '"Together mode" "prerequisites" "participants"'. Read Government Channel seat entries and Together Mode role note. Government notes name organisers but do not say only organisers; the SDK page also names co-organisers and presenters. | Fix: Remove 'only' from 'organisers only, as the Government Channel release notes say'. The notes document organisers' ability, not an exclusive restriction.
- [contradicted, blocker] Why it matters / absence: No source says that Together mode's behaviour changes. | Found: The Together mode toggle will be removed from the meeting View menu. Scenes and custom scenes, including seat assignments, will be retired along with Together mode. | Fix: Replace 'no source says that Together mode's behaviour changes' with 'The roadmap says the guided flow does not change the function, but Microsoft's later announcement retires Together mode, scenes and seat assignments beginning June 30, 2026.' Cite the retirement announcement. | Source: https://techcommunity.microsoft.com/blog/microsoft365insiderblog/goodbye-together-mode-hello-simplified-meeting-layouts-in-microsoft-teams/4519312
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope; controls[1].governs; Risk assessment / role: The Government Channel release notes say organisers and presenters can start Together mode for all participants. | Found: View Together Mode for everyone: Meeting organizer and presenters are able to start Together Mode in the meeting for all the participants. | Fix: Describe this as historical documented behaviour, not current availability: 'The Government Channel release notes documented organisers and presenters starting Together mode for everyone; Microsoft subsequently announced retirement beginning June 30, 2026.' Cite https://techcommunity.microsoft.com/blog/microsoft365insiderblog/goodbye-together-mode-hello-simplified-meeting-layouts-in-microsoft-teams/4519312. | Source: https://learn.microsoft.com/officeupdates/governmentchannel
- [supported, minor] What's changing; Risk assessment / role: The Government Channel release notes name organisers as able to assign Together mode seats. | Found: Assign seats in Together Mode: Allow meeting organizers to assign seats to participants in Together Mode | Fix: Keep the attribution but make it historical and add 'Microsoft's later retirement announcement says scenes and seat assignments will be retired with Together mode.' Cite https://techcommunity.microsoft.com/blog/microsoft365insiderblog/goodbye-together-mode-hello-simplified-meeting-layouts-in-microsoft-teams/4519312. | Source: https://learn.microsoft.com/officeupdates/governmentchannel
- [supported, minor] controls[1].api; rendered controls table / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -DesignatedPresenterRoleMode OrganizerOnlyUserOverride configures the presenter default. | Found: [-DesignatedPresenterRoleMode <String>]; OrganizerOnlyUserOverride: Only the meeting organizer can be a presenter and all meeting participants are designated as attendees. | Fix: Add to the row note: 'The PowerShell reference describes OrganizerOnlyUserOverride as Only me; the admin UI guidance describes its restricted option as Only organizers and co-organizers.' Keep the call unchanged and cite both existing references. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
-->
