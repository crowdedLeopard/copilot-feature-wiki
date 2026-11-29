---
title: "Microsoft Teams: Facilitator manages Planner tasks and drafts documents from meetings"
slug: "microsoft-teams-facilitator-can-help-manage-tasks-and-create-documents"
roadmapId: 500701
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot-licensed users can ask Facilitator in the meeting chat to create, edit and assign Planner tasks and to draft documents from the discussion. Facilitator is allowed by default; decide whether to keep it on and how to retain its output."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "September CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "The Facilitator setup page says Facilitator is included with a Microsoft Copilot license and subject to available capacity; users also need an eligible Microsoft 365 base licence and a Teams licence. No price specific to task or document creation is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","facilitator","planner","word","m365-copilot","document-generation","write-actions","app-management","retention"]
sources:
  - title: "Microsoft 365 Roadmap 500701"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500701"
    kind: "roadmap"
  - title: "Set up Facilitator in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft Facilitator"
    url: "https://learn.microsoft.com/purview/ai-teams-facilitator"
    kind: "learn"
  - title: "Microsoft Teams Public preview"
    url: "https://learn.microsoft.com/microsoftteams/public-preview-doc-updates"
    kind: "learn"
  - title: "Whether Facilitator, with its task and document skills, is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence and so can prompt Facilitator (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence and so can prompt Facilitator (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which users get Teams public preview features, including the Planner integration (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsupdatemanagementpolicy"
    kind: "learn"
  - title: "Retention of Facilitator interactions in meetings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancepolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-turn-meeting-discussions-into-powerpoint-presentations-with-facilitator","app-management","m365-copilot-planner-capabilities-in-copilot-chat-m365-copilot","microsoft-teams-facilitator-detects-and-answers-questions","licensing"]
controls:
  - governs: "Whether Facilitator, with its task and document skills, is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Facilitator > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Facilitator is allowed by default. Blocking applies to Facilitator as a whole; no separate switch for these skills is documented."
  - governs: "Turning off Facilitator's task and document skills while keeping Facilitator"
    scope: "tenant"
    ui: null
    api: null
    note: "The setup page documents a skill-level setting only for AI-generated notes (IsCollabMeetingNotesFluidEnabled)."
  - governs: "Which users hold a Microsoft Copilot licence and so can prompt Facilitator"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Learn says only licensed users can initiate Facilitator; unlicensed participants see its responses."
  - governs: "Which users get Teams public preview features, including the Planner integration"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams Update policies > policy > Show Teams preview features"
      docs: "https://learn.microsoft.com/microsoftteams/public-preview-doc-updates"
    api:
      kind: "powershell"
      call: "Set-CsTeamsUpdateManagementPolicy -Identity <String> -AllowPublicPreview <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsupdatemanagementpolicy"
    note: "Applies to all Teams public preview features, not only Facilitator."
  - governs: "Retention of Facilitator interactions in meetings"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Lifecycle Management > Policies > Retention Policies"
      docs: "https://learn.microsoft.com/purview/ai-teams-facilitator"
    api:
      kind: "powershell"
      call: "New-RetentionCompliancePolicy -Name <String> -TeamsChatLocation <MultiValuedProperty>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancepolicy"
    note: "Create the policy with the Teams chats location; Security & Compliance PowerShell also needs New-RetentionComplianceRule."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-04T00:15:25"
changes:
  - date: "2026-11-29"
    note: "New briefing: Facilitator's Planner task and document drafting skills, with the app block, licence, preview and retention controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 62
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "bdba1d0baab9c7f2ed1d2cf0ba75906f"
---

## What's changing

Facilitator, the AI agent that sits in Teams meetings, can now act on requests in the meeting chat to manage tasks and write documents. The roadmap item states that, besides the tasks Facilitator captures automatically, users can ask it to create, edit and assign tasks, which sync to Planner, and can assign a document task to Facilitator so that it drafts the document from the meeting discussion, or ask it for a draft on a topic discussed in the meeting.

Microsoft Learn's Facilitator setup page lists "Word document creation in meeting or post meeting" among the generally available capabilities, and "Task tracking integration with Planner" among those in public preview, which needs users to be Microsoft Teams Public preview participants. The same page says Facilitator is allowed by default, that only licensed users can initiate it, and that when a user prompts Facilitator all users in the meeting can view the request and its response. Learn does not describe where drafted documents are saved or which Planner plan the tasks go to.

