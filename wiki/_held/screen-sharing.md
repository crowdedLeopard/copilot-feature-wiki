---
kind: "concept"
title: "Screen sharing in Teams meetings: who can share what, and who can take control?"
slug: "screen-sharing"
summary: "Screen sharing lets a Teams meeting participant show their whole desktop or one app window. Per-user meeting policy settings decide what each user may share, who presents by default, who can be handed control, and whether Teams Premium checks shared screens for sensitive data."
created: "2026-12-04"
updated: "2026-12-04"
version: 1
tags: ["screen-sharing","teams","meeting-policy","teams-premium","sensitivity-labels","external-access","whiteboard","powershell","information-protection"]
covers: []
sources:
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Manage who can present and request control in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Manage whether meetings in your organization can detect sensitive content during screen sharing"
    url: "https://learn.microsoft.com/microsoftteams/detect-sensitive-content"
    kind: "learn"
  - title: "Use Teams meeting templates, sensitivity labels, and admin policies together for sensitive meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-templates-sensitivity-labels-policies"
    kind: "learn"
  - title: "Supported Microsoft Teams resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-teams-resources"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
related: ["meeting-policy","teams-premium","intelligent-recap","sensitivity-labels","external-access","microsoft-teams-annotations-on-teams-single-window-sharing-on-windows-os","m365-copilot-intelligent-meeting-recap-can-summarize-content-shared-on-screen"]
controls:
  - governs: "What a user can share: entire screen, a single application, or nothing"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode <EntireScreen | SingleApplication | Disabled>"
      docs: "https://learn.microsoft.com/graph/utcm-teams-resources"
    note: "Per-user. Single application acts as Not enabled for users on Teams in a web browser."
  - governs: "Default for who can present, shown to organisers in Meeting options"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Who can present"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -DesignatedPresenterRoleMode <OrganizerOnlyUserOverride | EveryoneInCompanyUserOverride | EveryoneUserOverride>"
      docs: "https://learn.microsoft.com/graph/utcm-teams-resources"
    note: "Default is Everyone. Organisers can change it unless a sensitivity label enforces a value."
  - governs: "Whether users can give, be given or request control of a shared desktop or window"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Participants can give or request control"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowParticipantGiveRequestControl $False"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    note: "On by default."
  - governs: "Whether external participants can give, be given or request control in meetings the user organises"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > External participants can give or request control"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowExternalParticipantGiveRequestControl $False"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    note: "Off by default. For external access users, both organisations must set it On."
  - governs: "Whether users can use annotations over a shared screen"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Collaborative annotations"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowCollaborativeAnnotations $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    note: "Whiteboard must be enabled first."
  - governs: "Whether a user can share Whiteboard in meetings, which annotations depend on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Whiteboard"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowWhiteboard $false"
      docs: "https://learn.microsoft.com/graph/utcm-teams-resources"
    note: "External participants inherit the organiser's policy. The Whiteboard app itself is switched on or off organisation-wide."
  - governs: "Whether meetings detect sensitive content such as card and account numbers during screen sharing"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > policy > Content Protection > Detect sensitive content during screen sharing"
      docs: "https://learn.microsoft.com/microsoftteams/detect-sensitive-content"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -DetectSensitiveContentDuringScreenSharing $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Teams Premium for organisers. On by default in the admin centre. Labels, templates and organisers can also set it."
confidence: "medium"
dependents: 6
changes:
  - date: "2026-12-04"
    note: "New concept page: how Teams meeting policies govern screen sharing, presenting, give control, annotations and sensitive content detection."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 3 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 57
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "09dfb3fee6a0c72376e4e872057facd1"
---

## What it is

Screen sharing is how a person in a Teams meeting shows other participants what is on their own screen: the whole desktop, or a single application window. Microsoft groups it with PowerPoint Live, Whiteboard and shared notes as **content sharing**, which it describes as the settings that "control how users present a screen or app during a chat, meeting, or event".

The controls live in the [Teams meeting policy](/concepts/meeting-policy/), the named set of settings each user is assigned. Most are **per-user**: they follow the person sharing, not the meeting. A few apply to meetings that a user organises.

| Layer | What it decides |
|---|---|
| Screen sharing mode | Whether the user can share the entire screen, a single application, or nothing |
| Who can present | The default presenter setting organisers see in Meeting options; organisers can change it |
| Give or request control | Whether a shared desktop or window can be handed to another participant, and to external participants |
| Collaborative annotations | Whether participants can draw over a shared screen; needs Whiteboard |
| Detect sensitive content during screen sharing | Teams Premium: warns presenter and organiser when card or account numbers appear on a shared screen |

