---
title: "Microsoft Purview Insider Risk Management: alerts scored several times a day"
slug: "microsoft-purview-compliance-portal-insider-risk-management-progressive-alert-scoring"
roadmapId: 179883
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management plans to assess risky user activity several times in each 24 hours instead of once a day, so alert insights update every few hours. Tell analysts; no new setting is documented."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2025"
previewDate: "August CY2024"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft offers Insider Risk Management as part of a range of Microsoft 365 subscriptions, and some indicators need pay-as-you-go billing. No licence, price or meter specific to progressive alert scoring is published."
audiences: ["security","compliance","service-owner"]
tags: ["insider-risk-management","purview","role-groups","threat-detection","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Insider Risk Management - Progressive alert scoring"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=179883"
    kind: "roadmap"
  - title: "Investigate Microsoft Purview Insider Risk Management activities"
    url: "https://learn.microsoft.com/purview/insider-risk-management-activities"
    kind: "learn"
  - title: "Manage the workflow with the Insider Risk Management users dashboard"
    url: "https://learn.microsoft.com/purview/insider-risk-management-users"
    kind: "learn"
  - title: "Take action on Insider Risk Management cases"
    url: "https://learn.microsoft.com/purview/insider-risk-management-cases"
    kind: "learn"
  - title: "Best practices for managing your alert volume in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-best-practices-alert-tuning"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Plan for Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-plan"
    kind: "learn"
  - title: "How many low, medium and high severity alerts all Insider Risk Management policies show (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-intelligent-detections"
    kind: "learn"
  - title: "Who can access and investigate Insider Risk Management alerts (Insider Risk Management role group membership) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Who can access and investigate Insider Risk Management alerts (Insider Risk Management role group membership) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","microsoft-purview-insider-risk-management-unified-alert-queue","microsoft-purview-compliance-portal-insider-risk-management-recommended-thresholds","role-groups"]
controls:
  - governs: "Whether progressive alert scoring applies, and how often activity is assessed"
    scope: "tenant"
    ui: null
    api: null
    note: "No switch or schedule setting is documented for this change at the time of writing (December 2026)."
  - governs: "How many low, medium and high severity alerts all Insider Risk Management policies show"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider risk settings > Intelligent detections > Alert volume"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-intelligent-detections"
    api: null
    note: "Options: Fewer alerts, Default volume, More alerts. Decides alert volume, not scoring frequency."
  - governs: "Who can access and investigate Insider Risk Management alerts (Insider Risk Management role group membership)"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The Analysts and Investigators role groups also grant access to alerts. Permissions might take up to 30 minutes to apply."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2025-04-14T16:30:01"
changes:
  - date: "2026-12-01"
    note: "First briefing for roadmap item 179883: alerts assessed several times a day, with the alert volume and role group controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the role statement for configuring policies and settings, narrowed the few-hour cadence to alert insights, and removed an unsupported statement about effects on users."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 54 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 60 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "535e05308f754383d4f4e4b13d526c07"
---

## What's changing

Microsoft Purview Insider Risk Management plans to assess user activity that could lead to a data security incident several times within each 24-hour period, instead of once every 24 hours. The roadmap item states that alert insights will then be updated every few hours, so analysts see alerts sooner and watch their insights change through the day.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The surrounding Learn pages describe today's scoring: Insider Risk Management keeps a single aggregated alert per user and adds new insights for that user to the same alert, and an alert's severity level might increase or decrease over time if nobody triages it. The Users dashboard and case pages still say that the user's risk score is calculated every 24 hours (December 2026). The roadmap item and Learn therefore disagree on frequency; the record does not say whether that user-level score is part of the change.

The roadmap item is **Rolling out**, with a preview date of August CY2024 and a target of January CY2025, for Worldwide, GCC, GCC High and DoD, on the web. Microsoft has not stated whether the change applies to every tenant automatically or needs a setting.

## Why it matters

For the security or compliance team that runs insider risk triage, the working rhythm changes. An alert that used to appear the morning after an activity can be planned to appear within hours, and the roadmap plans updates to alert insights every few hours. Triage routines, service levels and hand-offs built around a once-a-day refresh need to expect that.

Microsoft has not stated what happens on arrival. No source says the alert volume setting, policies or role assignments change, so the decision is about people and process: who watches the queue during the day, and whether alert volume is set to a level the team can handle when alerts arrive faster.

## Risk assessment

**Data exposure**
- No change described: the roadmap item names no new signal or data source. Who can open alerts is still decided by Insider Risk Management role group membership (controls table).

**Security & identity**
- Faster alerts help only if someone is reading them. An analyst rota sized for one daily refresh leaves new high-severity alerts sitting for hours; review membership of the role groups that can access and investigate alerts.

**Autonomy & actions**
- The roadmap item describes no new automatic action.

**Change & support**
- Alert insights are planned to update every few hours; tell analysts to expect changing insights during the day.
- Learn still gives a 24-hour cycle for the user risk score, so internal runbooks quoting Learn may disagree with what analysts see.

## Cost and licensing

**Licence.** The Insider Risk Management planning page states that Microsoft offers the solution as part of a wide selection of Microsoft 365 licensing subscriptions, and the getting-started page asks administrators to verify a supported subscription and assign licences to users. Progressive alert scoring is a change to how that solution scores activity, so it comes with that entitlement. No licence specific to this change is published.

