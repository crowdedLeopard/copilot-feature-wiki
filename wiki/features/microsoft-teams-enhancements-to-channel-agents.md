---
title: "Microsoft Teams: Channel Agent answers from channel SharePoint files, writes status reports and workback plans, with an admin switch for auto-creation"
slug: "microsoft-teams-enhancements-to-channel-agents"
roadmapId: 527829
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Channel Agent gains channel SharePoint file grounding, natural-language status reports and Planner workback plans, plus a Teams admin center switch for auto-creation. Agents are auto-added to new channels by default; decide now."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "November CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "per-user"
  notes: "The Teams setup page requires each user to hold an eligible Microsoft 365 base licence, an eligible Teams licence and a Microsoft Copilot licence. No price or meter specific to these enhancements is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","channels","agents","m365-copilot","app-management","sharepoint","planner","information-barriers","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap 527829"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=527829"
    kind: "roadmap"
  - title: "Set up a Channel Agent for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Channel Agent in Teams"
    url: "https://learn.microsoft.com/purview/ai-teams-channel-agent"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "docs"
videos: []
related: ["microsoft-teams-channel-agent","microsoft-teams-channel-agent-updates","microsoft-teams-manage-built-in-teams-agents-in-the-teams-admin-center","app-management","information-barriers"]
controls:
  - governs: "Whether a Channel Agent is added automatically to each new channel"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Agent settings > auto-creation"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams"
    api: null
    note: "On by default; off by default for education tenants. Affects new channels; enabled users can still create agents."
  - governs: "Who can use Channel Agent (everyone, specific users or groups, or no one)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Built-in Teams agents > agent > Edit availability"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType UsersAndGroups -OperationType Add -Groups <group id>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Teams Administrator role. The cmdlet reference describes Teams apps in general and does not name built-in agents; confirm it acts on Channel Agent before scripting."
  - governs: "Separate switch for SharePoint file grounding, status reports or workback plans"
    scope: "tenant"
    ui: null
    api: null
    note: "Per-file protection comes from sensitivity labels and DLP policies that prevent AI use."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-11-21T23:15:16"
changes:
  - date: "2026-12-03"
    note: "New briefing: Channel Agent file grounding from the channel's SharePoint, status reports, Planner workback plans and the Teams admin center auto-creation switch."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 68
  unconfirmed: 1
  contradicted: 2
  attempts: 0
  hash: "9fbb9ede9e56d57f3ffe854fa017021a"
---

## What's changing

Channel Agent, the built-in agent that Teams can add to each channel, gets three new abilities and a new admin control. The roadmap item states that the agent will use files from the channel's SharePoint when answering questions, create ad hoc status reports configured in natural language, and generate workback plans (schedules worked back from a deadline) that can be added to Planner. It also states that new controls in the Teams admin center let admins disable automatic agent creation.

Microsoft Learn documents two of these. The setup page says that in its channel the agent automatically uses the channel's messages and the channel's SharePoint files as its knowledge, and does not use files shared as links or files outside the channel's SharePoint. Status reports are stored as a `.loop` file in the channel folder of the channel's SharePoint site, authored by the user who created the agent. The same page documents the auto-creation switch under **Teams apps > Agent settings**: by default a Channel Agent is added to every new channel an eligible user creates, except in education tenants, where auto-creation is off by default. Learn does not describe workback plans or the Planner hand-off at the time of writing (December 2026); what is said about them here is the roadmap's description.

The roadmap lists the item as Rolling out, targeted for November CY2025, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS and Mac. The sources disagree on status: the Learn setup page is still marked public preview and lists being a Teams Public preview participant as a user requirement, while describing the auto-creation setting as generally available for admins.

## Why it matters

This turns a channel's SharePoint library into the agent's knowledge without anyone choosing it per channel. With auto-creation on by default, an agent that reads channel files and posts answers appears in each new channel a licensed user creates, and its answers can reach people beyond the person who asked. Microsoft says the agent checks the asker's access to each file, but also that its output does not carry the sensitivity label's protections and that it may gather context across Information Barriers. Tenants that rely on Information Barriers or label-based protection in Teams should decide where the agent is allowed before it spreads.