Organisers add a further layer through Meeting options, such as **Manage what attendees see**, which makes organisers bring shared content on screen before attendees see it. Microsoft lists that option as set by organisers or templates, not by admin policy.

## Why it matters

Screen sharing is the point where whatever is open on a presenter's machine reaches every participant. Microsoft notes that sharing the entire screen "can increase the chances of accidentally sharing inappropriate information such as an email or open document", and suggests limiting users or departments who present sensitive information to a single application. Give-control settings decide whether someone else, including a guest or anonymous participant, can operate the presenter's desktop.

The defaults lean open: **Who can present** defaults to Everyone, and **Participants can give or request control** is On by default, while **External participants can give or request control** is Off by default. What is shared on screen also feeds other features: intelligent recap shows timeline markers for when screens were shared (see [intelligent recap](/concepts/intelligent-recap/) and [the briefing on recap using on-screen content](/features/m365-copilot-intelligent-meeting-recap-can-summarize-content-shared-on-screen/)).

## Cost and licensing

Microsoft does not document a separate licence or meter for screen sharing itself; the core settings are part of the meeting policy.

- **Detect sensitive content during screen sharing** works for organisers with a **Teams Premium** licence.
- Meeting settings in **sensitivity labels** and **custom meeting templates** require Teams Premium. See [Teams Premium](/concepts/teams-premium/).

## Risks and limits

- **Single application in a browser blocks sharing.** A user on Teams for the web assigned Single application gets the behaviour of Not enabled, so restricting to one app can stop web users sharing at all.
- **Who can present is a default, not a rule.** The policy sets the default for new meetings; organisers can override it unless a sensitivity label enforces a value.
- **Screen sharing mode is admin policy only.** It cannot be set by a sensitivity label, template or organiser, so it cannot be tightened for one sensitive meeting without changing the user's policy.
- **External control needs both sides.** For external access users to give control to other external participants, both organisations' admins must set the policy On.
- **Annotations depend on Whiteboard.** If Whiteboard or Collaborative annotations is off, users have no annotations. The Whiteboard app switch applies to the whole organisation, not only Teams.
- **Sensitive content detection is narrow.** It recognises a fixed list of card, bank, passport, tax and identity number types in English, and end-to-end encryption is not available in meetings where it is on. It notifies the presenter and organiser and offers the presenter a **Stop sharing** button.
- **Large events.** In events optimised for large audiences, only presenters, organisers and co-organisers can share screens. Give or request control is available only in events with up to 1,000 attendees.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>What a user can share: entire screen, a single application, or nothing</strong><br><small>User</small><br><small class="controls__note">Per-user. Single application acts as Not enabled for users on Teams in a web browser.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode &lt;EntireScreen | SingleApplication | Disabled&gt;</code> <a href="https://learn.microsoft.com/graph/utcm-teams-resources" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default for who can present, shown to organisers in Meeting options</strong><br><small>User</small><br><small class="controls__note">Default is Everyone. Organisers can change it unless a sensitivity label enforces a value.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Who can present <a href="https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -DesignatedPresenterRoleMode &lt;OrganizerOnlyUserOverride | EveryoneInCompanyUserOverride | EveryoneUserOverride&gt;</code> <a href="https://learn.microsoft.com/graph/utcm-teams-resources" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can give, be given or request control of a shared desktop or window</strong><br><small>User</small><br><small class="controls__note">On by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Participants can give or request control <a href="https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowParticipantGiveRequestControl $False</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether external participants can give, be given or request control in meetings the user organises</strong><br><small>User</small><br><small class="controls__note">Off by default. For external access users, both organisations must set it On.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › External participants can give or request control <a href="https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowExternalParticipantGiveRequestControl $False</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use annotations over a shared screen</strong><br><small>User</small><br><small class="controls__note">Whiteboard must be enabled first.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Collaborative annotations <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowCollaborativeAnnotations $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user can share Whiteboard in meetings, which annotations depend on</strong><br><small>User</small><br><small class="controls__note">External participants inherit the organiser's policy. The Whiteboard app itself is switched on or off organisation-wide.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Whiteboard <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowWhiteboard $false</code> <a href="https://learn.microsoft.com/graph/utcm-teams-resources" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether meetings detect sensitive content such as card and account numbers during screen sharing</strong><br><small>User</small><br><small class="controls__note">Teams Premium for organisers. On by default in the admin centre. Labels, templates and organisers can also set it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › policy › Content Protection › Detect sensitive content during screen sharing <a href="https://learn.microsoft.com/microsoftteams/detect-sensitive-content" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -DetectSensitiveContentDuringScreenSharing $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All rows are settings in a Teams meeting policy, assigned to users or groups as the [meeting policy page](/concepts/meeting-policy/) explains, together with the admin roles needed to edit it.

