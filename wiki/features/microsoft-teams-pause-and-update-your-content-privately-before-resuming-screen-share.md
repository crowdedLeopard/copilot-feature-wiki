---
title: "Microsoft Teams: pause a screen share, update content privately and resume"
slug: "microsoft-teams-pause-and-update-your-content-privately-before-resuming-screen-share"
roadmapId: 582049
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Presenters in Teams meetings on desktop, Mac and web will be able to pause a screen share while attendees see the last frame. No admin setting is documented; brief presenters and the service desk before the January CY2027 preview target."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists screen sharing as available in Teams Business plans and Teams Enterprise plans. Microsoft has not published anything on licensing specific to pausing a share."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","screen-sharing","meeting-policy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft Teams: Pause and update your content privately before resuming screen share"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582049"
    kind: "roadmap"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["screen-sharing","meeting-policy","microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari","microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin","microsoft-teams-screen-and-window-sharing-on-mac-via-macos-native-experience"]
controls:
  - governs: "Whether presenters can pause and resume a screen share"
    scope: "other"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or parameter for pausing a share at the time of writing (December 2026)."
  - governs: "What a user can share: entire screen, a single application, or nothing (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode SingleApplication"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy. Values: EntireScreen, SingleApplication, Disabled. In a web browser, Single application functions as Not enabled. Decides whether a user can share, not whether they can pause."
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
    note: "Sets the default for new meetings, not an enforced value; organisers can change it unless a sensitivity label enforces one."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:20:34"
changes:
  - date: "2026-12-03"
    note: "New briefing: presenters can pause a screen share in Teams meetings on desktop and Mac, targeted for January CY2027."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 34 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Corrected: the roadmap places only resuming on the sharing toolbar, not pausing; dates updated to the record's Preview target of January CY2027 and General Availability target of February CY2027."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-11"
    note: "The roadmap item now lists Web alongside Desktop and Mac; added that Single application acts as Not enabled in a web browser, and the Who can present meeting policy setting as a control."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Action changed from prepare to review, as pausing is an optional presenter capability; clouds updated to the record, which now lists GCC, GCC High and DoD alongside Worldwide."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9232a6904a8d92e74317dcfd0b548f7f"
---

## What's changing

Microsoft plans to let presenters pause a screen share during a Teams meeting, change what they are showing in private, and resume without stopping and restarting the share. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

According to the roadmap item, while a share is paused attendees see the last frame that was shared, so they can keep reading the paused content. The presenter resumes sharing from the sharing toolbar. The item presents pausing as something each presenter chooses during a meeting, and Microsoft Learn documents no admin setting for it at the time of writing (December 2026).

The roadmap item lists the change as In development, with a Preview target of January CY2027 and a General Availability target of February CY2027, for the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds on Desktop, Mac and Web. No Message Center post about it has been supplied.

## Why it matters

The roadmap item frames this as a way to make changes "without attendees seeing every step" and without stopping and restarting the share. Microsoft's own guidance on sensitive meetings notes that sharing the entire screen "can increase the chances of accidentally sharing inappropriate information such as an email or open document"; pausing while switching files or tabs keeps those steps off attendees' screens.

The operational risk is confusion rather than exposure. Attendees looking at a frozen frame may assume the share or their connection has failed, and a presenter who forgets a share is paused may talk over content attendees cannot see. With no admin setting documented, the work for administrators is communication: tell presenters how pausing behaves and give the service desk an answer for "the presenter's screen has frozen" calls.

## Risk assessment

**Data exposure**
- Pausing reduces exposure: per the roadmap item, attendees see only the last frame while the presenter updates content privately. Whatever is on screen when the presenter resumes is shared, so the usual care before sharing still applies.
- Who may share a whole screen, a single application or nothing is still decided by the per-user **Screen sharing mode** meeting policy setting (controls table, row 2).

**Security & identity**
- No change described: the roadmap item mentions no new identity, permission or data store.

**Autonomy & actions**
- No change: pausing and resuming are actions the presenter chooses; the roadmap places resuming on the sharing toolbar.

**Change & support**
- Attendees who see a still frame may report a frozen meeting to the service desk; the roadmap item does not say whether attendees are told that the share is paused.
- Presenters in Teams on the web who are assigned **Single application** cannot share a screen at all, because Microsoft documents that value as functioning as **Not enabled** in a web browser; expect questions from them once web users hear about pausing.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description#feature-availability) lists "Screen sharing PowerPoint Audio/Video Desktop" as available in Teams Business plans and Teams Enterprise plans. Pausing is a step within a screen share; Microsoft has not published anything on licensing specific to it.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Admin and change-management time to brief presenters and update service desk scripts.

