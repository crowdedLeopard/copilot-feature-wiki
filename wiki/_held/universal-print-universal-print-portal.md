---
title: "Universal Print: browser-based portal for releasing secure print jobs by QR code"
slug: "universal-print-universal-print-portal"
roadmapId: 561922
topic: "modern-work"
products: ["Universal Print"]
summary: "Scanning a Universal Print QR code now opens a browser portal instead of the Microsoft 365 Copilot app. Admins should test Conditional Access and network rules on the devices users carry to the printer."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: "July CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Users need a Universal Print licence on their work account. Universal Print comes with Microsoft 365 E3, E5, F3, Business Premium, A3, A5, government G3 and G5 and Windows Enterprise E3 and E5 plans, or as a standalone subscription. Microsoft publishes no separate price for the portal."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["universal-print","conditional-access","entra-id","mobile","microsoft-copilot-app","microsoft-graph","gcc","gcc-high","dod"]
sources:
  - title: "Universal Print portal for secure release with QR code"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-portal-secure-release"
    kind: "learn"
  - title: "Set up the Universal Print portal for your organization"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-portal-secure-release-admin"
    kind: "learn"
  - title: "Universal Print portal secure release FAQ"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-portal-secure-release-faq"
    kind: "learn"
  - title: "Release a print job using the Universal Print portal"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-portal-release-print-job"
    kind: "learn"
  - title: "Secure release with QR code"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-qrcode"
    kind: "learn"
  - title: "Get access to Universal Print"
    url: "https://learn.microsoft.com/universal-print/get-access-to-universal-print"
    kind: "learn"
  - title: "Job Release Settings for Universal Print anywhere and Secure Release"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-configure-job-release-settings"
    kind: "learn"
  - title: "Share printers using Azure Portal"
    url: "https://learn.microsoft.com/universal-print/reference/portal/share-printers"
    kind: "learn"
  - title: "Update printerShare"
    url: "https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0"
    kind: "docs"
  - title: "Universal Print: Universal Print Portal"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561922"
    kind: "roadmap"
videos: []
related: ["universal-print-badge-api","conditional-access","universal-print-audit-logging","universal-print-logs-and-alerts"]
controls:
  - governs: "Whether print jobs sent to a printer share are held until the user releases them at the printer"
    scope: "other"
    ui:
      surface: "Universal Print portal"
      path: "Printer shares > printer share > Job release settings > Enable holding jobs until secure release"
      docs: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-configure-job-release-settings"
    api:
      kind: "graph"
      call: "PATCH /v1.0/print/shares/{printerShareId}"
      docs: "https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0"
    note: "Admin management portal in Azure. Default is Disabled. The request body sets holdJobsForSecureRelease. Printer Administrator role per the QR code page."
  - governs: "Whether everyone in the organisation can print to a printer share"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Universal Print > Printer Shares > printer share > Access control > Allow access to everyone in my organization"
      docs: "https://learn.microsoft.com/universal-print/reference/portal/share-printers"
    api:
      kind: "graph"
      call: "PATCH /v1.0/print/shares/{printerShareId}"
      docs: "https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0"
    note: "The request body sets allowAllUsers, which supersedes the share's allowed users and groups. Specific users and groups are added on the same Access control page."
  - governs: "Conditional Access policy aimed at the Universal Print portal as its own application"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states the portal can't be targeted or excluded as a separate application; policies apply through resources it calls, such as Microsoft Graph."
  - governs: "Tenant-wide switch to turn the Universal Print portal on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "Not yet documented at the time of writing (December 2026)."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-09T22:04:35"
changes:
  - date: "2026-12-07"
    note: "New briefing: QR code secure release moves from the Microsoft 365 Copilot app to the browser-based Universal Print portal."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 93 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 93
  confirmed: 88
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "1626393cc8485fc34940bd9d979d3c16"
---

## What's changing

Universal Print secure release by QR code now runs in a browser-based Universal Print portal, not in the Microsoft 365 Copilot app. Secure release holds a print job in the cloud until the user is at the printer. With QR code release, the user scans the printer's Universal Print QR code, signs in with their work account, checks the printer name and location shown, selects their jobs and selects **Send to print**.

