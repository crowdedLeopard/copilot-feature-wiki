---
title: "Copilot Prompt Gallery: share a custom prompt with a Microsoft Teams team"
slug: "m365-copilot-prompt-gallery-share-a-prompt-to-a-microsoft-teams-team"
roadmapId: 485183
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Users can share prompts they wrote in Copilot Prompt Gallery with a Teams team they belong to. No admin switch is documented; admins can export a team's shared prompts with PowerShell."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Desktop","Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Prompt Gallery is available within Microsoft Copilot or Copilot Chat, and Microsoft's requirements page says a Microsoft Copilot licence isn't required for Copilot Chat. No licence or price specific to sharing prompts with a team is published."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["prompt-gallery","m365-copilot","copilot-chat","teams","sharing","gcc"]
sources:
  - title: "Understand Prompt Gallery in Copilot"
    url: "https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery"
    kind: "learn"
  - title: "Export prompts that users saved, liked, or shared in Copilot Prompt Gallery"
    url: "https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery-export-prompts"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 485183"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485183"
    kind: "roadmap"
videos: []
related: ["m365-copilot-copilot-prompt-gallery-company-wide-prompt-publishing","m365-copilot-share-agents-to-teams","m365-copilot-discover-graph-connector-prompts-in-the-prompt-gallery-when-using-copilot-cha"]
controls:
  - governs: "Tenant-wide switch for sharing prompts with a Teams team"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for Prompt Gallery team sharing among the Copilot settings in the Microsoft 365 admin center at the time of writing (December 2026)."
  - governs: "Export of the prompts shared with a specific team"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Export-PromptsGroupContent -M365TeamsGroupId <team ID> -ExportDirectory <output location>"
      docs: "https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery-export-prompts"
    note: "Read-only export. Needs the Global Administrator role, the CopilotLabDSR script and the MSAL.PS module."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-04-14T16:45:06"
changes:
  - date: "2026-12-09"
    note: "New briefing: sharing Prompt Gallery prompts with a Teams team, with the documented PowerShell export and the missing admin switch."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 45
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "ee2701a393d96c7380c813cb065e677f"
---

## What's changing

Users can share a custom prompt they created in Copilot Prompt Gallery with a Microsoft Teams team, so that the team's members can find and reuse it in Prompt Gallery. The roadmap item describes this as sharing "with members of a Microsoft Teams team from the Copilot Prompt Gallery App".

Microsoft Learn already describes the capability: users can save or share prompts they created, "including sharing prompts with a specific team (in Microsoft Teams) that they're a member of". Prompt Gallery shows Microsoft-curated prompts under **Suggested**, a user's own prompts under **Your Prompts** and team prompts under **Teams**. Prompt Gallery is available within Microsoft Copilot or Copilot Chat. Sharing is something each user chooses to do; Microsoft Learn documents no admin setting that turns it on or off at the time of writing (December 2026).

The roadmap record lists the item as In development, release phase General Availability, with a target of May CY2025, a date that has passed. Microsoft Learn documents team sharing as something users can do. The record lists GCC as the cloud and Desktop and Web as the platforms.

## Why it matters

Team sharing turns a personal prompt into shared content held in a group collection for the team. A prompt can carry more than its text: the export format for team prompts records the person who published it and references to people, files and meetings in the prompt. Anyone who shares a prompt that names a customer, links a document or cites a meeting makes those details visible to the team.

If nobody acts, users who want to share prompts can do so, and the admin view Microsoft Learn documents is a PowerShell export per team. For most tenants this is a communication task rather than a configuration one: tell users what a shared prompt carries, and point organisation-wide prompt needs at the admin-published route instead.

## Risk assessment

**Data exposure**
- A shared prompt keeps its references to people, files and meetings: the team export lists file names and access URLs, meeting subjects, organisers and attendees. Microsoft Learn does not describe whether opening a shared prompt gives a team member access to a referenced file; treat file access as still governed by the file's own permissions until Microsoft says otherwise.
- Prompt Gallery stores user-created prompts in user and group collections in the Microsoft 365 Substrate data store, which Microsoft says are within the tenant boundary and encrypted.

**Security & identity**
- Learn describes sharing as limited to a team the user is a member of, so the audience is that team's membership.
- The documented export needs an account with the Global Administrator role, which Microsoft itself describes as highly privileged.

**Autonomy & actions**
- No change: a shared prompt is text that a team member chooses to run; sharing does not run anything on its own.

**Change & support**
- Microsoft Learn documents no tenant switch for team sharing at the time of writing (December 2026), so expect questions from teams that want to restrict it, and from users who cannot find a prompt a colleague shared to another team.

## Cost and licensing

Prompt Gallery is available within Microsoft Copilot or Copilot Chat ([Understand Prompt Gallery in Copilot](https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery)). Microsoft's [requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) says users need a Microsoft Copilot licence for Microsoft Copilot, and that a Microsoft Copilot licence isn't required for Copilot Chat.

No licence, price or meter specific to sharing prompts with a team is published. The indirect costs are user guidance and the admin time to run the PowerShell export when a team's prompts need reviewing.

