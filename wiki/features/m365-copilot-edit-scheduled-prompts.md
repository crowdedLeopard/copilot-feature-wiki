---
title: "Microsoft Copilot: edit the schedule of a scheduled prompt"
slug: "m365-copilot-edit-scheduled-prompts"
roadmapId: 531912
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users with a Microsoft Copilot licence can change when an existing scheduled prompt runs. There is no admin switch; legacy Power Platform scheduled prompts will no longer run after 25 January 2027, so tell their owners to recreate them."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "January CY2026"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's scheduled prompts page says the feature is available to all users with a Microsoft Copilot license. No separate price or meter for scheduled prompts or for editing them is published."
audiences: ["m365-admin","change-adoption"]
tags: ["m365-copilot","copilot-chat","scheduled-prompts","work-iq","power-automate","licensing"]
sources:
  - title: "Manage scheduled prompts for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/manage/scheduled-prompts"
    kind: "learn"
  - title: "Inventory for scheduled prompts"
    url: "https://learn.microsoft.com/copilot/manage/scheduled-prompts-inventory"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes#april-7,-2026"
    kind: "learn"
  - title: "Schedule Copilot prompts"
    url: "https://support.microsoft.com/topic/29dfd5fb-211a-4515-88a6-730b8074e489"
    kind: "docs"
  - title: "Microsoft Copilot (Microsoft 365): Edit Scheduled prompts"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=531912"
    kind: "roadmap"
videos: []
related: ["work-iq","licensing","cloud-policy"]
controls:
  - governs: "Whether scheduled tasks, and editing them, are available in the tenant"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no separate policy setting for this feature; it is available to all users with a Microsoft Copilot license."
  - governs: "Which users hold a Microsoft Copilot licence, and so can schedule and edit prompts"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs Microsoft Copilot as a whole, not scheduling alone."
  - governs: "Inventory of legacy Power Platform scheduled prompts by user"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: ".\\Get-CopilotActions.ps1 -EnvironmentId <EnvironmentId> -UserId <UserId>"
      docs: "https://learn.microsoft.com/copilot/manage/scheduled-prompts-inventory"
    note: "Script published on the page; needs the Power Platform Administrator role. Covers legacy prompts only, not new scheduled tasks."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-21"
roadmapModified: "2026-03-09T23:15:17"
changes:
  - date: "2026-12-05"
    note: "New briefing: schedule editing for Copilot scheduled prompts, with the 31 December 2026 retirement of legacy Power Platform prompts."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: removed the unsupported claim that editing leaves Copilot's data access unchanged and the claims that the licence is the only lever and that removing it removes Copilot; cited the April 7, 2026 release notes for editing steps."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-21"
    note: "Corrected the legacy Power Platform scheduled prompts retirement date to 25 January 2027 throughout, reworded the open questions on the legacy inventory, and reworded the risk rationale."
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "24beca10380fadcab0f4c1dc1813e230"
---

## What's changing

Users can now change the schedule of a Copilot prompt they have already scheduled, rather than deleting and recreating it. The roadmap item states the aim as "Enable customers to edit the scheduled prompt schedule".

Scheduled prompts let users run Copilot prompts at set times and frequencies across Microsoft Teams, Office.com chat and Microsoft Outlook. Microsoft's admin page says the option to create or manage scheduled prompts appears only in the **Work IQ** tab in Microsoft Copilot, and that each user can have up to 10 active and 50 total schedules. The admin page points to Microsoft Support for the user experience; the April 7, 2026 Learn release notes give basic steps to open the scheduled prompts list, select a prompt, adjust its schedule and save.

The feature has moved to a new back end. Microsoft says scheduled tasks no longer use a Power Platform environment, and that the older Power Platform scheduled prompts will be retired on January 25, 2027 and will no longer run after that date. Users who want such a schedule to stay active must create it again as a new scheduled task. Responses from earlier runs stay in users' Copilot chat history.