Microsoft describes the portal as a Progressive Web App (a website that can be added to the home screen) that works on supported phones, tablets and desktops. Users do not need the Microsoft 365 Copilot app or a separate Universal Print app. Existing printer QR codes redirect to the portal automatically, so nothing has to be reprinted and printers do not need to be reconfigured. If the phone camera opens a browser the organisation does not allow, users can open the portal in an allowed browser, select **Secure release** and use the scanner inside the portal. Microsoft calls the portal "the new home for end-user print experiences in Universal Print". The roadmap item also mentions access to "print workflows" from a browser, but at the time of writing (December 2026) Microsoft documents only secure release with QR code.

From **August 18, 2026**, Microsoft retired QR code secure release in the Microsoft 365 Copilot app and replaced it with the portal. The roadmap item has the status Launched, with preview in July CY2026 and general availability in August CY2026, for Worldwide, GCC, GCC High and DoD, on the Web platform.

## Why it matters

The change reaches users without any admin action. The next time someone scans a printer's QR code, they go to a web page that signs them in through Microsoft Entra ID, not to an app the organisation may have deployed and managed. That matters because Microsoft warns that Conditional Access policies requiring a compliant or managed device can block portal sign-in, and people often release jobs from a personal phone at the printer. Expect help desk calls from users whose phone or browser does not meet a policy that was never tested against the browser-based flow.

The portal cannot be excluded from Conditional Access as a separate application, so you cannot exempt it on its own. You fix a blocked sign-in by changing the policy that applied, or by moving users to a device and browser that meet it. Network rules also matter: the portal is served from `cloud.microsoft`, or from `usgovcloud.microsoft` in GCC High and DoD.

## Risk assessment

**Data exposure**
- After signing in, the portal shows the user's pending print jobs at the printer. Releasing still needs the work account that sent the job, and Microsoft states that a personal Microsoft account cannot release that work account's jobs.
- If Conditional Access allows unmanaged devices, users can see and release their jobs from personal phones. Whether that is acceptable is decided by your Conditional Access policies, not by a Universal Print setting.

**Security & identity**
- Sign-in uses Microsoft Entra single sign-on. Microsoft says Conditional Access applies through the resources the portal calls, such as Microsoft Graph, not through a separate portal application. Policies that apply to all cloud apps, or that require a compliant or managed device, can block sign-in.
- Sessions time out according to the policy your organisation sets.

**Autonomy & actions**
- No change: a job prints only when the signed-in user selects it and sends it to the printer they have confirmed.

**Change & support**
- Users who learned the app-based flow now see a browser page. On Android with a work profile, they need to scan with the work profile camera and have a browser deployed in that profile. On iOS, they may need to use the scanner inside the portal.
- Proxy or allowlist rules that block `*.cloud.microsoft` (or `*.usgovcloud.microsoft`) stop the portal from loading.

## Cost and licensing

**Licence.** The QR code secure release page lists "a Universal Print license assigned to the user's work account" as a prerequisite. The Get access to Universal Print page says Universal Print is included with Microsoft 365 Enterprise E3, E5 and F3, Microsoft 365 Business Premium, Windows 10/11 Enterprise E3 and E5, Microsoft 365 A3 and A5, and the listed government plans, or can be bought as Universal Print (standalone). The same page says that "All Universal Print features are included with every eligible license."

**Print volume.** Universal Print counts print jobs, not pages. Each eligible licence adds jobs to a monthly pool shared across the tenant, for example 100 jobs a month for Microsoft 365 E3, E5 and Business Premium, and 5 for F3 and standalone. A job is counted when it is delivered to a printer. The QR code page says jobs that are never released and expire are not counted or charged. If the tenant uses more than its pool, users can keep printing and the administrator of record gets an overage alert. Add-ons are published at $25/mo for 500 jobs and $300/mo for 10,000 jobs, with an annual commitment.

**Portal-specific charges.** Microsoft publishes no separate price or meter for the Universal Print portal at the time of writing (December 2026).

**Indirect costs.** Admin time to test Conditional Access and network rules, and to tell users the release flow has changed.

## Scope