**Meter.** The getting-started page states that some Insider Risk Management indicators are available only with pay-as-you-go billing. No meter or price specific to progressive alert scoring is published.

**Indirect cost.** Analyst time: more frequent alerts may mean more triage during working hours.

## Scope

- **Who is in scope:** users already covered by Insider Risk Management policies; the roadmap item describes no change to who is scored.
- **Who notices:** members of the Insider Risk Management, Insider Risk Management Analysts and Insider Risk Management Investigators role groups, which can access and investigate alerts.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform:** Web (Microsoft Purview portal).
- **Rollout:** status Rolling out; target January CY2025. Release phases listed: General Availability and Preview.

## Governance guidance

### Before rollout
- Tell insider risk analysts and investigators that alert insights are planned to update every few hours.
- Check who holds the Insider Risk Management, Analysts and Investigators role groups, so that the people expected to triage during the day can open alerts.
- Note the current alert volume setting (Settings > Insider Risk Management > Insider risk settings > Intelligent detections > Alert volume) before alerts start arriving faster.

### At rollout
- Compare the time between an activity and its alert with what the team saw before, to confirm the change has reached the tenant.
- Update triage runbooks that assume a daily refresh of alerts or risk scores.

### After rollout
- Review whether the alert volume level (Fewer alerts, Default volume or More alerts) still suits the team's capacity, and change it if needed.
- Watch the Learn pages for the user risk score for an update to the 24-hour statement.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether progressive alert scoring applies, and how often activity is assessed</strong><br><small>Tenant</small><br><small class="controls__note">No switch or schedule setting is documented for this change at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How many low, medium and high severity alerts all Insider Risk Management policies show</strong><br><small>Tenant</small><br><small class="controls__note">Options: Fewer alerts, Default volume, More alerts. Decides alert volume, not scoring frequency.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider risk settings › Intelligent detections › Alert volume <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-intelligent-detections" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can access and investigate Insider Risk Management alerts (Insider Risk Management role group membership)</strong><br><small>Group</small><br><small class="controls__note">The Analysts and Investigators role groups also grant access to alerts. Permissions might take up to 30 minutes to apply.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns progressive alert scoring on or off, or sets how often activity is assessed, at the time of writing (December 2026). The alert volume setting applies to all Insider Risk Management policies and decides how many low, medium and high severity alerts are shown, not how often they are scored. The Insider Risk Management and Insider Risk Management Admins role groups can configure policies and settings; role group changes might take up to 30 minutes to apply.

## Open questions

- Does progressive alert scoring reach every tenant automatically, or is there a setting? Watch Message center and the Insider Risk Management alerts page.
- Is the user risk score on the Users dashboard and in cases also recalculated every few hours, or does it stay on the 24-hour cycle Learn describes?
- How many times in each 24-hour period is activity assessed, and does it differ by indicator or data source?
- Are pay-as-you-go indicators scored on the same faster schedule, and does that change how often their usage is counted?

<!-- rationale
risk: Low. The change is to how often existing policies score activity; the roadmap item describes no new data source, permission or action.
cost: Low. The cost the sources show is analyst and admin time; Insider Risk Management comes with the Microsoft 365 subscriptions Microsoft lists for it, and no separate licence or meter is published for this change.
impact: Medium. Insider risk analysts and investigators notice: alerts and their insights are planned to arrive and change within hours rather than once a day.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Before progressive scoring, an alert used to appear the morning after an activity. | Found: Searched: "insider risk management" "morning" "alerts" hours. Read roadmap, activities and users; once-daily assessment does not establish next-morning alert delivery. | Fix: Replace 'An alert that used to appear the morning after an activity can be planned to appear within hours, and the roadmap plans updates to alert insights every few hours.' with 'The roadmap plans more frequent activity assessment within each 24-hour period, with alert insights updated every few hours.'
- [unsupported, major] Why it matters: first paragraph; rationale: impact / behaviour: Progressive scoring means alerts can be expected to arrive within hours of an activity. | Found: Searched: "insider risk management" "morning" "alerts" hours; "insider risk management" "progressive" "scoring" setting default frequency. Read roadmap and activities; the few-hour interval describes insight updates, not delivery latency. | Fix: Use 'The roadmap plans more frequent activity assessment within each 24-hour period, with alert insights updated every few hours.' in Why it matters. Replace the impact rationale with 'Medium. Insider risk analysts and investigators notice: the roadmap plans more frequent activity assessment and alert-insight updates every few hours.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; Cost and licensing: Licence; rationale: cost / licensing: Progressive scoring is included under the existing Insider Risk Management entitlement. | Found: Microsoft offers Insider Risk Management as part of a wide selection of Microsoft 365 licensing subscriptions. ... If you don't have an existing Microsoft 365 Enterprise E5 plan and want to try Insider Risk Management | Fix: Keep licensing.model as 'included', but name the documented subscription in licensing.notes and the Licence paragraph: 'The planning page names Microsoft 365 Enterprise E5 as an Insider Risk Management subscription; administrators must verify a supported subscription and assign appropriate user licences.' Retain the narrower absence of a progressive-scoring-specific licence. | Source: https://learn.microsoft.com/purview/insider-risk-management-plan
-->
