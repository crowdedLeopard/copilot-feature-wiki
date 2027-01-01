---
title: "Planner: custom templates in Teams shared and private channels"
slug: "planner-custom-templates-in-shared-and-private-channels-in-microsoft-teams"
roadmapId: 582255
topic: "modern-work"
products: ["Microsoft Teams","Planner"]
summary: "Planner users in Teams shared and private channels will be able to publish a plan as a custom template and reuse templates published to that channel. Microsoft documents no template switch; review the channel Planner tab setting."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "January CY2026"
risk: "low"
cost: "none"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Planner service description lists Templates and duplicate plan as included with Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, in unified plans. Teams integration requires a Microsoft Teams licence. Nothing specific to channel templates is published."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["planner","teams","channels","sharepoint","ediscovery"]
sources:
  - title: "Microsoft 365 Roadmap 582255"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582255"
    kind: "roadmap"
  - title: "Export and manage Planner custom template data"
    url: "https://learn.microsoft.com/planner/export-manage-custom-template"
    kind: "learn"
  - title: "Disable Planner tab in shared and private channels"
    url: "https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels"
    kind: "learn"
  - title: "Microsoft Planner support in Microsoft Purview"
    url: "https://learn.microsoft.com/planner/planner-in-purview"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Shared channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/shared-channels"
    kind: "learn"
  - title: "Security, privacy, and compliance in Microsoft Planner"
    url: "https://learn.microsoft.com/planner/planner-security-privacy-compliance"
    kind: "learn"
videos: []
related: ["planner-tab-support-for-shared-and-private-channels-in-microsoft-teams-in-gcc-gcc-h-and-do","microsoft-teams-private-channels-increased-limits-and-transition-to-group-compliance","ediscovery"]
controls:
  - governs: "Whether Planner plans can be used in Teams shared and private channels"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false"
      docs: "https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels"
    note: "Enabled by default. Turning it off blocks existing channel plans and the creation of new ones, not templates alone."
  - governs: "Tenant-wide switch for Planner custom templates"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented for channels or for groups at the time of writing (December 2026)."
  - governs: "Whether the Planner app is available in Teams (coarse alternative)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Organisation-wide; not specific to templates or channels. The Update-M365TeamsApp reference describes its -IsBlocked $true example as unblocking the app; use the Teams admin center Block action until that is clarified."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: custom templates for Planner in Teams shared and private channels, with the channel Planner tab switch and template storage rules."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: removed the Update-M365TeamsApp blocking command, whose reference describes -IsBlocked $true as unblocking; narrowed the channel-plan check and the autonomy statement; added shared-channel and Planner security sources."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: the Planner app row now gives Update-M365TeamsApp -IsBlocked as its PowerShell operation, keeping the warning that the reference's examples describe the Boolean values inconsistently."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 63
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8d4e4646bf3cb86299b267f4ab295350"
---

## What's changing

Planner will let members of Microsoft Teams shared and private channels use custom templates: publish a channel plan as a new template, or start a plan from a template already published to the channel. The roadmap item is the only source about the channel case; Microsoft Learn documents custom templates for plans shared with a Microsoft 365 group, and that is the behaviour described below.

On the Learn page for custom templates, a user selects **Publish as template** on an existing plan, and Planner saves a definition of the plan that can include goals, buckets, task notes, task labels, task attachments and task checklists. Premium plans are not currently supported. For group plans, the template is stored as a `.plat` file in the group's SharePoint site, inherits that site's permissions, and is available only to members of the group; by default, external users cannot access or use it. Microsoft has not stated where channel templates are stored or who in a shared channel can use them.

The roadmap item is **In development**, with general availability targeted for February CY2027 and a preview date of January CY2026, which is already past while the status still reads In development. It lists Worldwide (Standard Multi-Tenant) and the web platform. Microsoft has not stated whether the capability arrives on by default.

## Why it matters

For most tenants this is a convenience feature for channel members. The service-owner interest is where the template file goes. A template carries task notes and attachments out of the plan into a separate file that outlives the plan: Microsoft says deleting the originating plan does not delete the template. In a private or shared channel, the content is usually there because it is restricted, so expect owners to ask where the copy lives and who can open it.

Microsoft has not stated what happens on arrival. No source says existing plans or channel behaviour change. In tenants that have turned off the Planner tab in shared and private channels with `AllowTeamsChannelContainerAccess`, users cannot reach or create channel plans; Microsoft has not said how channel templates behave there.

## Risk assessment

**Data exposure**
- Publishing a template can copy task notes and task attachments into a template file. For group plans that file inherits the SharePoint site's permissions; Microsoft has not documented the storage location or permissions for templates published from a shared or private channel.
- Microsoft Purview's Planner page lists shared and private channel plans as unsupported for eDiscovery content search and legal hold. Plans created from these templates inside channels fall in that category.

**Security & identity**
- Shared channels can include people from other organisations. The Learn page says external users cannot access or use a group template by default, but does not address shared channel members from another tenant.

