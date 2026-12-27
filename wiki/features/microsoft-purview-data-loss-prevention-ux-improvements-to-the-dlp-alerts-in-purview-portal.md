---
title: "Microsoft Purview DLP: alert events and new columns shown on the DLP Alerts page"
slug: "microsoft-purview-data-loss-prevention-ux-improvements-to-the-dlp-alerts-in-purview-portal"
roadmapId: 537275
topic: "governance"
products: ["Microsoft Purview"]
summary: "The DLP Alerts page in the Microsoft Purview portal now shows each alert's events inline and adds Location, rule, policy and rule action columns. Analysts see a new layout; no new setting is described, so admins mainly update runbooks."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's DLP alerts page says all organisations with a DLP subscription (E1, E3, E5, F1, G1, G3, G5) can configure single-event alerts; aggregated alerts need A5, E5 or G5 or a listed add-on. No licence specific to the redesigned alerts page is published."
audiences: ["security","compliance"]
tags: ["purview","dlp","role-groups","administrative-units","defender-xdr","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 537275"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537275"
    kind: "roadmap"
  - title: "Get started with the Data Loss Prevention Alerts dashboard"
    url: "https://learn.microsoft.com/purview/dlp-alerts-dashboard-get-started"
    kind: "learn"
  - title: "Get started with the data loss prevention alerts"
    url: "https://learn.microsoft.com/purview/dlp-alerts-get-started"
    kind: "learn"
  - title: "Learn about data loss prevention"
    url: "https://learn.microsoft.com/purview/dlp-learn-about-dlp"
    kind: "learn"
  - title: "Data Loss Prevention (DLP) scenarios for the Australian Government"
    url: "https://learn.microsoft.com/compliance/anz/pspf-dlp-overview"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Add-RoleGroupMember"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "docs"
videos: []
related: ["microsoft-purview-data-loss-prevention-alert-classification-property-for-dlp-alerts-on-pur","microsoft-purview-data-loss-prevention-user-based-aggregation-of-dlp-alerts","microsoft-purview-data-loss-prevention-rule-based-tagging-and-auto-resolution-of-alerts-ba","role-groups","microsoft-purview-data-loss-prevention-enrich-defender-alerts-graph-api-with-dlp-event-dat"]
controls:
  - governs: "Who can open the DLP alert management dashboard (Purview role group membership)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Role groups that can view the dashboard include Compliance Administrator, Security Operator and Information Protection Analyst. Changing membership needs the Role Management role."
  - governs: "Who can see content preview and matched sensitive content in DLP alerts"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Select the Content Explorer Content Viewer role group, which has the Data classification content viewer role preassigned."
  - governs: "Setting to switch off the redesigned alerts layout or keep the previous one"
    scope: "tenant"
    ui: null
    api: null
    note: "The dashboard's documented view toggle chooses between the standard view and the Alert Triage Agent (preview), not between old and new layouts."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-18T00:00:38"
changes:
  - date: "2026-11-29"
    note: "New briefing on the redesigned DLP Alerts page: inline events, four new columns, and the role groups that control who sees them."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Default state corrected to Not stated: Microsoft has not said the redesign reaches users automatically. Removed a Customize columns step that had no control row."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 60
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "146552257213246ed025d04e3edf738d"
---

## What's changing

The DLP Alerts page in the Microsoft Purview portal now shows the events behind each alert on the alerts page itself, so analysts no longer open a separate view to see them. Microsoft Learn does not describe this redesign yet, so what follows about its behaviour is the roadmap's description.

The roadmap item lists four changes: a unified view with each alert's events on the alerts page; event details such as impacted assets reached in one click instead of four; four new columns (Location, DLP Rule name, DLP Policy name and Rule Action); and cache improvements for faster loading. The roadmap describes the columns as added and the events as now available on the page, and mentions no admin setting to turn them on.

The new columns show data DLP already records. Microsoft's alerts documentation lists Location ("workload where the event was detected"), the matched DLP policy, the matched rule and the actions taken as properties of every alert event. At the time of writing (November 2026), the [DLP Alerts dashboard page](https://learn.microsoft.com/purview/dlp-alerts-dashboard-get-started) still describes the earlier route: open an alert, select **View details**, then use the **Events** tab.

The roadmap item is marked Launched, general availability, with a January CY2026 target, on the web platform, and lists the GCC, GCC High and DoD clouds.

## Why it matters

For a security or compliance team this is a workflow change, not a data or permission change. Analysts who triage DLP alerts in Purview will find the events, and the policy and rule that fired, on the main list, which should shorten triage. Written runbooks, training material and screenshots that walk through View details and the Events tab no longer match what analysts see.

It also matters where your team triages. Microsoft's alerts documentation names the Microsoft Defender XDR dashboard as the recommended place to investigate and manage DLP alerts, and the Purview portal as the place to create and edit policies. Teams that already work DLP alerts in the Defender portal gain nothing from this change; teams that use the Purview page, for example because they lack Defender XDR licensing, are the audience for this improvement; Microsoft has not stated what happens on arrival without administrator action.

## Risk assessment

**Data exposure**
- No new data source: Location, policy name, rule name and actions taken are already listed as properties of every DLP alert event. Content preview and matched sensitive content still require membership of the Content Explorer Content Viewer role group.

**Security & identity**
- No change to who can open the page. Viewing the DLP alert management dashboard requires membership of one of the role groups the dashboard page lists, such as Compliance Administrator, Security Operator or Information Protection Analyst. Administrative unit restricted admins see only the DLP alerts for their administrative unit.

**Autonomy & actions**
- No change: the roadmap describes display and loading changes only, and no new automated action.

**Change & support**
- Analysts trained on the four-click route will meet a different layout, and the Learn page still describes the older steps at the time of writing (November 2026). Expect questions until runbooks are updated.

## Cost and licensing

Microsoft publishes alert licensing by alert configuration on [Get started with the data loss prevention alerts](https://learn.microsoft.com/purview/dlp-alerts-get-started): all organisations with a DLP subscription (E1, E3, E5, F1, G1, E3, G3, E5, G5) can configure single-event alerts, while aggregated alerts need an A5, E5 or G5 subscription, or E1, F1, G1, E3 or G3 with Office 365 Advanced Threat Protection Plan 2, Microsoft Purview Suite or the Microsoft 365 eDiscovery and Audit add-on. The [DLP Alerts dashboard page](https://learn.microsoft.com/purview/dlp-alerts-dashboard-get-started) points to the Microsoft 365 Enterprise Plans and service descriptions for licensing.

No meter is documented for the alerts page. A licence, price or charge specific to this redesign is not yet published. The indirect cost is time to update triage runbooks and brief analysts.

## Scope

- **Who sees it:** people who use the DLP Alerts page in the Microsoft Purview portal (**Data loss prevention** > **Alerts**).
- **Roles:** membership of one of the role groups the dashboard page lists; to access the dashboard you need the *Manage alerts* role and either *DLP Compliance Management* or *View-Only DLP Compliance Management*.
- **Administrative units:** restricted admins see only their administrative unit's alerts.
- **Workloads:** the page shows alerts for DLP policies on Exchange email, SharePoint sites, OneDrive accounts, Teams chat and channel messages, devices, instances, on-premises repositories, and Fabric and Power BI.
- **Clouds:** the roadmap record lists GCC, GCC High and DoD.
- **Platform:** web.
- **Out of scope:** the Microsoft Defender portal's DLP incident views, which the roadmap item does not mention.

## Governance guidance

### Before rollout
- Confirm with your DLP analysts whether alerts are triaged in the Purview portal or in the Microsoft Defender portal, since only the Purview page changes.
- Review membership of the role groups that can open the DLP alert management dashboard (Settings > Roles and scopes > Role groups), so the new inline event details reach only intended analysts.
- Review who holds the Content Explorer Content Viewer role group, which gates content preview and matched sensitive content in alerts.

### At rollout
- Update triage runbooks and screenshots that send analysts through View details and the Events tab.
- Show analysts the Location, DLP Rule name, DLP Policy name and Rule Action columns.

### After rollout
- Ask analysts after a few weeks whether triage time has fallen, and report slow loading or missing events through Microsoft support.
- Recheck the Learn page for updated steps and fold them into your runbooks.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the DLP alert management dashboard (Purview role group membership)</strong><br><small>Tenant</small><br><small class="controls__note">Role groups that can view the dashboard include Compliance Administrator, Security Operator and Information Protection Analyst. Changing membership needs the Role Management role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can see content preview and matched sensitive content in DLP alerts</strong><br><small>Tenant</small><br><small class="controls__note">Select the Content Explorer Content Viewer role group, which has the Data classification content viewer role preassigned.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting to switch off the redesigned alerts layout or keep the previous one</strong><br><small>Tenant</small><br><small class="controls__note">The dashboard's documented view toggle chooses between the standard view and the Alert Triage Agent (preview), not between old and new layouts.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting to switch the redesigned layout off or to keep the previous one at the time of writing (November 2026); the dashboard page's only view toggle switches between the standard view and the Alert Triage Agent (preview). Control over this change is therefore control over who can open the page. Viewing and changing Purview role groups needs a global administrator or the Role Management role, which is assigned only to the Organization Management role group. Membership of the same role groups can be scripted in Security & Compliance PowerShell with Add-RoleGroupMember. On retention, the two Microsoft pages differ: Learn about data loss prevention says alerts are available in the Purview DLP alerts dashboard for 30 days, while the dashboard page says the organisation's audit log retention policy controls how long an alert remains visible.

## Open questions

- Will Microsoft update the DLP Alerts dashboard page to describe the unified view and the four new columns? Watch the Learn page.
- Are the new columns shown by default for every user, or must each analyst add them with Customize columns? Watch the Learn page.
- Does the one-click event detail show content preview or matched sensitive content inline, and does it still respect the Content Explorer Content Viewer role group? Watch the Learn page.
- Is the same redesign planned for Worldwide tenants, given that this roadmap record lists only GCC, GCC High and DoD? Watch the Microsoft 365 roadmap and Message center.

<!-- rationale
risk: Low. The roadmap item describes a layout and performance change to an existing page; the four new columns are event properties Microsoft Learn already lists for DLP alert events, and access stays governed by Purview role groups.
cost: Low. The only cost the sources show is analyst and admin time to update triage runbooks; the alerts page follows the licensing Microsoft publishes for DLP alerts, and nothing specific to this redesign is published.
impact: Low. Only people who triage DLP alerts in the Microsoft Purview portal notice the new layout; end users see nothing.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity; Scope: Administrative units / role: Administrative-unit-restricted administrators see only their administrative unit's DLP alerts. | Found: If you're an administrative unit restricted admin, you'll only see the DLP alerts for your administrative unit. | Fix: Add after this statement: 'The Purview permissions page also states that overlapping Microsoft Entra roles take precedence over scoped Purview assignments and grant unscoped access.' Cite https://learn.microsoft.com/purview/purview-permissions#role-precedence-and-scope-behavior. | Source: https://learn.microsoft.com/purview/dlp-learn-about-dlp
- [contradicted, minor] front matter: impact; rationale: impact / consistency: An impact rating of low fits a redesign noticed by security and compliance analysts using the existing Purview DLP Alerts page. | Found: impact: "low"; "Only people who triage DLP alerts in the Microsoft Purview portal notice the new layout". The assessment scale defines medium as "specific roles such as makers, analysts or one business unit". | Fix: Set impact to "medium" and replace its rationale with: 'Medium. Security and compliance analysts who triage DLP alerts in the Microsoft Purview portal notice the new layout; this is not an end-user interface change.'
-->
