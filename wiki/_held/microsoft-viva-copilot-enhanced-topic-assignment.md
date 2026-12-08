---
title: "Viva Glint: Copilot assigns survey comments to topics in the Comments report"
slug: "microsoft-viva-copilot-enhanced-topic-assignment"
roadmapId: 553224
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Where Copilot in Viva Glint is on (its default), a large language model now sorts survey comments into Viva Glint's standard topics. HR admins should decide on the tenant setting and warn report readers about topic trend breaks."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Copilot in Viva Glint requires a Viva Glint, Microsoft Viva Suite or Microsoft Viva Workplace Analytics and Employee Feedback licence; a Microsoft Copilot licence is not required. The licensing page names no separate charge for topic assignment."
audiences: ["service-owner","m365-admin","change-adoption","compliance"]
tags: ["viva-glint","copilot","viva-feature-access-management","ai","survey-results-access","privacy","data-residency"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Viva: Copilot Enhanced Topic Assignment"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553224"
    kind: "roadmap"
  - title: "Use Viva Glint's Comments report"
    url: "https://learn.microsoft.com/viva/glint/reports/comments-report"
    kind: "learn"
  - title: "Manage Viva Glint Copilot access in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    kind: "learn"
  - title: "Data, privacy, and security for Microsoft Copilot in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/copilot-privacy"
    kind: "learn"
  - title: "Introduction to Microsoft Copilot in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/copilot/copilot-admin-intro"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "Whether Copilot in Viva Glint, and with it Copilot-enhanced topic assignment, is on for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["microsoft-viva-enhanced-ai-governance-for-glint-copilot","viva-feature-access-management","microsoft-viva-viva-glint-copilot-assisted-commenting-in-glint-survey-taking","data-residency","microsoft-viva-viva-glint-new-permissions"]
controls:
  - governs: "Whether Copilot in Viva Glint, and with it Copilot-enhanced topic assignment, is on for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage > Off"
      docs: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <ModuleId for Viva Glint> -FeatureId <FeatureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Also turns off comment summarisation and Copilot Highlights. On by default. Changes can take up to 24 hours. The VFAM table lists Copilot in Viva Glint under module Viva Glint."
  - governs: "Which people or groups can use Copilot in Viva Glint features (not topic assignment)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Custom policies for people or groups > Create policy > Off for specific people"
      docs: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <ModuleId for Viva Glint> -FeatureId <FeatureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -GroupIds <group email addresses or object IDs>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "The Comments report page says topic assignment does not apply to custom Glint policies. Up to 10 policies per feature; up to 20 users or groups per policy."
  - governs: "Separate switch for Copilot-enhanced topic assignment"
    scope: "tenant"
    ui: null
    api: null
    note: "The Comments report page says there is no separate toggle; the org-wide Copilot in Viva Glint setting decides it."
  - governs: "Which survey comments, and so which topic results, each Viva Glint user role can view"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > User Roles > role > Permissions > Reporting"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Set by a Viva Glint Service Admin. Access is cumulative across a user's roles. Data access and comment filters are set on the same role."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-10T23:01:27"
changes:
  - date: "2026-12-08"
    note: "New briefing: Copilot-enhanced topic assignment in the Viva Glint Comments report, governed by the org-wide Copilot in Viva Glint setting."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 58
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "b724d803bf65c44f776ff5136beedbf0"
---

## What's changing

Viva Glint now uses a large language model to assign survey comments to its standard topics in the Comments report, wherever **Copilot in Viva Glint** is turned on for the organisation. Microsoft calls this Copilot-enhanced topic assignment. Where Copilot in Viva Glint is off, Viva Glint keeps using its standard natural language processing pipeline. Both approaches feed the same Topics section of the Comments report.

There is nothing new to switch on. The [Comments report page](https://learn.microsoft.com/viva/glint/reports/comments-report) says the feature is automatically available when the org-wide setting for Copilot in Viva Glint is on, that there is no separate toggle, and that admins cannot configure or approve topics before they appear. Copilot in Viva Glint itself is enabled by default ([Introduction to Microsoft Copilot in Viva Glint](https://learn.microsoft.com/viva/glint/copilot/copilot-admin-intro)). The model classifies each comment against the approved topic taxonomy, using the comment and survey context such as the originating question, and Viva Glint stores the topic-comment associations so that a report shows the same topics when reopened.

It covers ad hoc and recurring survey types, with always-on survey types to follow. It does not change historical reporting: it applies to comment reports generated after the feature was released.

The roadmap item is **Launched** for General Availability on the web in the worldwide cloud, with a target of August CY2026. Its description, updated on 18 August 2026, says rollout was planned for end of August through early September.

## Why it matters

The visible risk is a break in topic trends. Microsoft warns that the same comments may be mapped differently under the new approach, so a rise or fall in a topic between the last cycle and the next may reflect the change in mapping rather than a change in what employees said. Leaders who compare topic shares across cycles, or who set focus areas from them, need to hear that before the next results land.

The governance point is that employee feedback is now classified by a large language model unless the organisation has turned Copilot in Viva Glint off, and the documented switch is all or nothing: the org-wide setting decides it, custom policies for groups do not, and turning the setting off also removes Copilot comment summarisation and Copilot Highlights. If nobody acts and the org-wide setting is at its default of on, comment reports for supported surveys use Copilot-enhanced topic assignment.

## Risk assessment

**Data exposure**
- Comments and survey context are sent to a model, which Microsoft says operates within Viva Glint service boundaries, respects confidentiality thresholds and suppression rules, and does not use raw survey responses or user attributes to train foundation models.
- Copilot in Viva Glint follows Viva Glint's data residency commitments; the privacy page says EU processing stays within the EU Data Boundary, while non-EU calls may be routed to other regions during high utilisation. Organisations outside the EU with a residency commitment to employees should read that page.
- Who sees topic results is unchanged in principle: it depends on the user's Viva Glint role having access to Comments report data. Roles are cumulative, so a user with two roles sees the union of their comment access.

**Security & identity**
- No new identity or permission is documented for this feature: topic assignment runs as an internal backend process, which Microsoft says is not exposed as a public topic-generation API.

**Autonomy & actions**
- The model classifies comments without admin review: admins cannot configure or approve topics before they appear. Microsoft says topic assignments may occasionally be inaccurate and should not be the basis for evaluation, promotion, compensation, disciplinary action or other employment decisions.

**Change & support**
- Topic shares may shift between cycles because of the new mapping, which is likely to prompt questions to HR and the Viva Glint admin team.
- A custom VFAM (Viva Feature Access Management) policy that turns Copilot off for a group, such as one set up pending works council approval, is not documented as excluding that group's comments, because the Comments report page says topic assignment is decided at the tenant level.

## Cost and licensing

**Licence.** The [data, privacy and security page](https://learn.microsoft.com/viva/glint/setup/copilot-privacy) says a licence for Viva Glint, Microsoft Viva Suite or Microsoft Viva Workplace Analytics and Employee Feedback is required to access Copilot in Viva Glint, and that a licence for Microsoft Copilot is not required. Copilot-enhanced topic assignment comes with Copilot in Viva Glint, so the same licence covers it.

**Meter.** That page names no separate charge or meter for Copilot in Viva Glint or for topic assignment.

**Indirect costs.** HR and admin time to brief report readers on the topic trend break, and to take the tenant-wide decision if works councils or employee representatives need to be consulted.

## Scope

- **Who:** organisations where Copilot in Viva Glint is on at the org-wide setting. Users see the results if their Viva Glint role can view Comments report data.
- **Surveys:** ad hoc and recurring survey types; always-on survey types are to follow. Reports generated before the release are not reprocessed.
- **Cloud and platform:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web. The VFAM page says its access controls aren't available in GCC-High or DoD.
- **Roles that manage the switch:** the Copilot access page names Global Administrators, Viva Glint Tenant Administrators and AI Administrators.
- **Rollout:** the roadmap item is Launched, with rollout planned for end of August through early September 2026.

## Governance guidance

### Before rollout
- Check the org-wide setting for Copilot in Viva Glint in the Microsoft 365 admin center, so the tenant knows whether comment reports use Copilot-enhanced topic assignment.
- Decide with HR, legal and, where required, employee representatives whether model-based classification of employee comments is acceptable, bearing in mind that the switch is tenant-wide and also controls comment summarisation and Copilot Highlights.
- Review any custom VFAM policies that turn Copilot off for groups, and record that the Comments report page says they do not govern topic assignment.

### At rollout
- Tell managers and HR leaders that topic shares from earlier cycles may not be comparable with new reports, using Microsoft's own caution on the Comments report page.
- Remind report readers that Microsoft says topic assignments should not be used for evaluation, promotion, compensation or disciplinary decisions.
- Allow up to 24 hours for a change to the org-wide setting to take effect, and avoid a second change to the same policy within that time.

### After rollout
- Spot-check topic results against the underlying comments in the first recurring survey cycle after the change.
- Review Viva Glint user roles for users with more than one role, since comment access is cumulative across roles.
- Review the VFAM change logs in Microsoft Purview for changes to the Copilot in Viva Glint policies.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in Viva Glint, and with it Copilot-enhanced topic assignment, is on for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Also turns off comment summarisation and Copilot Highlights. On by default. Changes can take up to 24 hours. The VFAM table lists Copilot in Viva Glint under module Viva Glint.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Manage settings for Microsoft Copilot in Viva Glint › Org-wide setting › Manage › Off <a href="https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;ModuleId for Viva Glint&gt; -FeatureId &lt;FeatureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which people or groups can use Copilot in Viva Glint features (not topic assignment)</strong><br><small>Group</small><br><small class="controls__note">The Comments report page says topic assignment does not apply to custom Glint policies. Up to 10 policies per feature; up to 20 users or groups per policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Manage settings for Microsoft Copilot in Viva Glint › Custom policies for people or groups › Create policy › Off for specific people <a href="https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;ModuleId for Viva Glint&gt; -FeatureId &lt;FeatureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -GroupIds &lt;group email addresses or object IDs&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Copilot-enhanced topic assignment</strong><br><small>Tenant</small><br><small class="controls__note">The Comments report page says there is no separate toggle; the org-wide Copilot in Viva Glint setting decides it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which survey comments, and so which topic results, each Viva Glint user role can view</strong><br><small>Group</small><br><small class="controls__note">Set by a Viva Glint Service Admin. Access is cumulative across a user's roles. Data access and comment filters are set on the same role.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › User Roles › role › Permissions › Reporting <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **The org-wide setting is the control that decides topic assignment.** The Comments report page says Copilot-enhanced topic assignment does not apply to custom Glint policies and is determined at the tenant level, not the role level. Custom policies still decide who can use comment summarisation and Copilot Highlights.
- **Roles disagree between pages.** The [Copilot access page](https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access) says Global Administrators, Viva Glint Tenant Administrators and AI Administrators can manage Copilot in Viva Glint; the [VFAM feature table](https://learn.microsoft.com/viva/feature-access-management) lists Global admin under "Who can manage access".
- **Precedence.** Custom "Off" policies take precedence over custom "On" policies, which take precedence over the org-wide setting. Changes can take up to 24 hours.
- **Audit.** VFAM policy creation, updates and deletions appear in the VFAM change logs in Microsoft Purview.
- See [Viva Feature Access Management](/concepts/viva-feature-access-management/) for how VFAM policies work.

## Open questions

- Does a custom VFAM "Off" policy for a group keep that group's comments out of Copilot-enhanced topic assignment, or only hide Copilot features from those users? Watch the Comments report page on Microsoft Learn.
- When will always-on survey types move to Copilot-enhanced topic assignment, and will Microsoft announce it in Message center?
- Does the requirement to enable a language under General Settings > Comment analytics language before comments are submitted also apply to Copilot-enhanced topic assignment, or only to the standard pipeline?
- Will Microsoft offer a way to reprocess earlier cycles so that topic trends can be compared like for like?

<!-- rationale
risk: Medium. Employee comments are classified by a large language model by default, and the only documented switch is the tenant-wide Copilot in Viva Glint setting; custom group policies do not apply to topic assignment.
cost: Low. Copilot in Viva Glint comes with the Viva Glint, Viva Suite or Workplace Analytics and Employee Feedback licence and needs no Copilot licence; the cost is HR time explaining topic changes.
impact: Medium. Managers, HR leaders and survey owners who read the Comments report see topic results produced a new way, and topic shares may shift between survey cycles.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Why it matters; Governance guidance: Before rollout; Governance controls table / applicability: Turning off the organisation-wide setting also removes comment summarisation and Copilot Highlights. | Found: Scenario 2: Disable at tenant level and enable only for specific people and groups ... Only users in the specified Microsoft Entra security groups (and meeting Viva Glint user role prerequisites) can access Copilot features | Fix: Replace the unqualified collateral-disable statements in the note, table and prose with: 'Turning off the org-wide setting disables topic assignment. For comment summarisation and Copilot Highlights, custom On policies can retain access for eligible users even when the org-wide setting is Off.' The distinction is documented at https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access under Scenario 2. | Source: https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access
- [contradicted, blocker] controls[1].note; Governance controls table / behaviour: The maximum is 10 policies per feature. | Found: You can assign up to 10 policies per feature. An additional one policy per feature can be assigned to the entire tenant. | Fix: Replace 'Up to 10 policies per feature' in the note and rendered table with 'Up to 10 user/group policies per feature, plus one additional tenant-wide policy', preserving the separate 20-users-or-groups limit. Source: https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist's instruction to review VFAM change logs has a corresponding controls-table row. | Found: Checklist: 'Review the VFAM change logs in Microsoft Purview for changes to the Copilot in Viva Glint policies.' The table contains only org-wide access, custom access, a separate topic switch and user-role permissions. | Fix: Remove the final After rollout checklist bullet, 'Review the VFAM change logs in Microsoft Purview for changes to the Copilot in Viva Glint policies.' The supported Audit paragraph can remain as reference information without adding a control row.
-->
