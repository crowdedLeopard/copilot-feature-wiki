---
kind: "concept"
title: "Adaptive Protection: how do insider risk levels switch DLP, retention and Conditional Access on for risky users?"
slug: "adaptive-protection"
summary: "Adaptive Protection in Microsoft Purview assigns users an insider risk level (Elevated, Moderate or Minor) from Insider Risk Management and feeds it to DLP, data lifecycle management and Conditional Access, so stricter controls apply only to users at that level."
created: "2026-12-03"
updated: "2026-12-03"
version: 2
tags: ["adaptive-protection","insider-risk-management","dlp","conditional-access","data-lifecycle-management","retention","purview","endpoint-dlp","entra-id"]
covers: []
sources:
  - title: "Help dynamically mitigate risks with Adaptive Protection"
    url: "https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection"
    kind: "learn"
  - title: "Learn about Adaptive Protection in Data Loss Prevention"
    url: "https://learn.microsoft.com/purview/dlp-adaptive-protection-learn"
    kind: "learn"
  - title: "Learn about retention policies and retention labels"
    url: "https://learn.microsoft.com/purview/retention"
    kind: "learn"
  - title: "Block access for users with insider risk"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/how-to-policy-insider-risk"
    kind: "learn"
  - title: "Microsoft Entra recommendation: Protect your tenant with Insider Risk condition in Conditional Access policy"
    url: "https://learn.microsoft.com/entra/identity/monitoring-health/recommendation-insider-risk-condition"
    kind: "learn"
  - title: "conditionalAccessConditionSet resource type"
    url: "https://learn.microsoft.com/graph/api/resources/conditionalaccessconditionset?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update conditionalaccesspolicy"
    url: "https://learn.microsoft.com/graph/api/conditionalaccesspolicy-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Help prevent sharing credit card numbers through email"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-cc-email"
    kind: "learn"
  - title: "Set-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule?view=exchange-ps"
    kind: "learn"
related: ["insider-risk-management","conditional-access","endpoint-dlp","retention","role-groups","microsoft-purview-compliance-portal-data-lifecycle-management-automatic-data-preservation","microsoft-purview-insider-risk-management-risky-ai-usage"]
controls:
  - governs: "Whether Adaptive Protection assigns insider risk levels and shares them with other policy engines"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Adaptive protection > Adaptive Protection settings > Adaptive Protection"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection"
    api: null
    note: "Insider Risk Management or Insider Risk Management Admins role group. Up to 36 hours to take effect."
  - governs: "Quick setup of a default policy set (Insider Risk Management, DLP, Conditional Access, retention)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Adaptive protection > Dashboard > Quick setup"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection"
    api: null
    note: "Not available to scoped admins. DLP starts in test mode, Conditional Access in report-only mode."
  - governs: "Which Insider Risk Management policy feeds the levels and what conditions define Elevated, Moderate and Minor"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Adaptive protection > Insider risk levels > Edit > Custom insider risk level > Insider risk level based on"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection"
    api: null
  - governs: "Manual reset of one user's insider risk level"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Adaptive protection > Users assigned insider risk levels > select the user > Expire"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection"
    api: null
    note: "Alerts and cases stay; the level returns on a new triggering event."
  - governs: "DLP rules that act on a user's insider risk level"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-cc-email"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity <rule> -SharedByIRMUserRisk <risk-level-GUIDs>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule?view=exchange-ps"
    note: "Exchange, Teams and devices only. Select the policy to update; configure its rule with Insider risk level for Adaptive Protection is. Security & Compliance PowerShell; use the reference's Elevated, Moderate or Minor risk-level GUIDs."
  - governs: "Conditional Access policies that act on a user's insider risk level"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Conditional Access > Policies > New policy > Conditions > Insider risk > Configure: Yes"
      docs: "https://learn.microsoft.com/entra/identity/conditional-access/how-to-policy-insider-risk"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/v1.0/identity/conditionalAccess/policies/{id}"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccesspolicy-update?view=graph-rest-1.0"
    note: "Preview. Set conditions.insiderRiskLevels (minor, moderate, elevated). Conditional Access Administrator at least."
  - governs: "Whether unlabelled content deleted by Elevated-level users is preserved for 120 days"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Settings > Solution settings > Data lifecycle management > Adaptive protection > Adaptive protection in Data Lifecycle Management"
      docs: "https://learn.microsoft.com/purview/retention"
    api: null
    note: "Preview. Turning it off deletes the policy and removes the labels."
