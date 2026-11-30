---
title: "Microsoft Purview: OCR cost estimator covers Mac devices in Endpoint DLP"
slug: "microsoft-purview-data-loss-prevention-ocr-cost-estimator-support-for-mac-endpoints"
roadmapId: 489454
topic: "governance"
products: ["Microsoft Purview"]
summary: "The free Purview OCR cost estimator extends to Mac devices, so compliance teams can project image-scanning charges before paying for OCR. Nothing changes until an administrator runs it, and it can be used only once."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft labels the estimate free in the portal and the roadmap says no Azure subscription is needed. The estimator Learn page names no licence. OCR itself needs pay-as-you-go billing through an Azure subscription."
audiences: ["compliance","finops","security"]
tags: ["purview","ocr","endpoint-dlp","macos","dlp","pay-as-you-go","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 489454"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489454"
    kind: "roadmap"
  - title: "Estimate your OCR costs"
    url: "https://learn.microsoft.com/purview/ocr-cost-estimator"
    kind: "learn"
  - title: "Learn about optical character recognition in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/ocr-learn-about"
    kind: "learn"
  - title: "Set up pay-as-you-go billing for document processing"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing"
    kind: "learn"
  - title: "Pay-as-you-go pricing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services"
    kind: "learn"
  - title: "Onboard macOS devices into Microsoft 365 overview"
    url: "https://learn.microsoft.com/purview/device-onboarding-macos-overview"
    kind: "learn"
videos: []
related: ["ocr","microsoft-purview-compliance-portal-endpoint-data-loss-prevention-optical-character-recogn","endpoint-dlp","microsoft-purview-compliance-portal-data-loss-prevention-optical-character-recognition-ocr"]
controls:
  - governs: "Starting the one-time OCR cost estimate and choosing its locations"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Optical character recognition (OCR) > Estimate the cost of an OCR scan for free > Try for free"
      docs: "https://learn.microsoft.com/purview/ocr-cost-estimator"
    api: null
    note: "Preview on Learn. Locations are chosen in the flyout before Run estimation. Usable once per customer; cannot run while OCR is on."
  - governs: "Which locations a running estimate covers"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Optical character recognition (OCR) > Predict OCR cost estimate for free > View estimation > Enable OCR > Edit scope"
      docs: "https://learn.microsoft.com/purview/ocr-cost-estimator"
    api: null
    note: "Editing scope restarts the estimation, and restarting resets all dashboards."
  - governs: "Whether an in-progress estimate keeps running"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Optical character recognition (OCR) > Predict OCR cost estimate for free > View estimation > Enable OCR > Stop estimation"
      docs: "https://learn.microsoft.com/purview/ocr-cost-estimator"
    api: null
    note: "A stopped estimate can be started again from Start estimation on the same menu."
  - governs: "Whether billed OCR scanning runs, and on which locations and groups"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Optical character recognition (OCR)"
      docs: "https://learn.microsoft.com/purview/ocr-learn-about"
    api: null
    note: "Locations and included or excluded groups are selected on this page. Needs pay-as-you-go billing first. Not the estimator itself."
  - governs: "Which Azure subscription pays for OCR and other document processing services"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Pay-as-you-go services > Billing > Document processing services"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing"
    api: null
    note: "SharePoint Administrator or Global Administrator, plus owner or contributor rights on the Azure subscription. Not needed to run the estimator, per the roadmap."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-12-02T00:16:00"
changes:
  - date: "2026-11-30"
    note: "New briefing: OCR cost estimator support for Mac devices, with the estimator's one-time limit, preview status on Learn and portal controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 74 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 68
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "ebb751d0909c5734625884f70cad5121"
---

## What's changing

Microsoft plans to let the Microsoft Purview OCR cost estimator include Mac endpoints in Endpoint DLP (Endpoint data loss prevention, which applies DLP policies on Windows and macOS devices). OCR (optical character recognition) lets Purview read text in images so that DLP, insider risk management and records management policies can match sensitive information inside them. It is a paid, optional tenant feature. The roadmap item states that the estimator gives an estimate of what OCR would cost without first setting up an Azure subscription for billing, can be used for 30 days and will not scan images for sensitive content.

Microsoft Learn documents the OCR cost estimator tool (preview) as one that scans the locations you select, "such as Exchange, SharePoint, OneDrive, Teams, and Endpoint", and projects the cost of OCR processing before you turn it on. An administrator starts it from **Settings > Optical character recognition (OCR) > Try for free** in the Microsoft Purview portal. The first estimate takes around 24 hours, and after that the dashboard refreshes daily. The Learn page does not mention macOS by name: it speaks of "Endpoint", and its only Endpoint prerequisite is a Windows Update released on February 29, 2024 or later.

The roadmap item is **Rolling out**, released as General Availability, with a target of December CY2025, and lists the GCC, GCC High and DoD clouds and the Web platform. The Learn page still labels the estimator a preview. The two sources also describe its time limit differently. The roadmap says 30 days. Learn says the estimator can be used only once per customer, cannot be re-enabled, and gives 90 days to complete a 30-day estimation.

## Why it matters

OCR on devices is billed per image. Mac fleets that handle screenshots and scanned PDFs can produce a bill that is hard to predict before OCR is switched on. The estimator lets a compliance team put a number in a budget request before an Azure subscription is linked. Because it can be used only once, the scope you choose for that single run is a decision, not something to experiment with.

If nobody acts, nothing changes. The estimator runs only when an administrator starts it, and OCR scanning stays off until it is enabled at tenant level. The risk is in the numbers: Learn lists estimation gaps that make some real bills higher than the estimate, and on endpoints it assumes four images per PDF.

## Risk assessment

**Data exposure**
- The roadmap item states the estimator will not scan images for sensitive content, so it applies no policy matching to Mac images. Microsoft has not described what the estimator collects from Mac devices to count images. Confirm this before running it on a sensitive fleet.

**Security & identity**
- No change to identities or permissions. Learn names no role for running the estimator; OCR settings are configured by the Compliance admin.

**Autonomy & actions**
- No change: the estimator takes no protective action and does not switch OCR on. It offers **Turn on OCR** as a separate step.

**Change & support**
- The estimator can be used only once and cannot be re-enabled, so a tenant gets one estimation window. Learn also says all dashboards reset when an estimate is restarted, so download reports first.
- Dashboard data is deleted 90 days after the estimator is first turned on. Download the reports before then if they support a budget case.
- For Endpoint, each PDF is estimated at four images, while OCR bills each PDF page separately. Mac fleets with long scanned PDFs may cost more than estimated.

## Cost and licensing

**Licence.** The portal labels the estimate "Estimate the cost of an OCR scan for free", and the roadmap says no Azure subscription for billing is needed first. The estimator page names no licence. For Endpoint DLP licensing on Mac devices, the [macOS onboarding overview](https://learn.microsoft.com/purview/device-onboarding-macos-overview) refers to the Microsoft 365 licensing guidance for information protection.

**Meter for OCR itself.** The estimator projects charges for the separate OCR service. The [Purview OCR page](https://learn.microsoft.com/purview/ocr-learn-about) says the Global admin must set up pay-as-you-go billing to enable OCR, through an Azure subscription. Each image scanned counts as one transaction, and each page of a PDF is charged separately. On endpoints, a cache is kept for 30 days on each device. Microsoft's [document processing pricing page](https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services) lists optical character recognition at $0.001/transaction (USD). Charges appear in Microsoft Cost Management for Azure.

**Indirect costs.** Admin time to scope the single run, download the reports and turn the estimate into a budget figure. Once OCR is on, Mac devices send content to the cloud for scanning, up to a default limit of 1,024 MB per device per day.

**Not yet published:** a licence requirement specific to the estimator.

## Scope

- **Devices:** Mac endpoints, per the roadmap item, alongside the Exchange, SharePoint, OneDrive, Teams and Endpoint locations the estimator already covers.
- **Who runs it:** an administrator in the Microsoft Purview portal. Learn names no role for the estimator. It says the Compliance admin configures OCR settings, and that a SharePoint Administrator or Global Administrator with owner or contributor rights on the Azure subscription sets up pay-as-you-go billing.
- **Clouds:** the roadmap lists GCC, GCC High and DoD.
- **Platform:** Web (the Microsoft Purview portal).
- **Prerequisites:** the Learn page lists only a Windows Update released on February 29, 2024 or later for Endpoint. A macOS client version is not stated.
- **Limits:** OCR and the estimator cannot run at the same time. The estimator can be used only once per customer, with 90 days to complete a 30-day estimation.

## Governance guidance

### Before rollout
- Decide with the finance owner whether a single estimate covering Mac devices, together with the other locations, is needed before OCR is approved, because the estimator cannot be re-enabled.
- Check whether OCR is already on under Settings > Optical character recognition (OCR); the estimator cannot run while OCR does.

### At rollout
- Start the estimate from Settings > Optical character recognition (OCR) > Try for free, and select every location you want costed, including devices, in the one run.
- Avoid Edit scope or Stop estimation once the estimate has started unless you have downloaded the reports, because restarting resets all dashboards.

### After rollout
- Download all estimation reports before 90 days have passed since the estimator was first turned on.
- Adjust the Endpoint figures for scanned PDFs, which the estimator counts as four images each, before quoting a budget.
- Link an Azure subscription under Microsoft 365 admin center > Settings > Org settings > Pay-as-you-go services, and only then turn on OCR for the chosen locations.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Starting the one-time OCR cost estimate and choosing its locations</strong><br><small>Tenant</small><br><small class="controls__note">Preview on Learn. Locations are chosen in the flyout before Run estimation. Usable once per customer; cannot run while OCR is on.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Optical character recognition (OCR) › Estimate the cost of an OCR scan for free › Try for free <a href="https://learn.microsoft.com/purview/ocr-cost-estimator" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which locations a running estimate covers</strong><br><small>Tenant</small><br><small class="controls__note">Editing scope restarts the estimation, and restarting resets all dashboards.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Optical character recognition (OCR) › Predict OCR cost estimate for free › View estimation › Enable OCR › Edit scope <a href="https://learn.microsoft.com/purview/ocr-cost-estimator" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an in-progress estimate keeps running</strong><br><small>Tenant</small><br><small class="controls__note">A stopped estimate can be started again from Start estimation on the same menu.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Optical character recognition (OCR) › Predict OCR cost estimate for free › View estimation › Enable OCR › Stop estimation <a href="https://learn.microsoft.com/purview/ocr-cost-estimator" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether billed OCR scanning runs, and on which locations and groups</strong><br><small>Tenant</small><br><small class="controls__note">Locations and included or excluded groups are selected on this page. Needs pay-as-you-go billing first. Not the estimator itself.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Optical character recognition (OCR) <a href="https://learn.microsoft.com/purview/ocr-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Azure subscription pays for OCR and other document processing services</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or Global Administrator, plus owner or contributor rights on the Azure subscription. Not needed to run the estimator, per the roadmap.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Pay-as-you-go services › Billing › Document processing services <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The estimator is controlled only through the Microsoft Purview portal. Microsoft Learn documents no PowerShell cmdlet or API for starting, scoping or stopping it, or for the tenant OCR settings, at the time of writing (November 2026). Learn names no role for running the estimator. Pay-as-you-go billing needs SharePoint Administrator or Global Administrator plus owner or contributor rights on the Azure subscription. The estimator and OCR cannot run at the same time, so turning OCR on ends the chance to estimate.

## Open questions

- Is the estimator still a preview, as its Learn page says, or generally available, as the roadmap item says? Watch the Learn page.
- Which macOS Endpoint DLP client version is needed for Mac devices to be included in an estimate? The Learn prerequisite covers only Windows Update.
- What does the estimator collect from Mac devices to count images, and does that traffic count towards the per-device bandwidth limit?
- Can a tenant that has already used the estimator for Windows and cloud locations run it again to include Mac devices? Learn says it can be used only once.
- Which Purview role or role group is required to start or stop an estimate?

<!-- rationale
risk: Low. The estimator only projects cost: the roadmap item states it will not scan images for sensitive content, and it runs only after an administrator starts it.
cost: Low. The portal offers the estimate 'for free' and the roadmap says no Azure subscription is needed; the cost is admin time. The OCR it estimates is billed per image through an Azure pay-as-you-go meter.
impact: Low. Only the compliance administrators who run the estimate work with it; the roadmap describes no change for Mac users.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls table: Which locations a running estimate covers / admin-path: Edit scope is reached by selecting Enable OCR after View estimation. | Found: On the Estimation page, select Edit scope from the dropdown menu next to Enable OCR. | Fix: Replace controls[1].ui.path with 'Settings > Optical character recognition (OCR) > Predict OCR cost estimate for free > View estimation > Edit scope'. Add to its note: 'Open the dropdown menu next to Enable OCR; do not select Enable OCR itself.' Source: https://learn.microsoft.com/purview/ocr-cost-estimator. | Source: https://learn.microsoft.com/purview/ocr-cost-estimator
- [contradicted, blocker] controls[2].ui; Governance controls table: Whether an in-progress estimate keeps running / admin-path: Stop estimation is reached by selecting Enable OCR after View estimation. | Found: On the Estimation page, Select Stop estimation from the dropdown menu next to Enable OCR. | Fix: Replace controls[2].ui.path with 'Settings > Optical character recognition (OCR) > Predict OCR cost estimate for free > View estimation > Stop estimation'. Add to its note: 'Open the dropdown menu next to Enable OCR; do not select Enable OCR itself.' Source: https://learn.microsoft.com/purview/ocr-cost-estimator. | Source: https://learn.microsoft.com/purview/ocr-cost-estimator
- [unsupported, major] Risk assessment: Security & identity / behaviour: The estimator introduces no change to identities or permissions. | Found: Searched: '"OCR cost estimator" "identity" "permissions"' and 'Purview OCR cost estimator identities permissions protective action turn OCR on disable OCR run estimator'; opened ocr-cost-estimator and ocr-learn-about. Neither states that identities or permissions are unchanged. | Fix: Remove 'No change to identities or permissions.' Retain the narrower statement that Learn does not name a role specifically for running the estimator.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The estimator takes no protective action. | Found: Searched: 'Purview OCR cost estimator identities permissions protective action turn OCR on disable OCR run estimator'; opened https://learn.microsoft.com/purview/ocr-cost-estimator and ocr-learn-about. No text explicitly states the absence of every protective action. | Fix: Replace 'No change: the estimator takes no protective action and does not switch OCR on' with 'The roadmap says the estimator will not scan images for sensitive content. Learn offers turning on OCR as a separate step.'
- [unsupported, blocker] Governance controls: turning OCR on ends the chance to estimate / behaviour: Turning OCR on ends the chance to estimate. | Found: Searched: '"OCR cost estimator" "turn" "re-enabled"'; opened https://learn.microsoft.com/purview/ocr-cost-estimator. It states no concurrent OCR and estimation and one estimator window, not that enabling OCR permanently prevents a first estimate after OCR is disabled. | Fix: Replace 'The estimator and OCR cannot run at the same time, so turning OCR on ends the chance to estimate' with 'The estimator and OCR cannot run at the same time.' Source: https://learn.microsoft.com/purview/ocr-cost-estimator.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The estimator's licensing model is unknown. | Found: Any user benefiting from the service requires a license. ... Users with a Purview role assigned for use in the Microsoft Purview portal. | Fix: Set licensing.model to included rather than unknown for an option inside licensed Purview. Add to the notes: 'Microsoft Purview requires appropriate licenses for users benefiting from its services, including users assigned a Purview role. An estimator-specific license requirement is not published.' Cite https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#which-users-need-a-license and https://learn.microsoft.com/purview/purview-billing-models for the product's per-user Microsoft 365 E3/E5/A5/F5/G5 licensing model; do not imply that every listed plan covers every Purview workload. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#which-users-need-a-license
- [supported, minor] controls[0].ui; What's changing; Governance guidance: At rollout / admin-path: The estimate starts through Microsoft Purview portal > Settings > Optical character recognition (OCR) > Estimate the cost of an OCR scan for free > Try for free; prose omits the section heading. | Found: Select Settings. ... Select Optical character recognition (OCR) ... Under Estimate the cost of an OCR scan for free, select Try for free. ... In the flyout pane, select the locations where the files you want to scan are found and then choose Run estimation. | Fix: Use 'Settings > Optical character recognition (OCR) > Estimate the cost of an OCR scan for free > Try for free > Run estimation' for the starting path, including its shortened prose occurrences. Retain the note that locations are chosen in the flyout before Run estimation. Source: https://learn.microsoft.com/purview/ocr-cost-estimator. | Source: https://learn.microsoft.com/purview/ocr-cost-estimator
- [supported, minor] controls[4].ui; Governance guidance: After rollout / admin-path: Document-processing billing is reached through Microsoft 365 admin center > Settings > Org settings > Services > Pay-as-you-go services > Billing > Document processing services. | Found: On the Services tab, select Pay-as-you-go services. ... On the Pay-as-you-go services page, on the Billing tab, select Document processing services. ... under Azure subscription, select the dropdown | Fix: Extend controls[4].ui.path to 'Settings > Org settings > Services > Pay-as-you-go services > Billing > Document processing services > Set up billing and turn on services > Set up billing > Azure subscription'. Use that route in the subscription-linking checklist, which currently stops at Pay-as-you-go services. Source: https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-azure-billing
- [supported, minor] What's changing: Endpoint DLP definition / applicability: Endpoint DLP applies DLP monitoring and protective policies on Windows and macOS devices. | Found: Endpoint data loss prevention (Endpoint DLP) extends the activity monitoring and protection capabilities of DLP to Windows 10/11, macOS (the three latest released major versions) devices | Fix: Add https://learn.microsoft.com/purview/endpoint-dlp-learn-about to sources for the Endpoint DLP definition. | Source: https://learn.microsoft.com/purview/endpoint-dlp-learn-about
- [supported, minor] What's changing; Why it matters: OCR scanning stays off / default: OCR is optional and stays off until enabled at tenant level. | Found: OCR scanning is an optional feature that you must enable at the tenant level. | Fix: Narrow 'OCR scanning stays off until it is enabled at tenant level' to 'Purview documents OCR scanning as an optional tenant-level feature.' Add: 'The document-processing OCR page separately says linking an Azure subscription automatically enables OCR for all SharePoint sites.' Cite https://learn.microsoft.com/microsoft-365/documentprocessing/ocr. This reports the different setup descriptions without promising that linking billing cannot start scanning. | Source: https://learn.microsoft.com/purview/ocr-learn-about
- [contradicted, minor] Governance guidance: After rollout; controls table / consistency: The checklist tells administrators to download reports, but the controls table contains no report-download row. | Found: Download all estimation reports before 90 days have passed since the estimator was first turned on. ... Controls cover starting, scope, stopping, OCR settings and billing, but not downloading reports. | Fix: The 'Download all estimation reports' checklist step has no corresponding controls row. Do not add a row as part of this correction; remove that checklist bullet, retaining the existing report-download advice in Risk assessment.
-->