If nobody acts, Microsoft's documentation says agents keep being added to new channels and keep using channel files. The new switch is the first tenant-level way to stop that without removing Channel Agent altogether, so it is worth deciding on now rather than after hundreds of channels have one.

## Risk assessment

**Data exposure**
- The agent grounds answers in the channel's SharePoint files. Microsoft says it skips files the asker cannot open, files whose sensitivity labels prevent extraction and files whose DLP policies prevent AI use; it asks the user before sharing a response with others when it cannot confirm everyone's access.
- Responses show the source's sensitivity label but do not inherit its controls, and Microsoft says the information is not prevented from being shared further.
- Microsoft notes that Channel Agents may gather context that crosses Information Barriers. No Channel Agent setting to enforce barriers is documented; the control available is who may use the agent (table).
- Meeting summaries are added to the agent's knowledge automatically if nobody approves or rejects them within 24 hours, and can then inform answers to channel members who did not attend.

**Security & identity**
- Status report Loop files are authored by the user who created the agent, so that person appears as author of content they may not have written. Microsoft has not described which account creates Planner items from a workback plan.
- Processing data from previews can happen outside the EU Data Boundary, per the setup page.

**Autonomy & actions**
- The roadmap says workback plans can be added to Planner. Whether a user confirms each task before it is written is not documented.

**Change & support**
- Agents appear in new channels without the channel owner asking, including when an owner has turned off **Allow members to add and remove apps**, if admins allow auto-creation. Expect questions from channel owners.
- Two Learn pages give different places to block Channel Agent (see the notes under the controls table), which can confuse admins.

## Cost and licensing

The setup page for Channel Agent lists, for each user, an eligible Microsoft 365 base licence, an eligible Teams licence and a Microsoft Copilot licence; it notes that Teams licences might be included in the Microsoft 365 subscription. These enhancements extend Channel Agent, so the same requirement applies.

No meter or price specific to file grounding, status reports or workback plans is published on that page at the time of writing (December 2026). Indirect costs are admin time to set the auto-creation switch and agent availability, and user communication. Status reports are saved as Loop files in each channel's SharePoint site.

## Scope

- **Users:** those holding the three licences above who are enabled for Channel Agent. Users not enabled can see the agent's presence and messages but cannot interact with it.
- **Channels:** standard and shared channels; private channels do not currently support Channel Agents. One agent per channel.
- **Tenants:** Channel Agents are not supported in tenants that use Customer Key. Education tenants have auto-creation off by default.
- **Roles:** the Teams admin center requires the Teams Administrator role.
- **Clouds and platforms (roadmap):** Worldwide (Standard Multi-Tenant); Android, Desktop, iOS and Mac.
- **Prerequisites:** Loop experiences in Teams must be on for the agent to be used in meetings.

## Governance guidance

### Before rollout
- Decide whether new channels should get a Channel Agent automatically, and set auto-creation under Teams admin center > Teams apps > Agent settings.
- Set who can use Channel Agent on the Built-in Teams agents page (Everyone, specific users or groups, or no one), starting with a pilot group if file grounding is a concern.
- Identify teams subject to Information Barriers or holding highly sensitive files, and exclude their members from Channel Agent availability, since Microsoft says the agent may cross barriers.
- Confirm sensitivity labels and DLP policies that prevent AI use are applied to the channel libraries that most need protecting.

### At rollout
- Tell channel owners that an agent may be added to new channels, that it reads channel files and messages, and how to remove it.
- Explain to users that meeting summaries join the agent's knowledge after 24 hours unless rejected, and that answers do not carry label protections.