confidence: "high"
dependents: 5
changes:
  - date: "2026-12-03"
    note: "New concept page explaining Adaptive Protection insider risk levels and the DLP, Conditional Access and retention controls that act on them."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 77 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: what happens once Adaptive Protection is on, the DLP admin path, a documented PowerShell route for DLP rules (Set-DlpComplianceRule -SharedByIRMUserRisk), restore wording, retention scope and the past-activity setting's reach."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 93
  confirmed: 93
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "d41db23d23d0b322527ef56031d103a2"
---

## What it is

Adaptive Protection is a Microsoft Purview capability that gives each user an **insider risk level** based on what [Insider Risk Management](/concepts/insider-risk-management/) detects, and lets other policies act on that level. A data loss prevention (DLP) rule or a Conditional Access policy can say "apply this only to users at the Elevated level", and the set of users it applies to changes as their levels change.

### Levels

There are three insider risk levels: **Elevated**, **Moderate** and **Minor**. They are not the same as Insider Risk Management alert severity (Low, Medium, High), although alert severity can be one input. Each level is defined either by alerts generated or confirmed for a user (any one condition is enough) or by specific user activity (all conditions must be met). Built-in definitions exist and can be edited. Levels come from one or more Insider Risk Management policies you select; a user in scope of several gets the highest level reached.

Two timing settings shape a level. **Past activity detection** sets how far back activity is examined (default 7 days, 5 to 30). This applies only to levels based on daily activity, not levels based on alerts. **Insider risk level timeframe** sets how long a level lasts before it resets (default 7 days, 5 to 30). Levels also expire when the user's alert is dismissed or case closed, while the automatic expiration option is on, as it is by default.

### Where the levels are used

| Engine | How it uses the level |
|---|---|
| DLP | Rule condition **Insider risk level for Adaptive Protection is**; Exchange, Teams and devices only |
| Conditional Access (preview) | **Insider risk** condition in a Microsoft Entra policy |
| Data lifecycle management (preview) | Unlabelled content deleted by Elevated users in SharePoint, OneDrive or Exchange Online is kept for 120 days |

**Quick setup** creates an Insider Risk Management policy, level definitions, two DLP policies in test mode, a Conditional Access policy in report-only mode and the retention policy. **Custom setup** uses policies you build.

## Why it matters

Adaptive Protection lets an organisation hold most users to light controls while blocking sharing, device copying or sign-in for the few that Insider Risk Management flags, without maintaining static groups. The same level reaches three engines run by different teams, so one change to a level definition alters who is blocked in DLP and in Entra.

Once enabled, Adaptive Protection assigns insider risk levels; DLP and Conditional Access enforce protections through policies configured to use those levels. Quick setup's DLP policies start in test mode and its Conditional Access policy in report-only mode, so no one is blocked until an administrator moves them on. The retention side, by contrast, is created and applied automatically when quick setup turns Adaptive Protection on for the first time.

## Cost and licensing

Microsoft's Adaptive Protection page sends readers to the Microsoft 365, Office 365, Enterprise Mobility + Security and Windows 11 subscription comparison for its licensing, rather than stating it. Insider Risk Management, which Adaptive Protection depends on, is included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. Microsoft Entra's recommendation for the Insider Risk condition in Conditional Access states that it requires Microsoft Entra ID P2 licences. No meter of its own is documented. See [Insider Risk Management](/concepts/insider-risk-management/) for that solution's charges.

## Risks and limits

