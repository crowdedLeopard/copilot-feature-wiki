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
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Edge for Business inline DLP is listed as included with Microsoft 365 E5/A5, Purview Suite and Office 365 E5/A5. Network data security needs Purview E5 per-seat licences plus Entra Internet Access, or Microsoft 365 E7, or pay-as-you-go for non-Microsoft SASE."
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
  - title: "Use Network Data Security to help prevent sharing sensitive information with unmanaged AI"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-ai-network-data-security"
    kind: "learn"
  - title: "Learn about Microsoft Purview Network Data Security"
    url: "https://learn.microsoft.com/purview/dlp-network-data-security-learn"
    kind: "learn"
  - title: "Learn about Data Loss Prevention for Cloud Apps in Edge for Business"
    url: "https://learn.microsoft.com/purview/dlp-browser-dlp-learn"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "New-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    kind: "learn"
  - title: "Which sensitivity labels a collection policy for unmanaged cloud apps detects (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-featureconfiguration"
    kind: "learn"
  - title: "Review of network and browser policy matches (PowerShell)"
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
    api:
      kind: "powershell"
      call: "New-FeatureConfiguration -Name \"<name>\" -FeatureScenario KnowYourData -Mode Enable -ScenarioConfig <String>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-featureconfiguration"
    note: "Labels apply to browser and network detection only. The cmdlet is in Public Preview; its examples set classifiers (SensitiveTypeIds) and show no sensitivity-label key."
  - governs: "Review of network and browser policy matches"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Explorers > Activity explorer > + Add filter > Enforcement plane"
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
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 56
  unconfirmed: 4
  contradicted: 5
  attempts: 1
  hash: "6aede9df287caacb2dd696b80e23dfe3"
---

## What's changing

Microsoft Purview gains three configuration options for policies that watch data sent to unmanaged cloud apps (sites and AI tools the organisation does not manage, such as ChatGPT or Dropbox) through the network and the Microsoft Edge for Business browser.

