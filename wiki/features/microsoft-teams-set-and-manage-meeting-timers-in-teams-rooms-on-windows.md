---
title: "Microsoft Teams Rooms on Windows: shared meeting timer from the room console"
slug: "microsoft-teams-set-and-manage-meeting-timers-in-teams-rooms-on-windows"
roadmapId: 581893
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Pro-licensed Teams Rooms on Windows get a shared countdown timer run from the touch console and shown in the room and to participants, rolling out from mid-January 2027 (MC1593034). No admin switch is documented; tell room users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Teams and Surface Devices"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's roadmap item and notice MC1593034 state that the timer requires a Teams Rooms Pro licence on the room. Microsoft lists Teams Rooms Pro starting from $40.00 room/month, paid yearly; no separate price or meter for the timer is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["teams","teams-rooms","pro-management-portal","licensing"]
sources:
  - title: "MC1593034: Microsoft Teams: Set and manage meeting timers in Teams Rooms on Windows"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1593034"
    kind: "message-center"
  - title: "Microsoft 365 Roadmap 581893"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581893"
    kind: "roadmap"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Compare Microsoft Teams Rooms plans"
    url: "https://www.microsoft.com/en-us/microsoft-teams/microsoft-teams-rooms/compare-rooms-plans"
    kind: "docs"
  - title: "Facilitator in Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/facilitator-teams-rooms"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which the timer requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which the timer requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-ai-powered-notes-for-in-person-meetings-with-facilitator-in-teams-r-560318","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p"]
controls:
  - governs: "Per-room or tenant switch for the shared meeting timer"
    scope: "other"
    ui: null
    api: null
    note: "No setting for the timer is documented at the time of writing (December 2026). MC1593034 states only the Teams Rooms Pro licence condition."
  - governs: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which the timer requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator. Teams Rooms licences are assigned to the room's resource account. Licence-level control, not a timer switch."
confidence: "medium"
created: "2026-11-21"
updated: "2026-12-15"
roadmapModified: "2026-11-21T00:14:55"
changes:
  - date: "2026-11-21"
    note: "New briefing: planned Teams Rooms on Windows meeting timer, targeted January CY2027, with a Teams Rooms Pro licence condition and no documented admin control."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 40 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Correction: replaced three unsupported statements about admin levers and arrival, used the published Teams Rooms Pro price, removed the licence-inventory checklist step and reworded the impact rationale."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Correction: reworded the January CY2027 communication step as a roadmap target, narrowed the cost rationale to admin time, and qualified the Basic and Pro price wording as the sources give it."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-12-15"
    note: "Added MC1593034: rollout mid-January to early February 2027, on for Pro-licensed rooms, Meet Now support and Copilot agendas in the room; added the Pro licence assignment row."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 51 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 50
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "78dce721c0d80730fec4babecb227b99"
---

## What's changing

Microsoft is adding a shared countdown timer to Microsoft Teams Rooms on Windows. Per the roadmap item and Microsoft's notice MC1593034, users can start, pause, resume or cancel a timer from the room's touch console, and the countdown appears on the front-of-room display and in participants' meeting views. The notice says timer controls will be available for scheduled meetings and Meet Now meetings, and that agendas meeting organisers create with Copilot will also be visible in the Teams Rooms meeting experience.

Microsoft Learn does not describe this timer yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's and the notice's description. MC1593034 says these capabilities require a Teams Rooms Pro licence, describes what users will be able to do once the rollout starts, and recommends no step to turn the timer on: it asks administrators to confirm that the relevant devices have a Teams Rooms Pro licence and to inform meeting organisers and room users. Learn already documents a separate agenda timer that Facilitator shows on the front-of-room display when a scheduled meeting has an agenda; Microsoft has not said how the new timer relates to it.

