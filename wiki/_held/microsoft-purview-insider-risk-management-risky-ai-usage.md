---
title: "Microsoft Purview Insider Risk Management: detect risky AI prompts and responses with the Risky AI usage policy"
slug: "microsoft-purview-insider-risk-management-risky-ai-usage"
roadmapId: 480730
topic: "governance"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Purview"]
summary: "Insider Risk Management can score risky prompts and responses in Copilot and other AI apps. Nothing runs until an admin selects indicators and creates a policy; monitoring non-Microsoft 365 AI apps adds pay-as-you-go charges."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Insider Risk Management is included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite and the Microsoft 365 E5/A5/F5/G5 Insider Risk Management add-ons. Indicators for non-Microsoft 365 AI data need Purview pay-as-you-go, billed per data security processing unit."
audiences: ["security","compliance","finops","m365-admin"]
tags: ["insider-risk-management","purview","adaptive-protection","m365-copilot","pay-as-you-go","third-party-apps","browser-extensions","copilot-control-system","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Purview: Insider Risk Management - Risky AI usage"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=480730"
    kind: "roadmap"
  - title: "Learn about Insider Risk Management policy templates"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policy-templates"
    kind: "learn"
  - title: "Configure policy indicators in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Manage username privacy in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-privacy"
    kind: "learn"
  - title: "Limits in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-limits"
    kind: "learn"
  - title: "Protect your organization's use of AI apps and data"
    url: "https://learn.microsoft.com/security/security-for-ai/protect"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","microsoft-purview-compliance-portal-insider-risk-management-generative-ai-apps-activities","microsoft-purview-insider-risk-management-ai-app-selection-for-generative-ai-apps-indicato","microsoft-purview-insider-risk-management-pay-as-you-go-model-for-other-generative-ai-apps","microsoft-purview-insider-risk-management-priority-content-support-for-risky-ai-usage"]
controls:
  - governs: "Whether a Risky AI usage policy exists and which users it scores"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Create policy > Policy template > policy category > Risky AI usage"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Needs the Insider Risk Management or Insider Risk Management Admins role group. Users are chosen later in the same policy workflow."
  - governs: "Which Insider Risk Management indicators, including generative AI apps indicators, policies may use"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Settings > Policy indicators"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    api: null
    note: "All global indicators are disabled by default. Non-Microsoft 365 AI indicators need pay-as-you-go billing."
  - governs: "Which Microsoft Copilot experiences and Enterprise AI apps are monitored and billed"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Settings > Policy indicators > Generative AI apps indicators > Choose apps to monitor"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators"
    api: null
    note: "All available apps are selected by default. Deselected apps' signals aren't processed and incur no cost."
  - governs: "Whether investigators see anonymised or real usernames in alerts and cases"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Privacy > Show anonymized versions of usernames"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-privacy"
    api: null
    note: "Applies to all policies. Names in activity metadata and Content explorer files aren't anonymised."
  - governs: "Who can configure Insider Risk Management policies and settings"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Run in Security & Compliance PowerShell. Changes can take up to 30 minutes to apply."
  - governs: "Visibility of Insider Risk Management pay-as-you-go usage"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Usage center > Pay-as-you-go"
      docs: "https://learn.microsoft.com/purview/purview-billing-usage"
    api: null
    note: "Usage center is in preview. Insider Risk Management is listed as not pausable. Needs Global Reader, Security Reader or Global Admin."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-04T00:15:25"
changes:
  - date: "2026-11-30"
    note: "New briefing: Risky AI usage template, its pay-as-you-go indicators, app selection and privacy controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 87 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 87
  confirmed: 83
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "fc7b4690ccd756c64c5dfdc225398502"
---

## What's changing

Microsoft Purview Insider Risk Management now detects and scores risky use of generative AI: prompts that contain sensitive information or risky intent, and responses that contain sensitive information or are generated from sensitive files or sites. The roadmap item states that coverage spans Microsoft Copilots and non-Microsoft generative AI apps, and that these detections also contribute to Adaptive Protection insider risk levels.

On Microsoft Learn this arrives as the **Risky AI usage** policy template. Its page says detection "focuses on user browsing activities to generative AI websites, user prompts and AI responses containing sensitive information in Microsoft 365 Copilot, Microsoft Copilot, and agents". The **Generative AI apps indicators** cover **Microsoft Copilot experiences** (the page lists Copilot in Microsoft Fabric, Microsoft Security Copilot, Microsoft Copilot Studio and any connected or cloud AI application), **Enterprise AI apps** connected through Microsoft Entra and Microsoft Purview Data Map connectors, and **Other AI applications** that users discover from their browser activity. The template requires the Microsoft Insider risk extension on Microsoft Edge or the Microsoft Purview extension on Chrome, and at least one browsing indicator selected in the policy. It can also be created as a one-click policy from the **Detect risky interactions in AI apps** recommendation in [DSPM for AI](https://learn.microsoft.com/purview/dspm-for-ai).

Nothing is scored on arrival. Learn states that all global indicators are disabled by default, that you must select one or more indicators to configure a policy, and that a policy must be configured before risky activities can trigger alerts.

The roadmap item is Launched, in General Availability, with a target of January CY2026, and lists GCC, GCC High and DoD. At the time of writing (November 2026) the Learn indicators page still headed the **Risky AI usage indicators** section "(preview)", so the record and Learn disagree on status.

## Why it matters

This is the first Insider Risk Management template aimed at what people type into AI tools and what those tools return. It lets a security or compliance team find users who paste sensitive data into Copilot or browser-based AI sites, and raise their risk level. Microsoft describes Adaptive Protection as assigning users a risk level and applying policies the organisation creates to users with moderate or elevated risk, such as increased DLP actions or higher Conditional Access requirements, so a Risky AI usage detection can change what a user may do elsewhere.

If nobody acts, nothing is scored: the indicators are disabled by default and no Risky AI usage policy exists until an administrator creates one. The decisions are about money and privacy. Monitoring Microsoft 365 Copilot data carries no pay-as-you-go charge, but monitoring other Microsoft AI, enterprise AI apps and browser-discovered AI apps runs on a Purview meter that the Usage center lists as not pausable for Insider Risk Management. And the policy analyses the content of people's AI prompts, which most organisations will want HR, legal and employee representatives to agree to before it starts.

## Risk assessment

**Data exposure**
- The indicators analyse prompts and responses, so alerts and cases concern what people asked AI tools. Alerts and cases are open to the *Insider Risk Management*, *Insider Risk Management Analysts* and *Insider Risk Management Investigators* role groups, and Content explorer to *Insider Risk Management* and *Investigators* (role group row in the table).
- Usernames are pseudonymised by default, per the roadmap item. The privacy page notes that names in activity metadata and in files in Content explorer aren't anonymised, and that anonymisation isn't preserved for alerts exported through the exporting API or to eDiscovery (privacy row).

**Security & identity**
- Detections feed Adaptive Protection user risk levels. Where Adaptive Protection policies exist, a risky prompt can lead to stricter DLP or Conditional Access for that user; review those policies before turning the template on.
- The template lists the Edge or Chrome extension as a prerequisite, so browser-based coverage depends on how widely the extension is deployed.

**Autonomy & actions**
- Within Insider Risk Management the template detects and scores activity and raises alerts. Automated restrictions come from Adaptive Protection policies the organisation has created, not from this template.

**Change & support**
- The Usage center lists Insider Risk Management pay-as-you-go as not pausable. For Microsoft Copilot experiences and Enterprise AI apps, deselecting an app stops its signals being processed and incurs no cost (app selection row).
- The Risky AI usage template is limited to 10,000 users in scope, counting users brought into scope after a triggering event.
- The Learn indicators page labels the Risky AI usage indicators preview while the roadmap says General Availability.

## Cost and licensing

**Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Insider Risk Management as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. The [getting-started page](https://learn.microsoft.com/purview/insider-risk-management-configure) says administrators must verify the organisation has a supported subscription and assign the appropriate licences to users. Risky AI usage is a template within the product; nothing specific to it is published beyond that.

**Meter.** The [policy indicators page](https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators) says the Microsoft Copilot experiences indicator needs pay-as-you-go billing for non-Microsoft 365 AI data, and that the Enterprise AI apps and Other AI applications indicators need pay-as-you-go billing. It also says there aren't any pay-as-you-go requirements or charges for Microsoft 365 Copilot data. The [billing models page](https://learn.microsoft.com/purview/purview-billing-models) gives Insider Risk Management's unit as a "Data Security processing unit as measured on a daily basis" for cloud and generative AI policy indicators. Pay-as-you-go needs the tenant to be associated with an active Azure subscription, and charges appear on a monthly Azure bill.

**Caps.** The [Usage center](https://learn.microsoft.com/purview/purview-billing-usage) reports Insider Risk Management pay-as-you-go usage in detail but lists it as not pausable. The documented lever is the app selection for Microsoft Copilot experiences and Enterprise AI apps: "When an app is deselected, signals from that app aren't processed and no cost is incurred."

**Indirect costs.** Selecting the Azure AI Content Safety indicator creates a Communication Compliance policy, and modifying that policy may bring Communication Compliance pay-as-you-go charges. Plan admin time for deploying the browser extension.

## Scope

- **Users:** those included in a Risky AI usage policy; the template's limit is 10,000 users in scope.
- **Roles:** configuring policies and settings needs the *Insider Risk Management* or *Insider Risk Management Admins* role group. Global Administrator, Compliance Administrator and Organization Management have the same solution permissions as *Insider Risk Management Admins*. The Usage center needs Global Reader, Security Reader or Global Admin.
- **Clouds:** the roadmap record lists GCC, GCC High and DoD. Learn says Insider Risk Management is available in tenants in regions supported by Azure service dependencies.
- **Platforms:** Web, per the record.
- **Prerequisites:** the Microsoft Insider risk extension (Edge) or Microsoft Purview extension (Chrome) on users' devices and at least one browsing indicator; optionally a Microsoft 365 HR connector and a Communication Compliance policy.

## Governance guidance

### Before rollout
- Check in the Usage center's **Premium usage** page how many policy-scoped users lack an Insider Risk Management licence before widening scope.
- Decide whether non-Microsoft 365 AI apps are in scope; if they are, have finance agree the Azure subscription that Purview pay-as-you-go will bill.
- Assign the people who will configure the policy to the *Insider Risk Management Admins* role group, and investigators to *Insider Risk Management Investigators*.
- Agree with HR, legal and employee representatives that prompts and responses will be scored, and record that decision.
- Plan deployment of the Edge or Chrome extension the template lists as a prerequisite.

### At rollout
- Turn on the Generative AI apps and Risky AI usage indicators under **Insider Risk Management > Settings > Policy indicators**; policies can only use indicators selected there.
- Deselect Microsoft Copilot experiences and Enterprise AI apps that are not relevant under **Choose apps to monitor**, to cut alert noise and pay-as-you-go processing.
- Create the policy from the **Risky AI usage** template and scope it to a pilot group well under the 10,000-user limit.
- Confirm the **Privacy** setting shows anonymised usernames unless your investigation process requires names.

### After rollout
- Review Insider Risk Management usage in **Usage center > Pay-as-you-go** each week for the first month; the feature cannot be paused there.
- Tell the owners of any Adaptive Protection DLP or Conditional Access policies that Risky AI usage detections now raise user risk levels.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Risky AI usage policy exists and which users it scores</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Insider Risk Management or Insider Risk Management Admins role group. Users are chosen later in the same policy workflow.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Policy template › policy category › Risky AI usage <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Insider Risk Management indicators, including generative AI apps indicators, policies may use</strong><br><small>Tenant</small><br><small class="controls__note">All global indicators are disabled by default. Non-Microsoft 365 AI indicators need pay-as-you-go billing.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Settings › Policy indicators <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft Copilot experiences and Enterprise AI apps are monitored and billed</strong><br><small>Tenant</small><br><small class="controls__note">All available apps are selected by default. Deselected apps' signals aren't processed and incur no cost.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Settings › Policy indicators › Generative AI apps indicators › Choose apps to monitor <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether investigators see anonymised or real usernames in alerts and cases</strong><br><small>Tenant</small><br><small class="controls__note">Applies to all policies. Names in activity metadata and Content explorer files aren't anonymised.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Privacy › Show anonymized versions of usernames <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-privacy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings</strong><br><small>Tenant</small><br><small class="controls__note">Run in Security &amp; Compliance PowerShell. Changes can take up to 30 minutes to apply.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Visibility of Insider Risk Management pay-as-you-go usage</strong><br><small>Tenant</small><br><small class="controls__note">Usage center is in preview. Insider Risk Management is listed as not pausable. Needs Global Reader, Security Reader or Global Admin.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Usage center › Pay-as-you-go <a href="https://learn.microsoft.com/purview/purview-billing-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph operation for creating Insider Risk Management policies, selecting indicators, choosing monitored AI apps or changing the privacy setting at the time of writing (November 2026). Indicators selected on the **Policy indicators** settings page can't be individually configured when creating or editing a policy, so that page decides what every policy may use. Role group changes can take up to 30 minutes to apply. Microsoft documents per-app deselection only for Microsoft Copilot experiences and Enterprise AI apps; for Other AI applications the choice is whether to select the indicator at all.

## Open questions

- Does General Availability on the roadmap mean the Risky AI usage indicators are out of preview, given that the Learn indicators page still labels them preview? Watch the policy indicators page.
- How many data security processing units does a typical tenant's Copilot Studio or browser AI traffic consume under this template? Watch the Purview billing models page and the Usage center report.
- Will Microsoft add a pause for Insider Risk Management in the Usage center, as it has for Audit and Communication Compliance? Watch Message center and the Usage center page.
- Will Microsoft publish PowerShell or Graph support for creating Risky AI usage policies and setting the monitored app list? Watch the Security & Compliance PowerShell reference.

<!-- rationale
risk: Low. Learn states that all global indicators are disabled by default and a policy must be created before anything is scored; once on, it scores users' AI prompts and responses, which the role groups and username anonymisation govern.
cost: Variable. Microsoft 365 Copilot data is not charged, but the indicators for other Microsoft AI, Enterprise AI apps and Other AI applications need Purview pay-as-you-go, metered in data security processing units on an Azure bill.
impact: Low. Purview administrators and insider risk investigators work with it; for end users the visible change is the browser extension the template requires on their devices.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary / default: Nothing runs until an administrator selects indicators and creates a policy. | Found: if a user copies data to personal cloud storage services or portable storage devices and you select these indicators only in global settings, you can review the user's potentially risky activity in the Activity explorer. | Fix: Replace 'Nothing runs until an admin selects indicators and creates a policy' with 'Risk scoring and policy alerts require selected indicators and a configured policy'. Enabled global indicators can collect activities without a policy; do not equate absence of scoring with absence of processing. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators
- [unsupported, major] Why it matters / behaviour: This is the first Insider Risk Management template aimed at AI prompts and responses. | Found: Searched: '"Risky AI usage" "first" "template"' and 'Risky AI usage Insider Risk Management first template licensing subscription'; read policy templates and security/security-for-ai/protect. Neither states this historical first. | Fix: Replace the first sentence with 'This Insider Risk Management template is aimed at what people type into AI tools and what those tools return.'
- [contradicted, blocker] Governance guidance: Before rollout, first bullet / licensing: The Premium usage page shows how many policy-scoped users lack an Insider Risk Management licence. | Found: Policy scoped users without assigned licenses: The number of users in scope of one or more Microsoft Purview premium features, which aren't licensed for any of those features. | Fix: Replace the bullet with 'Verify appropriate Insider Risk Management licences for the policy's users before widening scope.' The Premium usage card is an aggregate Purview metric, not a documented feature-specific entitlement check. This also removes the checklist direction that has no corresponding controls row. | Source: https://learn.microsoft.com/purview/purview-billing-usage
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: clouds; What's changing; Scope / record: The roadmap lists GCC, GCC High and DoD. | Found: "clouds": ["GCC", "GCC High", "DoD"] | Fix: Keep the roadmap cloud list, but add in Scope: 'The Adaptive Protection Learn page gives conflicting product availability guidance: "Insider Risk Management is available for commercial clouds but isn't available for US Government cloud programs at this time."' Cite https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection, read in this check.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Automated restrictions come from Adaptive Protection policies the organisation has created, not from this template. | Found: Adaptive Protection in Microsoft Purview Insider Risk Management dynamically assigns a risk level to users and then applies policies you create to users with moderate or elevated risk. | Fix: Replace the second sentence with 'Automated restrictions come from Adaptive Protection policies, not from this template; Adaptive Protection can automatically create a DLP policy.' Cite https://learn.microsoft.com/purview/dlp-adaptive-protection-learn, which says 'Adaptive Protection can automatically create a DLP policy', rather than implying all such policies are manually created. | Source: https://learn.microsoft.com/security/security-for-ai/protect
- [supported, minor] controls[2].ui; Governance guidance; Governance controls table / admin-path: Monitored app selection is at Microsoft Purview portal > Insider Risk Management > Settings > Policy indicators > Generative AI apps indicators > Choose apps to monitor. | Found: In the Microsoft Purview portal, go to Insider Risk Management > Settings > Policy indicators. Expand Generative AI apps indicators. For Microsoft Copilot experiences and Enterprise AI apps, select Choose apps to monitor. | Fix: Include the app-category heading in controls[2].ui.path: 'Insider Risk Management > Settings > Policy indicators > Generative AI apps indicators > Microsoft Copilot experiences or Enterprise AI apps > Choose apps to monitor'. The cited page places the link under those two categories. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-policy-indicators
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist directs readers to check Premium usage, but the controls table includes only the Pay-as-you-go reporting page. | Found: Check in the Usage center's Premium usage page ... controls[5].ui.path: Usage center > Pay-as-you-go | Fix: The Before rollout licensing-check step has no corresponding Premium usage row in the controls table. Do not add a row as part of this correction; remove the Premium usage direction and retain the separately supported advice to verify appropriate Insider Risk Management licences for policy users.
-->
