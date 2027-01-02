---
title: "Microsoft Teams: Facilitator creates PowerPoint presentations from meeting discussions"
slug: "microsoft-teams-turn-meeting-discussions-into-powerpoint-presentations-with-facilitator"
roadmapId: 571296
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Facilitator, the Copilot-licensed Teams meeting agent, will build PowerPoint decks from what was said, chats and shared files in a meeting. Admins should decide who can use Facilitator before the March CY2027 target, as no deck-only switch is documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "March CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "The Facilitator setup page says Facilitator is included with a Microsoft Copilot license and subject to available capacity; users also need an eligible Microsoft 365 base licence and a Teams licence. No price specific to deck creation is published."
audiences: ["m365-admin","compliance","service-owner","change-adoption"]
tags: ["teams","facilitator","powerpoint","m365-copilot","app-management","document-generation","retention","sensitivity-labels","dlp"]
sources:
  - title: "Microsoft 365 Roadmap item 571296"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571296"
    kind: "roadmap"
  - title: "Set up Facilitator in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft Facilitator"
    url: "https://learn.microsoft.com/purview/ai-teams-facilitator"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "App centric management to manage user access to Teams apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Turn off or restrict access to Planner Agent and Planner Agent chat in Planner"
    url: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-facilitator-can-help-manage-tasks-and-create-documents","microsoft-teams-meeting-shared-files","m365-copilot-reference-a-teams-meeting-or-chat-when-creating-a-presentation-with-ag-555884","sensitivity-labels"]
controls:
  - governs: "Who can use Facilitator, including deck creation (everyone, specific users or groups, or no one)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Built-in Teams agents > agent > Edit availability"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType UsersAndGroups"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Applies to all Facilitator skills. Use -OperationType with -Users or -Groups to set the list. The cmdlet reference describes Teams apps and does not mention built-in agents."
  - governs: "Whether the Facilitator app is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Facilitator > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    api: null
    note: "Allowed by default; blocking removes every Facilitator skill. The Update-M365TeamsApp reference describes both -IsBlocked $true and $false as unblocking, so it does not establish the blocking value. Use the admin UI."
  - governs: "Facilitator document authoring, including deck creation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -AllowPlannerCopilot $false"
      docs: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    note: "Also turns off Planner Agent and Planner Agent chat; disables Facilitator document authoring while leaving its other skills unaffected. This is not a deck-only switch."
confidence: "medium"
created: "2026-11-27"
updated: "2027-01-02"
roadmapModified: "2026-12-17T00:04:06"
changes:
  - date: "2026-11-27"
    note: "New briefing: Facilitator PowerPoint deck creation, in preview on Learn and targeted for general availability in January CY2027."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: removed the unsupported -IsBlocked PowerShell call for blocking Facilitator, reworded the autonomy bullet to the roadmap's wording, aligned the availability path and dropped the Audit checklist step."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-12-17"
    note: "Target date moved from January to March CY2027, so the action is now prepare rather than act-now; added the documented storage location for Facilitator meeting data and the Teams Administrator role."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2027-01-02"
    note: "Corrected: the third control row now gives Set-PlannerConfiguration -AllowPlannerCopilot $false, which turns off Facilitator document authoring along with Planner Agent; action moved to act-now as the March CY2027 target is within 60 days."
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 82
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "ab8f059dedb796cbf0284d749815bc9a"
---

## What's changing

Facilitator, the AI agent that sits in Teams meetings, will be able to create a PowerPoint presentation from the meeting. The roadmap item states that a user can ask Facilitator to build the deck "from what was said, chats, and shared files in the meeting", for example a project update, a proposal or a readout for leadership. Facilitator can already draft Word documents: the setup page lists Word document creation in meeting or post meeting as generally available.

Microsoft Learn already lists "PowerPoint deck creation in meeting or post meeting" among Facilitator capabilities in **public preview**, with the example prompt "@Facilitator, Create a product planning PowerPoint deck based on last two meetings for executive review". Preview behaviour may change before general availability. Facilitator is allowed by default, and the setup page documents no setting that turns deck creation off on its own, so each licensed user decides whether to ask for a deck.

Facilitator is a shared participant, not a private assistant: when a user prompts it, everyone in the meeting sees the prompt, and Facilitator posts its response in the meeting conversation for everyone to see. The setup page says Facilitator data in meetings is stored as a .loop file in the Meetings folder of the OneDrive of the user who started Facilitator; it does not say where a generated deck is saved or who it is shared with.

