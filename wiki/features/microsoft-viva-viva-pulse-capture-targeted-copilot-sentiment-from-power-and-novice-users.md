---
title: "Viva Pulse: survey Copilot power users and novice users from automatically built audiences"
slug: "microsoft-viva-viva-pulse-capture-targeted-copilot-sentiment-from-power-and-novice-users"
roadmapId: 557980
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to let change leaders send Viva Pulse surveys to Copilot power users and novice users picked from Copilot usage and organisational data. Its default and controls are not yet documented; review fit and privacy terms."
status: "cancelled"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "July CY2026"
previewDate: "June CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Learn lists Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint and the admin-led trial for sending Pulse requests, and gives Microsoft Copilot licence holders full Viva Pulse functionality. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption","compliance","service-owner"]
tags: ["viva-pulse","viva-insights","copilot-analytics","m365-copilot","viva-feature-access-management","adoption","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 557980"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557980"
    kind: "roadmap"
  - title: "Measure Microsoft Copilot impact with Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/viva-integrations/measure-copilot-impact-in-your-organization"
    kind: "learn"
  - title: "Granular access controls for Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/granular-access-controls"
    kind: "learn"
  - title: "Viva Pulse licensing requirements"
    url: "https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements"
    kind: "learn"
  - title: "Set up the in-app Viva Pulse experience"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    kind: "learn"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-dashboard-targeted-audience-surveys","microsoft-viva-copilot-analytics-power-user-insights-in-copilot-dashboard","viva-feature-access-management"]
controls:
  - governs: "Whether leaders and delegates can use pre-built audience groups for Pulse surveys from the Copilot Dashboard"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId <featureId> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Viva Pulse admin. Setting named Targeted Audience Surveys; on by default for eligible tenants. Not yet documented for power and novice audiences. Get the featureId with Get-VivaModuleFeature."
  - governs: "Whether the Viva Insights web app, which hosts the Copilot Dashboard, is on for the tenant, groups or users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. Off disables the whole app, including the Copilot Dashboard and Copilot Analytics reports."
  - governs: "Minimum number of recipients a Pulse survey needs before it can be sent"
    scope: "tenant"
    ui:
      surface: "Viva Pulse"
      path: "Manage > Privacy > Minimum number of recipients and responses > Minimum recipients"
      docs: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    api: null
    note: "Viva Pulse admin. Value between 3 and 25. Microsoft Learn documents no API for this setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-05"
roadmapModified: "2026-02-26T23:45:10"
changes:
  - date: "2026-12-02"
    note: "New briefing: planned Viva Pulse survey audiences of Copilot power and novice users, with the documented pre-built audience controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Archived: Microsoft marked the roadmap item as cancelled. The briefing is kept for reference."
archived:
  reason: "cancelled"
  date: "2026-12-05"
  lastSeen: "2026-12-05"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 64
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "779187c8c0ad74735582c55b4097a90b"
---

## What's changing

The roadmap item states that Microsoft plans to let change leaders identify and auto-populate Microsoft 365 Copilot power users and novice users, based on organisational attributes and aggregated Copilot usage data, as audiences for Viva Pulse surveys. The aim it gives is to capture sentiment on Copilot use cases, verbatims and learnings, and to show whether audiences need more training or whether parts of the organisation would benefit from upgraded Copilot licences. Microsoft Learn does not describe power or novice survey audiences at the time of writing (December 2026), so what follows about this feature's behaviour is the roadmap's description.

The feature builds on a documented one. Leaders and their delegates can already send a Copilot Pulse survey from the Microsoft Copilot Dashboard to a pre-built audience, which Viva Insights builds from the dashboard filters applied. Learn lists two audiences, **All licensed Copilot users** and **All active Copilot users**, and marks pre-built audience groups as Public Preview. Those groups are privacy-protected: member identities are never revealed to the author or in the report, **Record named responses** is off and cannot be enabled, and only one pre-built group can be used per survey.

The Copilot Dashboard already classifies users by usage level. Learn defines **Power users** as those who average 15 or more Copilot actions per week and have used Copilot in at least 9 of the past 12 weeks, and **Novice users** as those who average at least 1 Copilot action in the past 12 weeks and did not use Copilot in at least 9 of those weeks. Microsoft has not said whether the new audiences will use these definitions.

The roadmap record lists the item as In development, with a preview date of June CY2026 and a target of July CY2026, for General Availability and Preview on Teams and Surface Devices and Web, in Worldwide (Standard Multi-Tenant). Both dates have passed and the record has not been updated since February 2026.

## Why it matters

This feature uses each person's Copilot usage level to decide who a leader can survey. Reports from today's pre-built groups are confidential and aggregated, but the selection itself rests on per-person usage data, and the roadmap ties the results to training and licence decisions. Privacy teams and works councils that agreed to the Copilot Dashboard as a reporting tool may see this as a new use of the same data, and Copilot licence owners should expect survey results to be quoted in requests for licence changes.

Microsoft has not stated what happens on arrival. The existing **Targeted Audience Surveys** setting is on by default for eligible tenants, but Learn does not say whether power and novice audiences will sit under it. No source says existing behaviour changes, so treat it as a decision to review before leaders start using it, not as a deadline.

## Risk assessment

**Data exposure**

- Audiences would be built from organisational attributes and Copilot usage data (roadmap). For today's pre-built groups, Learn says member identities are never revealed to the author or in the report and the survey is not offered to audiences below the minimum recipient count; Learn does not yet extend this to power and novice audiences.
- Copilot impact template results are shared automatically to the Copilot Dashboard, where leaders see sentiment mapped to workplace patterns data collected by Viva Insights. Confirm your privacy notice covers that linkage.

**Security & identity**

- For today's pre-built groups, Learn requires leader access to the Copilot Dashboard, directly or as a delegate; other managers cannot use the pre-built groups. Whoever holds that access can survey these populations, so review Viva Insights web app access (controls table).

**Autonomy & actions**

- The roadmap describes the audience being populated automatically; it does not describe surveys being sent without a leader starting them.

**Change & support**

- Employees surveyed as novice users may ask how they were chosen. Microsoft has not documented what recipients are told about the audience.
- The roadmap preview and target dates have passed with the item still In development, so plan around Message center rather than the record's dates.

## Cost and licensing

- **Licence.** The Viva Pulse licensing requirements page says that to send a Pulse request with the full premium experience a user needs Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint, or the Viva Pulse Admin-led Trial. The Granular access controls page says users with a Microsoft Copilot licence have the full functionality of Viva Pulse, and the Measure Microsoft Copilot impact page lists Microsoft Copilot among the licences that integrate Pulse results into the Copilot Dashboard. The licensing requirements page does not list Microsoft Copilot; the two pages differ.
- **Meter.** Microsoft has published no separate price or meter for power and novice user audiences at the time of writing (December 2026).
- **Indirect costs.** Privacy and works council review, briefing leaders and delegates, and handling questions from surveyed employees.

## Scope

- **Senders:** for today's pre-built groups, leaders with leader access to the Copilot Dashboard and their delegates (Learn). The roadmap describes the users as change leaders.
- **Recipients:** Copilot power users and novice users (roadmap).
- **Roles:** Learn says the Viva Pulse admin controls targeted audience surveys through Viva feature access management and sets the minimum recipient count. The AI Administrator turns the Viva Insights web app, which hosts the Copilot Dashboard, on or off.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap record lists.
- **Platforms:** Teams and Surface Devices, and Web, per the record.
- **Release:** Preview and General Availability, per the record.

## Governance guidance

### Before rollout

- Decide with your privacy team or works council whether Copilot usage levels may be used to choose survey recipients, and record the decision.
- Check the Targeted Audience Surveys policy in Viva feature access management and decide whether leaders and delegates should keep pre-built audiences.
- Review which users and groups have the Viva Insights web app, since dashboard leader access is what Learn requires for pre-built audiences.
- Set the Viva Pulse minimum recipients value to the smallest audience your organisation accepts.

### At rollout

- Check the Learn page on measuring Copilot impact with Viva Pulse for power and novice audiences, and for whether the Targeted Audience Surveys setting covers them.
- Tell leaders and delegates that responses from pre-built groups are confidential and named responses cannot be recorded, as Learn documents for today's groups.

### After rollout

- Review survey results with the Copilot licence owner before using them to move or upgrade licences.
- Revisit the Targeted Audience Surveys policy if employees or works councils raise concerns about being surveyed by usage level.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether leaders and delegates can use pre-built audience groups for Pulse surveys from the Copilot Dashboard</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin. Setting named Targeted Audience Surveys; on by default for eligible tenants. Not yet documented for power and novice audiences. Get the featureId with Get-VivaModuleFeature.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId &lt;featureId&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app, which hosts the Copilot Dashboard, is on for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator. Off disables the whole app, including the Copilot Dashboard and Copilot Analytics reports.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum number of recipients a Pulse survey needs before it can be sent</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin. Value between 3 and 25. Microsoft Learn documents no API for this setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><strong>Viva Pulse</strong><br>Manage › Privacy › Minimum number of recipients and responses › Minimum recipients <a href="https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Targeted Audience Surveys** is documented as controlling whether leaders and delegates can use pre-built audience groups from the Copilot Dashboard. Turned off, the **Start new Pulse survey** button still appears and existing surveys and reports are unaffected. Learn lists only all-licensed and all-active audiences, so whether power and novice audiences fall under this setting is not yet documented.
- The Granular access controls page gives no FeatureID for Targeted Audience Surveys at the time of writing; list Viva Pulse feature IDs with Get-VivaModuleFeature -ModuleId VivaPulse.
- Custom policies for users or groups take precedence over the org-wide setting, and changes take effect within 24 hours.
- Turning off the Viva Insights web app disables the whole app, including the Copilot Dashboard and Copilot Analytics reports, so it is a blunt instrument for this feature.
- Two Learn pages place the minimum recipient setting differently: one says **Admin settings** > **Confidentiality**, the set-up page gives the **Manage** tab > **Privacy** tab.

## Open questions

- Will power and novice user audiences be pre-built audience groups governed by the Targeted Audience Surveys setting, and on by default? Watch Message center and the Learn page on measuring Copilot impact with Viva Pulse.
- Will the audiences use the Copilot Dashboard usage-level definitions (15 or more actions a week, 9 of 12 weeks), and will a changed definition change who is surveyed?
- Will the same protections apply: hidden member identities, no named responses and the minimum recipient count?
- What will a recipient see about why they received the survey?
- When will preview and General Availability reach tenants, given that the roadmap dates of June and July CY2026 have passed?

<!-- rationale
risk: Medium. Survey audiences would be chosen from each person's Copilot usage level; Learn documents privacy protections and an on-by-default switch for today's pre-built audiences, but not yet for power and novice audiences.
cost: Low. Viva Pulse comes with Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or a Microsoft Copilot licence per Learn; the cost shown is admin and privacy review time. No separate price for this feature is published.
impact: Medium. Leaders with Copilot Dashboard access, and the Copilot users they survey, notice it; administrators who do not use Copilot surveys see no change.
-->

<!-- verifier-findings (2026-12-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Today's Pulse reports provide aggregated feedback. | Found: If results are shared, only the aggregate information is viewable by those with whom the results are shared. Authors can choose to share the open text responses with their team members when the reports are shared. | Fix: Add https://learn.microsoft.com/viva/pulse/get-started/privacy-and-data-protection to sources for the statement about aggregated reports. | Source: https://learn.microsoft.com/viva/pulse/get-started/privacy-and-data-protection#protections-for-responders
-->
