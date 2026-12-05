---
kind: "concept"
title: "Live captions in Teams: who can turn on real-time captions, and what an admin can control"
slug: "live-captions"
summary: "Live captions are real-time, automatically generated subtitles in Teams meetings, events and calls. Administrators use meeting and calling policies to decide who can turn them on, and organiser settings to limit copying."
created: "2026-12-05"
updated: "2026-12-05"
version: 1
tags: ["live-captions","teams","accessibility","meeting-policy","calling-policy","teams-premium","translation","teams-events","privacy"]
covers: []
sources:
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Configure call recording, transcription, and captions in Teams"
    url: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    kind: "learn"
  - title: "Manage chat for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
related: ["meeting-policy","meeting-transcripts","teams-premium","interpreter-agent","microsoft-teams-profanity-filter-is-disabled-by-default-for-captions","microsoft-teams-usability-and-privacy-improvements-for-live-captions-and-live-transcript-i"]
controls:
  - governs: "Whether users can turn on live captions in meetings and events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > select a policy > Live captions"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -LiveCaptionsEnabledType Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Values: DisabledUserOverride (default, users can turn captions on) or Disabled. Also gates live translated captions."
  - governs: "Whether users can turn on real-time captions in Teams calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > select a policy > Real-time captions in Teams calls"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -LiveCaptionsEnabledTypeForCalling Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "On by default. DisabledUserOverride lets users turn captions on."
  - governs: "Whether organisers can restrict participants from copying or forwarding live captions, transcripts and meeting chat"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > select a policy > Content sharing > Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts"
      docs: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    api: null
    note: "Per-organiser setting, On by default. A sensitivity label that prevents copying overrides the policy."
  - governs: "Whether profanity is filtered in a user's live captions"
    scope: "user"
    ui: null
    api: null
    note: "A user preference in Teams settings; no admin control is documented."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-05"
    note: "New concept page explaining Teams live captions, the meeting and calling policy settings that govern them, and the copy restriction."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 42
  unconfirmed: 0
  contradicted: 6
  attempts: 1
  hash: "4c54461e90c884fe672e59d5ca310272"
---

## What it is

Live captions are subtitles that Teams generates from speech while a meeting, event or call is happening. Teams detects what was said and shows it as text with speaker attribution, and Microsoft states that Teams doesn't save captions.

That last point separates captions from transcription. A transcript is a written record kept with the meeting recording; captions are on screen only, for the person who turns them on. Transcripts are explained on [Meeting transcripts](/concepts/meeting-transcripts/).

### How it is switched on

Captions are off until a participant turns them on. Whether the **Turn on live captions** option is offered depends on a per-user policy: the meeting policy for meetings and events, and the calling policy for calls.

| Where | Policy | Setting | Values |
| --- | --- | --- | --- |
| Meetings and events | Meeting policy | Live captions | Not enabled, but users can enable (default); Off |
| Calls | Calling policy | Real-time captions in Teams calls | On (default); Off |

### Variants built on captions

- **Live translated captions** show captions in a language the attendee chooses. They need the organiser to hold Teams Premium, and they follow the meeting policy's **Live captions** setting.
- **CART captions** are human-generated captions that organisers can set up; Microsoft's end-user article covers them.
- **Profanity filter** is a user preference in caption settings, not an admin policy.

The policies themselves are explained on [Teams meeting policy](/concepts/meeting-policy/).

## Why it matters

Captions are an accessibility feature that affects what every participant sees on screen. The policy decides only whether a user may turn captions on: with the meeting policy at its default, captions are off at the start of a meeting but any user with that policy can switch them on, and the calling policy setting is on by default. Turning the policy to Off removes captions and translated captions for those users, which can leave deaf and hard of hearing colleagues without a tool they rely on.

Because captions aren't saved, they are not a record. An organisation that needs a written record of a meeting has to manage transcription, which is a separate setting. Copying caption text out of a meeting is governed by a different control, the organiser's copy restriction.

## Cost and licensing

Live translated captions need the meeting or event organiser to have a Teams Premium licence; attendees then use them. For events optimised for large audiences, such as town halls, organisers can preselect up to ten languages for attendees without Teams Premium. For captions in the spoken language, a separate licence or charge is not documented. What Teams Premium includes is explained on [Teams Premium](/concepts/teams-premium/).