The roadmap record lists the item as **In development**, targeted for **March CY2027**, release phase General Availability, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Mac. Learn describes the same capability as already in public preview; both are reported here.

## Why it matters

This turns meeting content into a portable file with one prompt. A deck that summarises a confidential discussion is easier to forward than a transcript, and the Facilitator setup page says meeting settings such as **Prevent copy and paste** and **Watermarks** are not applied to Facilitator's responses or AI-generated notes. Microsoft Purview's Facilitator page lists sensitivity labels and data loss prevention (DLP) as not supported for Facilitator AI interactions, so the controls many tenants rely on for sensitive meetings may not follow the content into the deck.

If nobody acts, any user who can already use Facilitator will be able to ask for decks once the capability reaches them. The decisions to take before the March CY2027 target are who keeps Facilitator, and how sensitive meetings and the resulting files are handled.

## Risk assessment

**Data exposure**
- Decks draw on spoken content, meeting chat and shared files (roadmap), and the preview example draws on more than one meeting. Content a participant saw only in passing can end up in a file. Whether the deck follows the meeting's sensitivity label is not stated; the setup page says AI-generated notes do not inherit it.
- Purview marks sensitivity labels and DLP as not supported for Facilitator AI interactions, so no DLP rule is documented as stopping sensitive meeting content reaching a deck.

**Security & identity**
- Only licensed users can prompt Facilitator; unlicensed participants can see prompts and responses. Microsoft has not stated whose permissions are used to read shared files or whose storage holds the deck.

**Autonomy & actions**
- A user can ask Facilitator to create a deck from meeting discussions, chats and shared files.

**Change & support**
- Expect questions about where decks are saved and who can open them, and about accuracy of AI-written slides used for leadership readouts. The capability is in preview on Learn, so details may change before the March CY2027 target.

## Cost and licensing