The roadmap record lists the item as Launched, with a preview date of November CY2025 and a target date of January CY2026, in General Availability and Preview, on Desktop, Mac and Web, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Editing a schedule is a small convenience, but it sits on a feature that changes underneath administrators next month. Microsoft says scheduled prompts are available to all users with a Microsoft Copilot licence and that there is no separate policy setting for them, so if nobody acts, licensed users can create and edit schedules. The **Allow the use of connected experiences in Office** policy, which governs the legacy prompts until their retirement, does not control the new scheduled tasks.

The practical issue is the retirement. Any user who scheduled a prompt under the old Power Platform design will find it no longer runs after 25 January 2027 unless they recreate it. Microsoft says no administrator action is required, but expect support calls after 25 January from users who have not recreated their legacy schedules. A short notice to known owners of legacy prompts avoids that.

## Risk assessment

**Data exposure**
- Microsoft says scheduled task data is processed and stored within the Microsoft 365 compliance boundary.

**Security & identity**
- No change reported. Editing applies to a user's own schedules; Learn describes no new permissions or sign-in step for it.

**Autonomy & actions**
- A scheduled prompt runs without the user present, so an edited schedule can make a prompt run more often. Microsoft documents a ceiling of 10 active and 50 total schedules per user; there is no admin switch to turn scheduling off (see the controls table).

**Change & support**
- Legacy Power Platform scheduled prompts will no longer run after 25 January 2027. Prompts scheduled during the public preview run in Power Automate and do not appear on the Microsoft Copilot scheduled prompts page, so users may not realise which of their schedules are legacy ones.

## Cost and licensing

- **Licence:** Microsoft's [scheduled prompts admin page](https://learn.microsoft.com/copilot/manage/scheduled-prompts) says the feature is available to all users with a Microsoft Copilot license, and that managing scheduled prompts needs the Microsoft Copilot license in the Copilot subscription. Editing a schedule is part of that feature.
- **Meter:** Microsoft publishes no separate price or meter for scheduled prompts or for editing them.
- **Limits:** up to 10 active and 50 total schedules per user, per the same page.
- **Indirect costs:** admin time to inventory legacy prompts (which needs the Power Platform Administrator role) and to tell their owners to recreate them before 25 January 2027.

## Scope

- **Users:** users with a Microsoft Copilot licence, in the Work IQ tab in Microsoft Copilot.
- **Surfaces:** Microsoft Teams, Office.com chat and Microsoft Outlook, per Microsoft's admin page; the roadmap lists Desktop, Mac and Web.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Legacy prompts:** Power Platform scheduled prompts run in a Power Platform environment named **Microsoft 365** by default and are retired on 25 January 2027. Prompts scheduled during the public preview run in Power Automate until they expire.
- **Admin roles:** the legacy inventory needs the **Power Platform Administrator** role, plus the System Administrator role on the scheduled prompts environment.

## Governance guidance

### Before rollout
- Run the legacy inventory script with the Power Platform Administrator role to list users who still have Power Platform scheduled prompts.
- Tell those users to recreate any schedule they want to keep as a new scheduled task before 25 January 2027.
- Check which users hold a Microsoft Copilot licence, since that licence decides who can schedule and edit prompts.

### At rollout
- Tell users that scheduled prompts are created and managed in the Work IQ tab, with up to 10 active and 50 total schedules each.
- Tell help desk staff that preview-era prompts are managed in Power Automate and do not show on the Microsoft Copilot scheduled prompts page.
- Remove the connected experiences policy from any plan to switch scheduling off: Microsoft says it does not control scheduled tasks.