## Risks and limits

- **Turning captions off also turns off translated captions.** Microsoft states that setting **Live captions** to **Off** turns off live translated captions, so a policy meant to block one blocks both.
- **Meetings and calls are separate policies.** Captions in calls have their own setting in the calling policy, so turning captions off in the meeting policy does not by itself settle captions in calls.
- **Captions are not kept.** Anything said is not retained through captions; if a recording has no transcript, captions can't be turned on when the recording is played back in Stream.
- **The profanity filter is the user's choice.** Microsoft changed the default for the caption profanity filter from On to Off for users who never set a preference, across meetings, calls, events and Teams Rooms. Users can change it in settings at any time, and an admin setting for it is not documented.
- **The copy restriction has limits.** The organiser's option to prevent copying applies to live captions, transcript and recap content inside Teams, and does not apply to the chat available to everyone in an event optimised for a large audience.
- **A sensitivity label wins.** A meeting with a sensitivity label that prevents copying chat content overrides the Teams admin policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can turn on live captions in meetings and events</strong><br><small>User</small><br><small class="controls__note">Values: DisabledUserOverride (default, users can turn captions on) or Disabled. Also gates live translated captions.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › select a policy › Live captions <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledType Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can turn on real-time captions in Teams calls</strong><br><small>User</small><br><small class="controls__note">On by default. DisabledUserOverride lets users turn captions on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › select a policy › Real-time captions in Teams calls <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledTypeForCalling Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can restrict participants from copying or forwarding live captions, transcripts and meeting chat</strong><br><small>User</small><br><small class="controls__note">Per-organiser setting, On by default. A sensitivity label that prevents copying overrides the policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › select a policy › Content sharing › Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts <a href="https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether profanity is filtered in a user's live captions</strong><br><small>User</small><br><small class="controls__note">A user preference in Teams settings; no admin control is documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All three policy controls are per-user and are assigned to users or groups, or applied through the Global policy to users with no other assignment. The meeting policy's **Live captions** value also gates live translated captions, which have no switch of their own. The copy restriction is per organiser and is **On** by default; when a policy turns it off, organisers do not see the option in their meeting options or template, and it can also be enforced through a meeting template or sensitivity label. Speech translation by the Interpreter agent is a separate mechanism; see [Interpreter agent](/concepts/interpreter-agent/).

## What to check

- Review the **Live captions** value in each meeting policy, including the Global policy, and decide whether any policy should be **Off**.
- Check **Real-time captions in Teams calls** in each calling policy so that captions in calls match the meeting decision.
- Confirm which organisers hold Teams Premium if attendees expect translated captions.
- Decide whether organisers should keep the option to restrict copying of live captions and transcripts.
- Tell users that the caption profanity filter is a personal setting they control.

## Open questions