### After rollout
- Search the unified audit log in the Microsoft Purview portal for Channel Agent prompts and responses, which Microsoft says are captured there.
- Create a retention policy covering the Teams chats location if Channel Agent interactions must be retained, as the Purview guidance for Channel Agent describes.
- Watch the Learn setup page for documentation of workback plans and the Planner hand-off.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Channel Agent is added automatically to each new channel</strong><br><small>Tenant</small><br><small class="controls__note">On by default; off by default for education tenants. Affects new channels; enabled users can still create agents.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Agent settings › auto-creation <a href="https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can use Channel Agent (everyone, specific users or groups, or no one)</strong><br><small>User</small><br><small class="controls__note">Teams Administrator role. The cmdlet reference describes Teams apps in general and does not name built-in agents; confirm it acts on Channel Agent before scripting.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Built-in Teams agents › agent › Edit availability <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType UsersAndGroups -OperationType Add -Groups &lt;group id&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for SharePoint file grounding, status reports or workback plans</strong><br><small>Tenant</small><br><small class="controls__note">Per-file protection comes from sensitivity labels and DLP policies that prevent AI use.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Two pages, two places to block.** The Channel Agent setup page still tells admins to allow or block the agent under **Teams apps > Manage apps**. The agent and app management overview says built-in agents such as Channel Agent are managed from the **Built-in Teams agents** page, not Manage apps, and are no longer controlled by the org-wide Microsoft apps setting. The table follows the overview page; check which your tenant shows.

**Auto-creation is not availability.** Turning auto-creation off stops agents being added to new channels; enabled users can still create one in a channel. To stop use, change availability.

**No per-capability switch.** Microsoft Learn documents no setting that turns off SharePoint file grounding, status reports or workback plans on their own at the time of writing (December 2026). Per-file protection comes from sensitivity labels and DLP policies that prevent AI use. Turning off web search for Channel Agent also turns it off for every Copilot feature that can search the web.

**Retention.** The Purview guidance says to create a retention policy with the **Teams chats** location under Data Lifecycle Management > Policies > Retention Policies for Channel Agent interactions.

The Teams admin center requires the Teams Administrator role.

## Open questions

- Which account creates the Planner plan and tasks from a workback plan, and does a user confirm before they are written? Watch the Learn setup page.
- Will a PowerShell or Microsoft Graph setting for Channel Agent auto-creation be published, for tenants that script Teams configuration?
- Does turning auto-creation off affect agents already added to existing channels? The setup page describes it only for new channels.
- When will the Learn setup page drop its public preview label and the Teams Public preview requirement, given the roadmap lists General Availability?
- Will Microsoft add a setting to keep the agent from crossing Information Barriers?

<!-- rationale
risk: Medium. The agent answers from the channel's SharePoint files and Microsoft says it may gather context across Information Barriers; per-user permission checks, labels, DLP and the new auto-creation switch cover most of this but need setting.
cost: Low. Channel Agent already requires a Microsoft Copilot licence per user; no separate price or meter for these enhancements is published, so the known cost is admin time and user communication.
impact: Medium. Copilot-licensed users who create channels get an agent added automatically, and every member of those channels sees it, its messages and its status reports.
-->

