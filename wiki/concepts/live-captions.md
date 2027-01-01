---
kind: "concept"
title: "Live captions in Teams: who can turn on real-time captions, and what an admin can control"
slug: "live-captions"
summary: "Live captions are real-time, automatically generated subtitles in Teams meetings, events and calls. Administrators use meeting and calling policies to decide who can turn them on, and organiser settings (Teams Premium) to limit copying."
created: "2026-12-05"
updated: "2026-12-05"
version: 3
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
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Accessibility guide for Microsoft Teams Admins"
    url: "https://learn.microsoft.com/microsoftteams/accessibility-guide-admin"
    kind: "learn"
  - title: "Assign policies to users and groups"
    url: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    kind: "learn"
  - title: "Enable closed captions for Teams interop"
    url: "https://learn.microsoft.com/azure/communication-services/how-tos/calling-sdk/closed-captions-teams-interop-how-to"
    kind: "learn"
related: ["meeting-policy","meeting-transcripts","teams-premium","interpreter-agent","microsoft-teams-profanity-filter-is-disabled-by-default-for-captions","microsoft-teams-usability-and-privacy-improvements-for-live-captions-and-live-transcript-i"]
controls:
  - governs: "Whether users can turn on live captions in meetings and events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > select a policy > Recording & transcription > Live captions"
      docs: "https://learn.microsoft.com/microsoftteams/accessibility-guide-admin"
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
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -CopyRestriction $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Teams Premium. Per-organiser, On by default. $false removes the organiser's option; the policy can't enforce its use. A sensitivity label that prevents copying overrides the policy."
  - governs: "Whether profanity is filtered in an individual user's live captions (excluding Teams Rooms)"
    scope: "user"
    ui: null
    api: null
    note: "A personal Teams preference; Teams Rooms have separate administrator settings."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-05"
    note: "New concept page explaining Teams live captions, the meeting and calling policy settings that govern them, and the copy restriction."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: the copy restriction now shows its PowerShell parameter and Teams Premium requirement; caption defaults and the profanity filter now note Teams Rooms administrator settings; resolved open questions removed."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: sensitivity labels for meetings now note the Microsoft 365 E5, E5 Compliance, F5 Compliance or F5 Security + Compliance requirement; the captions path names the Recording & transcription section; translated-caption licence check and Teams Rooms profanity default discrepancy noted."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 62
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5f5eeb13257aff4b96fcec1777cf7eba"
---

## What it is

Live captions are subtitles that Teams generates from speech while a meeting, event or call is happening. Teams detects what was said and shows it as text with speaker attribution, and Microsoft states that Teams doesn't save captions.

That last point separates captions from transcription. A transcript is a written record kept with the meeting recording; captions are on screen only, for the person who turns them on. Transcripts are explained on [Meeting transcripts](/concepts/meeting-transcripts/).

### How it is switched on

The default meeting policy allows users to turn on live captions, which are off by default; Teams Rooms on Windows can also be configured by an administrator to display captions. Whether the **Turn on live captions** option is offered depends on a per-user policy: the meeting policy for meetings and events, and the calling policy for calls.

| Where | Policy | Setting | Values |
| --- | --- | --- | --- |
| Meetings and events | Meeting policy | Live captions | Not enabled, but users can enable (default); Off |
| Calls | Calling policy | Real-time captions in Teams calls | On (default); Off |

### Variants built on captions

- **Live translated captions** show captions in a language the attendee chooses. They need the organiser to hold Teams Premium, and they follow the meeting policy's **Live captions** setting. Microsoft's Teams interoperability documentation also says that, for users with Microsoft 365 identities, the licence check uses their own account when the organiser does not have Teams Premium.
- **CART captions** are human-generated captions that organisers can set up; Microsoft's end-user article covers them.
- **Profanity filter:** individual participants control their caption profanity preference; Teams Rooms on Windows also have an administrator setting, **Filter Profane words in captions and transcripts**.

The policies themselves are explained on [Teams meeting policy](/concepts/meeting-policy/).

## Why it matters

Captions are an accessibility feature that affects what every participant sees on screen. The policy decides only whether a user may turn captions on: with the meeting policy at its default, captions are off by default but any user with that policy can switch them on, and the calling policy setting is on by default. Turning the policy to Off removes captions and translated captions for those users, which can leave deaf and hard of hearing colleagues without a tool they rely on.

Because captions aren't saved, they are not a record. An organisation that needs a written record of a meeting has to manage transcription, which is a separate setting. Copying caption text out of a meeting is governed by a different control, the organiser's copy restriction.

## Cost and licensing

Live translated captions need the meeting or event organiser to have a Teams Premium licence; attendees then use them. For events optimised for large audiences, such as town halls, organisers can preselect up to ten languages for attendees without Teams Premium. For captions in the spoken language, a separate licence or charge is not documented. The organiser copy restriction for live captions, transcripts and recap content requires Teams Premium, and meeting options in sensitivity labels and custom meeting templates require Teams Premium. Applying Microsoft Purview Information Protection sensitivity labels to meetings also requires a Microsoft 365 E5, E5 Compliance, F5 Compliance, or F5 Security + Compliance subscription. What Teams Premium includes is explained on [Teams Premium](/concepts/teams-premium/).

## Risks and limits

