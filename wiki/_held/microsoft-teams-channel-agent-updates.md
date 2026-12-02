---
title: "Microsoft Teams: Channel Agent updates to welcome messages, channel creation, member management and scheduling"
slug: "microsoft-teams-channel-agent-updates"
roadmapId: 557555
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Channel Agent, the built-in Copilot agent for Teams channels, gets channel-aware welcome messages, a choice to create channels with or without an agent, wider member-management permissions and scheduling changes. Review who can use it and auto-creation."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "per-user"
  notes: "The Channel Agent setup page requires each user to have an eligible Microsoft 365 base licence, an eligible Teams licence and a Microsoft Copilot licence. Nothing licensing-specific to these updates is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","channels","agents","m365-copilot","app-management","information-barriers"]
sources:
  - title: "Set up a Channel Agent for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Channel Agent Updates"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557555"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-channel-agent","app-management","microsoft-teams-channel-agent-to-3p-mcp-tool-orchestration-in-teams-channels","information-barriers","sensitivity-labels"]
controls:
  - governs: "Who can use Channel Agent (everyone, specific users or groups, or no one)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Built-in Teams agents > agent > Edit availability"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "The cmdlet reference describes Teams apps and does not mention built-in Teams agents; AppAssignmentType takes Everyone, UsersandGroups or Noone."
  - governs: "Whether a Channel Agent is added automatically to each new channel"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Agent settings > auto-creation"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams"
    api: null
    note: "On by default; off by default for EDU tenants. How it interacts with the new with-or-without-agent choice is not documented."
  - governs: "Admin setting for the welcome messages, member-management permissions and scheduling changes"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to these updates at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-25T23:15:06"
changes:
  - date: "2026-12-02"
    note: "New briefing on the Channel Agent updates: welcome messages, channel creation with or without an agent, member-management permissions and scheduling."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "acccdcfee42c589611c0637bf4de3955"
---

## What's changing

Microsoft plans a set of updates to Channel Agent, the built-in Copilot agent that a Teams channel can have. The roadmap item lists dynamic, channel-aware welcome messages; more flexibility when creating a channel, with or without an agent; expanded agent permissions for member management; scheduling enhancements; and general quality improvements.

Microsoft Learn does not describe these specific updates yet, so what follows about them is the roadmap's description. The Learn page for Channel Agent, [Set up a Channel Agent for Microsoft Teams](https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams), describes the agent as it stands: by default a Channel Agent is added automatically to any new channel an eligible user creates, the agent learns from the channel's messages, SharePoint files and meetings, and its scheduling skill only schedules channel meetings in the agent's own channel. The page does not say which of these behaviours the updates change.

The roadmap item is **Rolling out**, with a target of March CY2026, for General Availability and Targeted Release, on Desktop, iOS and Android, in the Worldwide (Standard Multi-Tenant) cloud. The two sources disagree on status: the Learn setup page is still marked as public preview and lists Teams Public preview participation as a user requirement, while the roadmap lists General Availability.

## Why it matters

Channel Agent already reads channel conversations, files and meeting transcripts, and the agent is allowed by default. These updates change how channels are created and what the agent may do with channel membership, so a channel owner's first encounter with the agent, and the agent's reach over who is in the channel, both shift. Microsoft has not stated whether the new behaviours arrive switched on or how they interact with the existing auto-creation setting.

The practical decision is the one the existing controls already offer: who can use Channel Agent, and whether new channels get an agent automatically. A tenant that has not looked at those settings will see these updates wherever Channel Agent already runs. The member-management change is the one to watch, because Microsoft has not described what the agent will be allowed to do.

## Risk assessment

**Data exposure**
- The agent answers from channel messages, channel SharePoint files and meetings. The setup page says its output shows the sensitivity label but does not inherit the label's controls and does not prevent further sharing.
- The setup page notes that Channel Agents may gather context that crosses Information Barriers; tenants using barriers should weigh this before allowing the agent more widely.

**Security & identity**
- "Expanded agent permissions for member management" is roadmap wording only. Microsoft has not described whether the agent can add or remove channel members, on whose authority, or whether a person confirms each change. Confirm this before relying on channel membership as an access boundary.

**Autonomy & actions**
- Scheduling is an action the agent takes. Today's documented limit is that it schedules channel meetings only in its own channel; whether the scheduling enhancements widen that is not described.

**Change & support**
- Channel creation gains a with-or-without-agent choice. Expect questions from channel owners, and check that guidance matches the tenant's auto-creation setting (row 2).
- Channel Agents are not supported in tenants that use Customer Key, and the setup page says processing data from previews can happen outside the EU Data Boundaries.

## Cost and licensing

The [setup page](https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams) lists three licences each user must have to access a Channel Agent: an eligible Microsoft 365 base licence, an eligible Microsoft Teams licence and a Microsoft Copilot licence. The updates in this roadmap item are changes to that agent, so they fall under the same requirement.

The setup page publishes no meter or separate price for Channel Agent, and no licence or charge specific to these updates is published. Indirect costs are admin time to review availability and auto-creation, and communication to channel owners about the new creation choice.

## Scope