**Autonomy & actions**
- The roadmap describes users creating, publishing and reusing templates.

**Change & support**
- Users may expect premium plan templates in channels; the custom template page says premium plans are not currently supported.

## Cost and licensing

The Microsoft Planner service description lists **Templates and duplicate plan** as available with Microsoft 365 suites, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, with a footnote that it is currently available only in unified plans. The same page says Teams integration requires a Microsoft Teams licence.

The service description publishes no meter for templates. The indirect cost is admin time to decide whether channel plans stay enabled and to answer questions about where template files live. Nothing specific to custom templates in channels is published.

## Scope

- **Who:** members of Teams shared and private channels who use a Planner tab (roadmap item).
- **Plans:** the custom template page says premium plans are not currently supported.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web.
- **Release phase:** Preview and General Availability; preview date January CY2026, general availability target February CY2027.
- **Prerequisite:** the Planner tab in shared and private channels, which the Learn page says is enabled by default and which `Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false` turns off.

## Governance guidance

### Before rollout
- Check the current value of `AllowTeamsChannelContainerAccess` with `Get-PlannerConfiguration` to know whether channel plans are enabled in your tenant.
- Identify shared channels with members from other organisations whose owners use Planner tabs, and tell them a template may copy task notes and attachments.
- Tell records management that Microsoft lists plans in shared and private channels as unsupported for Purview eDiscovery content search and legal hold.

### At rollout
- Tell channel owners that premium plans cannot be published as templates.
- Search SharePoint for `*.plat` files in sites you have access to after SharePoint indexing completes; Microsoft documents this discovery method for existing custom templates.

### After rollout
- Re-read the custom template Learn page for a section on shared and private channels, and update guidance on storage and external access.
- Use `Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false` if channel plans must be withdrawn, knowing it also blocks existing channel plans.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Planner plans can be used in Teams shared and private channels</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Turning it off blocks existing channel plans and the creation of new ones, not templates alone.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false</code> <a href="https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for Planner custom templates</strong><br><small>Tenant</small><br><small class="controls__note">Not documented for channels or for groups at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams (coarse alternative)</strong><br><small>Tenant</small><br><small class="controls__note">Organisation-wide; not specific to templates or channels. The Update-M365TeamsApp reference describes its -IsBlocked $true example as unblocking the app; use the Teams admin center Block action until that is clarified.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns custom templates on or off separately, for channels or for groups, at the time of writing (December 2026). The nearest control is the tenant-wide Planner tab switch for shared and private channels; Learn documents it as a PowerShell setting, and turning it off blocks access to existing channel plans and the creation of new ones, not just templates. The Learn page says to sign in with Microsoft Entra admin credentials and use a local PowerShell window, not Azure Cloud Shell. Blocking the Planner app in Teams is coarser still: it removes Planner from Teams for the whole organisation. For group templates, access follows the permissions of the SharePoint site where the `.plat` file is stored.

## Open questions

- Where are templates published from a shared or private channel stored: in the channel's own SharePoint site, or elsewhere? Watch the custom template Learn page.
- Can members of a shared channel from another organisation use or publish a channel template, given that external users cannot use group templates by default?
- Are channel template files covered by Purview eDiscovery, given that shared and private channel plans are not?
- Does the capability arrive on for every tenant with channel plans enabled, or is there a separate switch? Watch Message center for a post about this roadmap item.

<!-- rationale
risk: Low. Templates copy plan structure, notes and attachments that channel members can already see, and Microsoft restricts a template to the members of the group it is shared with.
cost: None. The Planner service description lists templates as included with Microsoft 365 suites, as well as with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.
impact: Low. Only members of shared and private channels who use a Planner tab and choose to publish or reuse a template will notice.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Risk assessment; Governance guidance; rationale: risk / behaviour: Publishing and reusing a template can carry task attachments into the reusable content. | Found: Only the items you select are copied when a member creates a new plan from the template. Task status and progress are reset in the new plan. Note: Task attachments get copied as links. | Fix: Replace 'task attachments' with 'task attachment links' wherever the briefing describes copied template content, including What's changing, Why it matters, Risk assessment, Governance guidance and the risk rationale. Cite https://support.microsoft.com/planner/use-custom-templates-microsoft-planner, which states: 'Task attachments get copied as links.' | Source: https://support.microsoft.com/planner/use-custom-templates-microsoft-planner
- [supported, minor] controls[0].api; Scope; Governance guidance; Governance controls / command: Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false disables Planner tabs in shared and private channels tenant-wide. | Found: Open PowerShell and run the following command to disable the Planner tab for shared and private channels in your tenant. Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false | Fix: Add: 'Microsoft documentation differs: https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels documents Planner tabs and this disabling command for shared and private channels, while https://learn.microsoft.com/microsoftteams/private-channels says private channels do not support Planner tabs.' Cite https://learn.microsoft.com/microsoftteams/private-channels. | Source: https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels
-->
