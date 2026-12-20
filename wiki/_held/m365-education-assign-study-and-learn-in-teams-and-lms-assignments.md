---
title: "Teams for Education: assign Study and Learn in Teams and LMS assignments"
slug: "m365-education-assign-study-and-learn-in-teams-and-lms-assignments"
roadmapId: 577172
topic: "modern-work"
products: ["Microsoft 365","Microsoft Teams"]
summary: "Educators can attach the Study and Learn AI tutor to Teams and LMS assignments. In K-12 tenants, students aged 13 to 17 reach Study and Learn only after an admin sets the tenant type and their age group."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "November CY2026"
previewDate: "October CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's setup page for learners asks admins to confirm that students have an eligible Microsoft 365 Education A1, A3 or A5 student licence before they use Copilot Chat and Study and Learn. Nothing specific to assigning Study and Learn, or to the educator side, is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["education","teams","copilot-chat","declarative-agents","entra-id","study-and-learn","student-age-group"]
sources:
  - title: "Microsoft 365 Roadmap item 577172"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577172"
    kind: "roadmap"
  - title: "Application card: AI in Microsoft 365 Education"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/1-reference/microsoft-365-education-ai-application-card"
    kind: "learn"
  - title: "Enable Copilot Chat for learners"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners"
    kind: "learn"
  - title: "Manage Microsoft 365 for Education AI Features"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/1-reference/manage-microsoft-365-education-ai-features"
    kind: "learn"
  - title: "Integrating Microsoft products with your Learning Management System (LMS)"
    url: "https://learn.microsoft.com/microsoft-365/lti/"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Set up AI content recommendations in an institution"
    url: "https://learn.microsoft.com/microsoftteams/institution-settings"
    kind: "learn"
  - title: "Whether students are treated as minors or adults by default (tenant type) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-tenant-identifier"
    kind: "learn"
  - title: "Which K-12 students can use Copilot Chat and Study and Learn (age group, in bulk) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-set-student-age-group"
    kind: "learn"
  - title: "Which K-12 students can use Copilot Chat and Study and Learn (age group, in bulk) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser"
    kind: "learn"
videos: []
related: ["microsoft-teams-edu-tenant-type-selection-in-policy-wizard","m365-education-classroom-a-dedicated-platform-for-teaching-and-learning","declarative-agents"]
controls:
  - governs: "Whether students are treated as minors or adults by default (tenant type)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org Settings > Services > Microsoft Education Tenant Identifier"
      docs: "https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-tenant-identifier"
    api: null
    note: "Global Administrator. K-12 treats students as minors until their ageGroup is set to notAdult or adult."
  - governs: "Which K-12 students can use Copilot Chat and Study and Learn (age group, in bulk)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org Settings > Services > Microsoft Education > Manage student age groups > Upload users"
      docs: "https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-set-student-age-group"
    api:
      kind: "powershell"
      call: "Update-MgUser -UserId <user id> -AgeGroup NotAdult"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser"
    note: "Values Minor, NotAdult, Adult; minor is blocked. The bulk upload also grants Consent provided for minor; set the consent value yourself when updating accounts with PowerShell."
  - governs: "A single student's age group"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Users > user > Properties > Parental Controls > Age group"
      docs: "https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-set-student-age-group"
    api:
      kind: "powershell"
      call: "Update-MgUser -UserId <user id> -AgeGroup NotAdult"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser"
    note: "Set the consent value as well when changing an account individually."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-20T23:20:27"
changes:
  - date: "2026-12-04"
    note: "New briefing: assigning Study and Learn in Teams and LMS assignments, with the K-12 tenant type and student age group controls that decide who can open it."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected four held statements: educator visibility of conversations, who can assign Study and Learn, what attachments expose, and the cause of K-12 access problems; completed the agent block path."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 69 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-20"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 66
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "0562c477d045ef63ccda751b81f966f5"
---

## What's changing

Educators can now add Study and Learn to an assignment in Teams Assignments and in assignments created through a learning management system (LMS). The roadmap item says the option comes from Student AI Guidelines, and that students open guided learning support grounded in the assignment's title, instructions and supported files and resources. Microsoft Learn does not describe Student AI Guidelines or the assign option at the time of writing (December 2026), so what follows about how it behaves inside an assignment is the roadmap's description.

Study and Learn itself is documented. Microsoft's application card for AI in Microsoft 365 Education says the Study and Learn agent gives eligible learners age 13 or older tutoring without giving away answers or doing the work for them, and practice activities, and that educators can't view learner conversations in this experience. It works as a Microsoft 365 Copilot declarative agent and uses the models that service selects. Microsoft's LMS integration page describes the Microsoft Teams Assignments LTI (Learning Tools Interoperability) as bringing Assignments, including its generative AI features, into the LMS.

Who can open it depends on tenant settings that already exist. In K-12 tenants, Copilot Chat is off by default for students aged 13 to 17, and an admin must classify the tenant and set each student's age group before they can use Copilot Chat, Study and Learn and Copilot Notebooks. Students under 13 cannot access Copilot Chat. Microsoft has not stated whether the assign option is on for educators on arrival.