- **Users:** people with a Universal Print licence who print to printer shares set to hold jobs until secure release. The QR code release method is always enabled for printers registered in Universal Print. It works for connector-attached printers and for Universal Print ready printers.
- **Devices:** supported phones, tablets and desktops with a camera and a browser that meet the organisation's access policies.
- **Roles:** the QR code page says users with the Printer Administrator role can enable secure release on a printer share. The portal itself is a Microsoft-managed, multi-tenant first-party application and does not need to be deployed or registered.
- **Clouds:** the roadmap item lists Worldwide, GCC, GCC High and DoD. GCC uses `https://print.cloud.microsoft`, GCC High uses `https://print.usgovcloud.microsoft` and DoD uses `https://dod.print.usgovcloud.microsoft`.
- **Platform:** Web, according to the roadmap item.

## Governance guidance

### Before rollout
- Test sign-in and QR code scanning in the portal from each device and browser profile your users take to printers, including personal phones if your policy allows them.
- Check that proxy and allowlist rules permit `cloud.microsoft` and `*.cloud.microsoft`, or `usgovcloud.microsoft` and `*.usgovcloud.microsoft` in GCC High and DoD.
- Deploy a browser to the Android work profile so that QR code links open there with the work account.

### At rollout
- Tell users that scanning the printer's QR code now opens a browser portal instead of the Microsoft 365 Copilot app, and share Microsoft's walkthrough, Release a print job using the Universal Print portal.
- Give iOS users the scanner shortcut for your cloud (for example `https://aka.ms/upcamera` for commercial) for cases where the native camera opens a browser that is not allowed.
- Update printer name and location properties so users can confirm they are at the right printer.

### After rollout
- Investigate blocked users in Microsoft Entra ID > Monitoring & health > Sign-in logs, using the failed sign-in's **Conditional Access** tab to find the policy and control that failed.
- Review which printer shares hold jobs for secure release and who has access to each share. If you turn off holding jobs on a share, remove its QR code from the printer and tell users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether print jobs sent to a printer share are held until the user releases them at the printer</strong><br><small class="controls__note">Admin management portal in Azure. Default is Disabled. The request body sets holdJobsForSecureRelease. Printer Administrator role per the QR code page.</small></td><td data-label="Admin UI"><strong>Universal Print portal</strong><br>Printer shares › printer share › Job release settings › Enable holding jobs until secure release <a href="https://learn.microsoft.com/universal-print/fundamentals/universal-print-configure-job-release-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/print/shares/{printerShareId}</code> <a href="https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether everyone in the organisation can print to a printer share</strong><br><small class="controls__note">The request body sets allowAllUsers, which supersedes the share's allowed users and groups. Specific users and groups are added on the same Access control page.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Universal Print › Printer Shares › printer share › Access control › Allow access to everyone in my organization <a href="https://learn.microsoft.com/universal-print/reference/portal/share-printers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/print/shares/{printerShareId}</code> <a href="https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Conditional Access policy aimed at the Universal Print portal as its own application</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states the portal can't be targeted or excluded as a separate application; policies apply through resources it calls, such as Microsoft Graph.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn the Universal Print portal on or off</strong><br><small>Tenant</small><br><small class="controls__note">Not yet documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

There is no separate on/off switch for the portal. On a printer share, admins control whether jobs are held for release (and so whether the portal has anything to release) and who can print to the share. Microsoft documents the QR code release method as always enabled for every printer registered in Universal Print.

Universal Print's documentation uses the name "Universal Print portal" for two different things: the user-facing release portal that this briefing covers (`https://aka.ms/upuserportal`), and the management experience in the Azure portal where printer shares are configured. The first row of the table refers to the management experience. The Share printers using Azure Portal page still says users scan the QR code "using the Microsoft 365 mobile app", which disagrees with the newer QR code and portal pages.

Conditional Access governs portal sign-in through the resources the portal calls, such as Microsoft Graph. Changes there affect more than printing, so whoever owns Conditional Access should make them.

## Open questions

- Will Microsoft add a tenant-level setting to turn the Universal Print portal off or limit who can use it? Watch the Set up the Universal Print portal page.
- Which application name or resource appears in Microsoft Entra sign-in logs for portal sign-ins, so that admins can filter for them?
- Which other "print workflows" will the portal add beyond secure release with QR code, and will each one arrive on by default? Watch the roadmap item and Message center.
- Will the Share printers using Azure Portal page be updated so it no longer says the Microsoft 365 mobile app is used for QR code release?

