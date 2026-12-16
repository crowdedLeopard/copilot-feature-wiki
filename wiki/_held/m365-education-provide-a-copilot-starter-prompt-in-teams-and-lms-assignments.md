---
title: "Teams for Education: Copilot starter prompts from Student AI Guidelines in Teams and LMS Assignments"
slug: "m365-education-provide-a-copilot-starter-prompt-in-teams-and-lms-assignments"
roadmapId: 577173
topic: "modern-work"
products: ["Microsoft 365","Microsoft Teams"]
summary: "Educators can attach a Copilot starter prompt to an assignment in Teams or LMS Assignments, so students open Copilot with it ready. Optional for educators; check which students can reach Copilot."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "November CY2026"
previewDate: "October CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Students using Copilot Chat need an eligible Microsoft 365 Education A1, A3 or A5 student licence, per Enable Copilot Chat for learners. Microsoft has published no licensing specific to starter prompts or Student AI Guidelines."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["education","teams","copilot-chat","ai","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap item 577173"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577173"
    kind: "roadmap"
  - title: "Enable Copilot Chat for learners"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners"
    kind: "learn"
  - title: "Step 8: Education Tenant Identifier"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-tenant-identifier"
    kind: "learn"
  - title: "Step 9: Set student age group"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-set-student-age-group"
    kind: "learn"
  - title: "Manage Microsoft 365 for Education AI Features"
    url: "https://learn.microsoft.com/microsoft-365/education/guide/1-reference/manage-microsoft-365-education-ai-features"
    kind: "learn"
  - title: "Set up AI content recommendations in an institution"
    url: "https://learn.microsoft.com/microsoftteams/institution-settings"
    kind: "learn"
  - title: "Integrating Microsoft products with your Learning Management System (LMS)"
    url: "https://learn.microsoft.com/microsoft-365/lti/"
    kind: "learn"
  - title: "Whether each K-12 student can use Copilot Chat (ageGroup minor, notAdult or adult) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser"
    kind: "learn"
  - title: "Whether generative AI enhancements are on in Teams for Education apps, including Assignments (existing control) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseducationconfiguration"
    kind: "learn"
videos: []
related: ["microsoft-teams-edu-tenant-type-selection-in-policy-wizard","m365-education-classroom-a-dedicated-platform-for-teaching-and-learning"]
controls:
  - governs: "Tenant-wide switch for Copilot starter prompts and Student AI Guidelines in Assignments"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap describes the prompt as each educator's choice per assignment."
  - governs: "How students are treated by default for Copilot access (K-12, Higher Education or Other)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Show all > Settings > Org settings > Services > Microsoft Education Tenant Identifier"
      docs: "https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners"
    api: null
    note: "Global Administrator. K-12 treats students as minors until ageGroup is set to notAdult or adult."
  - governs: "Whether each K-12 student can use Copilot Chat (ageGroup minor, notAdult or adult)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Microsoft Education > Manage student age groups > Upload users"
      docs: "https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners"
    api:
      kind: "powershell"
      call: "Update-MgUser -UserId <string> -AgeGroup NotAdult"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser"
    note: "Global Administrator per the Learn page. Set ConsentProvidedForMinor too when updating accounts one by one; the bulk upload sets it."
  - governs: "Whether generative AI enhancements are on in Teams for Education apps, including Assignments (existing control)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Education > Institution settings > AI content recommendations"
      docs: "https://learn.microsoft.com/microsoftteams/institution-settings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEducationConfiguration -EduGenerativeAIEnhancements Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseducationconfiguration"
    note: "On by default. Teams Service Administrator for the cmdlet. Its pages do not say it covers starter prompts."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-20T23:20:27"
changes:
  - date: "2026-12-04"
    note: "New briefing: Copilot starter prompts in Teams and LMS Assignments, with the tenant identifier, student age group and AI content recommendations controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "28f13835f554ba91f918867bcc12d364"
---

## What's changing

Educators can add a Copilot starter prompt, taken from Student AI Guidelines, to an assignment in Teams Assignments or in LMS Assignments. When a student opens Copilot from the assignment, the educator's prompt is already in the chat, so the student starts from instructions written for that piece of work.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say how Student AI Guidelines are set, which Copilot experience the student lands in, or whether the student can edit the prompt before sending it.

The roadmap item lists the feature as Launched, in General Availability, with a preview target of October CY2026 and a release target of November CY2026. It lists the Worldwide (Standard Multi-Tenant) cloud and Android, Desktop, iOS, Mac and Web.

## Why it matters

This is a teaching feature that rests on an administrative decision already taken, or not: whether students can use Microsoft Copilot at all. Microsoft's guidance says Copilot Chat is off by default in K-12 tenants for students aged 13 to 17 until an administrator classifies the tenant and sets each student's age group, and students under 13 cannot access Copilot Chat. In a K-12 tenant where that work has not been done, educators may start adding starter prompts that most of their students cannot use, which turns into support calls.

The roadmap describes the prompt as something each educator chooses to provide, and Microsoft Learn documents no admin switch for it at the time of writing (December 2026). Expect it to appear in assignments only where educators adopt it, and plan the communication to educators rather than a tenant change.

## Risk assessment

**Data exposure**
- The roadmap describes the prompt as educator-written text placed in the student's chat. Microsoft has not described any new data the feature reads, and the student's conversation then follows the rules of the Copilot experience they are in.

**Security & identity**
- In a K-12 tenant, students with ageGroup set to minor are not allowed to access Microsoft Copilot, regardless of their licence. Microsoft has not said what a blocked student sees when an assignment offers a starter prompt.

**Autonomy & actions**
- No change: the roadmap describes a prompt ready in the chat, not an action Copilot takes on the student's behalf.

**Change & support**
- Educators who add prompts before student access is set up will get questions from students who cannot open Copilot. Confirm the tenant identifier and age groups first (rows 2 and 3 of the controls table).
- The AI content recommendations switch turns off generative AI enhancements in Assignments and other Teams for Education apps, but its page does not say it governs starter prompts, so do not rely on it to remove them.

## Cost and licensing

Students using Copilot Chat need an eligible Microsoft 365 Education A1, A3 or A5 student licence, according to [Enable Copilot Chat for learners](https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners). Generative AI features in Teams for Education are available to Microsoft 365 A1/A3/A5 for Faculty/Staff and Office 365 A1/A1 Plus/A3/A5 for Faculty/Staff, according to [Manage Microsoft 365 for Education AI Features](https://learn.microsoft.com/microsoft-365/education/guide/1-reference/manage-microsoft-365-education-ai-features).

A licence, price or meter specific to starter prompts or Student AI Guidelines is not yet published. The indirect cost is admin time to set the tenant identifier and student age groups if that has not been done, and time to brief educators.

## Scope

- **Users:** educators who create assignments, and students who open them, in Teams Assignments and LMS Assignments.
- **LMS:** Assignments reaches learning management systems through the Microsoft 365 LTI app; Microsoft's page says LMS administrators control which apps are available to their organisation, and educators control which apps are available to their students.
- **Student access to Copilot:** in K-12 tenants, students aged 13 to 17 need ageGroup set to notAdult; students set to minor are blocked. Higher Education tenants treat students as adults by default.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** Android, Desktop, iOS, Mac and Web, per the roadmap item.
- **Rollout:** Launched, General Availability, release target November CY2026.

## Governance guidance

### Before rollout
- Check that the Microsoft Education Tenant Identifier is set to the right institution type in the Microsoft 365 admin center (Global Administrator).
- Confirm, in a K-12 tenant, that students aged 13 to 17 who should use Copilot have ageGroup set to notAdult, using the Manage student age groups upload or Update-MgUser.
- Decide whether the AI content recommendations setting stays on for Teams for Education, knowing its page does not say it covers starter prompts.

### At rollout
- Tell educators which year groups can open Copilot, so they do not add starter prompts to assignments for students who are blocked.
- Test an assignment with a starter prompt using one account per age group in use, and record what a blocked student sees.

### After rollout
- Re-run the age group download after each term's student intake to confirm new accounts carry the intended value.
- Watch the roadmap item and Message center for documentation of Student AI Guidelines and any admin setting for starter prompts.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Copilot starter prompts and Student AI Guidelines in Assignments</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap describes the prompt as each educator's choice per assignment.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How students are treated by default for Copilot access (K-12, Higher Education or Other)</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. K-12 treats students as minors until ageGroup is set to notAdult or adult.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Show all › Settings › Org settings › Services › Microsoft Education Tenant Identifier <a href="https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether each K-12 student can use Copilot Chat (ageGroup minor, notAdult or adult)</strong><br><small>User</small><br><small class="controls__note">Global Administrator per the Learn page. Set ConsentProvidedForMinor too when updating accounts one by one; the bulk upload sets it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Microsoft Education › Manage student age groups › Upload users <a href="https://learn.microsoft.com/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgUser -UserId &lt;string&gt; -AgeGroup NotAdult</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether generative AI enhancements are on in Teams for Education apps, including Assignments (existing control)</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Teams Service Administrator for the cmdlet. Its pages do not say it covers starter prompts.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Education › Institution settings › AI content recommendations <a href="https://learn.microsoft.com/microsoftteams/institution-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEducationConfiguration -EduGenerativeAIEnhancements Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseducationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or policy setting for starter prompts or Student AI Guidelines at the time of writing (December 2026); the roadmap describes them as the educator's choice per assignment. The documented controls decide whether students can reach Copilot at all: the tenant identifier sets how students are treated by default, and the ageGroup attribute then allows or blocks each student. Both are set by a Global Administrator according to the Learn pages. When ageGroup is set one account at a time through Microsoft Entra ID, Microsoft Graph or PowerShell, the page says to set the consent value as well; the bulk upload sets it for you. Inside an LMS, which Microsoft 365 LTI apps are available is decided by LMS administrators and educators, in the LMS itself.

## Open questions

- Where are Student AI Guidelines defined, by the educator, the school or the tenant, and is there an admin setting for them? Watch the Teams for Education documentation on Microsoft Learn.
- Which Copilot experience does the starter prompt open for students, and does it follow the same age-group rules as Copilot Chat?
- What does a student whose ageGroup is minor see when an assignment offers a starter prompt?
- Does turning off AI content recommendations (EduGenerativeAIEnhancements) remove the starter prompt option from Assignments?
- Does the LMS version need any change to the Microsoft 365 LTI app configuration? Watch the Microsoft 365 LTI pages on Learn.

<!-- rationale
risk: Low. The feature pre-fills a prompt an educator chooses; student access to Microsoft Copilot in education tenants is still decided by the tenant identifier and each student's age group.
cost: Low. No licence or meter specific to starter prompts is published; the known cost is admin time to confirm which students can use Copilot Chat and to brief educators.
impact: Medium. Educators who set assignments and the students in their classes notice it; other users in the tenant do not.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: Microsoft Learn does not describe this feature yet / absence: Microsoft Learn does not describe this feature yet, so its behaviour is known only from the roadmap. | Found: What changed: Educators can now provide a Copilot starter prompt from Student AI Guidelines in Teams and Learning Management System (LMS) Assignments. When students open Copilot, the educator's prompt is already available in the chat. | Fix: Replace the sentence with: "Microsoft Learn's December 15, 2026 release notes also describe educators adding a prompt from Student AI Guidelines to an assignment and students opening Copilot with that prompt ready in chat." Add https://learn.microsoft.com/copilot/improve/release-notes#december-15,-2026 to sources and cite it for this sentence. | Source: https://learn.microsoft.com/copilot/improve/release-notes#december-15,-2026
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / applicability: The student's conversation follows the existing rules of the Copilot experience being used. | Found: Copilot respects your existing Microsoft 365 data permissions and policies - no new data access is granted. | Fix: Add https://learn.microsoft.com/microsoft-365/education/guide/1-reference/configure-microsoft-copilot-security-education to sources and cite it for the sentence about the student's conversation following the rules of the Copilot experience. | Source: https://learn.microsoft.com/microsoft-365/education/guide/1-reference/configure-microsoft-copilot-security-education
-->