The roadmap item is Launched, in General Availability, with a preview date of October CY2026 and a target of November CY2026, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS, Mac and Web.

## Why it matters

This puts an AI tutor inside coursework that educators set. The roadmap says educators can assign Study and Learn; plan for questions from parents and staff as schools adopt it. Educators cannot view learner conversations in the Study and Learn experience.

Microsoft has not stated whether the option appears for educators without admin action. In K-12 tenants where age groups have not been set, students aged 13 to 17 are treated as minors and cannot use Study and Learn, so an educator could assign something those students cannot open. Settle the age group question before educators start using the option.

## Risk assessment

**Data exposure**
- Study and Learn is grounded in the assignment's title, instructions and supported files and resources, according to the roadmap item. Keep material meant only for staff out of student assignments.
- Educators can't view learner conversations in Study and Learn, according to Microsoft's application card. Safeguarding teams cannot rely on the class teacher to review what a student asked.

**Security & identity**
- Access runs on the student's account and its Microsoft Entra ageGroup value. In a K-12 tenant, a student set to minor has no Copilot access regardless of licence; notAdult and adult are allowed. A wrong age group either blocks a student or opens AI to a child under 13.

**Autonomy & actions**
- The application card says Study and Learn can create or read supported learning resources through approved tools, and is not designed for grading, proctoring or assessment. It does not mark the assignment. Learners might try to get round its refusals to complete the work, which the card names as a limitation.

**Change & support**
- Educators will ask why some students cannot open the tutor. In K-12 tenants, check the student's age group when investigating access problems; changes are processed asynchronously and may take time to appear.

## Cost and licensing

Microsoft's page Enable Copilot Chat for learners asks admins to confirm that students have an eligible Microsoft 365 Education A1, A3 or A5 student licence before they use Copilot Chat and Study and Learn. No price, meter or credit rate for assigning Study and Learn is published, and Microsoft has not published which educator licence the assign option needs. The cost a school can plan for is admin time to set the tenant type and age groups, and time to brief educators.

## Scope

- **Users:** educators who create assignments in Teams Assignments or through the LMS; students aged 13 or older who receive them. Study and Learn is documented for learners age 13 or older.
- **K-12 tenants:** students aged 13 to 17 need the tenant classified as K-12 and their ageGroup set to notAdult before they can use Study and Learn.
- **Higher Education tenants:** students are treated as adults by default.
- **Roles:** the setup pages ask admins to sign in as a Global Administrator to set the tenant identifier and age groups.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant); Android, Desktop, iOS, Mac and Web, as the roadmap record lists them.
- **Status:** Launched, General Availability, target November CY2026.

## Governance guidance

### Before rollout
- Check the Microsoft Education Tenant Identifier in the Microsoft 365 admin center and confirm it reads K-12, Higher Education or Other as fits the institution.
- Set the age group of every student account in a K-12 tenant, in bulk from Manage student age groups or with Update-MgUser, so that under-13s stay minor and 13 to 17 year olds are notAdult.
- Agree with teaching and safeguarding leads which assignments may carry Study and Learn, given that educators cannot read learner conversations.

### At rollout
- Brief educators that students set to minor, or not yet given an age group in a K-12 tenant, cannot open Study and Learn from an assignment.
- Test one Teams assignment and one LMS assignment with Study and Learn using representative student accounts for each age group in use.

### After rollout
- Download the student list from Manage student age groups each term and correct new or changed accounts.
- Collect educator and student reports of unsuitable or incorrect tutor responses and send them through product feedback, as the application card recommends.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether students are treated as minors or adults by default (tenant type)</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. K-12 treats students as minors until their ageGroup is set to notAdult or adult.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org Settings › Services › Microsoft Education Tenant Identifier <a href="https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-tenant-identifier" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which K-12 students can use Copilot Chat and Study and Learn (age group, in bulk)</strong><br><small>User</small><br><small class="controls__note">Values Minor, NotAdult, Adult; minor is blocked. The bulk upload also grants Consent provided for minor; set the consent value yourself when updating accounts with PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org Settings › Services › Microsoft Education › Manage student age groups › Upload users <a href="https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-set-student-age-group" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgUser -UserId &lt;user id&gt; -AgeGroup NotAdult</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A single student's age group</strong><br><small>User</small><br><small class="controls__note">Set the consent value as well when changing an account individually.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Users › user › Properties › Parental Controls › Age group <a href="https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-set-student-age-group" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgUser -UserId &lt;user id&gt; -AgeGroup NotAdult</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The documented controls decide which students can reach Study and Learn at all; Microsoft Learn documents no setting specific to assigning it at the time of writing (December 2026). In a K-12 tenant the tenant identifier and the student's age group work together: K-12 treats students as minors until ageGroup is set. The bulk upload also grants the required **Consent provided for minor** value; if you set ageGroup in Microsoft Entra ID, through Microsoft Graph or with PowerShell, set the consent value as well. Both setup pages ask for a Global Administrator.

