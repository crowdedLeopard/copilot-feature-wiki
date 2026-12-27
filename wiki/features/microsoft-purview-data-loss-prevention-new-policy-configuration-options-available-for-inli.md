---
title: "Microsoft Purview DLP: label-scoped collection policies, URL text conditions and block emails for network and Edge for Business"
slug: "microsoft-purview-data-loss-prevention-new-policy-configuration-options-available-for-inli"
roadmapId: 557976
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview adds three options for unmanaged cloud app policies on the network and in Edge for Business: label-scoped collection policies, a URL contains text condition and exception, and emails when activity is blocked. Admins choose whether to use them."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: "March CY2026"
risk: "low"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Edge for Business inline DLP is listed as included with Microsoft 365 E5/A5, Purview Suite and Office 365 E5/A5. Network data security needs Purview E5 per-seat licences plus Entra Internet Access, or Microsoft 365 E7, or Purview E5 (or equivalent) per-seat licences plus Microsoft Purview pay-as-you-go for non-Microsoft SASE and secure browsers."
audiences: ["security","compliance","finops"]
tags: ["purview","dlp","edge-for-business","collection-policies","network-data-security","sensitivity-labels","global-secure-access","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap 557976"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557976"
    kind: "roadmap"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Create and deploy collection policies"
    url: "https://learn.microsoft.com/purview/collection-policies-create-deploy-policy"
    kind: "learn"
  - title: "Collection Policies solution overview"
    url: "https://learn.microsoft.com/purview/collection-policies-solution-overview"
    kind: "learn"
  - title: "Use Network Data Security to help prevent sharing sensitive information with unmanaged AI"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-ai-network-data-security"
    kind: "learn"
  - title: "Learn about Microsoft Purview Network Data Security"
    url: "https://learn.microsoft.com/purview/dlp-network-data-security-learn"
    kind: "learn"
  - title: "Learn about Data Loss Prevention for Cloud Apps in Edge for Business"
    url: "https://learn.microsoft.com/purview/dlp-browser-dlp-learn"
    kind: "learn"
  - title: "Send email notifications and show policy tips for DLP policies"
    url: "https://learn.microsoft.com/purview/dlp-use-notifications-and-policy-tips"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "New-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    kind: "learn"
  - title: "New-FeatureConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-featureconfiguration"
    kind: "learn"
  - title: "Export-ActivityExplorerData"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/export-activityexplorerdata"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-expanded-inline-protection-for-unmanaged-apps-in-ed","microsoft-purview-data-loss-prevention-apply-purview-network-data-security-dlp-policies-to","microsoft-purview-data-loss-prevention-extend-purview-data-security-to-the-network-layer-v","sensitivity-labels","role-groups"]
controls:
  - governs: "Which unmanaged cloud app URLs a DLP rule targets or excludes"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > + Create policy > Inline web traffic > Custom > Custom policy > Define policy settings > Create or customize advanced DLP rules > + Create rule > Conditions > + Add condition > URL contains text"
      docs: "https://learn.microsoft.com/purview/dlp-policy-reference"
    api: null
    note: "Preview. Can be used as a condition or as an exception. The way into the rule editor is on the network data security policy guide."
  - governs: "Which sensitivity labels a collection policy for unmanaged cloud apps detects"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Classifiers > Collection policies > + Create policy > + Add condition > Content contains > Sensitivity labels"
      docs: "https://learn.microsoft.com/purview/collection-policies-create-deploy-policy"
    api: null
    note: "Labels apply to browser and network detection only. New-FeatureConfiguration creates collection policies in Public Preview, but its reference does not document the ScenarioConfig key for sensitivity-label conditions as of November 2026."
  - governs: "Review of network and browser policy matches"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Explorers > Activity explorer > + Add filter > Enforcement plane > Network"
      docs: "https://learn.microsoft.com/purview/collection-policies-create-deploy-policy"
    api:
      kind: "powershell"
      call: "Export-ActivityExplorerData -StartTime <DateTime> -EndTime <DateTime> -OutputFormat Json -Filter1 @(\"Activity\",\"UploadText\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/export-activityexplorerdata"
    note: "Activity explorer reports on up to 30 days of data. Select Network under Enforcement plane for network policy activity."