- Does the meeting policy parameter `-FilterProfanityInTranscript` have any effect on live captions, or only on transcripts?
- Which PowerShell parameter, if any, sets the organiser copy restriction for live captions?
- Is there an admin control for the caption profanity filter, or will it stay a user preference?
- Do the meeting policy's live caption settings govern captions on Teams Rooms devices?

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; Open questions: copy restriction PowerShell / absence: Microsoft has not documented automation for the organiser copy restriction. | Found: ### -CopyRestriction This parameter enables a setting that controls a meeting option which allows users to disable right-click or Ctrl+C to copy, Copy link, Forward message, and Share to Outlook for meeting chat messages. | Fix: Set controls[2].api to powershell, call 'Set-CsTeamsMeetingPolicy -Identity <policy name> -CopyRestriction $false', docs 'https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy'. This disables the organiser's option; it does not enforce prevention of copying. Remove the open question asking which parameter sets it. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
- [contradicted, blocker] controls[2].governs; summary; Governance controls; Cost and licensing / applicability: Organisers can use the copy restriction for captions and transcripts without a stated licensing qualification. | Found: | Turn off copying/forwarding of live captions, transcript, recap |  | ![](https://learn.microsoft.com/en-us/office/media/icons/success-teams.png) | | Fix: Add 'The organiser copy restriction for live captions, transcripts and recap content requires Teams Premium' to Cost and licensing and the copy-control note. Add 'Meeting options in sensitivity labels and custom meeting templates require Teams Premium', as stated at https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings. Cite the Teams Premium licensing comparison page. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams#how-does-teams-premium-compare-to-teams
- [contradicted, blocker] Open questions: FilterProfanityInTranscript / absence: Microsoft has not clarified whether the transcript profanity policy affects live captions. | Found: If the meeting organizer is assigned a policy that turns it off, profane words appear unmasked in both transcripts. Live captions continue to follow each participant’s profanity setting. | Fix: Remove the open question about whether -FilterProfanityInTranscript affects captions: the November 4 release note states that captions continue to follow each participant's preference. If discussing release status of this transcript policy, report that the cmdlet reference still says the feature has not been fully released rather than silently resolving that documentation discrepancy. | Source: https://learn.microsoft.com/officeupdates/teams-admin#november-04,-2026
- [contradicted, blocker] Open questions: Teams Rooms meeting policy / absence: Whether meeting-policy caption settings govern Teams Rooms devices is undocumented. | Found: To configure calling and meeting policies in the Teams admin center, see Enable call captions and Manage live captions. | Fix: Remove the open question asking whether live-caption meeting policies govern Teams Rooms: the Teams Rooms release notes explicitly direct admins to the same calling and meeting caption policies. Do not imply that these policies are the only Rooms caption controls. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note#teams-rooms-on-windows-feature-introduction-and-issue-resolution
- [contradicted, blocker] controls[3].ui and api; controls[3].note; What it is; Risks and limits; Open questions / absence: No administrator control for live-caption profanity filtering is documented. | Found: | Filter Profane words in captions and transcripts | Toggle | Enabled by default. | When captions are on, use of profane words are redacted. | | Fix: Narrow controls[3].governs to 'Whether profanity is filtered in an individual user's live captions (excluding Teams Rooms)' and its note to 'A personal Teams preference; Teams Rooms have separate administrator settings'. Replace the blanket prose absence with 'Individual participants control their caption profanity preference; Teams Rooms on Windows also have an administrator setting, Filter Profane words in captions and transcripts, in the Teams Rooms Pro Management portal'. Remove the blanket open question about an admin control. The documented Rooms route is Rooms > device > Settings > Meetings > Filter Profane words in captions and transcripts, combining https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings with https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings; no additional control row is required by this fix. | Source: https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings
- [contradicted, blocker] What it is: How it is switched on; Why it matters / default: Captions are always off at the start until a participant enables them. | Found: | Show Captions | Toggle | Disabled by default. | When enabled, captions will be displayed. | | Fix: Replace 'Captions are off until a participant turns them on' with 'The default meeting policy allows users to turn on live captions, which are off by default; Teams Rooms on Windows can also be configured by an administrator to display captions'. In Why it matters, replace 'captions are off at the start of a meeting' with 'captions are off by default'. Cite https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings for the Rooms qualification. | Source: https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=WindowsSettings
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: The meeting caption control is in Teams admin center > Meetings > Meeting policies > select a policy > Live captions. | Found: In the left navigation of the Teams admin center, go to Meetings > Meeting policies. Select the policy that you want to edit or create a new one. From the drop-down for Live captions, select Not enabled, but users can enable(default value) or Off. | Fix: Use 'Meetings > Meeting policies > select a policy > Recording & transcription > Live captions'. Note that https://learn.microsoft.com/microsoftteams/accessibility-guide-admin calls the allowed value 'Off, but organizers and co-organizers can turn them on', whereas the cited captions article calls it 'Not enabled, but users can enable'; retain the cited article's behaviour rather than silently treating the other label as a different policy. | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
- [supported, minor] Governance controls: Interpreter agent; sources / behaviour: Interpreter agent speech translation is a different mechanism from caption translation. | Found: Interpreter performs real-time speech-to-speech (STS) translation using Azure Cognitive Services, supporting multi-speaker, mixed-language conversations in Teams meetings. | Fix: Add the uncited Microsoft pages supporting the verified claims: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams, https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy, https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy and https://learn.microsoft.com/microsoftteams/accessibility-guide-admin. The copy-licensing correction additionally needs https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams; a Rooms clarification needs https://learn.microsoft.com/microsoftteams/rooms/device-settings-available and https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams#data,-security,-and-privacy
-->