- **Licence:** the [Facilitator setup page](https://learn.microsoft.com/microsoftteams/facilitator-teams) says "Facilitator is included with a Microsoft Copilot license and subject to available capacity". Users also need an eligible Microsoft 365 base licence and an eligible Teams licence. The [Microsoft Copilot licence page](https://learn.microsoft.com/copilot/plan/copilot-license-options) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans.
- **Meter:** no meter or separate price for Facilitator deck creation is published at the time of writing (December 2026).
- **Indirect costs:** admin time to review Facilitator availability and Purview coverage, and communication to meeting organisers. Microsoft has not stated whether decks count against a user's OneDrive storage.

## Scope

- **Users:** licensed users (Microsoft Copilot plus eligible Microsoft 365 and Teams licences) can prompt Facilitator. Using the preview requires being a Microsoft Teams Public preview participant.
- **Meetings:** Facilitator is currently not supported in 1:1 chats, group chats, or external chats and meetings.
- **Prerequisite:** Loop experiences in Teams must be turned on for Facilitator in meetings ([setup page](https://learn.microsoft.com/microsoftteams/facilitator-teams)).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop and Mac, as the roadmap record lists.
- **Rollout:** In development, targeted for March CY2027 (General Availability).

## Governance guidance

### Before rollout
- Decide whether Facilitator stays available to everyone, using Teams admin center > Teams apps > Built-in Teams agents > agent > Edit availability, and narrow it to a pilot group if decks from sensitive meetings are a concern.
- Identify meeting types (board, HR, legal) where organisers rely on watermarks or copy restrictions, and tell those organisers that Facilitator responses are not covered by them.
- Brief compliance staff that Purview lists sensitivity labels and DLP as not supported for Facilitator AI interactions, and agree how decks from labelled meetings will be handled.

### At rollout
- Test deck creation with a pilot meeting and record where the deck is saved and who can open it.
- Tell users that prompts and Facilitator's responses are visible to everyone in the meeting.

### After rollout
- Revisit availability once Microsoft documents where decks are stored and whether labels apply.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can use Facilitator, including deck creation (everyone, specific users or groups, or no one)</strong><br><small>User</small><br><small class="controls__note">Applies to all Facilitator skills. Use -OperationType with -Users or -Groups to set the list. The cmdlet reference describes Teams apps and does not mention built-in agents.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Built-in Teams agents › agent › Edit availability <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType UsersAndGroups</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Facilitator app is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Allowed by default; blocking removes every Facilitator skill. The Update-M365TeamsApp reference describes both -IsBlocked $true and $false as unblocking, so it does not establish the blocking value. Use the admin UI.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Facilitator › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/facilitator-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Facilitator document authoring, including deck creation</strong><br><small>Tenant</small><br><small class="controls__note">Also turns off Planner Agent and Planner Agent chat; disables Facilitator document authoring while leaving its other skills unaffected. This is not a deck-only switch.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -AllowPlannerCopilot $false</code> <a href="https://learn.microsoft.com/planner/turn-off-planner-agent" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Facilitator's own controls govern every Facilitator skill, not decks alone. The setup page documents a per-skill control only for AI-generated notes (`IsCollabMeetingNotesFluidEnabled`, tenant-wide); it documents no setting for PowerPoint deck creation at the time of writing (December 2026).
- Microsoft's pages describe two places to manage Facilitator: the Facilitator setup page uses **Teams apps > Manage apps**, while the Manage apps page says built-in agents such as Facilitator are managed from the **Built-in Teams agents** page, not the Manage apps page. Check which your tenant shows. The Manage apps page says the Teams admin center needs the Teams Administrator role.
- The setup page says that if all apps are blocked for the organisation, Facilitator is also blocked.
- For retention, the Purview Facilitator page says to use a retention policy with the **Teams chats** option for Facilitator AI interactions in meetings, and **OneDrive accounts** for AI-generated notes. It does not name deck files.
- The `Update-M365TeamsApp` reference describes the cmdlet for Microsoft Teams apps and does not mention built-in agents.

## Open questions

- Where is a Facilitator-generated deck saved, and who is it shared with by default? Watch the Facilitator setup page.
- Will decks inherit the meeting's sensitivity label, or can a label be required on them?
- A deck-only switch is not documented; turning off Planner Agent also disables Facilitator document authoring while leaving other Facilitator skills unaffected ([Planner Agent page](https://learn.microsoft.com/planner/turn-off-planner-agent)). Will Microsoft add a deck-only setting?
- Does Purview Audit record deck creation as its own event, alongside the notes, moderation and Q&A activity it lists for Facilitator?
- Will general availability in March CY2027 change the preview behaviour described on Learn, such as drawing on more than one meeting?

<!-- rationale
risk: Medium. Decks are new files built from meeting talk, chat and shared files, and Microsoft Purview lists sensitivity labels and data loss prevention as not supported for Facilitator AI interactions.
cost: Low. Facilitator is included with a Microsoft Copilot licence, so users who already have Facilitator need nothing new; Microsoft has published no separate price for deck creation. Expect admin and communication time.
impact: Medium. Copilot-licensed users who run Facilitator in meetings get the new skill, and everyone in those meetings sees Facilitator's responses in the meeting conversation.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: The setup page describes Facilitator meeting data as stored in a .loop file. | Found: Facilitator data in meetings is stored as a `.loop` file ... Loop file generation has been discontinued as of July 31, 2026. Facilitator live notes remain unaffected. | Fix: After the storage sentence add: 'The same setup page also says Loop file generation for document generation was discontinued on July 31, 2026, while Facilitator live notes remain unaffected.' Do not treat the meeting-data storage description as the location of generated decks. | Source: https://learn.microsoft.com/microsoftteams/facilitator-teams
- [supported, minor] rationale: cost / licensing: Users who already have Facilitator need nothing new for the deck capability. | Found: Facilitator is included with a Microsoft Copilot license and subject to available capacity. ... To use preview experiences, be a Microsoft Teams Public preview participant. | Fix: Replace 'so users who already have Facilitator need nothing new' with 'subject to available capacity; preview users must also be Microsoft Teams Public preview participants'. | Source: https://learn.microsoft.com/microsoftteams/facilitator-teams
- [contradicted, minor] front matter: action; changes: 2027-01-02 / consistency: The page selects act-now solely because the March target is within 60 days, although deck generation requires a user request. | Found: action: "act-now" ... action moved to act-now as the March CY2027 target is within 60 days ... each licensed user decides whether to ask for a deck. | Fix: Set action to 'review'. Replace the action explanation in the latest change note with 'Action is review because deck creation is a user-requested capability; proximity to the roadmap target alone does not make it act-now.'
-->
