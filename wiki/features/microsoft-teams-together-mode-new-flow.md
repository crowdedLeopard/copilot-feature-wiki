---
title: "Microsoft Teams: step-by-step Together mode flow with meeting toolbar icons"
slug: "microsoft-teams-together-mode-new-flow"
roadmapId: 470427
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The roadmap records a guided Together mode flow for Teams desktop and Mac, but Microsoft announced Together mode's retirement beginning 30 June 2026. Check Message center for removal timing by platform and cloud."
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
  notes: "Comes with Teams: the Teams service description lists Meetings as available in Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Custom Together Mode scenes need a Teams Premium licence. No licence specific to the new guided flow is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","meeting-policy","meeting-controls","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Together Mode New Flow"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=470427"
    kind: "roadmap"
  - title: "Goodbye Together mode, hello simplified meeting layouts in Microsoft Teams"
    url: "https://techcommunity.microsoft.com/blog/microsoft365insiderblog/goodbye-together-mode-hello-simplified-meeting-layouts-in-microsoft-teams/4519312"
    kind: "blog"
  - title: "What's new in Azure Communication Services"
    url: "https://learn.microsoft.com/azure/communication-services/whats-new"
    kind: "learn"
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
  - date: "2026-12-12"
    note: "Corrected: added Microsoft's announced retirement of Together mode beginning 30 June 2026, narrowed the licensing absence to the new flow (custom scenes need Teams Premium), and removed the prerequisites claim and steps to test the new flow."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "20a11b238e142cce785b61b8cbb727e6"
---

## What's changing

The roadmap item describes a simpler, step-by-step flow for Together mode in Teams meetings. Together mode is the meeting view that, in Microsoft's words, creates "a unified view that places everyone in a shared background". The roadmap item states that the new flow takes the user from beginning to end through setting up the scene, assigning the seats and applying the view for everyone in the call, with icons on the meeting toolbar giving access to each next step. It also states that "the function itself does not change".

