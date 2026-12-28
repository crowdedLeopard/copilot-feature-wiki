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
defaultState: "unknown"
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
    note: "The request body sets classification. Needs SecurityAlert.ReadWrite.All; for delegated access, the signed-in user also needs Security Operator, Security Administrator or a custom role granting the required permissions."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-11-29"
    note: "New briefing on the DLP alert classification property in the Purview portal for GCC, GCC High and DoD."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 55 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: default state is now Not stated; Graph role note qualified for delegated access; removed unsupported claims about who can classify, data read and policy effects; replaced an unsupported At rollout step."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 54
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6d12b41ed3d79e09f09b713973b21e10"
---

## What's changing

Microsoft Purview Data Loss Prevention (DLP) alerts in the Microsoft Purview portal gain a classification property. According to the roadmap item, in addition to assigning a status, analysts can categorise each alert as **True Positive**, **False Positive** or **Benign Positive**, to organise and track alerts and support more accurate reporting.

Microsoft Learn does not describe this property yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated the classification property's default on arrival in the Purview portal. The [DLP Alerts dashboard page](https://learn.microsoft.com/purview/dlp-alerts-dashboard-get-started) describes the existing triage flow: Data loss prevention > Alerts, open an alert, manage its disposition, assign an owner, add comments and set the **Status** to **Resolved**. It does not yet name the classification field or its values.

The roadmap record lists the item as **Launched**, release phase General Availability, with a target of February CY2026, on the Web platform. This record lists the GCC, GCC High and DoD clouds; it does not list the worldwide cloud.

## Why it matters

Status records where an alert is in the triage process; a classification lets a team record whether the policy was right, which is the input policy tuning needs: a run of False Positives against one rule points at a sensitive information type or condition to tighten. The value depends on analysts applying the categories the same way, so agree definitions before people start using them; Benign Positive in particular needs a local meaning, such as an authorised business transfer.

The roadmap describes the property as available to analysts; nothing in the sources says existing alerts, statuses or policy actions change. Microsoft has not stated what happens to classification on arrival if nobody acts. One complication is that Microsoft Learn names the Microsoft Defender portal as the recommended place to investigate and manage DLP alerts, and Defender has its own classification with different labels. Teams that work in both portals should decide which one holds the classification of record.

## Risk assessment

**Data exposure**
- No change: the property labels alerts already in the DLP Alerts dashboard. Who can see alerts stays governed by the Purview role groups in the controls table.

**Security & identity**
- Microsoft Learn states the roles needed to access the dashboard, but not a role specific to classifying.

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
- Agree a local triage procedure for the new categories.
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
<tr><td data-label="Control"><strong>Classification of a DLP alert in its Microsoft Defender XDR alert record</strong><br><small class="controls__note">The request body sets classification. Needs SecurityAlert.ReadWrite.All; for delegated access, the signed-in user also needs Security Operator, Security Administrator or a custom role granting the required permissions.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Incidents &amp; alerts › Alerts › alert › Manage alert <a href="https://learn.microsoft.com/defender-xdr/investigate-alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/security/alerts_v2/{alertId}</code> <a href="https://learn.microsoft.com/graph/api/security-alert-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no tenant setting that turns the classification property on or off at the time of writing (November 2026); it is used per alert by analysts.
- The dashboard needs the *Manage alerts* role plus *DLP Compliance Management* or *View-Only DLP Compliance Management*; adding members to a role group needs the *Role management* role.
- The Microsoft Graph row sets the Defender XDR record of an alert. The Graph alert resource lists `dataLossPrevention` as a service source, and describes `informationalExpectedActivity` as benign positive. Microsoft Learn does not say whether this value is the one the Purview portal shows.

## Open questions

- Does a classification set in the Purview DLP Alerts dashboard synchronise with the Defender alert classification and the Microsoft Graph `classification` property, in both directions? Watch the DLP alerts dashboard page on Learn.
- Is a classification change recorded in the unified audit log, and under which activity name?
- Can the classification be used as a filter or column in the DLP Alerts dashboard and in its exports for reporting?
- Is the property available in the worldwide cloud, which this roadmap record does not list?
- Does setting a classification require a role beyond *Manage alerts*?

<!-- rationale
risk: Low. The roadmap describes categorising existing DLP alerts for security teams; Microsoft has not documented this property's effect on policy actions.
cost: Low. DLP alerts come with a DLP subscription per Microsoft Learn, and no licence specific to classification is published; the cost is analyst time to agree and apply the categories.
impact: Low. The roadmap describes classification as helping security teams organise, track and manage DLP alerts.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Why it matters; Governance guidance: After rollout / applicability: A DLP alert may have classifications in both Purview and Defender that analysts can compare. | Found: When the built-in DLP alert tuning rule is disabled, you can manage and respond to Microsoft Purview Data Loss Prevention (DLP) alerts and incidents in the Microsoft Defender portal. | Fix: Qualify the two-portal discussion with: 'Compare only alerts present in both portals: a built-in Defender DLP tuning rule took effect in early October 2026 and sets DLP signals as behaviors instead of alerts unless disabled.' Replace the After rollout comparison bullet with: 'Compare a sample of DLP alerts present in both Purview and the Defender alerts queue to see whether their classification values match.' Cite https://learn.microsoft.com/defender-xdr/dlp-investigate-alerts-defender. Do not add a control row. | Source: https://learn.microsoft.com/defender-xdr/dlp-investigate-alerts-defender
-->
