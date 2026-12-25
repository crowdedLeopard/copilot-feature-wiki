---
title: "Microsoft Purview DLP: rules to auto-resolve and tag alerts"
slug: "microsoft-purview-data-loss-prevention-rule-based-tagging-and-auto-resolution-of-alerts-ba"
roadmapId: 568371
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans DLP rules that resolve or tag predictable alerts automatically, with preview targeted for January CY2027. Microsoft Learn does not describe the feature yet, so plan rule ownership and review before it arrives."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn places Microsoft Purview controls for Microsoft 365 and Windows/macOS endpoint assets in the Microsoft 365 E3/E5/A5/F5/G5 per-user licensing model. A requirement specific to alert auto-resolution and tagging rules is not yet published."
audiences: ["security","compliance"]
tags: ["purview","dlp","defender-xdr","governance"]
sources:
  - title: "Get started with the Data Loss Prevention Alerts dashboard"
    url: "https://learn.microsoft.com/purview/dlp-alerts-dashboard-get-started"
    kind: "learn"
  - title: "Get started with the data loss prevention alerts"
    url: "https://learn.microsoft.com/purview/dlp-alerts-get-started"
    kind: "learn"
  - title: "Learn about investigating data loss prevention alerts"
    url: "https://learn.microsoft.com/purview/dlp-alert-investigation-learn"
    kind: "learn"
  - title: "Investigate data loss prevention alerts with Microsoft Defender XDR"
    url: "https://learn.microsoft.com/defender-xdr/dlp-investigate-alerts-defender"
    kind: "learn"
  - title: "Alert tuning"
    url: "https://learn.microsoft.com/defender-xdr/alert-tuning"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Use the Microsoft Graph security API"
    url: "https://learn.microsoft.com/graph/api/resources/security-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Set-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 568371"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568371"
    kind: "roadmap"
  - title: "Who holds the Purview roles needed to view and manage DLP alerts (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Who holds the Purview roles needed to view and manage DLP alerts (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-sla-based-alert-reporting-dashboard","microsoft-purview-data-loss-prevention-alert-classification-property-for-dlp-alerts-on-pur","microsoft-purview-data-loss-prevention-data-security-triage-agent-summaries-and-categoriza","microsoft-purview-data-loss-prevention-user-based-aggregation-of-dlp-alerts-564765","microsoft-purview-data-loss-prevention-ux-improvements-to-the-dlp-alerts-in-purview-portal"]
controls:
  - governs: "Rules that automatically resolve or tag DLP alerts"
    scope: "tenant"
    ui: null
    api: null
    note: "Planned per the roadmap item (In development). In the Purview dashboard procedure an analyst sets alert Status to Resolved by hand; no rule setting is documented."
  - governs: "Custom Defender XDR alert tuning rules that resolve matching alerts automatically"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Microsoft Defender XDR > Alert tuning > Add new rule > Action > Resolve alert"
      docs: "https://learn.microsoft.com/defender-xdr/alert-tuning"
    api: null
    note: "Existing Defender XDR control, not the planned DLP feature. Applies to the service sources selected in the rule; confirm Microsoft Data Loss Prevention is offered."
  - governs: "Whether the built-in DLP alert tuning rule keeps DLP signals out of the Defender XDR incident queue"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Microsoft Defender XDR > Alert tuning > built-in rule > Disable"
      docs: "https://learn.microsoft.com/defender-xdr/alert-tuning"
    api: null
    note: "Effective early October 2026 per the Defender DLP investigation page. Disabling it returns DLP signals to Defender XDR as alerts."
  - governs: "Who holds the Purview roles needed to view and manage DLP alerts"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Dashboard access needs Manage alerts plus DLP Compliance Management or View-Only DLP Compliance Management. Editing role groups needs the Role management role."
confidence: "low"
created: "2026-11-21"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:19:05"
changes:
  - date: "2026-11-21"
    note: "New briefing: planned DLP rules that auto-resolve and tag alerts, known only from the roadmap item."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Correction: existing alert handling is no longer described as manual-only; licensing now cites the per-user Purview model; two existing-control checklist steps removed; Defender alert tuning note and Graph reference added."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected the role statement: the Manage alerts plus DLP Compliance Management requirement is now stated for the Purview DLP alert management dashboard only."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-16"
    note: "Preview target moved to January CY2027 and general availability to March CY2027; added Defender XDR alert tuning (custom Resolve alert rules and the built-in DLP rule) and Purview role-group controls."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 68 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-25"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 66
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "dab3ed7c39b8ee63937aee77a3a17bc6"
---

