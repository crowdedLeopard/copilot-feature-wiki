---
title: "Microsoft 365 Education Assignments: different content for each student group in one assignment"
slug: "m365-education-assign-different-content-to-learning-groups-in-a-single-assignment"
roadmapId: 568369
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Educators can give each Individual Group in an assignment its own attachments, resources and instructions, and students see only their group's content. Launched; no admin switch is documented, so the work is communication and support."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's A1 products page says students and educators get access to the classroom experience in Microsoft Teams, including assignments. No licence or charge specific to group-differentiated content is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["education","teams","teams-assignments","app-management","data-subject-requests"]
sources:
  - title: "Microsoft 365 Roadmap item 568369"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568369"
    kind: "roadmap"
  - title: "Assignments in Teams for Education"
    url: "https://learn.microsoft.com/microsoftteams/expand-teams-across-your-org/assignments-in-teams"
    kind: "learn"
  - title: "A1 products and features"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/0-start-baseline/baseline-products-features"
    kind: "learn"
  - title: "Set-CsTeamsEducationAssignmentsAppPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseducationassignmentsapppolicy"
    kind: "learn"
  - title: "What's New in Microsoft EDU - Back to School August 2026"
    url: "https://techcommunity.microsoft.com/blog/educationblog/whats-new-in-microsoft-edu---back-to-school-august-2026/4516292"
    kind: "blog"
  - title: "Whether the Assignments app is available to anyone in the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Assignments app is available to anyone in the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["app-management","data-subject-requests","m365-education-classroom-a-dedicated-platform-for-teaching-and-learning"]
controls:
  - governs: "Whether the Assignments app is available to anyone in the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app ID> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Blocks Assignments as a whole, not group-differentiated content alone. The reference's example labels this call 'Unblocks', so check the app's status afterwards."
  - governs: "Tenant switch for group-differentiated content in assignments"
    scope: "tenant"
    ui: null
    api: null
    note: "The Assignments settings Learn lists (guardian digest, MakeCode, Turnitin) and Set-CsTeamsEducationAssignmentsAppPolicy have nothing for group content."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-08"
roadmapModified: "2026-10-01T23:00:07"
changes:
  - date: "2026-12-07"
    note: "New briefing: launched Assignments feature for per-group content; no admin switch documented, with the Assignments app block as the only lever."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected an open question: the August 2026 education blog says moving a student between groups preserves existing student work, so the question now asks only about access to the first group's content."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-08"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "78d350a1bb5e6d7ab909f63eb616e8bd"
---

## What's changing

Educators can map different content (attachments, resources and instructions) to different Individual Groups inside a single assignment, instead of creating one assignment per group. Microsoft Learn does not describe this feature yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item states that students only see the content assigned to their group, that the educator sees the group-to-content mapping before publishing, that differentiated content does not change submission or grading behaviour, and that content is created with the existing Assignment resource workflows, with no new content surfaces. It builds on group assignments: Microsoft's August 2026 education blog describes educators reusing student groups from previous assignments and moving students between groups after publishing.

The roadmap item lists the feature as **Launched**, General Availability, with a target of September CY2026, on Android, Desktop, iOS and Web, for the Worldwide (Standard Multi-Tenant) cloud. No Message center post was supplied for this item.

## Why it matters

For IT this is a teaching change rather than an infrastructure one: the roadmap says content is created with the existing Assignment resource workflows and no new content surfaces, and Microsoft documents no admin setting for it. The practical effects are on support and data handling. Two students in the same class can now open the same assignment and see different materials, which will generate "my classmate has a file I don't" questions for teachers and the helpdesk.