Microsoft Learn does not describe the new flow yet, so what follows about it is the roadmap's description. The Government Channel release notes documented organisers and presenters starting Together mode for everyone, and organisers assigning seats. The Azure Communication Services page on Together Mode says that only Microsoft 365 users who are organisers, co-organisers or presenters can change the scene or the seat assignment, and only from the Teams client. Microsoft subsequently [announced Together mode's retirement](https://techcommunity.microsoft.com/blog/microsoft365insiderblog/goodbye-together-mode-hello-simplified-meeting-layouts-in-microsoft-teams/4519312): beginning 30 June 2026, the Together mode experience will no longer be available, the Together mode toggle will be removed from the meeting View menu, and scenes and custom scenes, including seat assignments, will be retired along with Together mode.

The roadmap item's status is **Rolling out**, with a target of February CY2025, for General Availability and Targeted Release, on Desktop and Mac. Its description opens with "After further review, this feature continues rolling out"; the record was last modified on 4 April 2025.

## Why it matters

This is a change to how users reach an existing feature, not to what the feature can see or do, so the work for a service owner is communication. People who run training sessions, all-hands meetings or team meetings in Together mode are the ones affected, and internal guides and screenshots that show Together mode will go out of date. Microsoft has not stated whether the new flow arrives without admin action. The roadmap says the guided flow does not change the function, but Microsoft's [later announcement](https://techcommunity.microsoft.com/blog/microsoft365insiderblog/goodbye-together-mode-hello-simplified-meeting-layouts-in-microsoft-teams/4519312) retires Together mode, scenes and seat assignments beginning 30 June 2026.

One existing setting is worth knowing about. Presenters can start Together mode for everyone, and the default **Who can present** value in a Teams meeting policy is **Everyone**, under which every participant joins as a presenter. In meetings that keep that default, any participant can apply the view for the whole meeting; the roadmap item says the new toolbar icons make each step easier to reach.

## Risk assessment

**Data exposure**
- No change: the roadmap item states the function itself does not change, and Together mode shows the video participants already share in the meeting.

**Security & identity**
- Who can apply Together mode for everyone depends on the meeting role. With **Who can present** at its default of **Everyone**, every participant joins as a presenter, so any of them can start Together mode for all. The **Who can present** meeting policy setting sets the default organisers see; organisers can still change it in Meeting options.
- Microsoft's pages differ on seat assignment: the Government Channel release notes name meeting organisers, while the Azure Communication Services page names organisers, co-organisers and presenters. Microsoft's later retirement announcement says scenes and seat assignments will be retired with Together mode.

**Autonomy & actions**
- No change: the flow is driven by a person in the meeting, step by step.

**Change & support**
- Microsoft's retirement announcement says the Together mode toggle will be removed from the meeting View menu. Expect questions from people who use Together mode until internal guides are updated. Microsoft Learn documents no admin setting to turn Together mode or its new flow off at the time of writing (December 2026).

## Cost and licensing

**Licence.** Together mode is part of Teams meetings. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists **Meetings** as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. That table does not name Together mode. The [Azure Communication Services what's new page](https://learn.microsoft.com/azure/communication-services/whats-new) says Teams users need a Teams Premium licence to use custom Together Mode scenes. No licence specific to the new guided flow is published.

**Meter.** No meter or charge is documented for this feature at the time of writing.

**Indirect costs.** Admin and adoption time: updating how-to guides and screenshots, and briefing the helpdesk.

## Scope

- **Who:** anyone using Together mode in Teams meetings. The Government Channel release notes documented organisers and presenters starting Together mode for everyone; Microsoft subsequently announced retirement beginning 30 June 2026. Changes to scene and seats are made from the Teams client.
- **Platforms:** Desktop and Mac, as the roadmap item lists them. The item does not list web or mobile.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Release phase:** General Availability and Targeted Release.

## Governance guidance

### Before rollout
- Check the **Who can present** value in each Teams meeting policy (Teams admin center > Meetings > Meeting policies > policy > Content sharing), because presenters can start Together mode for everyone.
- Tell the helpdesk and frequent Together mode organisers that Microsoft announced Together mode's retirement beginning 30 June 2026, with scenes and seat assignments retired along with it.
- List the internal guides, training decks and screenshots that show the current Together mode steps.

### At rollout
- Check Microsoft 365 Message center for Together mode removal timing by platform and cloud.
- Update the guides listed before rollout to remove the Together mode steps.

### After rollout
- Review helpdesk tickets that mention Together mode for questions about its removal.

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

- Does the new flow change who can assign seats: organisers, as the Government Channel release notes say, or organisers, co-organisers and presenters, as the Azure Communication Services page says? Watch the Together mode support article and Message center.
- Will Microsoft add a meeting policy setting to turn Together mode off or limit who can apply it for everyone? Watch the Set-CsTeamsMeetingPolicy reference.
- Will the new flow reach Teams on the web or mobile, which the roadmap item does not list?
- Does the new flow reach Targeted Release users first, and has general rollout finished? The record, last modified in April 2025, still shows Rolling out.

<!-- rationale
risk: Low. The roadmap item states that the Together mode function itself does not change; only the steps for setting up the scene, assigning seats and applying it for everyone are reorganised.
cost: Low. Together mode is part of Teams meetings, which the Teams service description lists for Business, Enterprise, Education and US Government plans; no licence or meter specific to the new guided flow is published, so the cost is communication and helpdesk time.
impact: Low. Only people who use Together mode in Teams meetings on desktop and Mac notice, and what changes is how the view is set up, not what it does.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: final sentence / role: The PowerShell reference describes OrganizerOnlyUserOverride as making only the organiser a presenter. | Found: OrganizerOnlyUserOverride: Only the meeting organizer can be a presenter and all meeting participants are designated as attendees. This parameter corresponds to the Only me setting in Teams. | Fix: Replace the final sentence with: 'The PowerShell reference describes OrganizerOnlyUserOverride as allowing only the organiser to present (Only me); the admin guidance separately lists Only organizers and co-organizers, allowing the organiser and chosen co-organisers to present.' The differing admin wording is at https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control; both sources are already cited. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
-->
