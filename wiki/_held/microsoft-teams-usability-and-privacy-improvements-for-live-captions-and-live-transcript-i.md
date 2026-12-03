---
title: "Microsoft Teams: scrollable live captions, caption copying off by default and a quieter live transcript panel"
slug: "microsoft-teams-usability-and-privacy-improvements-for-live-captions-and-live-transcript-i"
roadmapId: 495454
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac meetings get scrollable live captions, caption copying disabled by default and a transcript panel that no longer opens on its own. No admin action is required; tell caption users."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Live captions and transcription are Teams meeting features, and the Teams service description lists Meetings in Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Microsoft publishes no separate licence for these changes."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["teams","live-captions","meeting-transcripts","meeting-policy","accessibility","privacy","teams-premium","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Manage chat for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Plan for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/plan-meetings"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Accessibility guide for Microsoft Teams Admins"
    url: "https://learn.microsoft.com/microsoftteams/accessibility-guide-admin"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 495454"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495454"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-enhanced-live-captions-settings-and-right-side-panel-view","meeting-policy","meeting-transcripts","microsoft-teams-profanity-filter-is-disabled-by-default-for-captions","teams-premium"]
controls:
  - governs: "Whether users can turn on live captions in meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Live captions"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -LiveCaptionsEnabledType Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Default is Not enabled, but users can enable (DisabledUserOverride). Off stops captions entirely; it does not change how captions behave."
  - governs: "Whether users can transcribe meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Per-organiser and per-user setting; On by default for new policies. Decides whether the live transcript exists, not how its panel opens."
  - governs: "Whether organisers can restrict participants from copying or forwarding chat, live captions and transcripts"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts"
      docs: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -CopyRestriction $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Default On. The cmdlet reference describes -CopyRestriction (default TRUE) in terms of meeting chat messages only. Not confirmed to govern the new caption copy default."
  - governs: "Admin setting for caption scrolling, transcript panel auto-open and the switch-to-captions banner"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for these behaviours at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-07-09T23:00:43"
changes:
  - date: "2026-12-03"
    note: "New briefing: scrollable live captions, caption copying disabled by default and the live transcript panel no longer opening automatically in Teams meetings."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "75ca36d67d325e73e7f9cfe4e3352426"
---

## What's changing

Microsoft is changing how live captions and the live transcript panel behave in Teams meetings on desktop and Mac. Microsoft Learn does not describe these changes yet, so what follows about their behaviour is the roadmap item's description.

The roadmap item states four changes. Live captions become scrollable, so users can look back over earlier conversation in a larger area. Copying captions is disabled by default, which Microsoft presents as protecting sensitive information. The live transcript panel won't open automatically when a feature that triggers transcription starts, such as recording. And when transcription is on, users who open the live transcript panel see a banner suggesting they switch to live captions.

The item is listed as **Rolling out**, with a target of July CY2025, for General Availability and Targeted Release, on Desktop and Mac. The record was last modified on 9 July 2025 and still shows Rolling out at the time of writing (December 2026). No Message center post was supplied with this item.

## Why it matters

Live captions are a per-user meeting policy setting, and Microsoft's admin page says they are off by default but users can turn them on, so any user under the default policy can meet this change. Teams doesn't save captions, so copying is one way caption text can leave a meeting. Disabling copying by default narrows that route without an admin doing anything.

The cost is borne by users who relied on copying or on the transcript panel opening by itself: note-takers, people using assistive tools, and people who are deaf or hard of hearing. Expect helpdesk questions such as "where did the transcript go when we started recording?" and "why can't I copy captions?". Microsoft has not said how the new copy default relates to the existing organiser option that restricts copying, so plan to answer those questions without promising a switch.

## Risk assessment

**Data exposure**
- Copying captions is disabled by default (roadmap item), which reduces the chance of caption text being pasted into other apps. Teams doesn't save captions, so copying is one way caption text can leave a meeting.
- Transcripts are unaffected as data: Microsoft's page says they are stored with meeting recordings in OneDrive and SharePoint, and the Transcription meeting policy still decides whether they are created.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: the features take no action on their own. The transcript panel now waits for the user rather than opening when recording starts.

**Change & support**
- Users who copied captions into notes or assistive tools lose that by default. The documented copy control is the organiser option **Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts**; whether it governs the new default is not stated.
- Users who watched the live transcript instead of captions will find the panel closed when recording starts, and a banner pointing them to live captions if they open it.
- Microsoft Learn documents no admin setting for caption scrolling, the transcript panel opening automatically or the banner at the time of writing (December 2026).

## Cost and licensing

- **Licence:** live captions and transcription are Teams meeting features. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description#feature-availability) lists Meetings as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education.
- **Related Premium features:** the [Plan for Teams meetings](https://learn.microsoft.com/microsoftteams/plan-meetings) page labels the organiser option to prevent copying or forwarding chat, captions and transcripts as Teams Premium, and labels live translated captions as Teams Premium. Microsoft has not said whether the new copy default depends on Teams Premium.
- **Indirect costs:** user communication, accessibility support and helpdesk time.
- **Not yet published:** a licence statement specific to these four changes.

## Scope

- **Users:** anyone who uses live captions or live transcription in Teams meetings. The **Live captions** meeting policy setting decides whether a user can turn captions on; its default is **Not enabled, but users can enable**.
- **Platforms:** Desktop and Mac, as the record lists them. The record does not list web, mobile or Teams Rooms.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft's accessibility guide for Teams admins states that live captions are available for meetings held in Commercial and GCC organisations, so the two sources differ for GCC High and DoD.
- **Rollout:** General Availability and Targeted Release, target July CY2025, status Rolling out.
- **Roles:** meeting policy settings are managed in the Teams admin center.

## Governance guidance

### Before rollout
- Tell users who rely on live captions, including people who are deaf or hard of hearing, that captions now scroll and that copying captions is disabled by default.
- Check which meeting policies have **Live captions** set to **Off**; users under those policies see none of the caption changes.
- Check which meeting policies have **Transcription** on, because the transcript panel and banner changes apply in meetings where transcription runs.
- Check the **Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts** setting in each meeting policy, so you know which organisers can prevent copying in their meeting options.

### At rollout
- Brief the helpdesk that the live transcript panel no longer opens when recording starts and that users can open it themselves.
- Point users who need caption text after the meeting to the meeting transcript, since Teams doesn't save captions.
- Ask a few Targeted Release users on desktop and Mac to report whether caption copying is blocked in all their meetings or only some.

### After rollout
- Track helpdesk tickets about copying captions and the transcript panel to judge whether accessibility users need further guidance.
- Watch Message center and the [Manage chat for sensitive Teams meetings](https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings) page for a setting that governs the new caption copy default.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can turn on live captions in meetings</strong><br><small>User</small><br><small class="controls__note">Default is Not enabled, but users can enable (DisabledUserOverride). Off stops captions entirely; it does not change how captions behave.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Live captions <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledType Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings</strong><br><small>User</small><br><small class="controls__note">Per-organiser and per-user setting; On by default for new policies. Decides whether the live transcript exists, not how its panel opens.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can restrict participants from copying or forwarding chat, live captions and transcripts</strong><br><small>User</small><br><small class="controls__note">Default On. The cmdlet reference describes -CopyRestriction (default TRUE) in terms of meeting chat messages only. Not confirmed to govern the new caption copy default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts <a href="https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -CopyRestriction $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin setting for caption scrolling, transcript panel auto-open and the switch-to-captions banner</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for these behaviours at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Live captions** and **Transcription** rows decide whether users meet the changed experience at all; neither changes how captions scroll or whether the transcript panel opens. The organiser copy option is the documented control over copying captions: Microsoft's page says the admin policy can allow or prevent organisers from using it but can't enforce its use, that meeting templates and sensitivity labels can require it, and that meetings with a sensitivity label that prevents copying chat content override the Teams admin policy. The same page says the option currently applies only to live captions, transcript and recap content inside Teams. Microsoft has not said whether the roadmap's copy-disabled-by-default behaviour is this option or something separate. See [Teams meeting policy](/concepts/meeting-policy/) and [Meeting transcripts](/concepts/meeting-transcripts/).

## Open questions

- Is "copying captions is disabled by default" the existing organiser option (**Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts**, `-CopyRestriction`), and can an admin or organiser let participants copy captions again? Watch the Manage chat for sensitive Teams meetings page.
- Does the new copy default apply to every meeting, or only where the organiser has Teams Premium, which Plan for Teams meetings names for the organiser copy option?
- Will the changes reach Teams on the web, mobile and Teams Rooms, which the record does not list?
- Are live captions, and so these changes, available in GCC High and DoD, given that the accessibility guide names Commercial and GCC only?
- When will rollout complete, given that the July CY2025 target has passed and the status is still Rolling out? Watch Message center.

<!-- rationale
risk: Low. The change reduces exposure: the roadmap item states that copying captions is disabled by default, and it describes no new data access, sharing or automation.
cost: Low. Live captions are part of Teams meetings, which the Teams service description lists in every Teams plan; the cost is user communication and helpdesk time.
impact: High. It changes default behaviour for everyone who uses live captions or live transcription in Teams meetings on desktop and Mac: captions can no longer be copied by default and the transcript panel stays closed.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: first paragraph / absence: Microsoft Learn does not describe these changes yet. | Found: Limit live captions scrollback (Compliance-safe mode): Live Captions in Microsoft Teams allow you to follow conversations in real time, making meetings more accessible and inclusive. | Fix: Replace 'Microsoft Learn does not describe these changes yet, so what follows about their behaviour is the roadmap item's description.' with 'The four changes below follow the roadmap item's description.' Learn's October 2025 release notes already describe caption scrollback; do not claim a blanket absence of Learn documentation. | Source: https://learn.microsoft.com/officeupdates/teams-admin#october-14,-2025
- [unsupported, blocker] controls[2].api; Governance controls table; Open questions / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -CopyRestriction $false is the automation for the row's chat, live-caption and transcript copying control. | Found: Searched: '"CopyRestriction" "captions"', '"CopyRestriction" "meeting"', '"CopyRestriction" "Organizer"'; read Set-CsTeamsMeetingPolicy -CopyRestriction and Manage chat for sensitive Teams meetings. The reference states meeting chat messages only, with no caption/transcript mapping. | Fix: Set controls[2].api to null and remove the -CopyRestriction identification in the first Open questions bullet. Replace the row note's cmdlet sentence with 'The PowerShell reference documents -CopyRestriction for meeting chat messages only; it does not establish automation for the caption and transcript control shown here.' The parameter exists, but its full row applicability is not documented at https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Why it matters; Scope / default: Live captions defaults to Not enabled, but users can enable, represented by DisabledUserOverride. | Found: Not enabled, but users can enable | DisabledUserOverride | This value is the default setting. Live captions are off by default, but users with this assigned policy can turn on live captions during meetings or events. | Fix: After the default description, add: 'Microsoft's Accessibility guide instead labels the meeting-policy option "Off, but organizers and co-organizers can turn them on".' Cite the already listed https://learn.microsoft.com/microsoftteams/accessibility-guide-admin; the two cited Microsoft pages use different labels and describe different actors. | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
-->