The roadmap record gives the status as Launched, with a target of September CY2025, release phases General Availability and Targeted Release, the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud. Learn still marks the Planner integration as public preview, so the two sources differ on that part.

## Why it matters

Facilitator moves from taking notes to producing work items and files on request. A task assigned in the meeting syncs to Planner, and a drafted document carries whatever was said in the meeting into a new file. Because Facilitator is allowed by default and any Copilot-licensed participant can prompt it, document drafting reaches licensed users in a tenant that already runs Facilitator without an administrator doing anything, and the Planner part reaches users who take part in Teams Public preview.

The gap that needs a decision is protection, not access. Microsoft Purview lists sensitivity labels and data loss prevention as unsupported for Facilitator AI interactions, and Learn says meeting settings such as Prevent copy and paste and watermarks are not applied to Facilitator's responses. Expect drafts from confidential meetings to need labelling and handling by their owners, and plan retention before relying on the output.

## Risk assessment

**Data exposure**
- Drafts are built from the meeting discussion, and Purview lists sensitivity labels and data loss prevention as not supported for Facilitator AI interactions. Whether a drafted file picks up a label is not yet documented.
- Learn says meeting protections such as Prevent copy and paste and watermarks are not applied to Facilitator's responses, so a sensitive meeting's protections do not extend to what Facilitator writes in chat.
- Where drafted documents are stored, and who can open them, is not yet documented.

**Security & identity**
- Learn says only licensed users can prompt Facilitator; unlicensed participants can see others' prompts and Facilitator's responses but cannot prompt it.
- Learn says Facilitator is not supported in external chats and meetings, which keeps these skills out of meetings with other organisations.

**Autonomy & actions**
- On a prompt, Facilitator creates, edits and assigns Planner tasks for other people. Microsoft has not documented an approval step or which plan receives the tasks.
- Microsoft Learn documents no setting that turns off the task or document skills while keeping Facilitator at the time of writing (November 2026); blocking the Facilitator app is the documented switch.

**Change & support**
- Tasks assigned through Facilitator sync to Planner, so users may find tasks they did not create; expect questions about where they came from and who owns drafts.
- The Planner part is public preview on Learn, so behaviour may change before Learn lists it as generally available.

## Cost and licensing

- **Licence.** The Facilitator setup page says Facilitator is included with a Microsoft Copilot licence and subject to available capacity. Users also need an eligible Microsoft 365 base licence and an eligible Teams licence; with Microsoft 365 (no Teams) licences, separate Teams licences must be bought.
- **Meter.** No meter or per-use charge for Facilitator's task or document skills is published on the setup page.
- **Cap.** No spending control is documented for these skills; who can prompt Facilitator is governed by Copilot licence assignment (controls table, licence row).
- **Indirect costs.** Admin time to decide on the app, retention and preview access, and communication to meeting organisers about drafts and assigned tasks.
- **Not yet published.** A price or capacity limit specific to task and document creation.

## Scope

- **Users.** Users with a Microsoft Copilot licence, an eligible Microsoft 365 base licence and an eligible Teams licence can initiate Facilitator; others in the meeting see its responses.
- **Preview.** The Planner integration is public preview on Learn and needs users to be Microsoft Teams Public preview participants, which the Teams update policy controls.
- **Meetings.** Learn says Facilitator is not supported in 1:1 chats, group chats, or external chats and meetings.
- **Admin role.** The setup page signs in to the Teams admin center with Teams admin credentials to allow or block Facilitator.
- **Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant) and Desktop.
- **Prerequisite.** The setup page lists Loop experiences in Teams turned on for Facilitator in meetings.

## Governance guidance

### Before rollout
- Decide whether Facilitator stays allowed for the organisation in Teams admin center > Teams apps > Manage apps, since its task and document skills come with it.
- Check which users have a Microsoft Copilot licence in the Microsoft 365 admin center, because only they can prompt Facilitator to create tasks or drafts.
- Set the Show Teams preview features option in Teams update policies for the users who should get the preview Planner integration, and no wider.
- Create a Microsoft Purview retention policy with the Teams chats location if Facilitator interactions in meetings must be retained.

