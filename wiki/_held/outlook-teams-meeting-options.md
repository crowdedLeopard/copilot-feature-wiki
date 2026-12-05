---
title: "Outlook for Mac: Teams join details in the draft invite and a Meeting Options button before sending"
slug: "outlook-teams-meeting-options"
roadmapId: 575293
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Mac is planned to show the Teams join link and dial-in details while an invite is drafted, with a Meeting Options button to change meeting settings before sending. No new admin control; tell Mac users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn states the Teams Meeting button in Outlook for Mac appears when Outlook is build 16.24.414.0 or later and activated with a Microsoft 365 or Office 365 client subscription. A licence specific to the Meeting Options button is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","macos","teams","meeting-policy","meeting-controls"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Teams Meeting Options"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=575293"
    kind: "roadmap"
  - title: "Admin - Authentication requirements and functionality of the Teams Meeting add-in in Outlook"
    url: "https://learn.microsoft.com/microsoftteams/outlook-add-in-authentication-policy-requirements"
    kind: "learn"
  - title: "Manage who can start instant meetings and schedule meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    kind: "learn"
  - title: "IT Admins - Manage lobby options in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "docs"
videos: []
related: ["meeting-policy","outlook-new-scheduling-and-event-creation-experience","teams-premium"]
controls:
  - governs: "Whether users can schedule Teams meetings from Outlook, Mac included"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting scheduling > Outlook add-in"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowOutlookAddIn $False"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    note: "On by default. Turning it off removes Teams meetings from Outlook entirely and stops join links of existing meetings of that type working; not a switch for the button alone."
  - governs: "Default for who can bypass the lobby, shown in Meeting options"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting join & lobby > Who can bypass the lobby"
      docs: "https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AutoAdmittedUsers EveryoneInCompany"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Sets a default that organisers and co-organisers can change in Meeting options. Enforcing a value uses a meeting template or sensitivity label (Teams Premium licence required)."
  - governs: "Separate admin switch for the Meeting Options button in Outlook for Mac"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this button at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-20T23:00:34"
changes:
  - date: "2026-12-05"
    note: "New briefing: Teams join details in draft invites and a Meeting Options button in Outlook for Mac, with the meeting policy controls that set its defaults."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 39
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "3b8a3c8b51db2da020e95c4818f04904"
---

## What's changing

Microsoft plans to change how a Teams meeting is added to an event in Outlook for Mac. According to the roadmap item, the join link and dial-in details will appear in the invite while the organiser is still writing it, and a new **Meeting Options** button will let the organiser change the Teams meeting settings before sending.

This differs from what Microsoft Learn documents for Outlook for Mac at the time of writing (December 2026): the meeting coordinates (the Teams join link and dial-in numbers) are added to the invite after the user selects **Send**. Microsoft Learn does not describe the new behaviour yet, so what follows about it is the roadmap's description.

The roadmap item is **In development**, targeted for **November CY2026**, for General Availability on Mac in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed without a status change, so treat the date as a target.

## Why it matters

For service owners this is mostly a change of timing. Organisers already can change meeting options such as who bypasses the lobby; the Teams meeting policy only sets the defaults they start from. Putting a Meeting Options button in the draft makes it more likely that Mac organisers change those defaults before the invite goes out, so the lobby and presenter defaults you set in meeting policies matter as much as before, and settings you need to hold fixed need enforcement, not a default.

Microsoft has not stated whether the new behaviour arrives for all Mac users automatically or needs any action. No source says an admin switch is involved, so plan for Mac users to see a different invite-writing experience and brief the helpdesk, especially if your Mac guidance tells users the join link appears only after sending.

## Risk assessment

**Data exposure**
- No new data is reached. The join link and dial-in details are the same coordinates that today are added on send; the roadmap item moves when they appear in the draft.

**Security & identity**
- Lobby and admission defaults come from the organiser's Teams meeting policy (**Who can bypass the lobby**, default **People in my org and guests**), and organisers and co-organisers can change them in Meeting options. The new button makes that change easier from Outlook for Mac; where a value must not change, Microsoft documents enforcement through a meeting template or sensitivity label, which needs a Teams Premium licence.

