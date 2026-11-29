---
title: "Microsoft Purview DLP: classify alerts as true, false or benign positive in the Purview portal"
slug: "microsoft-purview-data-loss-prevention-alert-classification-property-for-dlp-alerts-on-pur"
roadmapId: 542791
topic: "governance"
products: ["Microsoft Purview"]
summary: "DLP alerts in the Microsoft Purview portal gain a classification (True Positive, False Positive, Benign Positive) beside status. Analysts set it per alert; no admin switch is documented. Agree how your team uses it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states that all organisations with a DLP subscription (E1, E3, E5, F1, G1, G3, G5) can configure single-event DLP alerts. No licence, add-on or meter specific to alert classification is published at the time of writing (November 2026)."
audiences: ["security","compliance"]
tags: ["purview","dlp","defender-xdr","microsoft-graph","role-groups","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 542791"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542791"
    kind: "roadmap"
  - title: "Get started with the Data Loss Prevention Alerts dashboard"
    url: "https://learn.microsoft.com/purview/dlp-alerts-dashboard-get-started"
    kind: "learn"
  - title: "Get started with the data loss prevention alerts"
    url: "https://learn.microsoft.com/purview/dlp-alerts-get-started"
    kind: "learn"
  - title: "Learn about investigating data loss prevention alerts"
    url: "https://learn.microsoft.com/purview/dlp-alert-investigation-learn"
    kind: "learn"
  - title: "alert resource type"
    url: "https://learn.microsoft.com/graph/api/resources/security-alert?view=graph-rest-1.0"
    kind: "docs"
  - title: "Security enum values"
    url: "https://learn.microsoft.com/graph/api/resources/enums-security?view=graph-rest-1.0"
    kind: "docs"
  - title: "Who can open and manage alerts in the DLP Alerts dashboard (Purview role-group membership) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Who can open and manage alerts in the DLP Alerts dashboard (Purview role-group membership) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Classification of a DLP alert in its Microsoft Defender XDR alert record (Microsoft Defender portal)"
    url: "https://learn.microsoft.com/defender-xdr/investigate-alerts"
    kind: "learn"
  - title: "Classification of a DLP alert in its Microsoft Defender XDR alert record (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-alert-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-purview-introducing-irm-alert-classification","microsoft-purview-data-loss-prevention-sla-based-alert-reporting-dashboard","microsoft-purview-data-loss-prevention-rule-based-tagging-and-auto-resolution-of-alerts-ba","microsoft-purview-data-loss-prevention-user-based-aggregation-of-dlp-alerts","role-groups"]
controls:
  - governs: "Tenant-wide switch for the DLP alert classification property"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting to enable or disable classification at the time of writing (November 2026)."
  - governs: "Who can open and manage alerts in the DLP Alerts dashboard (Purview role-group membership)"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Dashboard access needs the Manage alerts role plus DLP Compliance Management or View-Only DLP Compliance Management. Editing role groups needs Role management."
  - governs: "Classification of a DLP alert in its Microsoft Defender XDR alert record"
    scope: "other"
    ui:
      surface: "Microsoft Defender portal"
      path: "Incidents & alerts > Alerts > alert > Manage alert"
      docs: "https://learn.microsoft.com/defender-xdr/investigate-alerts"
    api:
      kind: "graph"
      call: "PATCH /v1.0/security/alerts_v2/{alertId}"
      docs: "https://learn.microsoft.com/graph/api/security-alert-update?view=graph-rest-1.0"
    note: "The request body sets classification. Needs SecurityAlert.ReadWrite.All and Security Operator or Security Administrator. Not documented as the Purview portal's property."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-11-29"
    note: "New briefing on the DLP alert classification property in the Purview portal for GCC, GCC High and DoD."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 55 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 47
  unconfirmed: 6
  contradicted: 2
  attempts: 1
  hash: "74dfdad78260bef187b6caff55930941"
---

## What's changing

Microsoft Purview Data Loss Prevention (DLP) alerts in the Microsoft Purview portal gain a classification property. According to the roadmap item, in addition to assigning a status, analysts can categorise each alert as **True Positive**, **False Positive** or **Benign Positive**, to organise and track alerts and support more accurate reporting.

