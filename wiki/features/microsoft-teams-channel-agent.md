---
title: "Microsoft Teams: Channel Agent, a built-in Copilot agent for each Teams channel"
slug: "microsoft-teams-channel-agent"
roadmapId: 502526
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "A built-in agent joins Teams channels, learns from channel messages, files and meetings, and writes status reports. It is allowed by default and auto-added to new channels. Decide availability and auto-creation now."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "September CY2025"
previewDate: null
risk: "high"
cost: "medium"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "per-user"
  notes: "The Teams setup page requires an eligible Microsoft 365 base licence, an eligible Teams licence and a Microsoft Copilot licence for each user. The page publishes no price or meter specific to Channel Agent."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["teams","m365-copilot","agents","channels","app-management","microsoft-loop","meeting-transcripts","sensitivity-labels","information-barriers","web-search"]
sources:
  - title: "Set up a Channel Agent for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Channel Agent in Teams"
    url: "https://learn.microsoft.com/purview/ai-teams-channel-agent"
    kind: "learn"
  - title: "Admin policies for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "New-RetentionCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancepolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Channel Agent"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502526"
    kind: "roadmap"
  - title: "Who can use Channel Agent (everyone, specific users or groups, or no one) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Retention of Channel Agent interactions under the Teams chats location (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancerule"
    kind: "learn"
videos: []
related: ["microsoft-teams-channel-agent-to-3p-mcp-tool-orchestration-in-teams-channels","app-management","meeting-transcripts","sensitivity-labels","web-search"]
controls:
  - governs: "Who can use Channel Agent (everyone, specific users or groups, or no one)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Built-in Teams agents > agent > Edit availability"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -AppAssignmentType <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Teams Administrator role. The cmdlet reference describes Teams apps and does not mention built-in Teams agents; Learn does not publish Channel Agent's app ID."
  - governs: "Whether the Channel Agent app is allowed or blocked, as the setup page gives it"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Channel Agent > Actions > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "The Teams app management overview says built-in agents are managed from Built-in Teams agents, not Manage apps."
  - governs: "Whether a Channel Agent is added automatically to each new channel"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Agent settings > auto-creation"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams"
    api: null
    note: "On by default; off by default for EDU tenants."
  - governs: "Whether Loop experiences in Teams are on, which Channel Agents need in meetings"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -IsLoopEnabled $true"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    note: "SharePoint PowerShell. Set-SPOTenant -IsLoopEnabled $false disables Loop components in Teams; organisations with multiple regions (organisation URLs) must disable them in all regions for consistent results."
  - governs: "Retention of Channel Agent interactions under the Teams chats location"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Lifecycle Management > Policies > Retention Policies"
      docs: "https://learn.microsoft.com/purview/ai-teams-channel-agent"
    api:
      kind: "powershell"
      call: "New-RetentionComplianceRule -Name <String> -Policy <PolicyIdParameter> -RetentionDuration <days-or-Unlimited> -RetentionComplianceAction <Keep-or-KeepAndDelete>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancerule"
    note: "Security & Compliance PowerShell. Apply the rule to an existing policy with the Teams chats location."
confidence: "high"
created: "2026-11-26"
updated: "2026-11-26"
roadmapModified: "2025-09-24T23:15:27"
changes:
  - date: "2026-11-26"
    note: "New briefing: Channel Agent availability and auto-creation controls, licensing, knowledge sources and Purview coverage."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 93 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: cost rationale no longer says Copilot licence holders pay nothing new; added the owner-only creation rule; Loop note covers multi-region tenants; noted where pages differ on DLP and the Microsoft apps setting; removed the audit step."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 100 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: the retention row's PowerShell now gives New-RetentionComplianceRule, which sets the retention action and duration; Scope now says the roadmap record lists Worldwide (Standard Multi-Tenant); checklist paths given in full."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 95 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 110 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 103 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 109 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 109
  confirmed: 109
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "792d238526e0299fe93af9f4e4a9ee6d"
---

## What's changing

Channel Agent is a built-in Teams agent that sits in a channel and acts as that channel's assistant. Microsoft's setup page says it adopts the channel's name and helps with tasks such as flagging deadlines buried in conversations, writing status reports, assigning tasks and due dates, and answering questions about the work. The roadmap item also says it can send emails, schedule meetings and co-author documents; Microsoft Learn documents that its scheduling skill schedules channel meetings only in the agent's own channel.

