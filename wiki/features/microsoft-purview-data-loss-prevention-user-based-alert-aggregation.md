---
title: "Microsoft Purview DLP: group single-event alerts by user (GCC, GCC High, DoD)"
slug: "microsoft-purview-data-loss-prevention-user-based-alert-aggregation"
roadmapId: 537276
topic: "governance"
products: ["Microsoft Purview"]
summary: "DLP can group a single user's matches of the same rule within a set time window into one alert. Roadmap lists it as launched for GCC, GCC High and DoD; Learn still marks it preview. Security teams should decide whether to enable it."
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
  notes: "Learn says all organisations with a DLP subscription (E1, E3, E5, F1, G1, E3, G3, E5, G5) can configure single-event alerts, and the policy reference says user based alert aggregation modifies single-event alerts. No licence or price specific to this option is published."
audiences: ["security","compliance"]
tags: ["purview","dlp","defender-xdr","role-groups","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 537276"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537276"
    kind: "roadmap"
  - title: "Get started with the data loss prevention alerts"
    url: "https://learn.microsoft.com/purview/dlp-alerts-get-started"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Set-PolicyConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Whether a DLP rule sends an alert to admins when it matches (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-detect-pii-data-exposure"
    kind: "learn"
  - title: "Whether a DLP rule sends an alert to admins when it matches (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    kind: "learn"
  - title: "Who belongs to the Purview role groups that can edit DLP alert configuration (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-user-based-aggregation-of-dlp-alerts","microsoft-purview-data-loss-prevention-user-based-aggregation-of-dlp-alerts-564765","microsoft-purview-data-loss-prevention-rule-based-tagging-and-auto-resolution-of-alerts-ba","microsoft-purview-data-loss-prevention-sla-based-alert-reporting-dashboard","role-groups"]
controls:
  - governs: "Whether a DLP rule sends an alert to admins when it matches"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > policy > Edit policy > Customize advanced DLP rules > rule > Incident reports > Send an alert to admins when a rule match occurs"
      docs: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-detect-pii-data-exposure"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity <rule> -GenerateAlert <email address or SiteAdmin>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    note: "Existing rule-level setting; it decides whether a rule produces alerts, not whether they are grouped by user. Path is from Learn's endpoint DLP example. Security & Compliance PowerShell."
  - governs: "Who belongs to the Purview role groups that can edit DLP alert configuration"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Needs the Role management role. Role groups that can edit DLP alert configuration include Compliance Administrator and Security Administrator."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-11-29"
    note: "First briefing for roadmap item 537276, per-user grouping of DLP single-event alerts in GCC, GCC High and DoD."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: removed unsupported claims that detection, alert content and enforcement are unchanged, reworded the risk and impact rationales, and replaced the tenant-setting checklist step."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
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
  confirmed: 61
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5b94e970161c8e20923e460b8c85bc5e"
---

## What's changing

Microsoft Purview Data Loss Prevention (DLP) can group the alerts one user triggers on the same rule into a single alert, instead of one alert that mixes matches from many users. The roadmap item says matches of the same rule by a single user within a specified aggregation time window are combined into one alert, so DLP administrators can see repeated violations per user.

Microsoft Learn documents this as "User and rule based alert aggregation (preview)". When user based alert aggregation is enabled in the DLP settings at the tenant level, single-event alerts are aggregated based on users, the matches must fall within a configurable window of 15, 30, 45 or 60 minutes, and alerts are generated per rule match event per user. Without it, Learn says single-event alerts from one rule are aggregated within a fixed window that administrators cannot change: 60 seconds for E5 and 15 minutes for E3. Learn does not say whether the option is on or off when it arrives in a tenant.

The DLP policy reference separately says that for rules with alerts on SharePoint or OneDrive, DLP sends only one alert per file per rule, even when several users commit the same violation. Learn does not say how that interacts with per-user aggregation.

The roadmap record gives status Launched, release phase General Availability, a target of February CY2026, platform Web and clouds GCC, GCC High and DoD. Learn still labels the capability preview, so the two sources differ on its status.

## Why it matters

Microsoft describes this as a change to how DLP rule-match events are grouped into alerts. Learn's comparison table says to expect an increase in alert volume with per-user aggregation, because one rule matched by ten users becomes ten alerts instead of one. That helps analysts see a single person's repeated behaviour, and it can swamp a queue staffed for today's per-rule grouping.

Microsoft has not stated what happens on arrival. Learn describes the option as something enabled at tenant level, and no source says existing alert behaviour changes on its own, so the decision is whether to turn it on and with what window, not how to stop it.

## Risk assessment

**Data exposure**
- Alerts already carry entities such as the user, file path, email recipients and subject; Learn says viewing Content preview and matched sensitive content needs the Content Explorer Content Viewer role group.

**Security & identity**
- Learn says that if an alert is closed within the aggregation window and a new match occurs for the same user and rule, the new match is aggregated into the same alert. An analyst who closes early can miss a later match; agree a rule for re-checking closed alerts within the window.

**Autonomy & actions**
- The feature groups alerts and the sources describe no new automated action.

**Change & support**
- Learn lists user based alert aggregation as not applicable to threshold-based alerts, so rules using count or volume thresholds keep their current behaviour.
- Learn notes it may take up to 3 hours to generate alerts after alert settings in a DLP policy are configured or modified, so judge results after that delay.

## Cost and licensing

Learn's DLP alerts page says all organisations with a DLP subscription (E1, E3, E5, F1, G1, E3, G3, E5, G5) can configure single-event alerts, and the DLP policy reference says user based alert aggregation (preview) modifies the behaviour of single-event alerts. Neither page names a licence, meter or price specific to the per-user option, and none is published.

Threshold-based aggregated alerts have a separate requirement on the same page (an A5, E5 or G5 subscription, or E1, F1, G1, E3 or G3 with certain add-ons); that applies to threshold alerts, not to this option.

The known cost is indirect: analyst time if alert volume rises, and admin time to choose and test a window.

## Scope

The roadmap lists GCC, GCC High and DoD, on the Web. The option applies to single-event alerts in DLP policies; Learn lists it as not applicable to threshold-based aggregation.

Learn says viewing the DLP alert management dashboard or editing alert configuration in a DLP policy needs one of these role groups: Compliance Administrator, Compliance Data Administrator, Security Administrator, Security Operator, Security Reader, Information Protection Admin, Information Protection Analyst or Information Protection Investigator. The dashboard also needs the Manage alerts role and either DLP Compliance Management or View-Only DLP Compliance Management. Learn recommends the Microsoft Defender XDR dashboard for investigating DLP alerts and the Microsoft Purview portal for creating and editing DLP policies. Your audit log retention policy controls how long an alert stays visible.

## Governance guidance

### Before rollout
- Record current DLP alert counts per rule for a few weeks so the effect of per-user grouping can be measured.
- Decide which analysts may change DLP alert settings, and confirm their role group membership in the Microsoft Purview portal.
- Agree how analysts treat a new match that folds into an alert they closed within the aggregation window.

### At rollout
- Confirm availability in a pilot tenant before planning around it.
- Check which DLP rules send alerts to admins, since the option regroups the alerts those rules generate.
- Allow up to 3 hours after changing alert settings before judging the result.

### After rollout
- Compare alert counts and triage time with the baseline, expecting volume to rise as Learn warns.
- Check in Defender XDR and the Microsoft Purview portal that per-user alerts show the user and rule your analysts need.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a DLP rule sends an alert to admins when it matches</strong><br><small class="controls__note">Existing rule-level setting; it decides whether a rule produces alerts, not whether they are grouped by user. Path is from Learn's endpoint DLP example. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › policy › Edit policy › Customize advanced DLP rules › rule › Incident reports › Send an alert to admins when a rule match occurs <a href="https://learn.microsoft.com/purview/endpoint-dlp-create-policy-detect-pii-data-exposure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &lt;rule&gt; -GenerateAlert &lt;email address or SiteAdmin&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who belongs to the Purview role groups that can edit DLP alert configuration</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Role management role. Role groups that can edit DLP alert configuration include Compliance Administrator and Security Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The per-user option is a tenant-level DLP setting, while whether a rule sends alerts at all is set per rule (first row). Learn does not give the portal path to the tenant-level setting at the time of writing (November 2026). The Security & Compliance PowerShell reference for Set-PolicyConfig lists -IsUserBaseDlpAlertAggregationEnabled (Boolean) and -AggregationTimeWindowForDlpAlerts (System.UInt32), but their descriptions are unfilled placeholders, so the reference does not say what values they take; test in a pilot tenant before scripting them.

In the portal, adding members to a role group needs the Role management role. Learn says security groups are supported in role groups only in Microsoft 365 commercial cloud organisations, so in GCC, GCC High and DoD choose users. See /concepts/role-groups/.

## Open questions

- Is user based alert aggregation off when it reaches GCC, GCC High and DoD tenants, and does Learn's preview label still apply now that the roadmap says Launched? Watch the DLP alerts page on Microsoft Learn.
- Where in the Microsoft Purview portal's DLP settings is the tenant-level switch and window? Watch the DLP alerts page.
- What values do -IsUserBaseDlpAlertAggregationEnabled and -AggregationTimeWindowForDlpAlerts on Set-PolicyConfig accept, and in which unit is the window? Watch the Set-PolicyConfig reference.
- How does per-user aggregation interact with the SharePoint and OneDrive rule of one alert per file per rule? Watch the DLP policy reference.

<!-- rationale
risk: Low. The change regroups alerts for matches DLP already detects as described by the roadmap; the exposure left is an analyst missing a later match that Learn says folds into an alert already closed within the window.
cost: Low. Learn says single-event alerts, which this option modifies, can be configured by every organisation with a DLP subscription; no separate licence or meter for it is published, so the cost is admin and analyst time.
impact: Low. The documented change groups DLP rule-match events into per-user alerts for administrators to analyse; the operational impact to assess is alert triage.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope / behaviour: The audit log retention policy controls how long an alert stays visible. | Found: Your organization's audit log retention policy configuration controls for how long an alert remains visible in the console. DLP alerts are available in the Microsoft Defender portal for six months. They're only available in the Microsoft Purview DLP alerts dashboard for 30 days. | Fix: Replace the sentence with: "Learn's DLP alerts page says audit log retention controls alert visibility; its DLP overview separately says alerts are available in the Microsoft Defender portal for six months and in the Microsoft Purview DLP alerts dashboard for 30 days." Cite https://learn.microsoft.com/purview/dlp-learn-about-dlp#dlp-alerts alongside the existing source. | Source: https://learn.microsoft.com/purview/dlp-alerts-get-started
- [supported, minor] Governance guidance: After rollout / behaviour: DLP alerts can be checked in both Microsoft Defender XDR and the Microsoft Purview portal. | Found: DLP alerts can be investigated and managed in the [Microsoft Defender XDR dashboard](/en-us/defender-xdr/dlp-investigate-alerts-defender) and in the [Microsoft Purview portal](https://purview.microsoft.com). | Fix: Qualify the Defender check with: "For investigation in Defender, Learn lists Microsoft Office 365 E5/A5, Microsoft 365 E5/A5, Microsoft 365 E5/A5 Compliance, or Microsoft 365 E5/A5 Information Protection and Governance, and says the built-in DLP alert tuning rule must be disabled to retain DLP signals as alerts." Cite https://learn.microsoft.com/defender-xdr/dlp-investigate-alerts-defender. | Source: https://learn.microsoft.com/purview/dlp-alerts-get-started
-->