### At rollout
- Tell meeting organisers that requests to Facilitator and its replies are visible to everyone in the meeting.
- Ask users to apply a sensitivity label to drafts from confidential meetings, since Purview lists sensitivity labels as not supported for Facilitator AI interactions.

### After rollout
- Search Facilitator interactions in Microsoft Purview eDiscovery or Audit when a draft or task assignment is questioned.
- Watch the Facilitator setup page for the Planner integration moving out of public preview and for any new skill-level setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Facilitator, with its task and document skills, is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Facilitator is allowed by default. Blocking applies to Facilitator as a whole; no separate switch for these skills is documented.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Facilitator › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/facilitator-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Turning off Facilitator's task and document skills while keeping Facilitator</strong><br><small>Tenant</small><br><small class="controls__note">The setup page documents a skill-level setting only for AI-generated notes (IsCollabMeetingNotesFluidEnabled).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence and so can prompt Facilitator</strong><br><small>User</small><br><small class="controls__note">Learn says only licensed users can initiate Facilitator; unlicensed participants see its responses.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users get Teams public preview features, including the Planner integration</strong><br><small>User</small><br><small class="controls__note">Applies to all Teams public preview features, not only Facilitator.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams Update policies › policy › Show Teams preview features <a href="https://learn.microsoft.com/microsoftteams/public-preview-doc-updates" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsUpdateManagementPolicy -Identity &lt;String&gt; -AllowPublicPreview &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsupdatemanagementpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Retention of Facilitator interactions in meetings</strong><br><small>Tenant</small><br><small class="controls__note">Create the policy with the Teams chats location; Security &amp; Compliance PowerShell also needs New-RetentionComplianceRule.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Lifecycle Management › Policies › Retention Policies <a href="https://learn.microsoft.com/purview/ai-teams-facilitator" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-RetentionCompliancePolicy -Name &lt;String&gt; -TeamsChatLocation &lt;MultiValuedProperty&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Blocking Facilitator in Teams admin center blocks the agent as a whole, not only these skills; the setup page also describes app-centric management and app permission policies for allowing Facilitator to a group of users. The setup page says that if all apps are blocked for the organisation, Facilitator is also blocked. The Show Teams preview features setting governs every Teams public preview feature, not only Facilitator's Planner integration; Learn gives **On for users in Current Channel (Preview)** as its default. Purview supports auditing and eDiscovery for Facilitator's notes, moderation and questions and answers in meetings; Learn does not say whether task and document requests are covered in the same way. Creating a retention policy in PowerShell also needs a rule from New-RetentionComplianceRule.

## Open questions

- Where are Word documents that Facilitator drafts saved, and who are they shared with? Watch the Facilitator setup page.
- Which Planner plan receives tasks Facilitator creates, and does assigning a task to a colleague need any confirmation? Watch the setup page and Message center.
- Do Purview audit and eDiscovery capture task and document requests to Facilitator, as they do its notes and questions and answers? Watch the Purview Facilitator page.
- When will the Planner integration be generally available, given that the roadmap shows the item as Launched? Watch the Facilitator setup page.

