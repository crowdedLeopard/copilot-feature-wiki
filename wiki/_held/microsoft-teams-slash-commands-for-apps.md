---
title: "Microsoft Teams: slash commands for apps and agents in the compose box"
slug: "microsoft-teams-slash-commands-for-apps"
roadmapId: 495002
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Typing / in a Teams chat or channel compose box now lists commands from apps and agents in the conversation; agent commands open a private exchange with the agent. No new admin switch: govern it through each app's availability."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "August CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Part of Teams apps, which the Teams service description lists as available in Teams Business and Teams Enterprise plans. Nothing specific to slash commands is published. Third-party apps can be paid apps with their own pricing."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["teams","app-management","agents","third-party-apps","extensibility"]
sources:
  - title: "Expose slash commands from agents and apps"
    url: "https://learn.microsoft.com/microsoftteams/platform/agents-in-teams/agent-slash-commands"
    kind: "learn"
  - title: "Send and receive targeted messages in group conversations"
    url: "https://learn.microsoft.com/microsoftteams/platform/agents-in-teams/targeted-messages"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Slash commands for apps"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495002"
    kind: "roadmap"
  - title: "Whether an individual app or agent, and so its slash commands, is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-m365-admin-centers-manage-teams-apps-that-work-on-outlook-and-m365-app","microsoft-teams-channel-agent"]
controls:
  - governs: "Whether an individual app or agent, and so its slash commands, is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Teams Administrator role. Blocks the app as a whole, not only its slash commands."
  - governs: "Which users and groups can use each app or agent (Everyone, Specific users or groups, No one)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Changes take up to 24 hours, rarely up to six days, to reach clients. Guests cannot use an app set to specific users or groups."
  - governs: "Tenant or policy switch for the slash command menu and targeted messages to agents"
    scope: "tenant"
    ui: null
    api: null
    note: "Commands are declared in each app's manifest by its developer; use the per-app rows above."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-11-29"
    note: "New briefing: slash commands for apps and agents in Teams, the private targeted messages agent commands open, and the per-app controls that govern them."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 59
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "68a8856e7d1c6cfbc14f021e124e3d8f"
---

## What's changing

