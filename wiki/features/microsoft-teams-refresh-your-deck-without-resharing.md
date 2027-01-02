---
title: "Microsoft Teams: refresh a PowerPoint Live deck in a meeting without resharing it"
slug: "microsoft-teams-refresh-your-deck-without-resharing"
roadmapId: 582951
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Presenters using PowerPoint Live in Teams meetings get a Refresh option that pulls in edits made to the deck while presenting. Targeted for January CY2027 on desktop, Mac and web; no admin action is announced."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists \"Screen sharing PowerPoint Audio/Video Desktop\" as available in Teams Business and Enterprise plans. Nothing specific to the Refresh option is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","powerpoint","meeting-policy","screen-sharing","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 582951"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582951"
    kind: "roadmap"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy (MicrosoftTeams)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["screen-sharing","meeting-policy"]
controls:
  - governs: "Whether a user can share PowerPoint presentations in meetings through PowerPoint Live"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > PowerPoint Live"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowPowerPointSharing $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy; external participants inherit the organiser's policy. Governs PowerPoint Live presenting as a whole, not the Refresh option alone."
  - governs: "Separate switch for refreshing a shared PowerPoint Live deck"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to Refresh at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-12"
    note: "New briefing for roadmap item 582951: Refresh option for PowerPoint Live decks in Teams meetings, targeted for January CY2027."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 31 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Corrected the Before rollout path to the full PowerPoint Live route and reworded the impact rationale; platforms and clouds now match the roadmap record (Desktop, Mac and Web; Worldwide, GCC, GCC High and DoD)."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 30 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 40
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "3204f086d7026599572ca5ffdd4b5fbd"
---

## What's changing

Presenters sharing a deck through PowerPoint Live in a Teams meeting will be able to click **Refresh** to bring in changes made to the deck while they present, without stopping and sharing it again. The roadmap item gives the example of a teammate fixing a number or updating a slide mid-presentation: the deck "updates in place".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the option appears for every PowerPoint Live presenter on arrival, whether attendees see anything before the presenter refreshes, or whether it works for decks that are not stored in the cloud.

The roadmap item is **In development**, with a General Availability target of **January CY2027**, for the Desktop, Mac and Web platforms in the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds.

## Why it matters

The roadmap item presents Refresh as a way to keep presenting an updated deck without resharing it. For most tenants this is a convenience for presenters and a small reduction in meeting friction, not a governance event.

The one thing worth a moment's thought is that whatever co-authors put into the file can reach the meeting's screen on a single click, including in meetings with guests or external attendees. Microsoft has not stated what happens on arrival, but no source says existing PowerPoint Live behaviour changes for anyone who does not use the option, and the existing **PowerPoint Live** meeting policy setting still decides who may share through PowerPoint Live at all.

## Risk assessment

**Data exposure**
- Refresh shows attendees the deck as it stands after co-authors' edits. A presenter who refreshes without checking could put an unreviewed slide in front of external participants; the control is the presenter's judgement and, more bluntly, the **PowerPoint Live** setting in the meeting policy.

**Security & identity**
- No change described: the roadmap item mentions no new sign-in, permission or sharing link. Confirm, once Microsoft documents it, whether refresh depends on the presenter's or the co-author's access to the file.

**Autonomy & actions**
- No change: the roadmap describes the presenter clicking Refresh, not an automatic update.

**Change & support**
- Expect questions from presenters on mobile clients, which the roadmap item does not list (it lists Desktop, Mac and Web), and from attendees who notice slides changing mid-meeting.

## Cost and licensing

The Microsoft Teams service description lists "Screen sharing PowerPoint Audio/Video Desktop" as available in Teams Business and Enterprise plans, so the Refresh option sits inside a capability those Teams licences already include. Microsoft publishes nothing specific to the Refresh option, and no meter or add-on is mentioned in the roadmap item. The indirect cost is a short note to regular presenters about the new button.

## Scope

- **Who:** presenters who share decks through PowerPoint Live in Teams meetings, and the attendees of those meetings. The PowerPoint Live setting is a per-user policy; external participants, including anonymous, guest and external access users, inherit the meeting organiser's policy.
- **Platforms:** Desktop, Mac and Web, as the roadmap item lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Rollout:** In development, targeted for January CY2027 (General Availability).
- **Prerequisites:** not stated beyond presenting in PowerPoint Live.

## Governance guidance