### After rollout
- Rerun the inventory script before 25 January 2027 to confirm which legacy prompts remain.
- Watch the scheduled prompts admin page and Message center for an admin setting for scheduled tasks.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether scheduled tasks, and editing them, are available in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no separate policy setting for this feature; it is available to all users with a Microsoft Copilot license.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence, and so can schedule and edit prompts</strong><br><small>User</small><br><small class="controls__note">Governs Microsoft Copilot as a whole, not scheduling alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Inventory of legacy Power Platform scheduled prompts by user</strong><br><small>User</small><br><small class="controls__note">Script published on the page; needs the Power Platform Administrator role. Covers legacy prompts only, not new scheduled tasks.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>.\Get-CopilotActions.ps1 -EnvironmentId &lt;EnvironmentId&gt; -UserId &lt;UserId&gt;</code> <a href="https://learn.microsoft.com/copilot/manage/scheduled-prompts-inventory" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft says there is no separate policy setting for scheduled tasks, so the Microsoft Copilot licence governs entitlement to schedule and edit prompts. The **Allow the use of connected experiences in Office** Cloud Policy setting applies only to legacy Power Platform prompts until they retire on 25 January 2027; Microsoft says disabling it doesn't affect scheduled tasks. The inventory scripts are published on the [inventory page](https://learn.microsoft.com/copilot/manage/scheduled-prompts-inventory) and need the Az.Accounts and Microsoft.PowerApps.Administration.PowerShell modules; the same page gives a script to delete legacy prompts. They do not list new scheduled tasks.

## Open questions

- Does editing a schedule apply to legacy Power Platform prompts, or only to new scheduled tasks? Watch the scheduled prompts admin page.
- Will Microsoft add an admin setting or report for new scheduled tasks, which do not appear in the legacy Power Platform inventory?
- How can administrators see which users run scheduled tasks, given that the legacy inventory does not cover new scheduled tasks? Watch Message center and the scheduled prompts admin page.

<!-- rationale
risk: Low. Users can adjust the timing of their scheduled prompts, and Learn says scheduled task data is processed and stored within the Microsoft 365 compliance boundary.
cost: Low. Learn says scheduled prompts are available to all users with a Microsoft Copilot licence; the cost is admin time to warn owners of legacy prompts before they retire on 25 January 2027.
impact: Low. Only licensed users who already schedule prompts notice, plus owners of legacy Power Platform prompts who must recreate them.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Surfaces / availability: The admin page describes scheduled prompts across Microsoft Teams, Office.com chat and Microsoft Outlook. | Found: Microsoft Copilot scheduled prompts let users automate Copilot interactions at specified times and frequencies across Microsoft Teams, Office.com chat, and Microsoft Outlook. | Fix: After the surfaces statement add: 'Microsoft's linked Support page describes the new scheduled tasks experience as Copilot Chat on web or Desktop, with Microsoft Teams, Microsoft Outlook and mobile not included in its initial release.' Cite https://support.microsoft.com/topic/29dfd5fb-211a-4515-88a6-730b8074e489, which states those exclusions. | Source: https://learn.microsoft.com/copilot/manage/scheduled-prompts
- [supported, minor] What's changing; Scope: Users; Governance guidance: At rollout / availability: The admin page says creating and managing scheduled prompts is available only in the Work IQ tab. | Found: Scheduled Prompts is available only in the Work IQ tab in Microsoft Copilot. Users won't see the option to create or manage scheduled prompts outside of the Work IQ tab. | Fix: After the Work IQ statement add: 'The linked Support page instead describes management in Task Hub: select the Task icon in the Copilot app's left sidebar header, then the Scheduled tab. Microsoft's pages differ on the management experience.' Cite https://support.microsoft.com/topic/29dfd5fb-211a-4515-88a6-730b8074e489. Replace the At rollout Work IQ instruction with: 'Tell users that the admin page places scheduled prompt management in Work IQ, while the linked Support page directs users to Task Hub.' | Source: https://learn.microsoft.com/copilot/manage/scheduled-prompts
- [supported, minor] Risk assessment: Change & support; Scope: Legacy prompts / behaviour: Prompts scheduled during the public preview continue running in Power Automate until they expire. | Found: If you scheduled a prompt during the public preview, it continues to run in Power Automate until it expires before December 31st 2026. | Fix: Replace the public-preview expiry sentence in Scope with: 'The admin page separately says public-preview prompts continue in Power Automate until they expire before December 31, 2026; it also gives January 25, 2027 as the general Power Platform retirement date.' This preserves both published statements at https://learn.microsoft.com/copilot/manage/scheduled-prompts. | Source: https://learn.microsoft.com/copilot/manage/scheduled-prompts
-->
