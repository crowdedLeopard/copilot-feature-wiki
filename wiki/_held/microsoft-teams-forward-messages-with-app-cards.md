---
title: "Microsoft Teams: forward messages that contain app cards"
slug: "microsoft-teams-forward-messages-with-app-cards"
roadmapId: 469506
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users on desktop and Mac can forward chat and channel messages that contain app cards. Microsoft Learn documents no admin switch for it; tell owners of apps whose cards carry sensitive content."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Teams chat and channels, which the Teams service description lists in Business, Enterprise, GCC, GCC High, DoD and Education plans. No licence specific to forwarding app cards is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","app-management","messaging-policy","third-party-apps","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Forward messages with app cards"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=469506"
    kind: "roadmap"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration?view=teams-ps"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Cards"
    url: "https://learn.microsoft.com/microsoftteams/platform/task-modules-and-cards/what-are-cards"
    kind: "learn"
  - title: "Up to date cards"
    url: "https://learn.microsoft.com/microsoftteams/platform/task-modules-and-cards/cards/universal-actions-for-adaptive-cards/up-to-date-views"
    kind: "learn"
  - title: "Whether an individual app is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["app-management"]
controls:
  - governs: "Whether users can forward messages that contain app cards"
    scope: "user"
    ui: null
    api: null
    note: "Teams messaging policies and the tenant messaging configuration list no forwarding setting at the time of writing (December 2026)."
  - governs: "Whether an individual app is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Governs the app, not forwarding. Teams Administrator role. Third-party apps are blocked by default in GCC, GCC High and DoD."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-02-21T00:15:07"
changes:
  - date: "2026-12-12"
    note: "New briefing: forwarding of app card messages in Teams, with the app allow or block control and the absence of a forwarding setting in messaging policies."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: allowing or blocking an app is now described as controlling access to the app, not whether its cards are posted; forwarding reach narrowed; risk raised to medium; card reference pages added."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-12"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 36
  unconfirmed: 2
  contradicted: 1
  attempts: 2
  hash: "4463f9eb043698747d14e87da80a1f1b"
---

## What's changing

Users can forward messages that contain app cards in Teams chats and channels. App cards are the formatted blocks that apps, bots and workflows post into a conversation. According to the roadmap item, a user opens the more actions menu of a message containing an app card and selects **Forward**.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said whether a forwarded card stays interactive, whether its buttons act for the person who forwards it or the person who receives it, or whether the recipient needs the app.

The roadmap item is **Rolling out**, with a target of February CY2025, for General Availability and Targeted Release, on Desktop and Mac. It lists the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds.

## Why it matters

App cards often carry content from line-of-business systems: approval requests, ticket details, alerts from workflows. Forwarding creates a risk that card content is shared beyond its original conversation. For most cards this is a convenience. For cards from apps that post sensitive data, it widens who can see it.

The roadmap item describes the option as one each user chooses from the message menu, and Microsoft Learn documents no Teams messaging policy setting that turns forwarding off at the time of writing (December 2026). The control an administrator has is over the apps themselves: allowing or blocking an app controls access to the app; it is not a dedicated forwarding control.

## Risk assessment

**Data exposure**
- A card's content can be forwarded to people who were not in the original chat or channel. Microsoft Learn documents no forwarding-specific control. Allowing or blocking an app controls access to the app; it is not a dedicated forwarding control.
- Whether a forwarded card re-fetches data for the recipient or shows a copy is not described, so the reach of a forwarded card for an app that personalises its content is unclear.

**Security & identity**
- Microsoft has not described whose identity a button on a forwarded card acts under. Confirm this for apps whose cards trigger actions, such as approvals, before relying on card content in forwarded messages.

**Autonomy & actions**
- No change: forwarding happens only when a user selects Forward.

**Change & support**
- Expect questions from app owners and users about forwarded cards that behave differently from the original, since Microsoft has not described how a forwarded card behaves.

## Cost and licensing

Forwarding app cards is part of Teams chat and channels. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) states that Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Chat, Channels - Standard and Teams Apps as available across Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Microsoft publishes no licence or charge specific to forwarding app cards. The indirect cost is communication to users and app owners.

## Scope