<!-- rationale
risk: Medium. The portal replaces the app automatically for QR code release, and Conditional Access policies that require a compliant or managed device can block users at the printer; the portal cannot be targeted on its own in a policy.
cost: Low. Microsoft states all Universal Print features are included with every eligible licence; the cost is admin time to test sign-in and network rules and to tell users about the change.
impact: Medium. Users who release held jobs at printers by scanning a QR code notice the change; people printing to shares that print immediately do not.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Data exposure / applicability: Whether personal phones may be used is decided by Conditional Access policies, not by a Universal Print setting. | Found: Searched: 'Universal Print setting block personal unmanaged devices portal device access'; read portal setup, FAQ, QR code prerequisites, tenant-wide settings and Graph printSettings v1.0/beta. They document access-policy requirements but do not rule out every Universal Print setting. | Fix: Remove ', not by a Universal Print setting' from the Data exposure bullet. Microsoft documents that device and browser access policies apply, but the search does not establish that no Universal Print setting can affect access.
- [contradicted, blocker] Cost and licensing: Print volume / cost: Each eligible licence adds jobs to the monthly tenant pool. | Found: Only paid student licenses contribute print jobs to the pool. Licenses provided through the Student Use Benefit program do not contribute additional print jobs to the pool. | Fix: Replace 'Each eligible licence adds jobs to a monthly pool shared across the tenant' with 'Eligible licences contribute to a monthly pool shared across the tenant, except that licences provided through the Student Use Benefit programme do not contribute additional print jobs.' Keep the existing commercial examples. The exception is documented at https://learn.microsoft.com/universal-print/get-access-to-universal-print. | Source: https://learn.microsoft.com/universal-print/get-access-to-universal-print
- [contradicted, blocker] Cost and licensing: Print volume / licensing: Users can continue printing beyond the tenant pool, without the sentence retaining Microsoft's compliance requirement. | Found: To remain in compliance, the appropriate number of additional licenses or add-ons must be purchased to cover your organization’s ongoing print usage. | Fix: Keep the continued-printing and alert statements, then add: 'To remain in compliance, the appropriate number of additional licences or add-ons must be purchased to cover the organisation's ongoing print usage.' This qualification is required by https://learn.microsoft.com/universal-print/get-access-to-universal-print. | Source: https://learn.microsoft.com/universal-print/get-access-to-universal-print
- [unsupported, blocker] Governance controls: opening sentence after table / behaviour: There is no separate on/off switch for the portal. | Found: Searched: 'Universal Print portal tenant disable turn off enable portal setting Microsoft Graph'; read portal setup, tenant-wide settings, Graph printSettings v1.0/beta and printerShare update. None states that a separate portal on/off switch does not exist. | Fix: Replace 'There is no separate on/off switch for the portal.' with 'Microsoft has not documented a separate on/off switch for the portal at the time of writing (December 2026).' The search supports an absence of documentation, not a categorical absence of a control.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Print volume / cost: Microsoft publishes a 500-job add-on price of $25 per month. | Found: 500 jobs | $25/mo | Fix: Narrow the price sentence to 'Commercial and government add-ons are published at $25/mo for 500 jobs and $300/mo for 10,000 jobs, with an annual commitment.' The cited licensing page publishes separate education prices, so these should not appear to be universal prices. | Source: https://learn.microsoft.com/universal-print/get-access-to-universal-print
- [supported, minor] Cost and licensing: Print volume / cost: Microsoft publishes a 10,000-job add-on price of $300 per month. | Found: 10,000 jobs | $300/mo | Fix: Use the same narrowed sentence: 'Commercial and government add-ons are published at $25/mo for 500 jobs and $300/mo for 10,000 jobs, with an annual commitment.' This limits the published prices to the segments shown at https://learn.microsoft.com/universal-print/get-access-to-universal-print. | Source: https://learn.microsoft.com/universal-print/get-access-to-universal-print
- [contradicted, minor] Governance guidance; Governance controls / consistency: Some controls or monitoring surfaces named in the governance checklist have no corresponding controls-table row. | Found: Check that proxy and allowlist rules permit ...; Update printer name and location properties ...; Investigate blocked users in Microsoft Entra ID > Monitoring & health > Sign-in logs ... . The table covers job holding, share access, portal-specific CA targeting and a portal switch. | Fix: The Before rollout proxy/allowlist check, At rollout printer-name/location update and After rollout sign-in-log investigation have no corresponding controls-table row. This is a checklist/table coverage mismatch; do not add control rows as part of this correction.
-->