**Autonomy & actions**
- No change: the feature acts only when an organiser adds a Teams meeting and chooses options.

**Change & support**
- Mac users who know the current behaviour (coordinates added after **Send**) may report the join link appearing in drafts as unexpected. Microsoft has not described what happens to a Teams meeting whose draft invite is discarded; confirm before telling users.

## Cost and licensing

**Licence.** The *Teams Meeting add-in in Outlook* page states the Teams Meeting button in Outlook for Mac appears when Outlook is running production build 16.24.414.0 or later and is activated with a Microsoft 365 or Office 365 client subscription. A licence requirement specific to the Meeting Options button is not yet published.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Helpdesk briefing and user communication for Mac users. Enforcing lobby settings that organisers cannot change through Meeting options uses a meeting template or sensitivity label, which the lobby options page says requires a Teams Premium licence.

## Scope

- **Users:** organisers who add a Teams meeting to an event in Outlook for Mac.
- **Platforms:** Mac, as the roadmap record lists. Other Outlook clients are not named.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Prerequisites:** Outlook for Mac build 16.24.414.0 or later activated with a Microsoft 365 or Office 365 client subscription (for the Teams Meeting button), and the **Outlook add-in** setting on in the user's Teams meeting policy, which is on by default.
- **Rollout:** release phase General Availability; rollout mechanics are not yet published.

## Governance guidance

### Before rollout
- Check the **Outlook add-in** setting in the Teams meeting policies assigned to Mac users (Teams admin center > Meetings > Meeting policies), since it decides whether they can add Teams meetings from Outlook at all.
- Review the **Who can bypass the lobby** default in those policies, because it is the value Mac organisers will see first when they open Meeting options.
- Identify meetings whose lobby settings must not change, and decide whether a meeting template or sensitivity label (Teams Premium) is needed to enforce them.
- Brief the helpdesk that Mac invites are planned to show join details before sending.

### At rollout
- Tell Mac users where the **Meeting Options** button is and that changes made there apply to that meeting only.
- Confirm with a test Mac account that the join link appears in the draft and that Meeting options opens with your policy defaults.

### After rollout
- Watch helpdesk tickets from Mac users about Teams invites and lobby behaviour.
- Recheck the Outlook add-in page on Microsoft Learn for updated Mac behaviour and any new setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can schedule Teams meetings from Outlook, Mac included</strong><br><small>User</small><br><small class="controls__note">On by default. Turning it off removes Teams meetings from Outlook entirely and stops join links of existing meetings of that type working; not a switch for the button alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Outlook add-in <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowOutlookAddIn $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default for who can bypass the lobby, shown in Meeting options</strong><br><small>User</small><br><small class="controls__note">Sets a default that organisers and co-organisers can change in Meeting options. Enforcing a value uses a meeting template or sensitivity label (Teams Premium licence required).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting join &amp; lobby › Who can bypass the lobby <a href="https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AutoAdmittedUsers EveryoneInCompany</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate admin switch for the Meeting Options button in Outlook for Mac</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this button at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The **Outlook add-in** setting is all or nothing: turning it off stops users on that policy scheduling Teams meetings from Outlook (Windows, Mac, web and mobile), and Microsoft states that join links and conference IDs of existing meetings of that type the user scheduled stop working. It is not a way to switch off only the Meeting Options button.
- Meeting policies apply per user. When a delegate sends a meeting for someone else, the policy of the person who granted the delegate permission applies.
- **Who can bypass the lobby** sets a default that organisers and co-organisers can change in Meeting options; Microsoft documents a meeting template or sensitivity label (Teams Premium licence required) to enforce a value. Changes can take up to 24 hours to take effect.

## Open questions

- Is the new draft behaviour on for all Outlook for Mac users when it ships, or tied to a channel or setting? Watch Message center and the Outlook add-in page on Microsoft Learn.
- When does the Teams meeting get created: when the organiser adds it to the draft, or on send, and what happens to it if the draft is discarded?
- Does the Meeting Options button show the same options and policy-enforced values as Meeting options in Teams, including settings locked by a meeting template or sensitivity label?
- With the November CY2026 target passed and the item still In development, what is the revised date?