Microsoft Learn does not describe this property yet, so what follows about its behaviour is the roadmap's description. The [DLP Alerts dashboard page](https://learn.microsoft.com/purview/dlp-alerts-dashboard-get-started) describes the existing triage flow: Data loss prevention > Alerts, open an alert, manage its disposition, assign an owner, add comments and set the **Status** to **Resolved**. It does not yet name the classification field or its values.

The roadmap record lists the item as **Launched**, release phase General Availability, with a target of February CY2026, on the Web platform. This record lists the GCC, GCC High and DoD clouds; it does not list the worldwide cloud.

## Why it matters

Status records where an alert is in the triage process; a classification lets a team record whether the policy was right, which is the input policy tuning needs: a run of False Positives against one rule points at a sensitive information type or condition to tighten. The value depends on analysts applying the categories the same way, so agree definitions before people start using them; Benign Positive in particular needs a local meaning, such as an authorised business transfer.

The roadmap describes the property as available to analysts; nothing in the sources says existing alerts, statuses or policy actions change. If nobody acts, alerts simply stay unclassified. One complication is that Microsoft Learn names the Microsoft Defender portal as the recommended place to investigate and manage DLP alerts, and Defender has its own classification with different labels. Teams that work in both portals should decide which one holds the classification of record.

## Risk assessment

**Data exposure**
- No change: the property labels alerts already in the DLP Alerts dashboard and reads no new content. Who can see alerts stays governed by the Purview role groups in the controls table.

**Security & identity**
- Anyone who can manage DLP alerts can set a classification. Microsoft Learn states the roles needed to access the dashboard, but not a role specific to classifying, so a False Positive label could be applied by any analyst with alert access.

**Autonomy & actions**
- No change: the roadmap describes a manual label. Microsoft Learn does not document classification changing a policy, unblocking a user or resolving the alert on its own.

**Change & support**
- Two classifications may exist for the same DLP alert: the Purview property and the Defender **Manage alert** classification (True positive, Informational, expected activity, False positive). Microsoft Learn does not say whether they are synchronised, so reports built from one portal may disagree with the other.
- Retention limits how far back reporting can reach. One Learn page says the DLP alert dashboard retains alerts for 30 days; another says the audit log retention policy controls how long an alert stays visible. The Defender portal retains incidents for six months.

## Cost and licensing

