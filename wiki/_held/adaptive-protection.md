---
kind: "concept"
title: "Adaptive Protection: how do insider risk levels switch DLP, retention and Conditional Access on for risky users?"
slug: "adaptive-protection"
summary: "Adaptive Protection in Microsoft Purview assigns users an insider risk level (Elevated, Moderate or Minor) from Insider Risk Management and feeds it to DLP, data lifecycle management and Conditional Access, so stricter controls apply only to users at that level."
created: "2026-12-03"
updated: "2026-12-03"
version: 1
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
      path: "Data loss prevention > Policies > condition Insider risk level for Adaptive Protection is"
      docs: "https://learn.microsoft.com/purview/dlp-adaptive-protection-learn"
    api: null
    note: "Exchange, Teams and devices only. Compliance Administrator, Compliance Data Administrator, DLP Compliance Management or Global Administrator."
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
  - governs: "Whether content deleted by Elevated-level users is preserved for 120 days"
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
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 72
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "7838421a2f413da0727c9c24a6a43a59"
---

## What it is

Adaptive Protection is a Microsoft Purview capability that gives each user an **insider risk level** based on what [Insider Risk Management](/concepts/insider-risk-management/) detects, and lets other policies act on that level. A data loss prevention (DLP) rule or a Conditional Access policy can say "apply this only to users at the Elevated level", and the set of users it applies to changes as their levels change.

### Levels

There are three insider risk levels: **Elevated**, **Moderate** and **Minor**. They are not the same as Insider Risk Management alert severity (Low, Medium, High), although alert severity can be one input. Each level is defined either by alerts generated or confirmed for a user (any one condition is enough) or by specific user activity (all conditions must be met). Built-in definitions exist and can be edited. Levels come from one or more Insider Risk Management policies you select; a user in scope of several gets the highest level reached.

Two timing settings shape a level. **Past activity detection** sets how far back activity is examined (default 7 days, 5 to 30). **Insider risk level timeframe** sets how long a level lasts before it resets (default 7 days, 5 to 30). Levels also expire when the user's alert is dismissed or case closed, while the automatic expiration option is on, as it is by default.

### Where the levels are used

| Engine | How it uses the level |
|---|---|
| DLP | Rule condition **Insider risk level for Adaptive Protection is**; Exchange, Teams and devices only |
| Conditional Access (preview) | **Insider risk** condition in a Microsoft Entra policy |
| Data lifecycle management (preview) | Content deleted by Elevated users in SharePoint, OneDrive or Exchange Online is kept for 120 days |

**Quick setup** creates an Insider Risk Management policy, level definitions, two DLP policies in test mode, a Conditional Access policy in report-only mode and the retention policy. **Custom setup** uses policies you build.

## Why it matters

Adaptive Protection lets an organisation hold most users to light controls while blocking sharing, device copying or sign-in for the few that Insider Risk Management flags, without maintaining static groups. The same level reaches three engines run by different teams, so one change to a level definition alters who is blocked in DLP and in Entra.

It does nothing until it is turned on and a DLP or Conditional Access policy uses the level. Quick setup's DLP policies start in test mode and its Conditional Access policy in report-only mode, so no one is blocked until an administrator moves them on. The retention side, by contrast, is created and applied automatically when quick setup turns Adaptive Protection on for the first time.

## Cost and licensing

Microsoft's Adaptive Protection page sends readers to the Microsoft 365, Office 365, Enterprise Mobility + Security and Windows 11 subscription comparison for its licensing, rather than stating it. Insider Risk Management, which Adaptive Protection depends on, is included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. Microsoft Entra's recommendation for the Insider Risk condition in Conditional Access states that it requires Microsoft Entra ID P2 licences. No meter of its own is documented. See [Insider Risk Management](/concepts/insider-risk-management/) for that solution's charges.

## Risks and limits