## Scope

- **Who can share:** users of Prompt Gallery, to a team they are a member of.
- **Who sees shared prompts:** members of that team, under **Teams** in Prompt Gallery, as the roadmap item describes.
- **Admin tasks:** the export of a team's prompts needs the Global Administrator role, the CopilotLabDSR PowerShell script and the MSAL.PS module.
- **Clouds:** GCC, as the roadmap record lists it.
- **Platforms:** Desktop and Web, per the roadmap record.
- **Status:** In development on the roadmap, target May CY2025; documented on Microsoft Learn.

## Governance guidance

### Before rollout
- Decide whether team-shared prompts are acceptable for teams that handle regulated data, knowing that Microsoft Learn documents no admin switch for team sharing at the time of writing (December 2026).
- Tell users that a prompt shared with a team carries its text and any people, files or meetings it references, and to remove those details before sharing.
- Prepare the export: download the CopilotLabDSR script, install the MSAL.PS module and agree which Global Administrator account runs it.

### At rollout
- Tell owners of teams that handle sensitive work that prompts shared to the team are there for its members to find and reuse.
- Point requests for prompts that everyone should see to organisational prompts (see [publish organisation prompts to every user](/features/m365-copilot-copilot-prompt-gallery-company-wide-prompt-publishing/)) rather than to large teams.

### After rollout
- Run `Export-PromptsGroupContent` for selected teams and review the PromptText and HydratedEntities values in the export.
- Follow up with the user named in PublishedBy when a shared prompt carries details the team should not see.
- Watch the roadmap item and the Prompt Gallery page on Microsoft Learn for an admin setting or a removal method.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for sharing prompts with a Teams team</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for Prompt Gallery team sharing among the Copilot settings in the Microsoft 365 admin center at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Export of the prompts shared with a specific team</strong><br><small>Group</small><br><small class="controls__note">Read-only export. Needs the Global Administrator role, the CopilotLabDSR script and the MSAL.PS module.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Export-PromptsGroupContent -M365TeamsGroupId &lt;team ID&gt; -ExportDirectory &lt;output location&gt;</code> <a href="https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery-export-prompts" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents a PowerShell export for team-shared prompts; it reads data rather than changing it. It runs from the CopilotLabDSR script, which the page links for download, and the page requires the Global Administrator role even though Microsoft recommends least-privileged roles. The team ID the cmdlet needs is found under Teams > Manage teams in the Teams admin center. Microsoft Learn documents no admin method to remove a prompt from a team at the time of writing (December 2026).

## Open questions

- Will Microsoft add a tenant or per-user setting to turn off sharing prompts with a team? Watch the Prompt Gallery page on Microsoft Learn and Message center.
- Can an administrator remove a prompt from a team's collection, or only export it?
- When a shared prompt references a file, does a team member without access to that file see its name, or reach its content when running the prompt?
- Will the export be supported with a role less privileged than Global Administrator, such as AI Administrator?

<!-- rationale
risk: Low. Shared prompts are stored in collections inside the tenant boundary and go only to a team the user belongs to; the exposure is prompt text and its references to people, files or meetings being seen by that team.
cost: Low. Prompt Gallery is part of Microsoft Copilot and Copilot Chat, and Microsoft publishes no separate licence or meter for team sharing; the cost is user guidance and occasional export work.
impact: Low. Only users who choose to share a prompt, and members of the teams they share with, notice the change.
-->

<!-- verifier-findings (2026-12-09, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Sharing does not run anything on its own, and execution always requires a team member's choice. | Found: Searched: '"Prompt Gallery" "shared" "run"'; '"Copilot Prompt Gallery" "use" "Send"'. Opened Prompt Gallery overview, export, Sharing prompts with a Team and Get started writing prompts. These describe sharing and prompt reuse, not an explicit no-execution guarantee. | Fix: Replace the Autonomy & actions bullet with: 'The roadmap describes sharing custom prompts so team members can discover and reuse them in Prompt Gallery.' This retains the documented behavior without an unqualified guarantee about execution.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope / behaviour: Team prompts appear under Teams in Prompt Gallery. | Found: and by team (under Teams). | Fix: Keep the Learn-supported description, but qualify it: 'Learn calls this area Teams; Microsoft's team-sharing instructions call the tab Team prompts.' Cite https://support.microsoft.com/topic/2fa7a228-8645-4dc4-beec-d75d6d0bc752, whose Using your team prompts steps say 'Select the Team prompts tab.' | Source: https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery
- [supported, minor] Why it matters; Governance guidance: At rollout / behaviour: An administrator-published organizational-prompts route exists for organization-wide prompt needs. | Found: Organizational prompts are Microsoft Copilot prompts that your organization creates and publishes for their end users. Administrators can create, view, update, delete, import, and publish prompts so they're shared with users in your organizations. | Fix: Add https://learn.microsoft.com/copilot/manage/organizational-prompts to sources for the statement about the admin-published organizational-prompts route; the linked wiki briefing is not primary evidence. | Source: https://learn.microsoft.com/copilot/manage/organizational-prompts
-->