<!-- rationale
risk: Low. Organisers can already change Teams meeting options; this moves the change earlier, and the defaults still come from the Teams meeting policy (for example Who can bypass the lobby).
cost: Low. The Teams Meeting button in Outlook for Mac needs Outlook activated with a Microsoft 365 or Office 365 client subscription; the only cost shown is helpdesk and communication time.
impact: Medium. Mac users who schedule Teams meetings from Outlook notice a changed invite-writing experience; Windows, web and mobile users are not named in the roadmap item.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / applicability: The Teams meeting policy only sets the defaults organisers start from. | Found: After any of the meeting policy settings are turned off, any user assigned to the policy can't start or schedule meetings of that type. | Fix: Replace 'the Teams meeting policy only sets the defaults they start from' with 'the Who can bypass the lobby policy setting supplies a default that organisers and co-organisers can change in Meeting options'. This narrows the statement to the documented default rather than claiming all meeting-policy controls are overridable. | Source: https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is reached by this change. | Found: Searched: 'Outlook Mac Teams meeting draft discarded join link data access meeting options before send' and 'Outlook Mac Teams Meeting Options Mac new button no new data automatic meeting creation'; read roadmap and add-in requirements. Neither states the change's data-access boundaries. | Fix: Remove 'No new data is reached.' Keep the roadmap-supported description of join details appearing earlier without presenting a data-access assurance.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts only when an organiser adds a Teams meeting and chooses options, with no change in autonomous actions. | Found: Searched: 'Outlook Mac Teams Meeting Options Mac new button no new data automatic meeting creation'; read roadmap and add-in requirements. The roadmap describes the visible trigger and button, not an exhaustive account of background actions or whether choosing options is required. | Fix: Replace 'No change: the feature acts only when an organiser adds a Teams meeting and chooses options.' with 'The roadmap describes join details appearing when a Teams meeting is added to an Outlook for Mac event, and a button for changing its settings before sending.'
- [contradicted, blocker] Governance guidance: Before rollout; At rollout / default: Mac organisers will initially see their meeting policy defaults when they open Meeting options. | Found: Default values, editability, and visibility of individual features depend on the tenant configuration, policies, sensitivity label, and meeting template. | Fix: Replace the Before rollout lobby bullet with 'Review the Who can bypass the lobby default in those policies; Microsoft documents it as a default organisers and co-organisers can change in Meeting options.' Replace the test-account bullet with 'Confirm with a test Mac account that the join link appears in the draft and record which settings Meeting options shows.' These remove the guarantee that the new button opens with policy values alone. | Source: https://learn.microsoft.com/azure/communication-services/concepts/interop/guest/teams-administration#meeting-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2]; summary; Why it matters / absence: No separate admin UI or API switch for the new Outlook for Mac Meeting Options button is documented. | Found: Searched: 'Outlook Mac Meeting Options button disable PowerShell Exchange Teams meeting policy'; opened add-in requirements and searched Set-CsTeamsMeetingPolicy; read preferences-outlook excerpts. Found whole-meeting controls and the distinct Set up pane, not a separate switch for this button. | Fix: Replace 'No new admin control; tell Mac users.' in the summary with 'No separate admin control for the button is documented at the time of writing (December 2026); tell Mac users.' Keep the narrower absence wording in controls[2].
- [supported, minor] Governance guidance: At rollout / behaviour: Meeting options changes customise the meeting rather than changing the assigned policy. | Found: Meeting options allow meeting organizer and coorganizers to customize the meeting experience before and during the meeting. Default values, editability, and visibility of individual features depend on the tenant configuration, policies, sensitivity label, and meeting template. | Fix: Add https://learn.microsoft.com/azure/communication-services/concepts/interop/guest/teams-administration#meeting-options to sources for the general statement about meeting-level options. | Source: https://learn.microsoft.com/azure/communication-services/concepts/interop/guest/teams-administration#meeting-options
-->