- **Conditional Access and data lifecycle management integration are in preview.** Treat their behaviour as subject to change.
- **Delays.** Levels and actions can take up to 36 hours to appear after Adaptive Protection is turned on, and quick setup up to 72 hours. Turning it off before setup completes might cause policy errors.
- **Turning it off resets every level.** It can take up to six hours, and the DLP, Conditional Access, retention and Insider Risk Management policies are not deleted; they stay in place.
- **DLP reach.** Adaptive Protection supports only Exchange, Teams and devices in DLP. On devices it needs Advanced classification scanning and protection or a **File Type is** condition. Where a default Adaptive Protection device policy and another device DLP policy both target a user, only the most restrictive actions apply.
- **Pseudonymisation does not travel.** Conditional Access shows real user names even when anonymised names are set in Insider Risk Management, and real names appear in DLP alerts and activity explorer.
- **Retention is fixed.** The 120-day period cannot be changed or varied by level or location, and the label and policy are not visible in the portal. Restoring preserved content requires Microsoft support. Turning the setting off deletes the policy and removes the labels, so items become eligible for permanent deletion.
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
<tr><td data-label="Control"><strong>DLP rules that act on a user's insider risk level</strong><br><small>Tenant</small><br><small class="controls__note">Exchange, Teams and devices only. Compliance Administrator, Compliance Data Administrator, DLP Compliance Management or Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › condition Insider risk level for Adaptive Protection is <a href="https://learn.microsoft.com/purview/dlp-adaptive-protection-learn" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Conditional Access policies that act on a user's insider risk level</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Set conditions.insiderRiskLevels (minor, moderate, elevated). Conditional Access Administrator at least.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Policies › New policy › Conditions › Insider risk › Configure: Yes <a href="https://learn.microsoft.com/entra/identity/conditional-access/how-to-policy-insider-risk" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/v1.0/identity/conditionalAccess/policies/{id}</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccesspolicy-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether content deleted by Elevated-level users is preserved for 120 days</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Turning it off deletes the policy and removes the labels.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Settings › Solution settings › Data lifecycle management › Adaptive protection › Adaptive protection in Data Lifecycle Management <a href="https://learn.microsoft.com/purview/retention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Configuring Adaptive Protection needs the **Insider Risk Management** or **Insider Risk Management Admins** role group; viewing users' or agents' levels needs Insider Risk Management, Insider Risk Management Analysts or Insider Risk Management Investigators. DLP policies with the condition need Compliance Administrator, Compliance Data Administrator, DLP Compliance Management or Global Administrator; Conditional Access policies need Global Administrator, Conditional Access Administrator or Security Administrator. A tab on the Adaptive protection page is hidden from anyone without the matching role group, so DLP and Entra administrators can each see only part of the picture.

The tenant switch gates everything: the data lifecycle management setting cannot be turned on unless Adaptive Protection is on. Expiring a user's level does not remove their alerts or cases, and the level returns if the policy detects a triggering event again. Data lifecycle management metrics do not appear on the Adaptive Protection dashboard. A PowerShell or Graph equivalent for the Purview-side settings is not yet documented.

## What to check

- Confirm whether Adaptive Protection is **On** and which Insider Risk Management policies feed its levels.
- Review each level definition, and whether it rests on alerts or on activity.
- List DLP policies using **Insider risk level for Adaptive Protection is**, and whether each is still in test mode.
- Find Conditional Access policies with the **Insider risk** condition, and whether they are report-only or on, with emergency access accounts excluded.
- Check **Adaptive protection in Data Lifecycle Management** and decide whether 120-day preservation is wanted.
- Review who holds the Insider Risk Management role groups.

## Open questions