### Before rollout
- Check which meeting policies have **PowerPoint Live** turned on (Teams admin center > Meetings > Meeting policies > policy > Content sharing > PowerPoint Live), since that decides who can present a deck that can be refreshed.
- Tell regular presenters and event teams that co-authors' edits can be pulled into a live presentation, and to check the deck before clicking Refresh in meetings with external attendees.

### At rollout
- Watch Message center for a post on this roadmap item that states the default and any new meeting policy setting.
- Try Refresh on Desktop, Mac and Web clients with a co-author editing the deck, and note what attendees see before and after.

### After rollout
- Update presenter guidance and support scripts to cover the Refresh option and the clients that lack it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user can share PowerPoint presentations in meetings through PowerPoint Live</strong><br><small>User</small><br><small class="controls__note">Per-user policy; external participants inherit the organiser's policy. Governs PowerPoint Live presenting as a whole, not the Refresh option alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › PowerPoint Live <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowPowerPointSharing $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for refreshing a shared PowerPoint Live deck</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn documents no setting specific to Refresh at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **PowerPoint Live** setting governs whether a user can share PowerPoint presentations in a meeting at all; it is not a switch for the Refresh option, and with it turned off a user can't share PowerPoint presentations in meetings, even as organiser. Microsoft Learn documents no separate setting for refreshing a shared deck at the time of writing (December 2026).

## Open questions

- Will the Refresh option be on for every PowerPoint Live presenter when it arrives, or tied to a meeting policy setting? Watch Message center and the content sharing policy page.
- Does Refresh work for decks shared from a local file, or only for decks stored in OneDrive or SharePoint?
- Do attendees who move through slides privately see the refreshed deck, and do they see edits before the presenter clicks Refresh?
- Will Teams mobile clients get the option, given the roadmap lists Desktop, Mac and Web only?

<!-- rationale
risk: Low. The change shows attendees a newer version of a deck the presenter is already sharing; who may share through PowerPoint Live stays under the existing meeting policy setting.
cost: Low. The Teams service description lists PowerPoint sharing in Teams Business and Enterprise plans; the only cost the sources show is telling presenters about the new option.
impact: Low. The change concerns presenters who share through PowerPoint Live and the attendees watching them; the roadmap describes the presenter clicking Refresh to update the shared deck.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / absence: Microsoft Learn does not yet describe the roadmap's Refresh option specifically, so the briefing attributes its behaviour to the roadmap. | Found: Searched: Teams PowerPoint Live Refresh deck refresh button default policy AllowPowerPointSharing. Read content-sharing policies and cmdlet reference; no Refresh-specific Learn instructions found. Microsoft Support separately documents 'Present the latest version'. | Fix: After the roadmap-attribution sentence, add: 'Microsoft Support already describes selecting Present the latest version when a presentation has changed after sharing started; the roadmap names its planned option Refresh and still lists it as In development.' Cite https://support.microsoft.com/office/present-from-powerpoint-live-in-microsoft-teams-28b20e74-7165-499c-9bd4-0ad975d448ad and add that article to sources.
- [supported, minor] Why it matters; Risk assessment: Data exposure; Scope: Who; rationale: impact / behaviour: PowerPoint Live slides are visible to meeting participants, including external attendees admitted to the meeting. | Found: If you select one of these files to present, all meeting participants will be able to view the slides during the meeting. Their access permissions to the file outside of the meeting won't change. | Fix: Add 'Present from PowerPoint Live in Microsoft Teams' at https://support.microsoft.com/office/present-from-powerpoint-live-in-microsoft-teams-28b20e74-7165-499c-9bd4-0ad975d448ad to sources for the attendee-visibility premise. | Source: https://support.microsoft.com/office/present-from-powerpoint-live-in-microsoft-teams-28b20e74-7165-499c-9bd4-0ad975d448ad
- [supported, minor] Open questions: private slide navigation / behaviour: PowerPoint Live attendees can navigate through slides independently of the presenter. | Found: As an attendee, you can personalize your viewing experience without affecting what other participants see. Use the navigation arrows to move to different slides and review information at your own pace. | Fix: Add 'Present from PowerPoint Live in Microsoft Teams' at https://support.microsoft.com/office/present-from-powerpoint-live-in-microsoft-teams-28b20e74-7165-499c-9bd4-0ad975d448ad to sources for independent attendee slide navigation. | Source: https://support.microsoft.com/office/present-from-powerpoint-live-in-microsoft-teams-28b20e74-7165-499c-9bd4-0ad975d448ad
-->