## What's changing

Microsoft plans rules that tell Microsoft Purview Data Loss Prevention (DLP) in advance how to handle predictable alerts. The roadmap item describes two rule outcomes: resolving alerts an organisation does not need to see, and tagging alerts so they can be found and routed. Its examples are resolving Low-severity alerts for mail sent only to trusted partner domains, and labelling every alert from a Legal department as a "Business Process".

The roadmap item states that a rule is defined once and that DLP then applies it automatically to every new alert. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description: where rules are created, which conditions they support, how tags are named and whether a resolved alert stays visible are not documented at the time of writing (December 2026).

The roadmap record lists the status as In development, with a preview target of January CY2027 and a general availability target of March CY2027; both targets have moved one month later since this page was last written. It lists Worldwide (Standard Multi-Tenant) as the cloud and Web as the platform. These are Microsoft's targets, not commitments.

For context, Microsoft Learn documents the alert handling that exists today. Alerts are configured in DLP policy rules and can be managed in the Microsoft Defender XDR dashboard (the recommended place) and the Microsoft Purview portal, where the documented procedure has an analyst set an alert's **Status** to **Resolved** after taking the required action. Microsoft Defender XDR separately offers alert tuning rules that hide or resolve alerts automatically when rule conditions are met, and its DLP investigation page says a built-in alert tuning rule for DLP signals took effect in early October 2026: it sets those signals as behaviors instead of alerts, so they do not appear in the incident queue unless the rule is disabled. Microsoft has not said how the planned DLP rules relate to Defender XDR alert tuning.

## Why it matters

Triage queues fill with alerts that a team already knows are harmless, and this feature is aimed at that noise. A well-scoped rule could remove predictable alerts from the queue and attach tags that route the rest, which matters most to security operations and compliance teams who work DLP alerts every day.

The trade-off is that an automatic resolution is a decision made before anyone sees the alert. Microsoft has not stated what happens on arrival or whether any rule exists by default, and no source says existing alert behaviour changes. Treat the feature as something to design deliberately: agree which alert types are safe to resolve, who owns the rules and how often they are reviewed, ahead of the roadmap's January CY2027 preview target. Teams that triage in Defender XDR should also settle where they work DLP alerts, because the built-in DLP alert tuning rule already keeps DLP signals out of that incident queue unless it is disabled.

## Risk assessment

**Data exposure**
- No new data access is described in the roadmap item. The risk is indirect: an alert that is resolved automatically is one that no analyst reviews, so a rule that matches more mail, sites or users than intended could hide a real exfiltration event.
- The roadmap's own example (Low-severity alerts for mail sent to trusted partner domains) shows the kind of condition that needs careful scoping, because a trusted domain list is only as accurate as its upkeep.

**Security & identity**
- Microsoft Learn documents that access to the Microsoft Purview DLP alert management dashboard requires the Manage alerts role plus either DLP Compliance Management or View-Only DLP Compliance Management. Which role will create or edit auto-resolution and tagging rules is not yet documented.

**Autonomy & actions**
- The roadmap says DLP applies a rule automatically to every new alert. That is an action taken without a person approving it each time, so rule changes deserve the same review as a policy change.
- Whether a resolved alert remains searchable, and how long, is not documented for this feature. Microsoft Learn says the DLP alert management dashboard retains alerts for 30 days and that the organisation's audit log retention policy configuration controls how long an alert remains visible in the console.

**Change & support**
- Analysts may see fewer alerts, or alerts that arrive already tagged, once rules exist. Tell the triage team which rules are active so a missing alert is not mistaken for a policy fault.
- The built-in DLP alert tuning rule in Defender XDR already sets DLP signals as behaviors instead of alerts, keeping them out of the incident queue while it is enabled; they remain available for advanced hunting. A team that has not looked at that rule may already be missing DLP alerts in Defender XDR, separately from this feature.
- Microsoft Learn documents a separate, existing way to associate custom tags with DLP incidents in the Microsoft Defender portal. Whether the new tags are the same thing is not documented.

## Cost and licensing