- **Sensitivity labels in collection policies.** Collection policies (Purview's discovery policies, which record sensitive activity without blocking it) can add **Sensitivity labels** as a condition under **Content contains**, so detection focuses on items carrying chosen labels. The collection policy guide says sensitivity labels are only supported with browser and network cloud apps detection.
- **URL contains text.** DLP rules for unmanaged cloud apps gain a **URL contains text** condition (preview) that matches text in the app's URL. It can scope a rule to specific URLs or act as an exception; Microsoft's example blocks uploads to any GitHub URL that does not contain the organisation's name. The policy reference says it works for browser and network detection and does not require devices to be onboarded to Endpoint DLP.
- **Email notifications when activity is blocked.** DLP rules for unmanaged cloud apps (browser and network) can email the user whose activity was blocked, and extra recipients such as admins or compliance officers (preview). The first match sends an email within seconds; further matches in a rolling 10-minute window are batched into one email.

Each option is something an administrator adds to a rule or policy, so nothing changes in a policy until it is edited. The roadmap item lists the status as Launched, with a preview date of March CY2026, a target of April CY2026 and release phases of General Availability and Preview. Microsoft Learn still marks the URL condition and the email notifications as preview, so treat those two as preview behaviour.

## Why it matters

The URL condition is the most consequential of the three. A URL text match lets a team block uploads to parts of an app outside the organisation's own, as Microsoft's GitHub example shows. The same feature used as an exception can also open a hole: a loosely chosen string (a word that appears in many URLs) exempts every URL that contains it, and nobody is told.

Label-scoped collection policies cut noise and, where traffic comes through a non-Microsoft SASE (secure access service edge) provider, they sit in a product billed per request, so expect FinOps interest in how narrowly policies are scoped. Blocked-activity emails matter most where users get no in-browser pop-up; Microsoft names the Android Global Secure Access integration as one case. If nobody acts, existing policies carry on as configured today.

## Risk assessment

**Data exposure**
- An over-broad **URL contains text** exception removes matching URLs from enforcement; the policy reference describes the exception as excluding those URLs from policy enforcement. Review exception strings as carefully as allow-lists.
- Microsoft warns that policies targeting an unmanaged app can capture both consumer and enterprise versions where they share a URL; test any URL string against both before relying on it.
- Blocked-activity emails can go to extra recipients. The policy reference also says notification emails are sent unprotected, so think about what the email reveals before adding distribution lists.

**Security & identity**
- Purview browser and network policies do not apply to B2B guest users, and the new options do not change that.
- Edge for Business enforcement for unmanaged apps applies to Windows 10 and Windows 11 devices managed by Intune, and does not support tenants that use Intune multi-admin approval.

**Autonomy & actions**
- No change: the options refine existing audit and block actions and add no new automated action.

**Change & support**
- Users who start receiving blocked-activity emails, often several batched into one, will contact the service desk; brief it before enabling them.
- A label condition only matches labelled content, so a label-scoped collection policy will not see unlabelled sensitive data.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists Purview DLP inline data protection for cloud apps in the browser, and inline protection across the network, as included with Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance, and Office 365 E5/A5. The same service description calls the network features pay-as-you-go capabilities. The network data security page sets the combinations: Microsoft 365 E7, or Purview E5 (or equivalent) plus Entra Internet Access for Global Secure Access; Purview E5 plus Azure Firewall Premium with the AI Security add-on for Azure Firewall (preview); Purview E5 plus Purview pay-as-you-go for non-Microsoft SASE and secure browsers.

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
- Brief the service desk before enabling blocked-activity emails, and decide which extra recipients, if any, receive them.

### After rollout
- Review Activity explorer filtered to the network enforcement plane for uploads the URL exceptions let through.
- Export activity with Export-ActivityExplorerData for longer-term review, since Activity explorer reports on up to 30 days.
- Re-check the Learn policy reference for the URL condition and email notifications leaving preview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which unmanaged cloud app URLs a DLP rule targets or excludes</strong><br><small class="controls__note">Preview. Can be used as a condition or as an exception. The way into the rule editor is on the network data security policy guide.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Inline web traffic › Custom › Custom policy › Define policy settings › Create or customize advanced DLP rules › + Create rule › Conditions › + Add condition › URL contains text <a href="https://learn.microsoft.com/purview/dlp-policy-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sensitivity labels a collection policy for unmanaged cloud apps detects</strong><br><small class="controls__note">Labels apply to browser and network detection only. The cmdlet is in Public Preview; its examples set classifiers (SensitiveTypeIds) and show no sensitivity-label key.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Classifiers › Collection policies › + Create policy › + Add condition › Content contains › Sensitivity labels <a href="https://learn.microsoft.com/purview/collection-policies-create-deploy-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-FeatureConfiguration -Name &quot;&lt;name&gt;&quot; -FeatureScenario KnowYourData -Mode Enable -ScenarioConfig &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-featureconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Review of network and browser policy matches</strong><br><small>Tenant</small><br><small class="controls__note">Activity explorer reports on up to 30 days of data. Select Network under Enforcement plane for network policy activity.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Explorers › Activity explorer › + Add filter › Enforcement plane <a href="https://learn.microsoft.com/purview/collection-policies-create-deploy-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Export-ActivityExplorerData -StartTime &lt;DateTime&gt; -EndTime &lt;DateTime&gt; -OutputFormat Json -Filter1 @(&quot;Activity&quot;,&quot;UploadText&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/export-activityexplorerdata" rel="noopener" class="controls__docs">Learn</a></td></tr>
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
risk: Low. These are new options inside policies an administrator builds; Learn describes each as something you can add or enable, so existing policies keep behaving as they do today until someone edits them.
cost: Variable. No separate charge is published for the options, but network data security through a non-Microsoft SASE or secure browser bills Purview pay-as-you-go per request, and collection policies use pay-as-you-go or per-user licensing.
impact: Low. Data security administrators see the new options; end users notice only if a rule using them blocks an upload or an administrator turns on blocked-activity emails.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; What's changing; Why it matters; rationale: risk / default: The arrival default is admin-opt-in and existing policies do not change until an administrator edits them. | Found: Searched: Purview URL contains text default policy automatically; collection policies default sensitivity labels. Read roadmap, DLP policy reference, collection-policy creation/reference and network/Edge guides; optional configuration is described, but existing-policy rollout defaults are not stated | Fix: Set defaultState to unknown. Replace the unchanged-policy assertions in What's changing and Why it matters with 'Microsoft has not stated what happens to existing policies on arrival.' Replace the risk rationale with 'Low. Rate on today's behaviour continuing because the arrival default is not stated; the documented options are configured in policies and rules.'
- [unsupported, major] Why it matters: URL exceptions / behaviour: Nobody is notified when a URL text exception exempts an activity. | Found: Searched: Purview URL contains text exception notifications audit existing policies default; network data security URL exception Activity explorer audit excluded URLs notifications. Read DLP policy reference and network guide; neither establishes that nobody is told about every exempted activity. | Fix: Remove ', and nobody is told' from the URL-exception sentence.
- [contradicted, blocker] Risk assessment: Data exposure, distribution lists / behaviour: Administrators can add distribution lists as recipients of blocked-activity notification emails. | Found: You can send email notifications only to individual recipients, not to groups or distribution lists. | Fix: Replace 'before adding distribution lists' with 'before adding extra recipients'. Do not imply support for distribution-list recipients. | Source: https://learn.microsoft.com/purview/dlp-use-notifications-and-policy-tips
- [contradicted, blocker] Risk assessment: Autonomy & actions / consistency: The options add no new automated action. | Found: Autonomy & actions: 'add no new automated action.' What's changing: 'The first match sends an email within seconds; further matches in a rolling 10-minute window are batched into one email.' | Fix: Replace the Autonomy & actions bullet with 'The options refine policy conditions and add automated blocked-activity emails.'
- [contradicted, blocker] Cost and licensing: Azure Firewall licence combination / licensing: Purview E5 plus Azure Firewall Premium with the AI Security add-on is sufficient for Azure Firewall preview network data security. | Found: Purview E5 (or equivalent) per-seat licenses applied to mapped accounts used with Azure Firewall Azure Firewall Premium with an AI Security add-on license and the add-on enabled on all firewalls associated with the policy, in a region where the preview is available | Fix: Replace the Azure Firewall clause with 'Purview E5 (or equivalent) per-seat licences applied to mapped accounts used with Azure Firewall, plus Azure Firewall Premium with an AI Security add-on licence enabled on all firewalls associated with the policy, in a region where the preview is available'. | Source: https://learn.microsoft.com/purview/dlp-network-data-security-learn
- [contradicted, blocker] front matter: licensing.notes / licensing: Pay-as-you-go is an alternative entitlement on its own for non-Microsoft SASE network data security. | Found: Purview E5 (or equivalent) per-seat licenses and the Microsoft Purview pay-as-you-go billing model. | Fix: Replace 'or pay-as-you-go for non-Microsoft SASE' in licensing.notes with 'or Purview E5 (or equivalent) per-seat licences plus Microsoft Purview pay-as-you-go for non-Microsoft SASE and secure browsers'. | Source: https://learn.microsoft.com/purview/dlp-network-data-security-learn
- [unsupported, blocker] controls[1].api / command: New-FeatureConfiguration -Name "<name>" -FeatureScenario KnowYourData -Mode Enable -ScenarioConfig <String> sets which sensitivity labels a collection policy detects. | Found: Searched: Purview collection policy sensitivity labels ScenarioConfig New-FeatureConfiguration PowerShell. Read full New-FeatureConfiguration reference and collection-policy guides. The cmdlet creates collection policies, but no ScenarioConfig key or example sets a sensitivity-label condition. | Fix: Set controls[1].api to null and remove the same call from the rendered table. Keep a note saying 'New-FeatureConfiguration creates collection policies in Public Preview, but its reference does not document the ScenarioConfig key for sensitivity-label conditions as of November 2026.' Do not present policy creation as the documented equivalent of label scoping.
- [unsupported, blocker] Governance guidance: After rollout, exempted uploads / behaviour: The network Activity explorer filter reveals uploads let through by URL text exceptions. | Found: Searched: Purview network data security URL exception Activity explorer audit excluded URLs notifications. Read network guide, DLP policy reference and Activity explorer search excerpt. They describe policy-generated events, not guaranteed logging of uploads exempted by URL contains text. | Fix: Replace the bullet with 'Review Activity explorer with Enforcement plane set to Network for activities reported by network data security policies.' Do not promise visibility of URL-exempted uploads.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support / behaviour: A collection policy with a sensitivity-label condition will not detect unlabelled sensitive data. | Found: A policy is considered matched when one or more of the conditions are met (unless you AND the conditions) and the activity is matched on the data source. | Fix: Clarify the assumed label-only scope: replace the bullet with 'A sensitivity-label condition scopes detection to items with specific labels applied; if other conditions are added, require the label condition for a match before assuming unlabelled content is excluded.' Cite https://learn.microsoft.com/purview/collection-policies-solution-overview, which says conditions match with OR unless explicitly ANDed. | Source: https://learn.microsoft.com/purview/collection-policies-solution-overview
- [supported, minor] Cost and licensing: Meter / cost: The network data security request meter does not count responses. | Found: This definition doesn't include the responses to the requests. | Fix: Add 'The Azure Purview pricing FAQ instead counts a generative-AI prompt and response as two requests, whereas the Network Data Security Learn page excludes responses.' Cite https://azure.microsoft.com/pricing/details/purview/ alongside the existing network guide; do not silently resolve the discrepancy. | Source: https://learn.microsoft.com/purview/dlp-network-data-security-learn
- [supported, minor] controls[0].ui / admin-path: The printed Purview policy-creation route reaches the URL contains text condition. | Found: Select Data loss prevention > Policies > + Create policy. Select Inline web traffic. On the Customize advanced DLP rules page, select + Create rule. Under Conditions Select + Add condition then choose Content contains. | Fix: The cited policy reference confirms the URL condition itself, and the cited network guide confirms the entry route. Add the omitted wizard pages: use 'Data loss prevention > Policies > + Create policy > Inline web traffic > Custom > Custom policy > Choose where to enforce the policy > Network and non-Microsoft secure browsers > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > + Create rule > Conditions > + Add condition > URL contains text'. | Source: https://learn.microsoft.com/purview/dlp-create-policy-ai-network-data-security
- [supported, minor] controls[2].ui / admin-path: Data loss prevention > Explorers > Activity explorer > + Add filter > Enforcement plane reaches the enforcement-plane filter. | Found: Open the Data loss prevention solution and navigate to Explorers > Activity explorer. Select + Add filter and choose Enforcement plane. Click the Enforcement plane filter and select Network. | Fix: Complete the network-filter route as 'Data loss prevention > Explorers > Activity explorer > + Add filter > Enforcement plane > Network'. The existing note already gives this final selection. | Source: https://learn.microsoft.com/purview/collection-policies-create-deploy-policy
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist's instruction to enable blocked-activity emails and choose recipients has a corresponding control row. | Found: At rollout: 'Brief the service desk before enabling blocked-activity emails, and decide which extra recipients, if any, receive them.' The three control rows cover URL conditions, sensitivity-label scoping and Activity explorer; none covers email notification configuration. | Fix: The blocked-activity email configuration step has no control row. Narrow that checklist bullet to 'Brief the service desk about the documented blocked-activity email batching.' Keep the existing governance note naming the email setting without a path; do not add an unverified control row.
-->
