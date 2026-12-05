---
title: "Microsoft Purview: consent page before recurring classification of existing content"
slug: "microsoft-purview-information-protection-auth-consent-page-for-recurring-classification-in"
roadmapId: 582702
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans a consent page in Purview Information Protection that customers must accept before recurring classification refreshes existing content. Nothing to configure yet; decide who will grant consent and what it may cost."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for recurring classification or its consent page. Today's on-demand classification uses pay-as-you-go billing or per-user licensing or both, and the billing models page meters it per asset classified per scan."
audiences: ["compliance","security","finops"]
tags: ["purview","information-protection","classifiers","sensitive-information-types","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap 582702"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582702"
    kind: "roadmap"
  - title: "Create and analyze an on-demand classification scan"
    url: "https://learn.microsoft.com/purview/on-demand-classification"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Consent to use use pay-as-you-go capabilities"
    url: "https://learn.microsoft.com/purview/purview-payg-consent-based-enablement"
    kind: "learn"
  - title: "New-SensitiveInformationScan"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-sensitiveinformationscan"
    kind: "learn"
videos: []
related: ["microsoft-purview-recurring-classifier-refresh","classifiers","sensitivity-labels","microsoft-purview-unified-classification-management-experience"]
controls:
  - governs: "Granting or withdrawing consent for recurring classification"
    scope: "tenant"
    ui: null
    api: null
    note: "Planned on the roadmap; Microsoft Learn documents no setting or cmdlet for it at the time of writing (December 2026)."
  - governs: "Creating an on-demand classification scan and its SharePoint location scope (today's alternative)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Classifiers > On-demand classification > New scan"
      docs: "https://learn.microsoft.com/purview/on-demand-classification"
    api:
      kind: "powershell"
      call: "New-SensitiveInformationScan -Name <name> -SharePointLocation All"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-sensitiveinformationscan"
    note: "Needs the Compliance Administrator role group. Governs today's admin-started scans, not recurring classification."
  - governs: "Whether On-Demand Classification pay-as-you-go usage is paused or active"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Usage center > Pay-as-you-go > On-Demand Classification"
      docs: "https://learn.microsoft.com/purview/purview-billing-usage"
    api: null
    note: "Usage center is in preview. Whether recurring classification bills under On-Demand Classification is not yet published."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:09:23"
changes:
  - date: "2026-12-04"
    note: "First briefing: roadmap plan for a consent page before recurring classification, with today's on-demand classification controls and billing as background."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: removed an unsupported claim that the consent page reads no data, narrowed the scan cmdlet row to SharePoint location scope, extended the Usage center path to On-Demand Classification, completed the pay-as-you-go consent route and dropped an unsupported policy-inventory step."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-05"
    note: "The roadmap record now lists General Availability only, targeted for January CY2027, with no preview date; removed the December CY2026 preview target and updated rollout advice."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-05"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "826cbdf45a813a35292aeeb2e5b8045a"
---

## What's changing

Microsoft plans to add a consent page to Microsoft Purview Information Protection for recurring classification. The roadmap item describes recurring classification refresh as helping "keep existing content classification current as data and context change", and says that "in order to carry out recurring classification, customer would need to grant consent".

Microsoft Learn does not describe the consent page or recurring classification at the time of writing (December 2026), so what follows about their behaviour is the roadmap's description. The record does not say who in the organisation grants consent, what the consent covers (content access, billing or both), whether it can be withdrawn, or where in the Microsoft Purview portal the page appears. The recurring refresh itself is covered in the [recurring classifier refresh briefing](/features/microsoft-purview-recurring-classifier-refresh/).

The item is In development for Worldwide (Standard Multi-Tenant) on the Web, with General Availability as its release phase. Microsoft targets January CY2027; the record gives no preview date. This is a target, not a commitment.

## Why it matters

Consent is the decision point for recurring classification. What Learn documents today for [on-demand classification](https://learn.microsoft.com/purview/on-demand-classification) shows what is at stake: updated classification results can trigger active policies in SharePoint and OneDrive, including policies that apply or remove sensitivity labels, and the scans are billed pay-as-you-go. Whether recurring classification works the same way is not documented, but whoever grants consent should know which policies and which bill could follow.

Microsoft has not stated what the page does on arrival. The roadmap's wording means recurring classification does not run without the customer's consent; no source says existing on-demand scans or real-time classification change. With the target a few weeks away, agree now who in the organisation may grant consent and on what evidence.

## Risk assessment

**Data exposure**
- What recurring classification would read once consent is given is not documented; today's on-demand scans classify historical data stored in SharePoint, OneDrive and endpoints.

**Security & identity**
- The record does not say which role grants consent, or whether consent is a Microsoft Entra application permission, a billing agreement or a portal setting. Running an on-demand scan today needs membership of the Compliance Administrator role group.

**Autonomy & actions**
- Confirm whether consent authorises refreshes to run without an administrator starting each one; the record does not say. For on-demand scans, Learn says each scanned file is evaluated against Data Loss Prevention, Information Protection, Data Lifecycle Management and Insider Risk Management policies and matching policies take their actions. Whether a recurring refresh triggers the same actions is not documented.

**Change & support**
- No documented control yet withdraws consent or pauses recurring classification specifically. Expect questions from data owners if labels change on old files after consent is granted.

## Cost and licensing

**Licence.** Not yet published for recurring classification or its consent page. The [on-demand classification](https://learn.microsoft.com/purview/on-demand-classification) page says today's scans use "pay-as-you-go billing or per-user licensing for Microsoft Purview capabilities or both".

**Meter.** The [Purview billing models](https://learn.microsoft.com/purview/purview-billing-models) page meters on-demand classification for SharePoint and OneDrive by "Asset, based on the number classified per scan". Its pay-as-you-go billing is Azure based, so the Microsoft 365 tenant must be associated with an active Azure subscription. A meter or rate for recurring classification is not yet published.

**Spend control.** The Usage center (in preview) lets administrators toggle On-Demand Classification between paused and active (controls table, row 3). Whether recurring classification bills under that feature is not yet published.

**Indirect cost.** Admin time to decide on consent and to review which active policies would act on refreshed results.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. No US Government clouds are listed on the record.
- **Platform:** Web (the Microsoft Purview portal).
- **Roles:** who can grant consent is not stated. Running on-demand scans today needs the Compliance Administrator role group; viewing results needs Content Explorer Content Viewer or Content Explorer List Viewer.
- **Rollout:** General Availability targeted for January CY2027; no preview date on the record.
- **Prerequisites:** not stated.

## Governance guidance

### Before rollout
- Decide who in the compliance team may grant consent for recurring classification, and record the decision.
- Check On-Demand Classification usage and its paused or active state in Usage center > Pay-as-you-go to see what scans cost today.

### At rollout
- Read the consent page in full when it appears, and note what it says about scope, billing and withdrawal before accepting.
- Hold consent until Microsoft documents how often recurring classification runs and how it is billed.

### After rollout
- Compare Usage center pay-as-you-go figures before and after consent to spot new classification charges.
- Review label changes on older SharePoint and OneDrive files after the first refresh with data owners.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Granting or withdrawing consent for recurring classification</strong><br><small>Tenant</small><br><small class="controls__note">Planned on the roadmap; Microsoft Learn documents no setting or cmdlet for it at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Creating an on-demand classification scan and its SharePoint location scope (today's alternative)</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Compliance Administrator role group. Governs today's admin-started scans, not recurring classification.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers › On-demand classification › New scan <a href="https://learn.microsoft.com/purview/on-demand-classification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-SensitiveInformationScan -Name &lt;name&gt; -SharePointLocation All</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-sensitiveinformationscan" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether On-Demand Classification pay-as-you-go usage is paused or active</strong><br><small>Tenant</small><br><small class="controls__note">Usage center is in preview. Whether recurring classification bills under On-Demand Classification is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Usage center › Pay-as-you-go › On-Demand Classification <a href="https://learn.microsoft.com/purview/purview-billing-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting or cmdlet for granting or withdrawing consent to recurring classification at the time of writing (December 2026); rows 2 and 3 are today's controls for on-demand classification and do not govern the consent page. The Usage center is in preview, and its pay-as-you-go page is open to Global Reader, Security Reader and Global Admin. Running on-demand scans needs the Compliance Administrator role group; scan cmdlets run in Security & Compliance PowerShell.

## Open questions

- Who can grant consent for recurring classification: a Global Administrator, a Compliance Administrator or another role? Watch the Information Protection pages on Learn.
- Is this consent the same as the existing [pay-as-you-go consent](https://learn.microsoft.com/purview/purview-payg-consent-based-enablement) under Settings > Account overview > Review Consent, a Microsoft Entra app permission, or something new?
- Can consent be withdrawn, and does withdrawing it stop refreshes already scheduled?
- How is recurring classification billed, and does it count under On-Demand Classification in the Usage center?
- Does a recurring refresh trigger the same DLP, labeling, retention and Insider Risk Management policy actions as an on-demand scan?

<!-- rationale
risk: Low. The roadmap item says recurring classification needs the customer to grant consent, so the page is a gate in front of the refresh rather than a change that acts on content by itself.
cost: Low. The only known cost is admin time to decide on consent. Licensing and any meter for recurring classification are not yet published; today's on-demand classification is billed pay-as-you-go per asset classified.
impact: Low. Compliance administrators are the people who would see and act on a consent page; no source describes the page reaching end users.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / applicability: For on-demand scans, each scanned file is evaluated against DLP, Information Protection, Data Lifecycle Management and Insider Risk Management policies, and matching policies act. | Found: Applies to SharePoint and OneDrive ... Each file, once scanned, is evaluated against Data Loss Prevention (DLP), Information Protection (MIP), Data Lifecycle Management (DLM), and Insider Risk Management (IRM) policies, triggering appropriate actions as per matching policies. | Fix: Replace the sentence with: 'For SharePoint and OneDrive on-demand scans, Learn says each scanned file is evaluated against Data Loss Prevention, Information Protection, Data Lifecycle Management and Insider Risk Management policies, triggering appropriate actions as per matching policies.' The cited page limits this statement to SharePoint and OneDrive; do not extend it to endpoint scans. | Source: https://learn.microsoft.com/purview/on-demand-classification
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: Microsoft Purview portal > Information Protection > Classifiers > On-demand classification > New scan reaches the scan-creation wizard. | Found: Go to ... Information Protection > Classifiers > On-demand classification. Select New scan. Follow the instructions in the wizard. ... Scope and location | Fix: For the row's SharePoint location-scope control, extend ui.path to 'Information Protection > Classifiers > On-demand classification > New scan > Scope and location'. The cited page documents scope and location inside the wizard; the current route correctly opens the wizard but stops before that setting. | Source: https://learn.microsoft.com/purview/on-demand-classification
- [supported, minor] Open questions: existing pay-as-you-go consent / admin-path: Existing pay-as-you-go consent is located at Microsoft Purview portal > Settings > Account overview > Review Consent. | Found: This feature is in preview. ... Open the Microsoft Purview portal > Settings > Account overview in the new Microsoft Purview portal. Select Review Consent and switch to the pay-as-you-go model. | Fix: Replace the question with: 'Is this consent the same as the existing preview pay-as-you-go consent under Microsoft Purview portal > Settings > Account overview > Review Consent, documented for existing Azure Purview customers on classic data governance pricing and Data Security pay-as-you-go customers in free public preview, a Microsoft Entra app permission, or something new?' Retain the existing Learn link. This qualifies the background reference without asserting it governs recurring classification. | Source: https://learn.microsoft.com/purview/purview-payg-consent-based-enablement
-->