## Scope

- **Users:** presenters in Teams meetings, per the roadmap item. Who can be a presenter starts from the **Who can present** meeting policy setting, which sets the default for new meetings; organisers can change it unless a sensitivity label enforces a value (controls table, row 3).
- **Platforms:** Desktop, Mac and Web, as the roadmap item lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Release:** Preview targeted for January CY2027 and General Availability targeted for February CY2027; status In development.
- **Prerequisite:** the presenter must be allowed to share under the **Screen sharing mode** setting of their meeting policy; in a web browser, **Single application** functions as **Not enabled**.

## Governance guidance

### Before rollout
- Tell presenters, before January 2027, that a paused share leaves the last frame on attendees' screens and that they resume from the sharing toolbar.
- Add a service desk answer for attendees who report a frozen shared screen during a meeting.
- Check which meeting policies set **Screen sharing mode** to Entire screen, Single application or Not enabled, and which of those users present from Teams on the web, where Single application functions as Not enabled.
- Check the **Who can present** value in each meeting policy, since it sets who starts out able to share, and so to pause, in new meetings.

### At rollout
- Confirm on the Teams desktop client, a Mac and Teams on the web that presenters can pause a screen share and resume from the sharing toolbar when the feature reaches your tenant.
- Watch Message center for a post on this item that gives the rollout window or any admin setting.

### After rollout
- Review service desk tickets about frozen or stalled screen shares in meetings and adjust guidance to presenters.
- Recheck the content sharing meeting policy page for a setting that governs pausing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether presenters can pause and resume a screen share</strong><br><small class="controls__note">Microsoft Learn documents no setting or parameter for pausing a share at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>What a user can share: entire screen, a single application, or nothing (existing control)</strong><br><small>User</small><br><small class="controls__note">Per-user policy. Values: EntireScreen, SingleApplication, Disabled. In a web browser, Single application functions as Not enabled. Decides whether a user can share, not whether they can pause.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode SingleApplication</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default for who can present in new meetings (existing control)</strong><br><small>User</small><br><small class="controls__note">Sets the default for new meetings, not an enforced value; organisers can change it unless a sensitivity label enforces one.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting join &amp; lobby › Who can present <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -DesignatedPresenterRoleMode EveryoneInCompanyUserOverride</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or PowerShell parameter for pausing a screen share at the time of writing (December 2026), so there is nothing to turn the option on or off on its own. **Screen sharing mode** is a per-user meeting policy setting that controls whether a user can share a desktop and window in a Teams meeting; Microsoft does not describe it as governing pausing. **Who can present** does not enforce a value: it sets the default for new meetings, and users can choose another option unless a sensitivity label enforces one. Both settings are edited under **Meetings > Meeting policies** in the Teams admin center or with Set-CsTeamsMeetingPolicy.

## Open questions

- Will attendees see an indicator that the share is paused, or only the still frame? Watch the roadmap item and Message center.
- Will there be a meeting policy setting or Set-CsTeamsMeetingPolicy parameter for pausing? Watch the [content sharing meeting policy page](https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing).
- Does **Detect sensitive content during screen sharing** (Teams Premium) check content while a share is paused, or only after it resumes? See [Manage the meeting presentation experience for sensitive Teams meetings](https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience).
- Will pausing reach Teams mobile or Teams Rooms, which the roadmap item does not list?
- How does a paused share appear in a meeting recording?

<!-- rationale
risk: Low. Pausing keeps a presenter's edits off attendees' screens, who keep seeing the last shared frame, and who can share at all is still decided by the existing Screen sharing mode meeting policy setting.
cost: Low. The Teams service description lists screen sharing in Teams Business and Enterprise plans; the only cost the sources show is time to brief presenters and the service desk. Nothing on licensing specific to pausing is published.
impact: Medium. Presenters on Teams desktop, Mac and web get a new choice to pause a share, and attendees in their meetings see a still frame while a share is paused.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls / admin UI / admin-path: Who can present is at Teams admin center > Meetings > Meeting policies > policy > Meeting join & lobby > Who can present. | Found: In the Teams admin center, expand Meetings, and then select Meeting policies. Select the policy that you want to edit. In the Meeting join & lobby section, select a value for Who can present. | Fix: Retain the cited path and add this note to controls[2] and the rendered row: "Microsoft's presentation-experience guide places Who can present under Meeting join & lobby; its Teams settings and policies reference lists it under Content sharing." Cite https://learn.microsoft.com/microsoftteams/settings-policies-reference#meetings for the latter location. | Source: https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience
-->