The agent learns from the channel's messages and the files in the channel's SharePoint folder, and from standard and channel meetings it is added to. After a meeting transcript is generated, it proposes a summary; if nobody approves or rejects it within 24 hours, the summary is added to its knowledge automatically. Status reports are saved as a `.loop` file in the channel's SharePoint folder, authored by the user who created the agent.

On arrival, Channel Agents are allowed by default, and a Channel Agent is added automatically to any new channel an eligible user creates. Auto-creation is off by default for education tenants. Private channels are not supported, and the agent does not work in tenants that use Customer Key.

The roadmap item is **Rolling out**, targeted for September CY2025, with General Availability and Targeted Release phases, on desktop, Mac, web, iOS and Android, in the Worldwide cloud. The sources disagree on maturity: the Teams setup page is marked public preview and lists membership of the Teams Public preview as a user requirement.

## Why it matters

This is an agent that turns up in channels without anyone asking for it. Because it is allowed by default and auto-created in new channels, a tenant with Copilot licences will start accumulating agents that read channel conversations, files and meeting transcripts, and that write Loop files into channel SharePoint folders. If nobody acts, that happens in every new channel an eligible user creates.

The sharper concern is where its knowledge ends up. Meeting summaries become channel knowledge that any channel member can draw on, including people who were not in the meeting, and Microsoft notes the agent may gather context that crosses Information Barriers. Compliance teams with ethical walls, label-based handling rules or EU Data Boundary commitments should decide before rollout reaches their users, not after.

## Risk assessment

**Data exposure**
- A meeting summary shared with the agent can be used to help any channel member, including people who did not attend or cannot read the transcript. Summaries are added after 24 hours unless a user rejects them; no admin setting for that window is documented.
- Microsoft states Channel Agents may gather context that crosses Information Barriers. Information Barriers policies are therefore not a reliable wall for channel content the agent has learned.
- The agent shows a sensitivity label above its response, but the response does not inherit the label's controls and can be shared further. New Loop components and files it creates do inherit the source label, per the Purview page.
- The Purview page says the agent could summarise, for an authorised user, encrypted items that other channel members cannot open; the user is warned.

**Security & identity**
- The setup page says the agent checks the requesting user's file permissions and will not use files whose labels prevent extraction or whose DLP policies prevent AI use. When it cannot confirm that every recipient has access, it asks the requester before sharing. The [Purview Channel Agent page](https://learn.microsoft.com/purview/ai-teams-channel-agent), however, lists scanning messages in Teams conversations as the only supported DLP capability.
- Processing data from previews can happen outside the EU Data Boundary, according to the setup page.

**Autonomy & actions**
- The agent adds meeting summaries to its knowledge on its own after the 24-hour window. The roadmap describes it sending emails and scheduling meetings; Microsoft Learn does not describe approval steps for those actions.
- The agent searches the web if a user asks it to. The setup page points to the Copilot web search controls for turning this off (see notes below the table).

**Change & support**
- Auto-creation adds an agent to new channels, even when a team owner has turned off **Allow members to add and remove apps**. Expect questions from channel members who see an agent they did not add.

## Cost and licensing