- Microsoft's articles place **Who can present** in different sections: the presenter article lists it under Content sharing, the sensitive-meetings article under Meeting join & lobby.
- **External participants can give or request control** applies to meetings that organisers with the policy create; it does not govern what external participants do in other organisations' meetings.
- A sensitivity label can enforce sensitive content detection even where the organiser's admin policy is Off.

## What to check

- Review **Screen sharing mode** in the Global policy and in any policy for people who present sensitive information.
- Confirm whether users who set Single application rely on Teams for the web.
- Decide whether the **Who can present** default of Everyone suits your organisation.
- Check both **give or request control** settings, especially the external one.
- Confirm **Collaborative annotations** and **Whiteboard** match each other in each policy.
- If you have Teams Premium, check **Detect sensitive content during screen sharing** in each organiser's policy.

## Open questions

- What is the default value of **Screen sharing mode** in the Global policy? Microsoft's content-sharing article does not state it.
- The Set-CsTeamsMeetingPolicy reference lists an **AllowScreenContentDigitization** parameter; does it decide whether AI features such as recap read on-screen content?
- Is there an admin setting for pausing a screen share or for the new sharing panel?

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].api / command: The linked Graph reference documents Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode <EntireScreen | SingleApplication | Disabled>. | Found: Searched: Set-CsTeamsMeetingPolicy throughout /graph/utcm-teams-resources: absent. Read its meetingPolicy properties and /powershell/module/microsoftteams/set-csteamsmeetingpolicy: the cmdlet, parameter and three values are valid, but the linked page does not document the call. | Fix: Keep the call unchanged and replace controls[0].api.docs with https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy; update the rendered table link to match.
- [unsupported, blocker] controls[1].api / command: The linked Graph reference documents Set-CsTeamsMeetingPolicy with DesignatedPresenterRoleMode and the three printed UserOverride values. | Found: Searched: Set-CsTeamsMeetingPolicy throughout /graph/utcm-teams-resources: absent. Read DesignatedPresenterRoleMode there and in /powershell/module/microsoftteams/set-csteamsmeetingpolicy: all three printed values are allowed, but the linked page does not document the cmdlet. | Fix: Keep the call unchanged and replace controls[1].api.docs with https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy; update the rendered table link to match.
- [unsupported, blocker] controls[5].api / command: The linked Graph reference documents Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowWhiteboard $false. | Found: Searched: Set-CsTeamsMeetingPolicy throughout /graph/utcm-teams-resources: absent. Read AllowWhiteboard there, the content-sharing article and /powershell/module/microsoftteams/set-csteamsmeetingpolicy: the Boolean parameter is valid, but the linked page does not document the cmdlet. | Fix: Keep the call unchanged and replace controls[5].api.docs with https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy; update the rendered table link to match.
- [contradicted, blocker] Cost and licensing, sensitivity labels / licensing: The page gives Teams Premium as the requirement for meeting settings in sensitivity labels without the qualifying subscription requirement. | Found: This feature is only available to Teams Premium users with a Microsoft 365 E5, E5 Compliance, F5 Compliance, or F5 Security + Compliance subscription. | Fix: Replace the second licensing bullet with: 'Custom meeting templates require Teams Premium. Assigning Microsoft Purview Information Protection sensitivity labels for meetings requires Teams Premium with a Microsoft 365 E5, E5 Compliance, F5 Compliance, or F5 Security + Compliance subscription.' Cite https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams in sources. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[6].ui / admin-path: Sensitive content detection is in Teams admin center > Meetings > policy > Content Protection > Detect sensitive content during screen sharing. | Found: Expand **Meetings** from the navigation pane. 3. Either select an existing policy or create a new one. 4. Within your chosen policy, navigate to the **Content Protection** section. | Fix: Expand the path to 'Meetings > Meeting policies > policy > Content Protection > Detect sensitive content during screen sharing'. The policy-list step is documented at the already-cited https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing. Update the rendered path too. | Source: https://learn.microsoft.com/microsoftteams/detect-sensitive-content
- [supported, minor] Open questions, Screen sharing mode default / absence: The content-sharing article does not state the default Screen sharing mode. | Found: Searched: 'Teams meeting policy ScreenSharingMode default Global EntireScreen'. Read the content-sharing article: no default stated. Read Teams settings and policies reference: 'Screen sharing | Entire screen' under Setting, Default, Description. | Fix: Replace this open-question bullet with: 'Microsoft lists Entire screen as the Screen sharing default in its Teams settings and policies reference.' Cite and add https://learn.microsoft.com/microsoftteams/settings-policies-reference to sources; the narrower statement about the content-sharing article is true, but the general default is published elsewhere.
-->