Microsoft Learn states that the per-user licensing model is the Microsoft 365 E3/E5/A5/F5/G5 model and that it is the one that applies Microsoft Purview controls and protections to Microsoft 365 and Windows/macOS endpoint-based assets ([Learn about Microsoft Purview billing models](https://learn.microsoft.com/purview/purview-billing-models)). A licence requirement, meter or price specific to alert auto-resolution and tagging rules is not yet published at the time of writing (December 2026), and the roadmap item names none.

For DLP alerts in general, the [DLP alerts page](https://learn.microsoft.com/purview/dlp-alerts-get-started) states that single-event alert configuration is available to organisations with a DLP subscription (E1, E3, E5, F1, G1, E3, G3, E5, G5), and that aggregated alert configuration needs an A5, E5 or G5 subscription, or an E1, F1, G1, E3 or G3 subscription that includes one of several named add-ons. Investigating DLP incidents in the Microsoft Defender portal needs a licence from Microsoft Office 365 E5/A5, Microsoft 365 E5/A5, Microsoft 365 E5/A5 Compliance or Microsoft 365 E5/A5 Information Protection and Governance ([Defender DLP investigation page](https://learn.microsoft.com/defender-xdr/dlp-investigate-alerts-defender)). These statements are about generating and investigating alerts; they do not say which licence covers rules that resolve or tag them.

The cost the sources show is indirect: admin time to design, test and review rules.

## Scope

The roadmap record lists the cloud as Worldwide (Standard Multi-Tenant) and the platform as Web. It lists the release phases as General Availability and Preview, with a preview target of January CY2027 and a general availability target of March CY2027. No US Government cloud is listed on the record; that is a record fact and not a statement that the feature is unavailable there.

The roadmap says rules apply to every new alert once defined. Which DLP workloads the rules cover is not stated for this feature; Microsoft Learn lists Exchange email, SharePoint sites, OneDrive accounts, Teams chat and channel messages, devices, instances, on-premises repositories, and Fabric and Power BI as workloads whose alerts appear in the Purview portal. Roles that can create rules, prerequisites and rollout mechanics are not yet documented.

## Governance guidance

### Before rollout
- Draft a rule register that names, for each proposed rule, its owner, the condition, the outcome (resolve or tag) and a review date.
- Agree with legal, compliance and security operations which tags the organisation wants, using the roadmap's "Business Process" label for Legal as a pattern to test rather than a documented default.
- Check whether the built-in DLP alert tuning rule is enabled in the Microsoft Defender portal (Settings > Microsoft Defender XDR > Alert tuning) and decide whether analysts work DLP alerts in Defender XDR or the Purview DLP Alerts dashboard.
- Review who holds the Manage alerts and DLP Compliance Management roles through Microsoft Purview role groups, since those people work DLP alerts today.

### At rollout
- Start with tagging rules before resolving rules, so analysts can see what a rule would have matched while every alert is still visible.
- Test any resolving rule on a narrow set of low-severity alerts before widening it, and record what was resolved.
- Tell the triage team which rules are active, so that a missing alert is not reported as a policy fault.

### After rollout
- Sample automatically resolved alerts on a schedule and look for true positives that a rule hid.
- Review trusted-domain and department conditions whenever partners or reporting lines change.
- Check whether resolved alerts remain available for the retention period you need, and whether audit evidence of the automatic resolution exists, once Microsoft documents it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Rules that automatically resolve or tag DLP alerts</strong><br><small>Tenant</small><br><small class="controls__note">Planned per the roadmap item (In development). In the Purview dashboard procedure an analyst sets alert Status to Resolved by hand; no rule setting is documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Custom Defender XDR alert tuning rules that resolve matching alerts automatically</strong><br><small>Tenant</small><br><small class="controls__note">Existing Defender XDR control, not the planned DLP feature. Applies to the service sources selected in the rule; confirm Microsoft Data Loss Prevention is offered.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Microsoft Defender XDR › Alert tuning › Add new rule › Action › Resolve alert <a href="https://learn.microsoft.com/defender-xdr/alert-tuning" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the built-in DLP alert tuning rule keeps DLP signals out of the Defender XDR incident queue</strong><br><small>Tenant</small><br><small class="controls__note">Effective early October 2026 per the Defender DLP investigation page. Disabling it returns DLP signals to Defender XDR as alerts.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Microsoft Defender XDR › Alert tuning › built-in rule › Disable <a href="https://learn.microsoft.com/defender-xdr/alert-tuning" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Purview roles needed to view and manage DLP alerts</strong><br><small>User</small><br><small class="controls__note">Dashboard access needs Manage alerts plus DLP Compliance Management or View-Only DLP Compliance Management. Editing role groups needs the Role management role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting, PowerShell cmdlet or API for the planned DLP auto-resolution and tagging rules at the time of writing (December 2026), so the first row records that gap. In the documented Purview dashboard procedure, an analyst sets an alert's Status to Resolved after the required action, and alerts themselves are configured in DLP policy rules.

Defender XDR alert tuning is an existing, separate mechanism. Its page says a rule applies to the service sources and detection sources selected in the **Tune alert** pane, that only services where you have permissions are shown, and that the **Hide alert** action applies only to Defender for Endpoint alerts. The page does not list which service sources are offered, so confirm that Microsoft Data Loss Prevention appears before relying on a custom **Resolve alert** rule for DLP alerts. Microsoft Learn documents no Microsoft Graph or PowerShell operation for alert tuning rules at the time of writing (December 2026).

The Microsoft Graph security API returns Microsoft Purview Data Loss Prevention alerts and offers an Update alert operation, which changes the properties of one existing alert. That is a scripted alternative to resolving alerts by hand, not a rule applied as alerts arrive. Editing Purview role groups needs an admin account assigned the Role management role.

## Open questions

- Where will rules be created and managed (the Microsoft Purview portal, the Microsoft Defender portal, or both), and is there a PowerShell or API surface? Watch the Microsoft Purview DLP alerts pages on Microsoft Learn and Message center.
- How do the new DLP rules relate to Defender XDR alert tuning, including the built-in DLP rule that sets DLP signals as behaviors?
- Which roles may create, edit and delete rules, and are rule changes written to the audit log?
- Is a rule off until an admin defines it, and does an automatically resolved alert stay visible to analysts and in reports, and for how long?
- Does the feature carry a specific licence requirement, and are its tags the same as the custom tags used on DLP incidents in the Microsoft Defender portal?

<!-- rationale
risk: Low. No source says current alert behaviour changes on arrival; the exposure rests on rules an admin later writes, where a rule that is too broad could resolve genuine alerts before anyone triages them.
cost: Low. The only cost the sources show is admin time to design and review rules; DLP sits in the Purview per-user licensing model, and a licence or meter specific to this feature is not yet published.
impact: Low. The people who notice are the compliance and security staff who triage DLP alerts; end users are not described as affected.
-->

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing: third paragraph / date: The preview target moved one month later since the page was last written. | Found: Searched: Learn for '"568371" "February" "December"'; opened the supplied roadmap record and inspected raw/roadmap for earlier records. The record gives the current January CY2027 preview target, not a previous target. | Fix: Remove '; both targets have moved one month later since this page was last written'. Keep the supported January CY2027 preview and March CY2027 general availability targets.
- [unsupported, blocker] What's changing: third paragraph / date: The general availability target moved one month later since the page was last written. | Found: Searched: Learn for '"568371" "February" "December"'; opened the supplied roadmap record and inspected raw/roadmap for earlier records. The record gives the current March CY2027 target, not a previous target. | Fix: Remove '; both targets have moved one month later since this page was last written'. Keep the supported January CY2027 preview and March CY2027 general availability targets.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: Custom automatic resolution is configured through Microsoft Defender portal > Settings > Microsoft Defender XDR > Alert tuning > Add new rule > Action > Resolve alert. | Found: In the Tune alert pane, under Select service sources, select the service sources and detection sources where you want the rule to apply. | Fix: Expand the front matter and rendered path to 'Settings > Microsoft Defender XDR > Alert tuning > Add new rule > Tune alert > Select service sources > service source > Conditions > Action > Resolve alert'. The omitted pane, scope selection and condition area are documented at https://learn.microsoft.com/defender-xdr/alert-tuning. | Source: https://learn.microsoft.com/defender-xdr/alert-tuning
- [supported, minor] Governance controls; controls[1].note / applicability: Alert tuning rules apply to the service sources and detection sources selected in the Tune alert pane. | Found: Detection-source selection, available in preview, lets you choose specific detection sources within each service source for more precise alert tuning. | Fix: Replace the relevant Governance controls sentence with: 'Its page says a rule applies to the selected service sources; selection of specific detection sources within a service source is in preview.' Preserve the existing permissions and Hide alert qualifications. | Source: https://learn.microsoft.com/defender-xdr/alert-tuning
- [supported, minor] Governance controls / behaviour: Graph Update alert modifies one existing alert and can resolve it, rather than defining a rule for incoming alerts. | Found: Update the properties of an alert object in an organization based on the specified alert id property. ... The status of the alert. The possible values are: new, inProgress, resolved, unknownFutureValue. | Fix: Add 'Update alert' at https://learn.microsoft.com/graph/api/security-alert-update?view=graph-rest-1.0 to sources. This reference explicitly documents updating the alert status to resolved. | Source: https://learn.microsoft.com/graph/api/security-alert-update?view=graph-rest-1.0
-->