- **Turning captions off also turns off translated captions.** Microsoft states that setting **Live captions** to **Off** turns off live translated captions, so a policy meant to block one blocks both.
- **Meetings and calls are separate policies.** Captions in calls have their own setting in the calling policy, so turning captions off in the meeting policy does not by itself settle captions in calls.
- **Captions are not kept.** Anything said is not retained through captions; if a recording has no transcript, captions can't be turned on when the recording is played back in Stream.
- **The profanity filter is the user's choice.** Microsoft changed the default for the caption profanity filter from On to Off for users who never set a preference, across meetings, calls, events and Teams Rooms. Users can change it in settings at any time. Individual participants control their caption profanity preference; Teams Rooms on Windows also have an administrator setting, **Filter Profane words in captions and transcripts**. Microsoft's Teams Rooms device-settings page still lists **Filter Profane words in captions and transcripts** as enabled by default, although the Teams admin release notes announce an Off default across Teams Rooms as well.
- **The copy restriction has limits.** The organiser's option to prevent copying applies to live captions, transcript and recap content inside Teams, and does not apply to the chat available to everyone in an event optimised for a large audience.
- **A sensitivity label wins.** A meeting with a sensitivity label that prevents copying chat content overrides the Teams admin policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can turn on live captions in meetings and events</strong><br><small>User</small><br><small class="controls__note">Values: DisabledUserOverride (default, users can turn captions on) or Disabled. Also gates live translated captions.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › select a policy › Recording &amp; transcription › Live captions <a href="https://learn.microsoft.com/microsoftteams/accessibility-guide-admin" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledType Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can turn on real-time captions in Teams calls</strong><br><small>User</small><br><small class="controls__note">On by default. DisabledUserOverride lets users turn captions on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › select a policy › Real-time captions in Teams calls <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledTypeForCalling Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can restrict participants from copying or forwarding live captions, transcripts and meeting chat</strong><br><small>User</small><br><small class="controls__note">Teams Premium. Per-organiser, On by default. $false removes the organiser's option; the policy can't enforce its use. A sensitivity label that prevents copying overrides the policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › select a policy › Content sharing › Organizer can restrict participants from copying or forwarding meeting chat messages, live captions, and transcripts <a href="https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -CopyRestriction $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether profanity is filtered in an individual user's live captions (excluding Teams Rooms)</strong><br><small>User</small><br><small class="controls__note">A personal Teams preference; Teams Rooms have separate administrator settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All three policy controls are per-user and are assigned to users or groups, or applied through the Global policy to users with no other assignment. The meeting policy's **Live captions** value also gates live translated captions, which have no switch of their own. The copy restriction is per organiser and is **On** by default; when a policy turns it off, organisers do not see the option in their meeting options or template, and it can also be enforced through a meeting template or sensitivity label, both of which require Teams Premium; sensitivity labels for meetings also require a Microsoft 365 E5, E5 Compliance, F5 Compliance, or F5 Security + Compliance subscription. Speech translation by the Interpreter agent is a separate mechanism; see [Interpreter agent](/concepts/interpreter-agent/).

## What to check

- Review the **Live captions** value in each meeting policy, including the Global policy, and decide whether any policy should be **Off**.
- Check **Real-time captions in Teams calls** in each calling policy so that captions in calls match the meeting decision.
- Confirm which organisers hold Teams Premium if attendees expect translated captions.
- Decide whether organisers should keep the option to restrict copying of live captions and transcripts.
- Tell users that the caption profanity filter is a personal setting they control.

## Open questions

- Microsoft's captions article labels the default **Live captions** value "Not enabled, but users can enable", while its accessibility guide gives "Off, but organizers and co-organizers can turn them on". Does the default let every user with the policy turn captions on, or only organisers and co-organisers?

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Variants built on captions; Cost and licensing; What to check / Teams Premium / licensing: The meeting or event organiser must have Teams Premium for attendees to use live translated captions. | Found: The meeting or event organizer must have a Teams Premium license for attendees to use live translated captions. | Fix: Attribute the organiser requirement to the Learn captions article. Add: 'Microsoft's end-user captions guide also lists Microsoft Copilot as an eligible organiser licence, and says individually licensed Teams Premium or Microsoft 365 Copilot participants can use translated captions without an eligible organiser licence.' Cite https://support.microsoft.com/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260. | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
- [supported, minor] Cost and licensing / large-audience events / licensing: For large-audience events such as town halls, organisers can preselect up to ten languages for attendees without Teams Premium. | Found: For events optimized for large audiences, such as town halls, organizers can preselect up to ten languages for attendees to use during the event without Teams Premium. | Fix: Attribute the ten-language statement to the Learn captions article. Add: 'Microsoft's end-user captions guide instead says town hall and live event organisers can select six languages, or ten with Premium.' Cite https://support.microsoft.com/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260. | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
- [supported, minor] Risks and limits / The profanity filter is the user's choice / default: Microsoft announced changing the default caption profanity filter from On to Off across meetings, calls, events and Teams Rooms. | Found: We are updating the default profanity filter setting for live captions from On to Off across Teams meetings, calls, events, and Microsoft Teams Rooms (MTR) devices | Fix: Keep the attribution to the release notes. Add: 'Microsoft's end-user captions guide still says obscenities are obscured by asterisks, whereas the release notes describe an Off default and a user-configurable preference.' Cite https://support.microsoft.com/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260. | Source: https://learn.microsoft.com/officeupdates/teams-admin
- [supported, minor] Governance controls / Interpreter agent; sources / behaviour: Interpreter agent speech translation is a separate mechanism from translated text captions. | Found: Interpreter performs real-time speech-to-speech (STS) translation using Azure Cognitive Services, supporting multi-speaker, mixed-language conversations in Teams meetings. | Fix: Add these Microsoft pages relied on but missing from sources: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams; https://support.microsoft.com/office/use-cart-captions-in-a-microsoft-teams-meeting-human-generated-captions-2dd889e8-32a8-4582-98b8-6c96cf14eb47; https://support.microsoft.com/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260; https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
-->