- **Users:** people who meet the setup page's licensing prerequisites and are enabled for Channel Agent. Users who are not enabled can see the agent's presence and messages but cannot interact with it.
- **Channels:** the setup page says private channels do not currently support Channel Agents, and only one Channel Agent is supported per channel.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop, iOS and Android, as the roadmap record lists.
- **Rollout:** General Availability and Targeted Release, status Rolling out, target March CY2026.
- **Education tenants:** the setup page says auto-creation is off by default for EDU tenants.
- **Out of scope:** tenants that use Customer Key, where Channel Agents are not supported.

## Governance guidance

### Before rollout
- Check who can use Channel Agent in the Teams admin center under Teams apps > Built-in Teams agents, and narrow availability to specific users or groups if the agent should not reach everyone.
- Decide whether new channels should get a Channel Agent automatically, and set auto-creation under Teams apps > Agent settings accordingly.
- Identify teams where membership controls access to sensitive content, so their owners can be told about the member-management change once Microsoft documents it.

### At rollout
- Tell channel owners that creating a channel will offer a choice of with or without an agent, and what the tenant's auto-creation default is.
- Remind team owners that turning off **Allow members to add and remove apps** limits who can create and delete a Channel Agent in their team.
- Watch the Channel Agent setup page for documentation of the welcome messages, member-management permissions and scheduling changes.

### After rollout
- Review whether agents in sensitive teams have changed channel membership, once Microsoft documents how such changes are recorded.
- Revisit the auto-creation setting after owners have used the new channel-creation choice for a few weeks.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can use Channel Agent (everyone, specific users or groups, or no one)</strong><br><small>Tenant</small><br><small class="controls__note">The cmdlet reference describes Teams apps and does not mention built-in Teams agents; AppAssignmentType takes Everyone, UsersandGroups or Noone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Built-in Teams agents › agent › Edit availability <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Channel Agent is added automatically to each new channel</strong><br><small>Tenant</small><br><small class="controls__note">On by default; off by default for EDU tenants. How it interacts with the new with-or-without-agent choice is not documented.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Agent settings › auto-creation <a href="https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Admin setting for the welcome messages, member-management permissions and scheduling changes</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to these updates at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The setup page and the Teams app management overview give different routes for allowing Channel Agent: the setup page uses Teams apps > Manage apps, while the overview says built-in Teams agents such as Channel Agent are managed from the Built-in Teams agents page, not Manage apps. Row 1 follows the overview. The setup page also says Channel Agents are blocked if all apps are blocked for the organisation.

At team level, the team owner setting **Allow members to add and remove apps** decides whether members or only owners can create and delete a Channel Agent, but the setup page says the agent is still auto-created when a member creates a channel and admins allow auto-creation. Microsoft Learn documents no admin setting specific to the welcome messages, member-management permissions or scheduling changes at the time of writing (December 2026).

## Open questions

- What exactly can the agent do under the expanded member-management permissions, and does a channel owner approve each membership change? Watch the Channel Agent setup page.
- Do the welcome messages, member-management and scheduling changes arrive on by default wherever Channel Agent is allowed, or does any of them have its own admin or owner switch?
- How does the new with-or-without-agent choice at channel creation interact with the tenant's auto-creation setting: does Off remove the choice, or only change its default?
- Do the scheduling enhancements lift the documented limit that the agent schedules channel meetings only in its own channel?
- When will the setup page drop its public preview marking to match the roadmap's General Availability status?

<!-- rationale
risk: Medium. The roadmap item expands what the agent may do with channel membership, and Microsoft Learn does not yet describe those permissions; availability and auto-creation controls already exist.
cost: Low. Channel Agent already needs a Microsoft Copilot licence per user; Microsoft publishes no separate charge for these updates, so the known cost is admin and change-communication time.
impact: Medium. Channel owners and members in teams where Channel Agent is used, and anyone who creates channels, notice the new welcome messages and channel-creation choice.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: second paragraph / default: A tenant that has not reviewed the settings will see these updates wherever Channel Agent already runs. | Found: Searched: '"Channel Agent" "welcome messages" default permissions settings' and '"Channel Agent" "member management" "scheduling"'; read roadmap, setup and manage-apps pages. None states automatic application of these updates to all existing deployments. | Fix: Replace 'A tenant that has not looked at those settings will see these updates wherever Channel Agent already runs.' with 'Microsoft has not stated whether these updates automatically apply wherever Channel Agent already runs.' This also aligns the paragraph with defaultState: unknown and the preceding paragraph.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api / command: Update-M365TeamsApp -Id <app-id> -AppAssignmentType Everyone is the MicrosoftTeams PowerShell call for app availability. | Found: Update-M365TeamsApp -Id 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b -AppAssignmentType Everyone | Fix: Add https://learn.microsoft.com/microsoftteams/app-centric-management to sources. The setup page explicitly directs Channel Agent administrators to app-centric management, and that page identifies Update-M365TeamsApp as its availability automation. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: Every control the governance checklist asks readers to check or set appears in the controls table. | Found: Remind team owners that turning off Allow members to add and remove apps limits who can create and delete a Channel Agent in their team. ... Controls table: availability; auto-creation; update-specific admin setting. | Fix: The At rollout checklist item about Allow members to add and remove apps has no matching controls row. Remove that checklist item; retain the verified explanation of the team-owner setting in Governance controls. Do not add a row as part of this correction.
-->