The roadmap item lists the status as In development, General Availability as the release phase and a target of January CY2027, for the Worldwide (Standard Multi-Tenant) cloud. MC1593034 gives the rollout window: it will begin in mid-January 2027 and is expected to complete by early February 2027. The notice sets no act-by date.

## Why it matters

This is a visible change in meeting rooms rather than a data or spend change. Once the rollout reaches a Pro-licensed room, anyone at its console can put a countdown in front of everyone in the meeting, with no admin step described in the notice. Expect room users to ask why the timer appears in some rooms and not others: Microsoft's Teams Rooms licences page says a feature that is not available for a licence cannot be used on devices assigned that licence, and the notice ties the timer to Pro.

The agenda part deserves a moment's thought. An agenda an organiser drafts with Copilot will be visible in the room experience, so whatever the agenda says is shown on a shared screen. Most tenants need only a short message to room users and organisers before mid-January 2027.

## Risk assessment

**Data exposure**
- Copilot-created meeting agendas will be visible in the Teams Rooms meeting experience, per MC1593034, so agenda text is shown to whoever is in the room. The notice names no setting to hide it; organisers control it by what they put in the agenda.
- No source describes the timer itself reading or storing anything beyond the meeting it runs in.

**Security & identity**
- No change documented. The Teams Rooms Pro licence the timer needs is assigned to the room's resource account.

**Autonomy & actions**
- The timer is started, paused, resumed and cancelled by people at the room's touch console. Neither the roadmap nor the notice describes any automatic action.

**Change & support**
- Microsoft Learn documents no setting to turn the timer off per room or per tenant at the time of writing (December 2026), so communication is the lever before rollout.
- Rooms on Teams Rooms Basic are likely to generate help-desk questions, because the notice ties the timer to Pro.

## Cost and licensing