confidence: "high"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-28T22:45:03"
changes:
  - date: "2026-11-28"
    note: "New briefing: label-scoped collection policies, the URL contains text condition and blocked-activity emails for network and Edge for Business DLP."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 65 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected: default state now Not stated; Azure Firewall and non-Microsoft SASE licence combinations fixed; removed unsupported label-scoping cmdlet, distribution-list wording and the claim that exempted uploads show in Activity explorer; completed the Activity explorer path."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 71
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "b39c80796ee1eeb0572bb8c35a679869"
---

## What's changing

Microsoft Purview gains three configuration options for policies that watch data sent to unmanaged cloud apps (sites and AI tools the organisation does not manage, such as ChatGPT or Dropbox) through the network and the Microsoft Edge for Business browser.

- **Sensitivity labels in collection policies.** Collection policies (Purview's discovery policies, which record sensitive activity without blocking it) can add **Sensitivity labels** as a condition under **Content contains**, so detection focuses on items carrying chosen labels. The collection policy guide says sensitivity labels are only supported with browser and network cloud apps detection.
- **URL contains text.** DLP rules for unmanaged cloud apps gain a **URL contains text** condition (preview) that matches text in the app's URL. It can scope a rule to specific URLs or act as an exception; Microsoft's example blocks uploads to any GitHub URL that does not contain the organisation's name. The policy reference says it works for browser and network detection and does not require devices to be onboarded to Endpoint DLP.
- **Email notifications when activity is blocked.** DLP rules for unmanaged cloud apps (browser and network) can email the user whose activity was blocked, and extra recipients such as admins or compliance officers (preview). The first match sends an email within seconds; further matches in a rolling 10-minute window are batched into one email.

Each option is something an administrator adds to a rule or policy. Microsoft has not stated what happens to existing policies on arrival. The roadmap item lists the status as Launched, with a preview date of March CY2026, a target of April CY2026 and release phases of General Availability and Preview. Microsoft Learn still marks the URL condition and the email notifications as preview, so treat those two as preview behaviour.

## Why it matters

The URL condition is the most consequential of the three. A URL text match lets a team block uploads to parts of an app outside the organisation's own, as Microsoft's GitHub example shows. The same feature used as an exception can also open a hole: a loosely chosen string (a word that appears in many URLs) exempts every URL that contains it.

Label-scoped collection policies cut noise and, where traffic comes through a non-Microsoft SASE (secure access service edge) provider, they sit in a product billed per request, so expect FinOps interest in how narrowly policies are scoped. Blocked-activity emails matter most where users get no in-browser pop-up; Microsoft names the Android Global Secure Access integration as one case. Microsoft has not stated what happens to existing policies on arrival.

## Risk assessment

**Data exposure**
- An over-broad **URL contains text** exception removes matching URLs from enforcement; the policy reference describes the exception as excluding those URLs from policy enforcement. Review exception strings as carefully as allow-lists.
- Microsoft warns that policies targeting an unmanaged app can capture both consumer and enterprise versions where they share a URL; test any URL string against both before relying on it.
- Blocked-activity emails can go to extra recipients. The policy reference also says notification emails are sent unprotected, so think about what the email reveals before adding extra recipients.

**Security & identity**
- Purview browser and network policies do not apply to B2B guest users, and the new options do not change that.
- Edge for Business enforcement for unmanaged apps applies to Windows 10 and Windows 11 devices managed by Intune, and does not support tenants that use Intune multi-admin approval.

**Autonomy & actions**
- The options refine policy conditions and add automated blocked-activity emails.

**Change & support**
- Users who start receiving blocked-activity emails, often several batched into one, will contact the service desk; brief it before enabling them.
- A sensitivity-label condition scopes detection to items with specific labels applied; if other conditions are added, require the label condition for a match before assuming unlabelled content is excluded.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists Purview DLP inline data protection for cloud apps in the browser, and inline protection across the network, as included with Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance, and Office 365 E5/A5. The same service description calls the network features pay-as-you-go capabilities. The network data security page sets the combinations: Microsoft 365 E7, or Purview E5 (or equivalent) plus Entra Internet Access for Global Secure Access; for Azure Firewall (preview), Purview E5 (or equivalent) per-seat licences applied to mapped accounts used with Azure Firewall, plus Azure Firewall Premium with an AI Security add-on licence enabled on all firewalls associated with the policy, in a region where the preview is available; Purview E5 plus Purview pay-as-you-go for non-Microsoft SASE and secure browsers.

**Meter.** With non-Microsoft SASE and secure browser integrations, network data security bills pay-as-you-go by the request: each network call from a device or browser to a website or API, not counting responses. Collection policies use pay-as-you-go billing, per-user licensing or both, and usage appears in the **Usage center** in the Microsoft Purview portal.

**Not yet published.** Microsoft publishes no separate price or meter for the three new options; they use the licensing and billing of the policies they sit in.

## Scope

- **Who configures it:** the collection policy guide lists the DLP Compliance Management role and the Organization Management, Compliance Administrator, Insider Risk Management Admin and Information Protection Admins role groups (Data Security Viewers is read-only).
- **Where it applies:** unmanaged cloud apps reached through Microsoft Edge for Business on Intune-managed Windows 10 and Windows 11 devices, and through network integrations (Microsoft Entra Global Secure Access, Azure Firewall in preview, and non-Microsoft SASE and secure browsers from the Security Store).
- **Out of scope:** B2B guest users.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Platform:** Web, per the roadmap item.

## Governance guidance

### Before rollout
- List the inline web traffic DLP policies and collection policies that target unmanaged cloud apps, and note which integration each relies on (Edge for Business, Global Secure Access, Azure Firewall or a non-Microsoft SASE).
- Draft URL text strings with the app owners, for example the organisation's GitHub organisation name, and decide which belong in conditions and which in exceptions.
- Agree with FinOps how narrowly collection policies should be scoped where traffic is billed per request through pay-as-you-go.

### At rollout
- Add the **URL contains text** condition to a test rule with the **Audit only** action before switching it to **Block**, and check matches in Activity explorer.
- Add **Sensitivity labels** under **Content contains** in the collection policy for the labels you want discovered.
- Brief the service desk about the documented blocked-activity email batching.

### After rollout
- Review Activity explorer with Enforcement plane set to Network for activities reported by network data security policies.
- Export activity with Export-ActivityExplorerData for longer-term review, since Activity explorer reports on up to 30 days.
- Re-check the Learn policy reference for the URL condition and email notifications leaving preview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which unmanaged cloud app URLs a DLP rule targets or excludes</strong><br><small class="controls__note">Preview. Can be used as a condition or as an exception. The way into the rule editor is on the network data security policy guide.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Inline web traffic › Custom › Custom policy › Define policy settings › Create or customize advanced DLP rules › + Create rule › Conditions › + Add condition › URL contains text <a href="https://learn.microsoft.com/purview/dlp-policy-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sensitivity labels a collection policy for unmanaged cloud apps detects</strong><br><small class="controls__note">Labels apply to browser and network detection only. New-FeatureConfiguration creates collection policies in Public Preview, but its reference does not document the ScenarioConfig key for sensitivity-label conditions as of November 2026.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Classifiers › Collection policies › + Create policy › + Add condition › Content contains › Sensitivity labels <a href="https://learn.microsoft.com/purview/collection-policies-create-deploy-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Review of network and browser policy matches</strong><br><small>Tenant</small><br><small class="controls__note">Activity explorer reports on up to 30 days of data. Select Network under Enforcement plane for network policy activity.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Explorers › Activity explorer › + Add filter › Enforcement plane › Network <a href="https://learn.microsoft.com/purview/collection-policies-create-deploy-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Export-ActivityExplorerData -StartTime &lt;DateTime&gt; -EndTime &lt;DateTime&gt; -OutputFormat Json -Filter1 @(&quot;Activity&quot;,&quot;UploadText&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/export-activityexplorerdata" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Roles: the collection policy guide names the DLP Compliance Management role and the role groups listed under Scope. See [/concepts/role-groups/](/concepts/role-groups/).
- **Email notifications** for blocked activity are a rule setting for unmanaged cloud apps, described in the DLP policy reference; Microsoft Learn gives no click path for them at the time of writing (November 2026). The same page's general notification section still says email notifications are only supported for the Microsoft 365 services, alongside the preview row that supports them for unmanaged cloud apps.
- The Security & Compliance PowerShell reference for New-DlpComplianceRule lists no parameter for the URL text condition at the time of writing (November 2026).
- Edge for Business enforcement depends on configuration policies Purview creates in Intune when the DLP policy is activated; see [/concepts/endpoint-dlp/](/concepts/endpoint-dlp/) for the device-side counterpart.

## Open questions

- When will the **URL contains text** condition and blocked-activity emails leave preview, given the roadmap item already shows Launched? Watch the DLP policy reference.
- Which Security & Compliance PowerShell parameter, or AdvancedRule syntax, will set the URL text condition, and which ScenarioConfig key sets a sensitivity-label condition in New-FeatureConfiguration?
- Where in the rule editor are blocked-activity emails for unmanaged cloud apps switched on, and can their text be customised as for Microsoft 365 locations?
- Does a label-scoped collection policy reduce the number of billable requests for non-Microsoft SASE integrations, or are requests counted before classification?

<!-- rationale
risk: Low. Rate on today's behaviour continuing because the arrival default is not stated; the documented options are configured in policies and rules.
cost: Variable. No separate charge is published for the options, but network data security through a non-Microsoft SASE or secure browser bills Purview pay-as-you-go per request, and collection policies use pay-as-you-go or per-user licensing.
impact: Low. Data security administrators see the new options; end users notice only if a rule using them blocks an upload or an administrator turns on blocked-activity emails.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Sensitivity labels; Risk assessment; controls[1].note / behaviour: Sensitivity labels under Content contains scope collection-policy detection to items with selected labels. | Found: You can also add Sensitivity labels as a condition under Content contains to scope detection to items with specific sensitivity labels applied. | Fix: Add 'Microsoft's April 2026 release notes announced sensitivity-label scoping for collection policies in preview; the current collection-policy guide does not mark this condition as preview.' Cite https://learn.microsoft.com/purview/whats-new#april-2026. Do not assert that it has subsequently reached general availability. | Source: https://learn.microsoft.com/purview/collection-policies-create-deploy-policy
- [supported, minor] Cost and licensing: Meter / cost: Responses are excluded from the network guide's request definition. | Found: This definition doesn't include the responses to the requests. | Fix: Replace the first Meter sentence with 'With non-Microsoft SASE and secure browser integrations, the network data security guide bills each network call from a device or browser to a website or API and excludes responses; the Azure Purview pricing FAQ instead counts a generative-AI prompt and response as two requests.' Cite https://azure.microsoft.com/pricing/details/purview/#faq alongside the network data security guide. | Source: https://learn.microsoft.com/purview/dlp-network-data-security-learn
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Microsoft Purview policy-creation path reaches the rule editor and URL contains text condition. | Found: On the Define policy settings page, ensure Create or customize advanced DLP rules is selected and select Next. On the Customize advanced DLP rules page, select + Create rule. | Fix: Complete the route as 'Data loss prevention > Policies > + Create policy > Inline web traffic > Custom > Custom policy > Choose where to enforce the policy > Network and non-Microsoft secure browsers > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > + Create rule > Conditions > + Add condition > URL contains text'. The network policy guide supplies the wizard route and https://learn.microsoft.com/purview/dlp-policy-reference supplies the final condition. The omitted enforcement-scope step and wizard heading do not send readers to a different rule editor. | Source: https://learn.microsoft.com/purview/dlp-create-policy-ai-network-data-security
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist instructs readers to configure Audit only and Block, but the controls table has no row for that action setting. | Found: Checklist: 'with the Audit only action before switching it to Block'. Table rows govern URL targeting, sensitivity-label collection and review of policy matches, not policy actions. | Fix: Replace the first At rollout bullet with 'Add the URL contains text condition to a test rule and check matches in Activity explorer.' Do not add a new controls row as part of this correction.
-->
