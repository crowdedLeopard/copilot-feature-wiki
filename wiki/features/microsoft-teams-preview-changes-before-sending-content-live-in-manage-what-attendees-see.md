---
title: "Microsoft Teams: preview attendee view changes before sending them live in town halls"
slug: "microsoft-teams-preview-changes-before-sending-content-live-in-manage-what-attendees-see"
roadmapId: 500871
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Town hall producers can queue presenters and content in a private Preview feed and push them to attendees with Send live. Organisers choose it per event; Microsoft documents no admin control."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Teams events licensing overview lists Manage what attendees see among Advanced event features, which come with licences including Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7, and Teams Premium Legacy. To use Advanced event features, including Manage what attendees see, the Microsoft Teams Events service plan must be enabled. Nothing specific to the preview mode is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","events-policy","meeting-controls","licensing","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 500871"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500871"
    kind: "roadmap"
  - title: "Manage what attendees see in Microsoft Teams"
    url: "https://support.microsoft.com/office/manage-what-attendees-see-in-teams-meetings-19bfd690-8122-49f4-bc04-c2c5f69b4e16"
    kind: "docs"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/set-csteamseventspolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-customize-the-screen-in-teams-town-halls-through-manage-what-attendees-see","microsoft-teams-expand-presenter-visibility-in-manage-what-attendees-see-for-teams-events","events-policy","microsoft-teams-preloaded-video-for-teams-events-and-meetings","microsoft-teams-restart-your-town-hall-event"]
controls:
  - governs: "Admin control over Manage what attendees see and its On with preview mode"
    scope: "tenant"
    ui: null
    api: null
    note: "Plan for Teams events lists No control. for admins; organisers choose the mode per town hall under Production tools."
  - governs: "Whether organisers can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "On by default. Governs town halls as a whole, not the preview mode."
  - governs: "Who can attend events optimised for a large audience"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default is Everyone. Decides who sees whatever a producer sends live."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-16"
roadmapModified: "2025-09-22T23:00:43"
changes:
  - date: "2026-12-12"
    note: "New briefing: the On with preview mode for Manage what attendees see in town halls, its licensing category and the absence of an admin control."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Removed the open question asking whether attendees can hear unmuted off-screen presenters; Microsoft's support article says they can until the presenter mutes."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected licensing: Advanced event features, including Manage what attendees see, also need the Microsoft Teams Events service plan enabled; the summary no longer says administrators need only brief event teams."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "edc2b49e56b602b36f059cffe0b1fccd"
---

## What's changing

In Teams town halls, producers can line up changes to what attendees see in a private **Preview** feed and push the whole arrangement to attendees in one step with **Send live**. The roadmap item describes it as an enhancement to Manage what attendees see that lets organisers and presenters preview what will be displayed on or off screen before sending the changes live, and states that it is only available for town halls.

Microsoft's support article [Manage what attendees see in Microsoft Teams](https://support.microsoft.com/office/manage-what-attendees-see-in-teams-meetings-19bfd690-8122-49f4-bc04-c2c5f69b4e16) documents it as a third choice for a town hall's **Manage what attendees see** meeting option. **On** is the default, and with it attendees see changes made in the **Manage screen** pane live. **On with preview** queues presenters and content so that attendees see them only when a producer selects **Send live**; the **Live** feed then shows what attendees are currently seeing. The organiser chooses the mode when creating or editing the town hall, under **All options** > **Production tools**, and only people with control of production tools can manage what attendees see with preview.

The roadmap item is **Rolling out** (General Availability), with a target of September CY2025, for Desktop, and lists the GCC High and DoD clouds.

## Why it matters

This is a per-event producer option, not a tenant change. The support article keeps **On** as the default mode, so nothing changes for a town hall unless its organiser picks **On with preview**. Microsoft's [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) lists **No control.** for admins over Manage what attendees see in events optimised for large audiences, so an administrator's influence is indirect: who can create town halls, who can attend them, and who holds a licence that includes Manage what attendees see.

The exposure is on air rather than in data. The article warns that audio from unmuted presenters in **Preview** can be heard even while they are off screen, and that producers do not see what others are queueing. Expect questions from event teams rather than end users, and brief producers before the first town hall that uses the mode.

## Risk assessment

**Data exposure**
- The support article says audio from unmuted presenters in **Preview** can be heard even while they are off screen, so a presenter who is queued but not yet sent live should be treated as on air. Producers manage this by having presenters mute; Microsoft documents no admin control for it.
- Whatever is sent live reaches the town hall's audience, which the events policy setting **Who can attend events optimized for a large audience** decides; its default is **Everyone**.

**Security & identity**
- No change: preview is limited to people with control of production tools, whom the organiser chooses. Plan for Teams events lists **No control.** for admins over who has control of production tools.

**Autonomy & actions**
- No change: in **On with preview** mode, queued changes reach attendees only when a producer selects **Send live**.