<!-- rationale
risk: Medium. Facilitator writes new documents and assigns Planner tasks from meeting talk, and Microsoft Purview lists sensitivity labels and data loss prevention as not supported for Facilitator AI interactions.
cost: Low. Microsoft Learn says Facilitator is included with a Microsoft Copilot licence, subject to available capacity; no separate price for the task and document skills is published, so the known cost is admin and communication time.
impact: Medium. Copilot-licensed users who run Facilitator get the skills, and everyone in those meetings sees the requests and Facilitator's replies in the meeting chat.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1]; controls[0].note; Risk assessment: Autonomy & actions; Governance controls / absence: No control turns off task or document skills while keeping Facilitator available; blocking the whole app is the documented switch. | Found: Turning off Planner Agent will also disable document authoring skill of Facilitator. All other Facilitator skills remain unaffected. | Fix: In the existing controls[1] row, narrow governs to 'Turning off Facilitator document authoring while keeping its other skills'; keep ui null, set api to powershell 'Set-PlannerConfiguration -AllowPlannerCopilot $false' with docs https://learn.microsoft.com/planner/turn-off-planner-agent. Replace its note and the repeated no-separate-switch statements with 'Turning off Planner Agent also disables Facilitator document authoring; all other Facilitator skills remain unaffected.' Cite that page. Do not claim this also disables Facilitator task tracking. | Source: https://learn.microsoft.com/planner/turn-off-planner-agent
- [contradicted, blocker] controls[4].api; rendered control table / command: New-RetentionCompliancePolicy -Name <String> -TeamsChatLocation <MultiValuedProperty> sets retention of Facilitator meeting interactions. | Found: Policies are not valid until a rule is added (for retention policies) or a label is added (for retention label policies). | Fix: Replace controls[4].api.call with 'New-RetentionComplianceRule -Policy <PolicyIdParameter> -RetentionDuration <days-or-Unlimited> -RetentionComplianceAction <Keep-or-Delete-or-KeepAndDelete>' and docs with https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancerule. Replace the note with 'In Security & Compliance PowerShell, first create the policy with New-RetentionCompliancePolicy -Name <String> -TeamsChatLocation <MultiValuedProperty>, then add the rule that sets the retention duration and action.' | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancepolicy
- [contradicted, blocker] Why it matters: first paragraph / applicability: In a tenant already running Facilitator, any Copilot-licensed participant has document drafting without any other administrative prerequisite. | Found: Turning off Planner Agent will also disable document authoring skill of Facilitator. All other Facilitator skills remain unaffected. | Fix: Replace the sentence beginning 'Because Facilitator is allowed by default' with 'Facilitator is allowed by default, but turning off Planner Agent also disables its document authoring skill while leaving all other Facilitator skills unaffected. The Planner integration requires Teams Public preview participation.' Cite https://learn.microsoft.com/planner/turn-off-planner-agent for the dependency. | Source: https://learn.microsoft.com/planner/turn-off-planner-agent
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; rendered control table / admin-path: Teams admin center > Teams apps > Manage apps > Facilitator > Allow or Block controls organisation-wide app availability. | Found: In the left rail navigation, select Teams apps > Manage apps. ... Select Facilitator from the app list. In the actions menu, select Allow or Block. | Fix: Expand the path to 'Teams apps > Manage apps > Facilitator > actions menu > Allow or Block' to include the menu heading given by the cited page. | Source: https://learn.microsoft.com/microsoftteams/facilitator-teams
- [supported, minor] controls[4].ui; rendered control table / admin-path: Microsoft Purview portal > Data Lifecycle Management > Policies > Retention Policies is where retention for Facilitator interactions is configured. | Found: In the Microsoft Purview portal, navigate to Data Lifecycle Management > Policies > Retention Policies and create a retention policy ... Teams chats for Facilitator interactions in meetings | Fix: The path stops on the correct policy-list page. For a static policy, expand it to 'Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Choose the type of retention policy to create > Static > Choose locations to apply the policy > Teams chats > Decide if you want to retain content, delete it, or both'. Cite https://learn.microsoft.com/purview/create-retention-policies as well as the Facilitator page. | Source: https://learn.microsoft.com/purview/ai-teams-facilitator
- [contradicted, minor] Governance guidance: At rollout, After rollout; controls / consistency: The checklist tells readers to use sensitivity labels and search Audit or eDiscovery without corresponding controls-table rows. | Found: Ask users to apply a sensitivity label to drafts ... Search Facilitator interactions in Microsoft Purview eDiscovery or Audit ... Table rows cover app blocking, skill disabling, licences, preview and retention, but not labels, Audit or eDiscovery. | Fix: Remove those two checklist bullets, or recast them as advice outside the governance checklist. The sensitivity-label, Audit and eDiscovery checklist steps have no controls-table rows; do not add rows as part of this correction.
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Teams admin center > Teams apps > Manage apps is the place to decide whether Facilitator remains allowed. | Found: In the left rail navigation, select Teams apps > Manage apps. ... Select Facilitator from the app list. In the actions menu, select Allow or Block. | Fix: Complete the checklist route as 'Teams admin center > Teams apps > Manage apps > Facilitator > actions menu > Allow or Block'. | Source: https://learn.microsoft.com/microsoftteams/facilitator-teams
-->