- **Conditional Access and data lifecycle management integration are in preview.** Treat their behaviour as subject to change.
- **Delays.** Levels and actions can take up to 36 hours to appear after Adaptive Protection is turned on, and quick setup up to 72 hours. Turning it off before setup completes might cause policy errors.
- **Turning it off resets every level.** It can take up to six hours, and the DLP, Conditional Access, retention and Insider Risk Management policies are not deleted; they stay in place.
- **DLP reach.** Adaptive Protection supports only Exchange, Teams and devices in DLP. On devices it needs Advanced classification scanning and protection or a **File Type is** condition. Where a default Adaptive Protection device policy and another device DLP policy both target a user, only the most restrictive actions apply.
- **Pseudonymisation does not travel.** Conditional Access shows real user names even when anonymised names are set in Insider Risk Management, and real names appear in DLP alerts and activity explorer.
- **Retention is fixed.** The 120-day period cannot be changed or varied by level or location, and the label and policy are not visible in the portal. Administrators can contact Microsoft support to restore preserved content. Turning the setting off deletes the policy and removes the labels, so items become eligible for permanent deletion.
- **Scoped admins** in Microsoft Purview cannot turn on quick setup.
- **US Government clouds.** Insider Risk Management is not available for US Government cloud programs at this time.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Adaptive Protection assigns insider risk levels and shares them with other policy engines</strong><br><small>Tenant</small><br><small class="controls__note">Insider Risk Management or Insider Risk Management Admins role group. Up to 36 hours to take effect.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Adaptive protection › Adaptive Protection settings › Adaptive Protection <a href="https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Quick setup of a default policy set (Insider Risk Management, DLP, Conditional Access, retention)</strong><br><small>Tenant</small><br><small class="controls__note">Not available to scoped admins. DLP starts in test mode, Conditional Access in report-only mode.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Adaptive protection › Dashboard › Quick setup <a href="https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Insider Risk Management policy feeds the levels and what conditions define Elevated, Moderate and Minor</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Adaptive protection › Insider risk levels › Edit › Custom insider risk level › Insider risk level based on <a href="https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Manual reset of one user's insider risk level</strong><br><small>User</small><br><small class="controls__note">Alerts and cases stay; the level returns on a new triggering event.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Adaptive protection › Users assigned insider risk levels › select the user › Expire <a href="https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>DLP rules that act on a user's insider risk level</strong><br><small>Tenant</small><br><small class="controls__note">Exchange, Teams and devices only. Select the policy to update; configure its rule with Insider risk level for Adaptive Protection is. Security &amp; Compliance PowerShell; use the reference's Elevated, Moderate or Minor risk-level GUIDs.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies <a href="https://learn.microsoft.com/purview/dlp-create-policy-cc-email" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &lt;rule&gt; -SharedByIRMUserRisk &lt;risk-level-GUIDs&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Conditional Access policies that act on a user's insider risk level</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Set conditions.insiderRiskLevels (minor, moderate, elevated). Conditional Access Administrator at least.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Policies › New policy › Conditions › Insider risk › Configure: Yes <a href="https://learn.microsoft.com/entra/identity/conditional-access/how-to-policy-insider-risk" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/v1.0/identity/conditionalAccess/policies/{id}</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccesspolicy-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether unlabelled content deleted by Elevated-level users is preserved for 120 days</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Turning it off deletes the policy and removes the labels.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Settings › Solution settings › Data lifecycle management › Adaptive protection › Adaptive protection in Data Lifecycle Management <a href="https://learn.microsoft.com/purview/retention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Configuring Adaptive Protection needs the **Insider Risk Management** or **Insider Risk Management Admins** role group; viewing users' or agents' levels needs Insider Risk Management, Insider Risk Management Analysts or Insider Risk Management Investigators. DLP policies with the condition need Compliance Administrator, Compliance Data Administrator, DLP Compliance Management or Global Administrator; Conditional Access policies need Global Administrator, Conditional Access Administrator or Security Administrator. A tab on the Adaptive protection page is hidden from anyone without the matching role group, so DLP and Entra administrators can each see only part of the picture.

The tenant switch gates everything: the data lifecycle management setting cannot be turned on unless Adaptive Protection is on. Expiring a user's level does not remove their alerts or cases, and the level returns if the policy detects a triggering event again. Data lifecycle management metrics do not appear on the Adaptive Protection dashboard. At the time of writing (December 2026), a PowerShell or Graph equivalent for the Adaptive Protection tenant switch and level definitions is not yet documented.

## What to check

- Confirm whether Adaptive Protection is **On** and which Insider Risk Management policies feed its levels.
- Review each level definition, and whether it rests on alerts or on activity.
- List DLP policies using **Insider risk level for Adaptive Protection is**, and whether each is still in test mode.
- Find Conditional Access policies with the **Insider risk** condition, and whether they are report-only or on, with emergency access accounts excluded.
- Check **Adaptive protection in Data Lifecycle Management** and decide whether 120-day preservation is wanted.

## Open questions

- Which exact plans license Adaptive Protection with each engine, given that its own page defers to the subscription comparison?
- When will the Conditional Access and data lifecycle management integrations leave preview?
- Will Microsoft publish an API or PowerShell for the Adaptive Protection switch and level definitions?
- How do insider risk levels for agents, which the permissions table mentions, interact with Conditional Access and DLP?

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[4].ui; Governance controls table / admin-path: DLP policies using insider risk levels are reached through Microsoft Purview portal > Data loss prevention > Policies. | Found: Open the Data loss prevention solution and go to Policies > + Create policy. | Fix: In the front matter and rendered table, extend the existing-policy path to 'Data loss prevention > Policies > policy'. Keep the rule-condition note. Selecting the policy to update is documented at https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection#configure-adaptive-protection. | Source: https://learn.microsoft.com/purview/dlp-create-policy-cc-email
-->