- **Licence:** the [DLP alerts page](https://learn.microsoft.com/purview/dlp-alerts-get-started) states that all organisations with a DLP subscription (E1, E3, E5, F1, G1, G3, G5) can configure policies to generate single-event alerts. Aggregated alerts need an A5, E5 or G5 subscription, or a lower plan with one of the add-ons that page lists.
- **Meter:** Microsoft Learn documents no meter for alert classification.
- **Not yet published:** any licence or entitlement specific to the classification property.
- **Indirect cost:** analyst time to agree category definitions and classify alerts consistently, and to build reports on them.

## Scope

- **Who uses it:** analysts who triage DLP alerts in the Microsoft Purview portal. Dashboard access needs the *Manage alerts* role plus *DLP Compliance Management* or *View-Only DLP Compliance Management*, per the [DLP alerts page](https://learn.microsoft.com/purview/dlp-alerts-get-started).
- **Alerts in scope:** the dashboard shows alerts for DLP policies on Exchange email, SharePoint sites, OneDrive accounts, Teams chat and channel messages, devices, instances, on-premises repositories, and Fabric and Power BI.
- **Clouds:** GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform:** Web (Microsoft Purview portal).
- **Prerequisites:** DLP policies configured to generate alerts.

## Governance guidance

### Before rollout
- Agree written definitions for True Positive, False Positive and Benign Positive for DLP alerts, including what counts as an approved business transfer.
- Decide whether the Purview property or the Defender **Manage alert** classification is the record your SOC reports from, and tell analysts.
- Check which users hold the *Manage alerts* role through Purview role groups (Settings > Roles and scopes > Role groups).

### At rollout
- Ask DLP analysts to classify each alert before setting its status to **Resolved** in Data loss prevention > Alerts.
- Confirm in a test alert that the classification values appear as the roadmap describes in your cloud.

### After rollout
- Review False Positive counts by policy and rule to find DLP rules to tune.
- Export or report on classified alerts within the retention window your tenant has, before older alerts drop out of the dashboard.
- Compare a sample of alerts classified in Purview with the same alerts in the Defender alerts queue to see whether the values match.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the DLP alert classification property</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting to enable or disable classification at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can open and manage alerts in the DLP Alerts dashboard (Purview role-group membership)</strong><br><small>User</small><br><small class="controls__note">Dashboard access needs the Manage alerts role plus DLP Compliance Management or View-Only DLP Compliance Management. Editing role groups needs Role management.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Classification of a DLP alert in its Microsoft Defender XDR alert record</strong><br><small class="controls__note">The request body sets classification. Needs SecurityAlert.ReadWrite.All and Security Operator or Security Administrator. Not documented as the Purview portal's property.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Incidents &amp; alerts › Alerts › alert › Manage alert <a href="https://learn.microsoft.com/defender-xdr/investigate-alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/security/alerts_v2/{alertId}</code> <a href="https://learn.microsoft.com/graph/api/security-alert-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no tenant setting that turns the classification property on or off at the time of writing (November 2026); it is used per alert by analysts.
- Who can classify follows who can manage alerts. The dashboard needs the *Manage alerts* role plus *DLP Compliance Management* or *View-Only DLP Compliance Management*; adding members to a role group needs the *Role management* role.
- The Microsoft Graph row sets the Defender XDR record of an alert. The Graph alert resource lists `dataLossPrevention` as a service source, and describes `informationalExpectedActivity` as benign positive. Microsoft Learn does not say whether this value is the one the Purview portal shows.

## Open questions

- Does a classification set in the Purview DLP Alerts dashboard synchronise with the Defender alert classification and the Microsoft Graph `classification` property, in both directions? Watch the DLP alerts dashboard page on Learn.
- Is a classification change recorded in the unified audit log, and under which activity name?
- Can the classification be used as a filter or column in the DLP Alerts dashboard and in its exports for reporting?
- Is the property available in the worldwide cloud, which this roadmap record does not list?
- Does setting a classification require a role beyond *Manage alerts*?

<!-- rationale
risk: Low. The classification is a label on alerts that already exist in the DLP Alerts dashboard; it reads no new data and changes no policy action.
cost: Low. DLP alerts come with a DLP subscription per Microsoft Learn, and no licence specific to classification is published; the cost is analyst time to agree and apply the categories.
impact: Low. Only the security and compliance analysts who triage DLP alerts in the Purview portal see or use the new property.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState / default: The Purview classification property's default state is user-opt-in. | Found: Searched: '"Purview" "alert classification" default automatically unclassified'; read roadmap, Purview DLP dashboard and alerts prerequisites, Defender investigation and Graph alert reference. Only Defender states Not Set (default); no Purview arrival default is stated. | Fix: Set defaultState to "unknown". Add: "Microsoft has not stated the classification property's default on arrival in the Purview portal." The roadmap's ability to categorise alerts and an undocumented tenant switch do not establish the initial state.
- [contradicted, blocker] controls[2].note / role: Graph alert updates require Security Operator or Security Administrator without qualification by access type. | Found: For delegated access using work or school accounts, the signed-in user must be assigned a supported Microsoft Entra role or a custom role that grants the permissions required for this operation. | Fix: Replace the permissions sentence with: "Needs SecurityAlert.ReadWrite.All; for delegated access, the signed-in user also needs Security Operator, Security Administrator or a custom role granting the required permissions." Application access does not require a signed-in user's role. | Source: https://learn.microsoft.com/graph/api/security-alert-update?view=graph-rest-1.0
- [unsupported, blocker] Why it matters / default: If nobody acts, Purview alerts simply stay unclassified. | Found: Searched: '"Purview" "alert classification" default automatically unclassified'; opened Purview dashboard, DLP alerts, Defender investigation and Graph alert reference. Defender documents Not Set by default, but no source establishes the Purview property's initial or unchanged state. | Fix: Replace "If nobody acts, alerts simply stay unclassified" with "Microsoft has not stated what happens to classification on arrival if nobody acts." Do not transfer Defender's documented default to the Purview property.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The classification property reads no new content or data. | Found: Searched: '"Purview" "alert classification" policy actions content access', '"DLP" "alert classification" "no new"'; opened Purview dashboard and DLP alerts, and read roadmap. The roadmap describes categorisation, not its content-access implementation. | Fix: Remove "and reads no new content" from Data exposure and "it reads no new data" from the risk rationale. Retain the documented description that the property categorises DLP alerts.
- [unsupported, blocker] Risk assessment: Security & identity; Governance controls / role: Anyone who can manage DLP alerts, or any analyst with alert access, can set this Purview classification. | Found: Searched: '"Purview" "DLP" "classify alerts" permissions roles'; opened DLP alerts roles, dashboard permissions and Purview permissions; read role-reference search excerpts. These establish dashboard access and general alert management, not this property's classification permission. | Fix: Remove "Anyone who can manage DLP alerts can set a classification", "so a False Positive label could be applied by any analyst with alert access" and "Who can classify follows who can manage alerts". Retain the documented dashboard-access requirements and the question about classification-specific permissions.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui / admin-path: Defender alert classification is reached at Incidents & alerts > Alerts > alert > Manage alert. | Found: You can view the entire alerts queue from Incidents & alerts > Alerts ... To manage an alert, select Manage alert in the summary details section of the alert page. | Fix: The printed route reaches the pane containing the control. Extend it to "Incidents & alerts > Alerts > alert > Manage alert > classification"; the cited page says that this pane lets you specify the alert's classification. | Source: https://learn.microsoft.com/defender-xdr/investigate-alerts
- [supported, minor] Why it matters; Risk assessment: Change & support; Governance guidance: After rollout / applicability: DLP alerts can be managed and classified in Defender as True positive, Informational, expected activity or False positive. | Found: Microsoft Data Loss Prevention appear in the Alerts queue. ... classify it as a True positive ... an Informational, expected activity ... or a False positive. | Fix: Add: "Microsoft's DLP-specific Defender page says a built-in tuning rule took effect in early October 2026 and converts DLP signals to behaviors; continuing to see those signals as alerts requires disabling the rule at Settings > Microsoft Defender XDR > Alert tuning." Cite https://learn.microsoft.com/defender-xdr/dlp-investigate-alerts-defender alongside the existing, conflicting general investigation guidance. | Source: https://learn.microsoft.com/defender-xdr/investigate-alerts
- [unsupported, minor] rationale: risk / behaviour: The Purview classification changes no policy action. | Found: Searched: '"Purview" "alert classification" policy actions content access'; read roadmap, Purview dashboard and DLP alerts. They do not state that classification has no effect on policy actions; an undocumented effect does not establish no effect. | Fix: Replace the risk rationale with: "Low. The roadmap describes categorising existing DLP alerts for security teams; Microsoft has not documented this property's effect on policy actions."
- [unsupported, minor] rationale: impact / behaviour: Only security and compliance analysts who triage DLP alerts see or use the new property. | Found: Searched: '"Purview" "DLP" "classify alerts" permissions roles'; read roadmap and DLP dashboard permissions. The roadmap names security teams, while dashboard permissions list several administrator and reader roles; no source states the property's exclusive audience. | Fix: Replace the impact rationale with: "Low. The roadmap describes classification as helping security teams organise, track and manage DLP alerts." This preserves the judgement without claiming an exclusive audience.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist tells analysts to classify Purview alerts and set Status to Resolved, but neither Purview action has a controls-table row. | Found: Ask DLP analysts to classify each alert before setting its status to Resolved in Data loss prevention > Alerts. Table rows: tenant-wide switch; Purview role-group membership; classification in the Microsoft Defender XDR alert record. | Fix: The At rollout instruction to set Purview alert classification and status has no matching row; the Defender row is explicitly not documented as the Purview property. Replace that checklist bullet with "Agree a local triage procedure for the new categories." Do not add an unverified Purview classification path or another row.
-->