- Which exact plans license Adaptive Protection with each engine, given that its own page defers to the subscription comparison?
- When will the Conditional Access and data lifecycle management integrations leave preview?
- Will Microsoft publish an API or PowerShell for the Adaptive Protection switch and level definitions?
- How do insider risk levels for agents, which the permissions table mentions, interact with Conditional Access and DLP?

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: It does nothing until / default: Adaptive Protection does nothing until it is turned on and a DLP or Conditional Access policy uses the level. | Found: The Insider Risk Management policy starts looking for user activity matching your insider risk level conditions. If detected, the insider risk levels are assigned to users. | Fix: Replace the sentence with: 'Once enabled, Adaptive Protection assigns insider risk levels; DLP and Conditional Access enforce protections through policies configured to use those levels.' Keep the following explanation of automatically applied retention, which is another effect of enabling quick setup. | Source: https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection
- [unsupported, major] Risks and limits: Retention is fixed / behaviour: Restoring preserved content requires Microsoft support. | Found: Searched: '"Adaptive Protection" "restore" "content"' and '"Adaptive Protection" "restore" "support" content'; opened Adaptive Protection and retention. The overview says admins 'can contact Microsoft support', not that support is the only restoration route. | Fix: Replace 'Restoring preserved content requires Microsoft support.' with 'Administrators can contact Microsoft support to restore preserved content.' This is the documented wording at https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection.
- [contradicted, blocker] controls[4].ui / admin-path: The DLP rule condition is directly reached through Data loss prevention > Policies > condition Insider risk level for Adaptive Protection is. | Found: On the Define policy settings page, the Create or customize advanced DLP rules option should already be selected. Select Create rule. Name the rule and provide a description. Under Conditions, select Add condition > Content contains. | Fix: Set controls[4].ui.path and the rendered route to 'Data loss prevention > Policies'. Add to its note: 'Select the policy to update; configure its rule with Insider risk level for Adaptive Protection is.' This stops on the documented policy-list page rather than presenting a rule condition as its next navigation item. | Source: https://learn.microsoft.com/purview/dlp-create-policy-cc-email
- [contradicted, blocker] controls[4].api; Governance controls: final sentence / absence: Automation for DLP rules using Adaptive Protection is not documented, and no PowerShell or Graph equivalent exists for the listed Purview-side settings. | Found: The SharedByIRMUserRisk parameter specifies the risk category of the user performing the violating action. Valid values are: - FCB9FA93-6269-4ACF-A756-832E79B36A2A (Elevated Risk Level) | Fix: Set controls[4].api to kind 'powershell', call 'Set-DlpComplianceRule -Identity <rule> -SharedByIRMUserRisk <risk-level-GUIDs>', docs 'https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule?view=exchange-ps', and update the rendered API cell. Add to its note: 'Security & Compliance PowerShell; use the reference's Elevated, Moderate or Minor risk-level GUIDs.' Add that reference to sources. Replace the final governance sentence with 'At the time of writing (December 2026), a PowerShell or Graph equivalent for the Adaptive Protection tenant switch and level definitions is not yet documented.' | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule?view=exchange-ps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Levels, Past activity detection / behaviour: Past activity detection controls the lookback window, defaulting to seven days with a five-to-30-day range. | Found: The default setting is 7 days, but you can choose between 5 and 30 days of previous activity to apply insider risk level conditions. This setting only applies to insider risk levels that are based on a user's daily activity and excludes insider risk levels based on alerts. | Fix: Add to the Past activity detection sentence: 'This applies only to levels based on daily activity, not levels based on alerts.' | Source: https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection
- [supported, minor] What it is: Where the levels are used; controls[6].governs / behaviour: Content deleted by Elevated users in SharePoint, OneDrive or Exchange Online is preserved for 120 days. | Found: When a risky user deletes any content from SharePoint, OneDrive, or Exchange Online, the contents are automatically preserved for 120 days. | Fix: Narrow 'Content deleted' to 'Unlabeled content deleted' in the engine table, and 'content deleted' to 'unlabeled content deleted' in controls[6].governs and its rendered row. The also-cited https://learn.microsoft.com/purview/retention qualifies the broader Adaptive Protection overview: labels are applied to 'unlabeled content'. | Source: https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection
- [contradicted, minor] What to check: Review who holds the Insider Risk Management role groups / consistency: Every control the checklist tells administrators to review has a controls-table row. | Found: What to check: 'Review who holds the Insider Risk Management role groups.' The seven control rows cover tenant enablement, quick setup, level definitions, expiry, DLP, Conditional Access and retention, not role-group membership. | Fix: Remove the checklist bullet 'Review who holds the Insider Risk Management role groups.' The verified permission requirements can remain in the governance notes; do not add a control row as part of this correction.
-->