The feature is chosen per assignment by the educator, so nothing changes for a class until a teacher maps content to groups. Groups built by ability (the roadmap's own example is advanced and struggling readers) make the grouping itself sensitive, so it is worth confirming what students can see about other groups before teachers adopt it widely.

## Risk assessment

**Data exposure**
- Teacher files for Assignments are stored in the *Class Files* library of the class team's SharePoint site. The roadmap says students only see their group's content in the assignment; Microsoft has not said whether files mapped to one group are also restricted in that library. Test this before teachers attach anything they would not want the whole class to open.
- Whether students can see the names of other groups, or which group they are in, is not documented. Ability-based group names could be visible to students.

**Security & identity**
- No change: the roadmap describes no new identity, sharing or external access, and the feature uses existing Assignment resource workflows.

**Autonomy & actions**
- No change: the educator maps content and publishes; nothing acts on its own.

**Change & support**
- Students who move between groups after publishing (which the August 2026 blog says educators can now do) may see content change; Microsoft has not described what happens to the content a moved student already had.
- Helpdesk staff can ask users to open the Assignments diagnostic tool (Ctrl+/ on desktop and web) to collect assignment and submission IDs for a support ticket.

## Cost and licensing

Microsoft's *A1 products and features* page says students and educators get access to the classroom experience in Microsoft Teams, including assignments. The Teams PowerShell reference describes the Assignments Service as running for tenants with EDU licenses. No licence, meter or charge specific to group-differentiated content is published. The roadmap states that content is created with the existing Assignment resource workflows.

Indirect costs are teacher guidance, updated helpdesk scripts and any testing of file visibility in a pilot class.

## Scope

- **Users:** educators who build assignments and the students in their classes. Assignments is documented as a Teams for Education feature.
- **Admin surface:** the Assignments app is allowed or blocked in the Teams admin center (see controls).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. No government cloud is listed.
- **Platforms:** Android, Desktop, iOS and Web.
- **Rollout:** Launched, General Availability, target September CY2026.
- **Prerequisites:** not yet published for this feature.

## Governance guidance

### Before rollout
- Test in a pilot class whether a student can open another group's files from the class team's *Class Files* library or the Files tab, and record the result for teachers.
- Brief teaching leads that group names may be visible to students until confirmed otherwise, and suggest neutral group names.
- Decide whether Assignments should stay allowed in Teams apps > Manage apps; blocking it removes Assignments entirely, not just this feature.

### At rollout
- Add a helpdesk note: a student missing materials may be in a group with no content mapped, and the teacher should check the group-to-content mapping before escalating.
- Point helpdesk staff to the Assignments diagnostic tool (Ctrl+/ on desktop and web) for support tickets.

### After rollout
- Update data subject request procedures: teacher files remain searchable with Content Search in *Class Files*, but assignment details stored outside SharePoint are not.
- Watch Message center and the *Assignments in Teams for Education* Learn page for an admin setting or documentation for this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Assignments app is available to anyone in the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Blocks Assignments as a whole, not group-differentiated content alone. The reference's example labels this call 'Unblocks', so check the app's status afterwards.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app ID&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant switch for group-differentiated content in assignments</strong><br><small>Tenant</small><br><small class="controls__note">The Assignments settings Learn lists (guardian digest, MakeCode, Turnitin) and Set-CsTeamsEducationAssignmentsAppPolicy have nothing for group content.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns group-differentiated content on or off at the time of writing (December 2026). The settings the *Assignments in Teams for Education* page lists for Assignments are the weekly guardian email digest (under Education > Parent and guardian settings) and MakeCode and Turnitin (under Education > Assignment settings); the Set-CsTeamsEducationAssignmentsAppPolicy cmdlet's parameters cover the same three and nothing for group content.

The documented lever closest to this feature is the Assignments app itself. Blocking it in Teams apps > Manage apps removes Assignments (and, if also blocked, Grades) for the whole tenant, which is far broader than this feature. The *Assignments in Teams for Education* page also describes a per-user block through app permission policies, but the Teams app management page says app permission policies are deprecated in favour of app centric management; see [/concepts/app-management/](/concepts/app-management/).

## Open questions

- Are files mapped to one group restricted in the class team's *Class Files* library, or can any class member open them there? Watch the *Assignments in Teams for Education* Learn page.
- Can students see other groups' names or the group they are in?
- When an educator moves a student to another group after publishing, does the student lose access to the first group's differentiated content?
- Where is the group-to-content mapping stored, and is it covered by the existing Assignments export and delete scripts for data subject requests?
- Will Microsoft add a tenant setting for this feature in Education > Assignment settings? Watch Message center.

<!-- rationale
risk: Low. The roadmap says content is built with the existing Assignment resource workflows and submission and grading do not change, so the feature stays inside the class's existing data boundary.
cost: Low. Assignments is part of the Teams classroom experience that Microsoft lists in Microsoft 365 A1; no charge for this feature is published, so the cost is teacher guidance and helpdesk time.
impact: Medium. Educators who choose to differentiate notice it, and so do their students, who each see only the content mapped to their group.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; controls[0].note; Governance controls table / command: Update-M365TeamsApp -Id <app ID> -IsBlocked $true is the automation equivalent of blocking the app tenant-wide. | Found: PS C:\> Update-M365TeamsApp -Id 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b -IsBlocked $true Unblocks Bookings app (App ID 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b). | Fix: Replace controls[0].api.call with 'Update-M365TeamsApp -Id <app ID> -AppAssignmentType Noone'. Replace its note with 'The UI blocks Assignments as a whole, not group-differentiated content alone. The PowerShell call sets app availability to No one, which makes the app unavailable to any user.' Keep the existing API reference and cite https://learn.microsoft.com/microsoftteams/app-centric-management, whose No one option is 'Not available to any user' and has the same effect as a blocked app. Do not infer the blocking value of -IsBlocked from its name: the cited reference explicitly describes $true as unblocking. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist asks the teacher to check the group-to-content mapping, but the controls table has no corresponding row. | Found: At rollout: 'the teacher should check the group-to-content mapping before escalating.' The controls table contains only the Assignments app availability control and the undocumented tenant switch. | Fix: The At rollout instruction to check the educator's group-to-content mapping has no controls-table row. Remove 'and the teacher should check the group-to-content mapping before escalating' from that checklist bullet; do not add an unverified control row.
-->