<!-- verifier-findings (2026-12-03, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: second paragraph / behaviour: The new switch is the first tenant-level way to stop automatic agent creation without removing Channel Agent altogether. | Found: Searched: Channel Agent Information Barriers enforce setting auto creation first tenant control; Channel Agent auto-creation PowerShell Microsoft Graph Agent settings. Read setup and manage-apps. They document the current switch, not the history or its being the first such control. | Fix: Replace the sentence with 'The auto-creation switch lets administrators stop agents being added automatically to new channels without changing who may use Channel Agent.' This removes the unverified historical first claim.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api / command: Update-M365TeamsApp -Id <app id> -AppAssignmentType UsersAndGroups -OperationType Add -Groups <group id> is a general Teams-app availability command, with the note caveating built-in-agent applicability. | Found: This cmdlet allows administrators to modify app state, availability and installation status by adding or removing users and groups or changing assignment type or installation status. | Fix: Keep this explicitly framed as general Teams-app automation, not established built-in-agent automation. Replace the note with 'Teams Administrator role. This command updates availability for Microsoft Teams apps; the reference does not explicitly identify built-in Channel Agent. The documented Channel Agent route is Teams apps > Built-in Teams agents > agent > Edit availability.' The command's parameters and values match https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp
- [supported, minor] Risk assessment; controls[2].note; Governance guidance; Governance controls; rationale: risk / applicability: DLP policies that prevent AI use provide per-file protection against Channel Agent grounding. | Found: It won't use files that the requesting user doesn't have access to, files whose sensitivity labels prevent extractions, or files with DLP policies that prevent AI-usage. | Fix: Report the documentation conflict wherever DLP file-grounding protection is recommended: 'The Teams setup page says DLP policies can prevent AI use of files, but Purview says Channel Agent cannot be prevented from summarizing files identified by a Microsoft Purview Data Loss Protection policy; do not rely on that exclusion without confirmation.' Cite https://learn.microsoft.com/purview/ai-m365-copilot-considerations#information-protection-considerations-for-channel-agent-in-teams, whose search excerpt explicitly states that limitation. The already-cited https://learn.microsoft.com/purview/ai-teams-channel-agent also says the only supported DLP capability is scanning Teams conversation messages. | Source: https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams
- [supported, minor] Why it matters; Risk assessment; Governance guidance / behaviour: Agent responses do not inherit source label protections or prevent further sharing. | Found: the output doesn't inherit the controls of the sensitivity label itself and doesn't prevent the information from being further shared. | Fix: Qualify the response warning with: 'This warning concerns chat responses. Purview separately documents that newly generated Loop components and pages, and files in OneDrive and SharePoint, inherit source sensitivity labels and their protection settings.' Cite the already-listed https://learn.microsoft.com/purview/ai-teams-channel-agent#sensitivity-label-inheritance rather than implying all generated output is unprotected. | Source: https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams
- [supported, minor] controls[1].note; Scope: Roles; Governance controls / role: The Teams admin center requires the Teams Administrator role. | Found: To use Teams admin center, you must have a Teams Administrator role. Some admins with a higher privilege role can accomplish agent and app governance tasks but we recommend using the lower privilege role where possible. | Fix: Keep Teams Administrator as the recommended role, but qualify the categorical requirement: 'Use the Teams Administrator role; Microsoft notes that some higher-privilege administrators can also perform agent and app governance tasks and recommends the lower-privilege role where possible.' Source: https://learn.microsoft.com/microsoftteams/manage-apps. | Source: https://learn.microsoft.com/microsoftteams/manage-apps
- [supported, minor] Governance controls: Two pages, two places to block / admin-path: The setup page directs admins to allow or block Channel Agent under Teams apps > Manage apps. | Found: In the left rail navigation, select Teams apps > Manage apps. In the apps list's search box, search for Channel Agent. Select Channel Agent from the app list. In the Actions menu, select Allow or Block | Fix: When quoting the setup page's conflicting route, give 'Teams apps > Manage apps > Channel Agent > Actions > Allow or Block'. Retain the warning that https://learn.microsoft.com/microsoftteams/manage-apps instead directs built-in agents to Built-in Teams agents. | Source: https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: Every control the governance checklist instructs readers to configure or check is represented in the controls table. | Found: Checklist: 'Confirm sensitivity labels and DLP policies', 'Search the unified audit log', 'Create a retention policy'. Table: auto-creation, agent availability, and absence of separate capability switches only. | Fix: Remove the checklist instructions to confirm sensitivity labels and DLP policies, search the unified audit log, and create a retention policy; retain the independently documented background in Risk assessment and Governance controls. Those checklist controls have no table rows; this correction does not require adding rows.
- [contradicted, minor] rationale: impact / availability: Every member of a channel sees its agent's status reports. | Found: The new Loop component is automatically labeled Confidential\Project Bluebird and can't be opened by people who aren't involved with the project. AI-generated items that currently support sensitivity label inheritance for Channel Agent in Teams: Loop components and pages | Fix: Remove 'and its status reports' from the impact rationale. The setup page supports visibility of the agent's presence and messages for users not enabled to interact, but https://learn.microsoft.com/purview/ai-teams-channel-agent#sensitivity-label-inheritance documents protection on generated Loop content, so report access cannot be promised to every channel member. | Source: https://learn.microsoft.com/purview/ai-teams-channel-agent
-->