- **Users:** Teams users on Desktop and Mac, according to the roadmap item. Other platforms are not listed on the record.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them. In GCC, GCC High and DoD, the [Manage apps](https://learn.microsoft.com/microsoftteams/manage-apps) page states that all third-party agents and apps are blocked by default, and the service description notes that third-party applications aren't available in GCC High and DoD at this time.
- **Rollout:** General Availability and Targeted Release.
- **Admin role:** managing apps in the Teams admin center needs the Teams Administrator role.

## Governance guidance

### Before rollout
- List the allowed apps whose cards carry sensitive content, from Teams apps > Manage apps in the Teams admin center.
- Ask the owners of those apps how their cards behave when forwarded, and whether buttons act for the recipient.
- Tell users that messages with app cards can now be forwarded from the more actions menu.

### At rollout
- Test forwarding a card from a high-value app, such as an approval or ticketing app, in a pilot chat before telling users it is supported.
- Block an app in Teams apps > Manage apps if users should not have access to it and no other control fits.

### After rollout
- Watch the support queue for reports of forwarded cards that fail or show the wrong data.
- Check the Teams messaging policy settings page for a forwarding setting as Microsoft updates it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can forward messages that contain app cards</strong><br><small>User</small><br><small class="controls__note">Teams messaging policies and the tenant messaging configuration list no forwarding setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an individual app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Governs the app, not forwarding. Teams Administrator role. Third-party apps are blocked by default in GCC, GCC High and DoD.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting in Teams messaging policies, and no parameter on `Set-CsTeamsMessagingPolicy` or `Set-CsTeamsMessagingConfiguration`, that turns forwarding off at the time of writing (December 2026). Allowing or blocking an app controls access to the app; it is not a dedicated forwarding control. Managing apps in the Teams admin center needs the Teams Administrator role. Until your tenant is migrated to unified app management, Microsoft asks that blocked apps are kept in step between the Teams admin center and the Integrated apps page in the Microsoft 365 admin center.

## Open questions

- Does a forwarded app card stay interactive, and do its buttons act under the identity of the person who forwarded it or the person who received it? Watch the Teams end-user help and the Teams developer documentation for cards.
- Does a forwarded card refresh its content for the recipient, or show a static copy of what the sender saw?
- Does the recipient need the app installed or allowed to see a forwarded card, and what do they see if the app is blocked for them?
- Will Microsoft add a messaging policy setting to turn off forwarding of app cards? Watch the Manage messaging policies in Teams page.
- When will web and mobile clients get it? The roadmap item lists Desktop and Mac only.

<!-- rationale
risk: Medium. Forwarding can share app-card content beyond its original conversation, so owners of apps that post sensitive content should review the change.
cost: Low. Chat and channels are listed in every Teams plan in the Teams service description, and nothing is published for this feature; the only cost is telling users and app owners.
impact: Low. Users see one more option, Forward, in the more actions menu of messages with app cards, and notice it only when they use it.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure; Why it matters; rationale: risk / behaviour: A forwarded app card's content can be seen by people outside its original chat or channel. | Found: Searched: forward messages Teams another chat channel; forward app cards Teams recipient; chatMessage forwardToChat app cards attachments. Read roadmap, Cards, Up to date views and Graph forwardToChat; none states what an outside recipient can see in a forwarded app card. | Fix: Replace the factual assertion in Data exposure with: 'Forwarding app-card messages creates a risk of wider sharing; confirm what recipients can see for each app.' In Why it matters, replace 'it widens who can see it' with 'it creates a risk of wider sharing'. Keep the risk rationale as analysis of possible exposure, not a confirmed recipient-access rule.
- [contradicted, blocker] controls[0] (both sides null); summary; Risk assessment: Data exposure / absence: Microsoft Learn documents no administrator control over forwarding messages containing app cards. | Found: The setting is enforced for all channel chats, even outside channel meetings. For non-channel meetings, it's enforced only for meetings. The methods supported to prevent these actions: - Select the text and then right-click > Copy or Ctrl+C - Forward messages | Fix: Narrow controls[0].governs to 'Dedicated app-card forwarding setting in Teams messaging policies', retaining its null sides and existing note. Replace the summary's no-admin-switch clause and the Data exposure no-control sentence with 'Microsoft Learn documents no dedicated app-card forwarding setting in Teams messaging policies.' Replace 'The control an administrator has is over the apps themselves' with 'Allowing or blocking an app controls access to the app'. Add the qualification: 'Sensitivity labels can restrict forwarding in channel chats, including outside channel meetings, and in non-channel meeting chats; this is not a tenant-wide app-card switch. The setting cannot prevent screen captures and does not apply to developer tools or third-party apps.' Cite https://learn.microsoft.com/purview/sensitivity-labels-meetings. Do not add a control row. | Source: https://learn.microsoft.com/purview/sensitivity-labels-meetings
- [unsupported, blocker] rationale: cost / cost: Communication to users and app owners is the only cost of the feature. | Found: Searched: Teams forward messages app cards license pricing charge. Read Teams service description; it establishes product entitlement but does not say app-card forwarding has no additional charge. | Fix: Replace the cost rationale's final clause with: 'the known indirect cost is telling users and app owners; Microsoft publishes no feature-specific licence or charge.' Keep cost: low.
-->