Two general controls may also bear on this feature, but their pages do not mention Study and Learn. Microsoft 365 admin center > Agents > All agents > agent > Block lets an admin block an agent for the whole organisation ([agent actions](https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions)), and Teams admin center > Education > Institution settings > AI content recommendations turns off generative AI enhancements for Assignments, Classwork, Reading Progress and Insights ([institution settings](https://learn.microsoft.com/microsoftteams/institution-settings)). Test either before relying on it to hide Study and Learn from assignments.

## Open questions

- Is the option to assign Study and Learn on for every educator on arrival, and is there an admin setting to turn it off? Watch Message center and the Manage Microsoft 365 for Education AI Features page.
- Does turning off AI content recommendations in the Teams admin center, or blocking an agent under Agents > All agents, remove Study and Learn from Teams and LMS assignments?
- What are Student AI Guidelines, and can an institution set them centrally or only per assignment?
- Which file types count as the "supported files and resources" that ground Study and Learn, and does it respect sensitivity labels on attached files?
- Are student sessions with Study and Learn recorded in the unified audit log, and can they be found with eDiscovery?

<!-- rationale
risk: Medium. Students get an AI tutor grounded in assignment files and educators can't view their conversations, but K-12 access for 13 to 17 year olds stays off until an admin sets age groups.
cost: Low. Microsoft ties student access to an eligible Microsoft 365 Education A1, A3 or A5 student licence; no separate price or meter for assigning Study and Learn is published, so the known cost is admin and educator time.
impact: Medium. Educators who build assignments and the students aged 13 or over who receive them notice the change; other staff do not.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Open questions: Student AI Guidelines / absence: Microsoft Learn does not describe Student AI Guidelines as of December 2026. | Found: Student AI Guidelines in Microsoft Teams Assignments lets educators define AI use expectations for each assignment. ... If the selected guideline is No AI use allowed, the Copilot launch option isn't shown. | Fix: Replace the absence with 'Microsoft Learn describes Student AI Guidelines as educator-defined expectations for each assignment; selecting No AI use allowed hides the Copilot launch option.' Cite https://learn.microsoft.com/training/modules/guide-assessment-copilot-microsoft-teams/set-ai-guidelines-learners-teams-assignments. Replace 'What are Student AI Guidelines, and can an institution set them centrally or only per assignment?' with 'Can an institution enforce Student AI Guidelines centrally?' The page documents assignment guidelines and Class Team defaults, not central enforcement. | Source: https://learn.microsoft.com/training/modules/guide-assessment-copilot-microsoft-teams/set-ai-guidelines-learners-teams-assignments
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing / absence: Nothing is published about licensing on the educator side. | Found: Generative AI in Teams for Education is available to users with the following SKUs: Microsoft 365 A1/A3/A5 for Faculty/Staff; Office 365 A1/A1 Plus/A3/A5 for Faculty/Staff | Fix: Remove 'or to the educator side' from licensing.notes. Replace 'Microsoft has not published which educator licence the assign option needs' with 'Microsoft lists Microsoft 365 A1/A3/A5 for Faculty/Staff and Office 365 A1/A1 Plus/A3/A5 for Faculty/Staff for generative AI in Teams for Education; no separate licence specific to assigning Study and Learn is published.' Cite the existing Manage Microsoft 365 for Education AI Features source. This states the product-level entitlement without inventing an assignment-specific requirement. | Source: https://learn.microsoft.com/microsoft-365/education/guide/1-reference/manage-microsoft-365-education-ai-features
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Study and Learn does not mark the assignment. | Found: Searched: "Study and Learn" grading proctoring assessment assignment mark. Read application card sections 3, 4 and 7 and Use the Study and Learn Agent. They describe intended-use boundaries and ungraded practice quizzes, not a guarantee that it never marks an assignment. | Fix: Remove 'It does not mark the assignment.' Keep the preceding documented intended-use limitation.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Roles; Governance controls: Both setup pages / role: Setup guidance asks for a Global Administrator when configuring student age groups. | Found: Before you begin ... Sign in as a Global Administrator. ... Step 2: Set student age groups in a K-12 tenant | Fix: Replace 'Both setup pages ask for a Global Administrator' with 'Enable Copilot Chat for learners asks administrators to sign in as a Global Administrator before configuring the tenant identifier and student age groups.' Use the same attribution in Scope: Roles; the separate Set student age group page does not itself state that role. | Source: https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners
- [supported, minor] controls[2].ui; Governance controls table / admin-path: An individual age group is at Microsoft Entra admin center > Users > user > Properties > Parental Controls > Age group. | Found: Select Users and search for the user. ... Select the Properties tab. ... Find the Parental Controls section and select the edit icon. ... Adjust the Age group value from the dropdown menu | Fix: Replace controls[2].ui.path and the rendered path with 'Users > user > Properties > Parental Controls > edit icon > Age group'. The omitted unlabelled edit icon is a minor, not an incorrect navigation label. | Source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-set-student-age-group
-->