**Licence.** The roadmap item states the timer is "Available with a Teams Rooms Pro license", and MC1593034 says the capabilities "require a Teams Rooms Pro license". The [Microsoft Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page says a feature not available for a licence cannot be used on Teams Rooms devices assigned that licence, and that Teams Rooms Basic can license up to 25 Teams Rooms systems. Its feature comparison tables do not list the timer at the time of writing (December 2026).

**Price.** Microsoft's [compare plans page](https://www.microsoft.com/en-us/microsoft-teams/microsoft-teams-rooms/compare-rooms-plans) lists Teams Rooms Pro starting from $40.00 room/month, paid yearly, and Teams Rooms Basic as available at no charge. For rooms already on Pro, no separate price or meter for the timer is published.

**Indirect costs.** Admin time to check which rooms are on Pro, and a message to organisers and room users. Moving a Basic room to Pro for the timer is a separate licensing decision.

## Scope

- **Rooms:** Teams Rooms on Windows with a Teams Rooms Pro licence, per the roadmap item and MC1593034. The notice lists organisations using such rooms, and meeting organisers and participants using them, as affected.
- **Meetings:** scheduled meetings and Meet Now meetings, per the notice.
- **Cloud:** Worldwide (Standard Multi-Tenant) is the cloud the roadmap item lists. GCC, GCC High and DoD are not listed; that is a record fact, not a statement that the feature is unavailable there.
- **Platforms:** Desktop and Teams and Surface Devices, as the roadmap item lists them.
- **Rollout:** mid-January 2027 to early February 2027, per MC1593034. Microsoft has not published a minimum Teams Rooms app version for the timer.

## Governance guidance

### Before rollout
- Check which Teams Rooms on Windows resource accounts hold a Teams Rooms Pro licence in the Microsoft 365 admin center (Billing > Licenses > product), as MC1593034 recommends.
- Decide whether any Basic-licensed room justifies moving to Pro for the timer, using the published Pro price or your contracted price.
- Tell meeting organisers and room users, before mid-January 2027, that a shared countdown can be run from the room console and that Copilot-created agendas will show in the room.
- Remind organisers that agenda text will be visible on the front-of-room display in rooms that receive the change.

### At rollout
- Test the timer in one Pro-licensed room during the rollout window and note what participants on their own devices see.
- Watch Message center for an update to MC1593034 that adds an admin setting or changes the rollout dates.

### After rollout
- Route reports that the timer is missing to a check of the room's licence type first.
- Re-read this page when Microsoft publishes a Learn article for the timer, because no admin setting is documented yet.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Per-room or tenant switch for the shared meeting timer</strong><br><small class="controls__note">No setting for the timer is documented at the time of writing (December 2026). MC1593034 states only the Teams Rooms Pro licence condition.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which the timer requires</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. Teams Rooms licences are assigned to the room's resource account. Licence-level control, not a timer switch.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the timer at the time of writing (December 2026): the Pro Management portal's list of remotely managed Teams Rooms on Windows settings and the Set-CsTeamsMeetingPolicy reference include none. The Teams Rooms Pro licence on the room's resource account is the condition Microsoft states, so the licence row decides which rooms get the timer; it is a licensing control, not a timer switch, and removing Pro also removes the other Pro features listed on the Teams Rooms licences page.

Assigning licences needs at least the License or User Administrator role. The Pro Management portal's Rooms and Inventory views show each device's licence type in the License Type column, which is a quick way to see which rooms will get the timer.

## Open questions

- Will Microsoft add a per-room or tenant setting to turn the timer off, in the Pro Management portal or the Teams admin center? Watch MC1593034 and the Teams Rooms release notes.
- Can participants on their own devices start or stop the timer, or only see it?
- How does the new timer relate to the agenda timer Facilitator already shows in rooms for meetings with an agenda?
- Which Copilot experience creates the agendas the notice says will show in the room, and does it need a Copilot licence for the organiser?
- Will the Teams Rooms licences page add the timer to its Basic and Pro feature comparison?

<!-- rationale
risk: Low. The timer is a countdown that people in the room start and stop themselves; no source describes it reading new organisational data or acting on its own.
cost: Low. MC1593034 ties the timer to the Teams Rooms Pro licence, so rooms already on Pro carry admin and communication time only; Basic rooms would need Pro, listed from $40.00 room/month, paid yearly.
impact: Medium. People using Pro-licensed Teams Rooms on Windows, and participants in their meetings, see the timer once the rollout described in MC1593034 reaches them.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; Governance guidance: Before rollout / behaviour: Copilot-created agenda text will appear on a shared screen and specifically on the front-of-room display. | Found: Searched: Teams Rooms Copilot-created agenda display hide; Teams Rooms Windows shared meeting timer Copilot agenda front-of-room. Read MC1593034, facilitator-teams-rooms and rooms-release-note; the notice says room experience, while Learn describes Facilitator, not this new agenda display. | Fix: Replace the shared-screen, front-of-room and whoever-is-in-the-room assertions about agenda text with: "Copilot-created agendas will be visible in the Teams Rooms meeting experience, per MC1593034."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0]; summary; Risk assessment: Change & support; Governance controls / absence: No per-room or tenant switch for the shared timer is documented in the admin UI or automation. | Found: Searched: Teams Rooms timer Set-CsTeamsMeetingPolicy disable; Teams Rooms Windows shared meeting timer admin setting. Opened device-settings-available, xml-config-file and Set-CsTeamsMeetingPolicy; no shared timer setting or timer/countdown parameter is present. | Fix: Add https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy to sources for the reference explicitly named in Governance controls. Keep the null control sides and the narrow documentation-absence wording.
- [supported, minor] Scope: Rollout / absence: Microsoft has not published a minimum Teams Rooms app version for the shared timer. | Found: Searched: Teams Rooms Windows shared meeting timer countdown minimum version; read rooms-release-note and searched its full text for timer/countdown. No shared timer entry appeared. The roadmap and MC1593034 specify no app version. | Fix: Add https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note to sources. Keep the minimum-version absence wording.
-->