**Change & support**
- Each producer sees only their own queue in **Preview**, so two producers can stage conflicting scenes; the article advises communicating about who is arranging which scenes.
- The roadmap item states the capability is only available for town halls, and the support article shows **On with preview** only in the town hall settings, so expect questions from webinar and meeting organisers.

## Cost and licensing

**Licence.** The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says event capabilities vary based on the organiser's licence and lists **Manage what attendees see** among **Advanced event features**. The licences in that category are Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7 (Enterprise), Office 365 and Microsoft 365 A3 and A5 for Faculty (EDU), and Teams Premium Legacy. To use Advanced event features, including Manage what attendees see, the Microsoft Teams Events service plan must be enabled. Customers who bought Teams Premium before April 1, 2026 keep its previously included features until those licences expire; Teams Premium bought after April 2026 does not directly provide these event capabilities. The preview mode is part of Manage what attendees see, and Microsoft publishes no licensing specific to it.

**US Government clouds.** The roadmap lists GCC High and DoD, but the licensing overview's table names no US Government plans, so which government plans carry Advanced event features is not yet published.

**Indirect costs.** Producer briefing and rehearsal time for town halls that use the mode.

## Scope

- **Who uses it**: organisers, co-organisers and presenters with control of production tools in a town hall, when the organiser sets **Manage what attendees see** to **On with preview**.
- **Licence**: The organiser must hold a licence in the Advanced event features category, and the Microsoft Teams Events service plan must be enabled.
- **Prerequisite**: the organiser's events policy must allow **Events optimized for a large audience**, which is **On** by default.
- **Platforms**: Desktop, per the roadmap item.
- **Clouds**: GCC High and DoD, per the roadmap item.
- **Out of scope**: meetings and webinars; the roadmap item states the capability is only available for town halls.

## Governance guidance

### Before rollout
- Check which events policies allow **Events optimized for a large audience** and which users hold them (Teams admin center > Meetings > Events policies).
- Check **Who can attend events optimized for a large audience** in the same policies, since anything a producer sends live reaches that audience.
- Tell town hall producers that **On with preview** is chosen per event under **Production tools**, and that **On** remains the default.

### At rollout
- Rehearse a town hall in **On with preview** mode with a presenter left unmuted in **Preview**, to confirm what attendees can hear.
- Agree among producers who stages which scenes, since each sees only their own **Preview** queue.

### After rollout
- Add a rule to town hall runbooks that presenters queued in **Preview** stay muted until sent live.
- Watch Plan for Teams events and Message center for any admin setting for Manage what attendees see.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin control over Manage what attendees see and its On with preview mode</strong><br><small>Tenant</small><br><small class="controls__note">Plan for Teams events lists No control. for admins; organisers choose the mode per town hall under Production tools.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">On by default. Governs town halls as a whole, not the preview mode.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">Default is Everyone. Decides who sees whatever a producer sends live.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no tenant or policy setting for Manage what attendees see or its preview mode at the time of writing (December 2026): Plan for Teams events lists **No control.** for admins, and the Set-CsTeamsEventsPolicy syntax has no parameter for it. The events policy rows govern town halls as a whole, not the preview mode; switching **Events optimized for a large audience** off after a user schedules a town hall means they can't run or start it. The Set-CsTeamsEventsPolicy reference notes that the policy is still in preview.

## Open questions

- Which US Government plans in GCC High and DoD include Manage what attendees see? Watch the Teams events licensing overview.
- Is **On with preview** available in Teams on the web, given the roadmap lists Desktop only? Watch the support article.
- Will Microsoft add an events policy setting for Manage what attendees see or its preview mode? Watch Plan for Teams events and Message center.

<!-- rationale
risk: Low. The preview mode applies only when an organiser picks On with preview for a town hall, and nothing reaches attendees until a producer selects Send live; the one caveat is that unmuted presenters in Preview can be heard while off screen.
cost: Low. Manage what attendees see sits in Microsoft's Advanced event features licence category (Office 365 E1, E3, E5; Microsoft 365 E3, E5, E7 among others); no separate price for the preview mode is published, so the known cost is producer briefing time.
impact: Low. Only town hall organisers, co-organisers and presenters with control of production tools notice it, and only when they choose On with preview; attendees see fewer on-screen transitions.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance guidance: Before rollout / admin-path: When creating or editing a town hall, the organiser reaches the preview setting through All options > Production tools. | Found: When you create or edit a town hall meeting, under Set up experience and options, select All options > Production tools. ... Under Manage what attendees see, select On with preview. | Fix: Use the complete route in What's changing and the Before rollout bullet: 'When creating or editing a town hall, under Set up experience and options, select All options > Production tools > Manage what attendees see > On with preview.' | Source: https://support.microsoft.com/office/manage-what-attendees-see-in-teams-meetings-19bfd690-8122-49f4-bc04-c2c5f69b4e16
-->