Teams users can type **/** in an empty compose box in a chat or channel and pick a command that an app or agent in the conversation has registered. The Microsoft Learn page [Expose slash commands from agents and apps](https://learn.microsoft.com/microsoftteams/platform/agents-in-teams/agent-slash-commands) describes two kinds:

- **Agent slash commands.** In channels, group chats and meeting chats, the menu lists all commands registered by agents in the current conversation, each with its description and the agent's name and icon. Choosing one switches the compose box to *targeted message* mode: the message goes only to that agent, and the agent can reply privately. Targeted messages show the label **Only you can see this message** and expire 24 hours after being sent, when Teams deletes them from all clients.
- **Message extension slash commands.** Apps with action-type message extensions can expose those actions as slash commands. Choosing one opens the app's dialog and does not send a message. Search-type message extensions cannot be exposed as slash commands.

The commands come from each app's or agent's manifest, which the developer writes; an agent's commands also need the agent to opt in to receive targeted messages. The command only reaches the agent as message text, and the agent's own code decides what it does with it.

The roadmap item is **Launched**, with a target of August CY2026, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud, on Desktop and Mac. The Learn page says both kinds of slash command are supported across all client platforms, including mobile. No Message Center post was supplied for this item.

## Why it matters

This adds no new app to the tenant, but it makes the apps and agents you have already allowed easier to find and use in group conversations. The bigger change for a service owner is the private channel it opens: a user can send an agent a request in a busy channel, and get an answer back, without the other members seeing either message, and both disappear from clients after a day. Expect questions from team owners who see colleagues using agents they cannot see, and from compliance teams asking where those exchanges are kept.

If nobody acts, users get the menu: the roadmap says users "can now" type / to use apps and agents, and Microsoft documents no admin setting for the menu itself. What appears in it depends on which apps and agents you allow, who they are available to, and what their developers have declared in the manifest.

## Risk assessment

**Data exposure**
- An agent's slash command lets a user ask it to act on the conversation, for example the page's `/create-task` example that turns the current conversation into a tracked task. What the agent can read is decided by the app's own permissions, not by the slash command; review apps on the **Permissions** tab before allowing them.
- Targeted messages are deleted from clients after 24 hours, but Microsoft's page says they "might be retained in secure storage based on organizational policy". It does not say which retention or eDiscovery settings apply.

**Security & identity**
- No change to sign-in or identity: slash commands reach only apps and agents that are already in the conversation, under each app's existing allow or block status and availability.

**Autonomy & actions**
- An agent command sends the user's message to the agent; what happens next is the agent's own code. A third-party or custom agent can carry out the action privately, so other members of the chat see nothing unless the agent or user shares it.
- A message extension slash command opens the app's dialog and sends nothing until the user acts in it.

**Change & support**
- Private agent replies in shared spaces are a new pattern for users. Targeted messages do not support reactions, replies or forwarding, which may generate help desk questions.
- Microsoft Learn documents no tenant-wide or policy setting that turns the slash command menu off at the time of writing (November 2026).

## Cost and licensing

- **Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Teams Apps as available in Teams Business plans and Teams Enterprise plans. Slash commands are a way of using those apps, and Microsoft publishes no licence specific to them.
- **Meter.** No meter is documented for slash commands at the time of writing.
- **Indirect costs.** Some third-party apps are paid; the [Teams admin center app management page](https://learn.microsoft.com/microsoftteams/manage-apps) notes that developers can share pricing details for paid apps. An agent reached by a slash command may carry its own licensing or consumption charges, set by whoever publishes it. Expect admin time for app reviews and user communication.

## Scope

- **Users:** anyone using Teams chats, channels and meeting chats where an app or agent with slash commands is present and available to them.
- **Apps and agents:** agents whose manifest declares slash commands and opts in to targeted messages; apps whose action-type message extensions declare the slash trigger.
- **Admin role:** managing apps in the Teams admin center needs the Teams Administrator role.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item.
- **Platforms:** the roadmap lists Desktop and Mac; the Learn page says slash commands are supported across all client platforms, including mobile.
- **Release:** General Availability and Targeted Release, Launched, target August CY2026.

## Governance guidance

### Before rollout
- List the third-party and custom agents allowed in Teams admin center under **Teams apps > Manage apps**, and decide which should be usable in group chats and channels.
- Ask the publishers of custom and line-of-business agents whether their manifests declare slash commands and set `supportsTargetedMessages` to `true`.
- Confirm with your compliance team how your retention and eDiscovery settings treat targeted messages, which expire from clients after 24 hours.

### At rollout
- Block any app or agent you do not want reachable from the compose box, using **Allow** or **Block** on the Manage apps page or `Update-M365TeamsApp -IsBlocked`.
- Restrict agents that act on conversation content to specific users or groups with **Edit availability**, allowing up to 24 hours for the change to take effect.
- Tell users that agent replies marked **Only you can see this message** are private to them and disappear after 24 hours.

### After rollout
- Review agent availability on the Manage apps page when users request access to further agents through the Teams client.
- Check with team owners whether private agent use in shared channels is causing confusion, and adjust availability for the agents involved.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an individual app or agent, and so its slash commands, is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Teams Administrator role. Blocks the app as a whole, not only its slash commands.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use each app or agent (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Changes take up to 24 hours, rarely up to six days, to reach clients. Guests cannot use an app set to specific users or groups.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or policy switch for the slash command menu and targeted messages to agents</strong><br><small>Tenant</small><br><small class="controls__note">Commands are declared in each app's manifest by its developer; use the per-app rows above.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Slash commands have no switch of their own: the commands an app or agent offers are set by its developer in the manifest, and the admin controls are the existing per-app ones. Managing apps in the Teams admin center needs the Teams Administrator role. Availability changes take up to 24 hours to take effect and, in rare cases, up to six days to reach the client. If your tenant has moved to unified app management, apps can also be allowed or blocked under **Integrated apps** in the Microsoft 365 admin center. The [Set-CsTeamsMessagingPolicy](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy) reference lists no slash command or targeted message parameter at the time of writing (November 2026).

## Open questions

- Which Microsoft Purview retention and eDiscovery settings keep targeted messages sent to and from agents after they expire from clients? Watch the targeted messages page on Microsoft Learn.
- Will Microsoft add a tenant or messaging policy setting to turn the slash command menu, or targeted messages to agents, off? Watch Message center.
- Does the Teams admin center show which apps declare slash commands or support targeted messages, so admins can find them without asking publishers?
- Are targeted exchanges with agents recorded in the unified audit log, and under which activities?

<!-- rationale
risk: Medium. Agent slash commands start private, targeted exchanges with agents inside group chats and channels that other members cannot see and that are deleted from clients after 24 hours. Which agents can take part is decided by the existing per-app allow and availability controls.
cost: Low. The Teams service description lists Teams Apps in Teams Business and Enterprise plans, and Microsoft publishes no separate licence or meter for slash commands. The cost is admin time, plus any paid third-party app.
impact: Medium. Users who type / in chats, channels and meeting chats where allowed apps or agents are present see their commands; people who do not use apps or agents notice little.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; Governance controls: Slash commands have no switch of their own / absence: Slash commands have no switch of their own, rather than merely having no documented switch. | Found: Searched: Teams slash commands targeted messages disable admin setting messaging policy PowerShell Graph; Teams agent targeted messages disable tenant admin center control. Read manage-apps, agent-slash-commands, messaging-policy and Graph app-settings references; none states impossibility. | Fix: Replace 'No new admin switch' in the summary with 'No separate admin switch is documented'. Replace 'Slash commands have no switch of their own' in Governance controls with 'Microsoft documents no separate switch for slash commands at the time of writing (November 2026)'.
- [unsupported, major] Risk assessment: Security & identity / behaviour: Slash commands make no change to sign-in or identity. | Found: Searched: Teams slash commands app permissions sign in identity authentication. Read agent-slash-commands, targeted-messages, app permissions and paid-app authentication excerpts. They describe existing message routing and app authentication, not a guarantee of unchanged sign-in. | Fix: Remove 'No change to sign-in or identity:' and retain the independently supported sentence about commands reaching apps or agents in the conversation.
- [unsupported, major] Why it matters: This adds no new app to the tenant / behaviour: This change adds no new app to the tenant. | Found: Searched: Teams slash commands apps agents licensing price meter charge; Teams slash commands targeted messages disable admin setting messaging policy PowerShell Graph. Read roadmap, agent-slash-commands and manage-apps; no passage states that no app is added. | Fix: Remove 'This adds no new app to the tenant, but' and begin the paragraph 'It makes the apps and agents you have already allowed easier to find and use in group conversations.'
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: Other chat members see nothing from a private agent action unless the agent or user shares it. | Found: Take care when using Adaptive Cards in targeted messages. Although the message itself is targeted, interactions with a card can still generate public activity that users might not expect. | Fix: Replace 'A third-party or custom agent can carry out the action privately, so other members of the chat see nothing unless the agent or user shares it.' with 'A third-party or custom agent can respond privately, but Microsoft warns that interactions with Adaptive Cards in targeted messages can still generate public activity that users might not expect.' | Source: https://learn.microsoft.com/microsoftteams/platform/agents-in-teams/targeted-messages
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Indirect costs / cost: An agent reached through a slash command may have its own licensing or consumption charges. | Found: The Copilot Studio pay-as-you-go meter counts the total number of Copilot Credits consumed by agents. | Fix: Cite https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters and https://learn.microsoft.com/microsoftteams/purchase-third-party-apps for the conditional statement about underlying agent consumption and app subscriptions. | Source: https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters#how-do-meters-work
- [supported, minor] Risk assessment: Data exposure / applicability: App permissions govern an agent's access to data rather than the slash-command declaration granting that access. | Found: For your app to access data in Microsoft Graph, the user or administrator must grant it the correct permissions via a consent process. | Fix: Cite https://learn.microsoft.com/microsoftteams/platform/graph-api/app-permissions/teams-app-permissions beside the sentence about what the agent can read. | Source: https://learn.microsoft.com/microsoftteams/platform/graph-api/app-permissions/teams-app-permissions
- [supported, minor] Risk assessment: Data exposure / admin-path: An app's Permissions tab in Teams admin center lets administrators review its permissions. | Found: In Teams admin center, access Teams apps > Manage apps. Select the app name to go to the app details page and select the Permissions tab. | Fix: Cite https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions and give the route as 'Teams admin center > Teams apps > Manage apps > app > Permissions'. | Source: https://learn.microsoft.com/microsoftteams/manage-consent-app-permissions
-->