The Teams setup page lists three licences every user must hold: an eligible Microsoft 365 base licence (the eligible list is on Microsoft's Copilot licensing page), an eligible Microsoft Teams licence, and a Microsoft Copilot licence. Tenants with Microsoft 365 (no Teams) licences need separate Teams licences.

The setup page publishes no price, meter or credit charge specific to Channel Agent. Indirect costs are storage for status-report Loop files in channel SharePoint sites, retention of agent interactions under Teams chats retention policies, and admin time to set availability and auto-creation.

## Scope

- **Users:** those with the three licences above who are enabled for the agent. Users who are not enabled can see the agent's presence and messages but cannot interact with it.
- **Who creates it:** owners or members of the team and channel, in standard or shared channels. If the team owner has turned off **Allow members to add and remove apps**, only team owners can create and delete a Channel Agent. Private channels are not supported. One agent per channel.
- **Meetings:** to use the agent in a meeting chat, a user must be a member of the agent's channel; Loop experiences in Teams must be on.
- **Admin role:** the Teams admin center requires the Teams Administrator role.
- **Not supported:** tenants using Customer Key; channels with external users, where the agent is not functional.
- **Clouds and platforms:** The roadmap record lists Worldwide (Standard Multi-Tenant); desktop, Mac, web, iOS and Android.
- **Education:** auto-creation is off by default.

## Governance guidance

### Before rollout
- Decide who should have Channel Agent, then set availability in Teams admin center > Teams apps > Built-in Teams agents > agent > Edit availability (Teams Administrator).
- Decide whether new channels should get an agent automatically, and set auto-creation under Teams admin center > Teams apps > Agent settings > auto-creation.
- Brief the compliance team that the agent may gather context across Information Barriers, and that its answers do not carry label controls.
- Check that Loop experiences in Teams are on (`IsLoopEnabled`) if users will add the agent to meetings.

### At rollout
- Create or extend a retention policy with the **Teams chats** location in the Microsoft Purview portal so Channel Agent interactions are retained as required.
- Tell channel owners that meeting summaries join the agent's knowledge after 24 hours unless someone rejects them, and how to remove the agent from a channel.
- Tell users the agent is not supported in private channels or channels with external users.

### After rollout
- Re-check the Teams setup page for the end of the public preview label and any change to the user requirements.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can use Channel Agent (everyone, specific users or groups, or no one)</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrator role. The cmdlet reference describes Teams apps and does not mention built-in Teams agents; Learn does not publish Channel Agent's app ID.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Built-in Teams agents › agent › Edit availability <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -AppAssignmentType &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Channel Agent app is allowed or blocked, as the setup page gives it</strong><br><small>Tenant</small><br><small class="controls__note">The Teams app management overview says built-in agents are managed from Built-in Teams agents, not Manage apps.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Channel Agent › Actions › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Channel Agent is added automatically to each new channel</strong><br><small>Tenant</small><br><small class="controls__note">On by default; off by default for EDU tenants.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Agent settings › auto-creation <a href="https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Loop experiences in Teams are on, which Channel Agents need in meetings</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint PowerShell. Set-SPOTenant -IsLoopEnabled $false disables Loop components in Teams; organisations with multiple regions (organisation URLs) must disable them in all regions for consistent results.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -IsLoopEnabled $true</code> <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Retention of Channel Agent interactions under the Teams chats location</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Apply the rule to an existing policy with the Teams chats location.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Lifecycle Management › Policies › Retention Policies <a href="https://learn.microsoft.com/purview/ai-teams-channel-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-RetentionComplianceRule -Name &lt;String&gt; -Policy &lt;PolicyIdParameter&gt; -RetentionDuration &lt;days-or-Unlimited&gt; -RetentionComplianceAction &lt;Keep-or-KeepAndDelete&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Two Microsoft pages give different places to switch the agent off. The Channel Agent setup page says to allow or block it on **Manage apps**; the Teams app management overview says built-in Teams agents such as Channel Agent are managed from the **Built-in Teams agents** page, not **Manage apps**. Check both in your tenant.

The setup page says that if all apps are blocked for the organisation, Channel Agents are also blocked. The Teams app management overview separately says built-in agents are no longer controlled by the **Microsoft apps** setting and are managed on **Built-in Teams agents**. The Update-M365TeamsApp cmdlet works on an app ID, and Microsoft Learn does not publish Channel Agent's app ID at the time of writing (November 2026).

Web search by the agent is governed by the **Allow web search in Copilot** policy in Cloud Policy service for Microsoft 365, which applies to Microsoft Copilot and Microsoft Copilot Chat. The setup page warns that turning off web search for users turns it off for all Copilot features that can search the web. See [Data, privacy, and security for web search](https://learn.microsoft.com/copilot/plan/manage-public-web-access).

DLP policies for Teams can scan the messages the agent exchanges with users. Retention policies need a rule before they take effect (New-RetentionComplianceRule).

## Open questions

- Will the Teams setup page drop the public preview label and the Teams Public preview participant requirement, given the roadmap lists General Availability? Watch the Learn page and Message center.
- Does Channel Agent appear in the Microsoft 365 admin center agent inventory, so it can be blocked there as well as in the Teams admin center?
- Will Microsoft document a PowerShell or Graph equivalent for the auto-creation setting under Agent settings?
- What approval does a user give before the agent sends an email or schedules a meeting, as the roadmap describes?
- Will there be an admin setting for the 24-hour window after which meeting summaries join the agent's knowledge?

<!-- rationale
risk: High. Channel Agent is allowed by default and is auto-added to new channels, and Microsoft documents that it may gather context across Information Barriers and that its answers do not carry the controls of a sensitivity label.
cost: Medium. Each user needs a Microsoft Copilot licence on top of an eligible Microsoft 365 base licence and a Teams licence; the Teams setup page publishes no price or meter specific to Channel Agent.
impact: High. Every new channel an eligible user creates gets a Channel Agent by default, and channel members who are not enabled for it still see its presence and messages.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions; Open questions / absence: Microsoft Learn does not describe approval steps for the email action. | Found: Searched: "Channel Agent" "24 hours" admin setting approval email scheduling. Read the Learn setup page and Microsoft Support email instructions; Learn is silent, but Support documents approval. | Fix: Replace the email absence clause with 'Microsoft Support documents that the user reviews the email draft and recipients and selects Allow to send it.' Cite https://support.microsoft.com/office/fc597ed9-4de7-4f36-a532-0887b8577494 and remove the email part of the approval Open question.
- [supported, minor] Risk assessment: Autonomy & actions; Open questions / absence: Microsoft Learn does not describe approval steps for the meeting-scheduling action. | Found: Searched: "Channel Agent" "approval" "schedule". Read the Learn setup page and Microsoft Support scheduling instructions; Learn is silent, but Support documents review and Schedule Meeting. | Fix: Replace the scheduling absence clause with 'Microsoft Support documents that the user reviews the proposed meeting details and selects Schedule Meeting to send invitations.' Cite https://support.microsoft.com/office/2a408119-8b8d-4f82-8166-3f816d86417b and remove the scheduling part of the approval Open question.
- [supported, minor] Risk assessment: Autonomy & actions; Governance controls: web search / applicability: The setup page warns that disabling web search for users also disables it for all Copilot features that search the web. | Found: If you choose to turn off web search for users, this action also turns off web search for all Copilot features in Microsoft products that can search the web. | Fix: After that warning, add 'The web-search policy page also documents a selective option: Disabled in Microsoft Copilot Work mode; Enabled in Microsoft Copilot Web mode and Microsoft Copilot Chat.' Cite https://learn.microsoft.com/copilot/plan/manage-public-web-access. Do not infer how that option affects Channel Agent. | Source: https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The setup page requires each user to hold an eligible Microsoft 365 base license and points to the Copilot licensing page for the eligible list. | Found: An eligible Microsoft 365 base license. For the list of eligible base licenses, see Understand licensing requirements for Microsoft Copilot. | Fix: Remove '(the eligible list is on Microsoft's Copilot licensing page)' from Cost and licensing. The linked page now says Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans, and can also be purchased without a qualifying subscription; it no longer supplies the promised list. Keep the explicitly attributed setup-page prerequisite. | Source: https://learn.microsoft.com/microsoftteams/set-up-channel-agent-teams
- [supported, minor] controls[1].api; Governance controls table / command: Update-M365TeamsApp -Id <app-id> -IsBlocked $true is a documented command for changing a Teams app's state. | Found: Update-M365TeamsApp -Id 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b -IsBlocked $true Unblocks Bookings app (App ID 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b). | Fix: Append to controls[1].note: 'The PowerShell reference describes its -IsBlocked $true example as unblocking an app, and also describes a $false example as unblocking. Do not treat this example as a verified command to block Channel Agent.' The operation and parameter exist, but the reference does not consistently establish the Boolean's effect. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp
- [supported, minor] controls[4].ui; Governance controls table / admin-path: Microsoft Purview portal > Data Lifecycle Management > Policies > Retention Policies reaches the policies for Channel Agent interactions. | Found: In the Microsoft Purview portal, navigate to Data Lifecycle Management > Policies > Retention Policies and create a retention policy with the following policy location: - Teams chats for interactions with a channel agent | Fix: For a static policy, expand the path to 'Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Choose the type of retention policy to create > Static > Choose locations to apply the policy > Teams chats'. Add https://learn.microsoft.com/purview/create-retention-policies to sources. The existing path stops on the correct policy page. | Source: https://learn.microsoft.com/purview/ai-teams-channel-agent
-->
