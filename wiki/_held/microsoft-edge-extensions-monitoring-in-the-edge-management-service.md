---
title: "Microsoft Edge: extensions monitoring page in the Edge management service"
slug: "microsoft-edge-extensions-monitoring-in-the-edge-management-service"
roadmapId: 552597
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "An opt-in page in the Edge management service shows which extensions managed Windows users have installed, with third-party risk scores and requests for blocked extensions. Nothing changes until an Edge administrator turns it on."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "The Edge management service's Learn page lists an Edge version, the Microsoft Edge Administrator role and a supported operating system as prerequisites and names no licence. No licence, price or meter for extensions monitoring is published at the time of writing (December 2026)."
audiences: ["m365-admin","security","compliance"]
tags: ["microsoft-edge","edge-for-business","browser-extensions","monitoring","telemetry"]
sources:
  - title: "Extensions monitoring"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-extensions-monitoring"
    kind: "learn"
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "Extensions management"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    kind: "learn"
  - title: "Monitoring dashboard"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge for Business Recommended Configuration Settings"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business-config-recommendations"
    kind: "learn"
  - title: "ExtensionSettings"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings"
    kind: "learn"
  - title: "EdgeManagementExtensionsFeedbackEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    kind: "learn"
  - title: "Self-host Microsoft Edge extensions"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions-webstore"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 552597"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552597"
    kind: "roadmap"
  - title: "Level of Edge diagnostic data sent to Microsoft, which the monitoring dashboard toggle sets to optional (API)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/diagnosticdata"
    kind: "learn"
videos: []
related: ["microsoft-edge-security-update-alerts-in-the-edge-management-service","microsoft-edge-cross-platform-policies-in-the-edge-management-service"]
controls:
  - governs: "Whether extensions monitoring collects and shows the tenant's extension inventory"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Enable monitoring dashboard > Extensions monitoring"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-extensions-monitoring"
    api: null
    note: "Opt-in. Learn does not name the tab holding the toggles. The toggle configures CloudProfileReportingEnabled, which the Edge policy reference does not list (December 2026)."
  - governs: "Whether users covered by a configuration policy can request blocked extensions"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Extensions > Requests > Manage request settings"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    api:
      kind: "other"
      call: "Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    note: "Set to Enabled. Cloud policies only. From Edge 160, extensions blocked by ID can't be requested. The registry policy needs EdgeManagementEnabled and blocking set through the service, not Group Policy or Intune."
  - governs: "Whether a requested or installed extension is allowed, blocked or force-installed"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Extensions > extension > Manage installation policy"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    api:
      kind: "other"
      call: "Registry value ExtensionSettings (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings"
    note: "installation_mode values include blocked and force_installed. On Windows, force-installing extensions from outside the Microsoft Edge Add-ons website needs an Active Directory domain or Microsoft Azure Active Directory join."
  - governs: "Level of Edge diagnostic data sent to Microsoft, which the monitoring dashboard toggle sets to optional"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Enable version monitoring"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard"
    api:
      kind: "other"
      call: "Registry value DiagnosticData (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/diagnosticdata"
    note: "Toggle options: Send optional diagnostic data without URL data, or with URL data. Registry values: 0 Off, 1 RequiredData, 2 OptionalData."
  - governs: "Whether users can send extension installation requests to the Edge management service"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Manageability > Microsoft Edge management extensions feedback enabled"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    api:
      kind: "other"
      call: "Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    note: "Needs EdgeManagementEnabled, and ExtensionSettings or BlockExternalExtensions set through the service; no requests if either is set by Group Policy or Intune. Enabling it blocks extensions by default unless ExtensionSettings overrides."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-09"
roadmapModified: "2026-06-22T23:00:47"
changes:
  - date: "2026-12-06"
    note: "New briefing: opt-in extensions inventory, third-party risk scores and blocked-extension requests in the Edge management service, with the diagnostic data it switches on."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 69 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected policy precedence (GPO/MDM wins by default, reversible with EdgeManagementPolicyOverridesPlatformPolicy; Intune policies have no priority), kept the two monitoring toggles distinct, and dropped a console-only claim."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Removed the claim that there is no spending control to set, and dropped the policy-precedence check from the Before rollout checklist; the precedence explanation remains in the notes."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 87 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Added that force-installing extensions from outside Edge Add-ons on Windows needs an Active Directory domain or Azure AD join, and removed the email-notification step from the At rollout checklist."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 82 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected extension requests: from Edge 160, extensions blocked by ID can't be requested; added the EdgeManagementExtensionsFeedbackEnabled registry policy with its prerequisites, and the self-hosting hybrid-join guidance."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 82 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 89 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected the Clouds line in Scope: Learn states the Edge management service is available in public preview for GCC customers, not unavailable to them."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 95 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 85 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 92 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 6
verification:
  status: "held"
  date: "2026-12-11"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 92
  confirmed: 88
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "d61e846b0ce59e053f1e6d827dfcce0a"
---

## What's changing

The Microsoft Edge management service, in the Microsoft 365 admin center, now has an extensions monitoring page that shows which browser extensions are installed across managed users and lists users' requests for extensions an administrator has blocked. Microsoft Learn describes three uses: an inventory of extensions and how many users have each one, risk levels and third-party risk assessment scores, and a place to respond to requests for blocked extensions by updating the extension's installation setting in configuration policies.

It does nothing until an administrator turns it on. Learn calls extensions monitoring "an opt-in capability": an administrator first turns on the **Enable monitoring dashboard** toggle, then the **Extensions monitoring** toggle, which configures the `CloudProfileReportingEnabled` setting across the tenant in a configuration policy. Extensions data is currently available only for Windows devices. Reports come only from user profiles whose identity tenant matches the tenant managing the browser, and for a user signed in on several devices only the most recently signed-in device reports. Risk scores come from Akamai Security and Spin.AI, per extension version, and Learn marks the third-party risk scores as public preview.

The roadmap item is Launched, with general availability targeted for June CY2026 after a preview targeted for February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Extensions run inside the browser where users handle organisational data, and Learn notes that they "can introduce security, privacy, and compliance risks when they're installed without visibility or oversight". This page gives Edge administrators an inventory, a risk score per version and the user request queue in one place, so that decisions to allow or block an extension can be based on what is actually installed. Because it is opt-in, no extension inventory is gathered and the page stays empty until an administrator turns it on.

The price of the view is data. Extensions monitoring requires **Enable monitoring dashboard**, which is there, in Learn's words, to ensure that Edge receives the necessary diagnostic data. Separately, Learn documents that **Enable version monitoring** sets DiagnosticData to optional, with or without URL data; it does not establish that these differently named switches are identical. Treat switching it on as a privacy decision, not just a console setting.

## Risk assessment

**Data exposure**
- Turning on **Enable version monitoring** on the monitoring dashboard sets DiagnosticData across the tenant to send optional diagnostic data, which the policy page says "includes data about how you use the browser, websites you visit, and crash reports". The option **Send optional diagnostic data with URL data** also enables UrlDiagnosticDataEnabled; the option without URL data disables it. Control: the toggle's option, or the DiagnosticData policy (row 4).
- The inventory can be downloaded with **Export**. Treat the file as a list of software running in the organisation's browsers.

**Security & identity**
- Access needs the Microsoft Edge Administrator role, and Learn notes that GDAP roles are not fully supported. Learn also states, when comparing with Intune, that "There are no role restrictions in the Edge management service", so plan who holds the Microsoft Edge Administrator role before turning the page on.
- Coverage has gaps: data comes only from Windows devices and from profiles signed in to the managing tenant, so extensions on Macs, mobile devices or profiles from other tenants do not appear. An empty row is not evidence that an extension is absent.
- Risk scores come from Akamai Security and Spin.AI; Learn says Microsoft does not guarantee the accuracy or completeness of third-party data, and that scores can differ between providers and change over time.

**Autonomy & actions**
- Changes happen when an administrator selects a request and updates the extension's installation setting within individual configuration policies (row 3). The **Block** option can remove an extension users already installed, and **Force** installs it so users cannot remove it. On Windows, force-installing extensions from outside the Microsoft Edge Add-ons website requires the device to be joined to a Microsoft Active Directory domain or Microsoft Azure Active Directory ([ExtensionSettings](https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings)). For self-hosted extensions, Microsoft's separate guidance says they won't work for Microsoft Entra joined devices unless they're Microsoft Entra hybrid joined ([Self-host Microsoft Edge extensions](https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions-webstore)); the two pages differ.

**Change & support**
- By default, conflicting GPO or MDM settings override management service settings, so a decision taken from this page may not apply where ExtensionSettings is already set locally; EdgeManagementPolicyOverridesPlatformPolicy can reverse that precedence.
- New requests can take up to 24 hours to appear on a policy's Requests tab, so users waiting for an approval will ask the help desk.

## Cost and licensing

Microsoft has not published a licence for extensions monitoring. The management service's own page (Get started with configuration policies) lists as prerequisites Microsoft Edge 115.0.1901.7 or greater, the Microsoft Edge Administrator role and a supported operating system, and names no licence. Microsoft's Edge for Business recommended configuration page lists configuring the Microsoft Edge management service among the steps "to get the most out of your E3 license"; that is a recommendation, not a statement of which licence entitles a tenant to the service.

No meter or charge for this feature is published at the time of writing (December 2026). The indirect cost is administrator time to review the inventory, the per-version risk scores and the request queue. Learn also notes that creating an Intune-type configuration policy needs an Intune licence, while extension requests are available only with Cloud policies.

## Scope

- **Who configures it:** holders of the Microsoft Edge Administrator role, in the Microsoft 365 admin center under **Settings > Microsoft Edge**. Learn notes GDAP roles are not fully supported.
- **Who is reported on:** managed users on Windows devices whose Edge profile is signed in with an identity from the managing tenant; for a user on several devices, only the most recently signed-in device.
- **Extension requests:** available only in Cloud configuration policies, and only where **Manage request settings** is set to **Enabled** for that policy. Starting in Microsoft Edge version 160, users can request extensions blocked by the default block-all setting or store-level blocking rules, but not extensions explicitly blocked by extension ID; blocking an extension by ID rejects the request and shows it as blocked in the store.
- **Preview parts:** the third-party risk scores are in public preview.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Learn states that the Microsoft Edge management service is available in public preview for Government Community Cloud (GCC) customers.
- **Platforms:** the roadmap lists Web; Learn states the extensions data comes from Windows devices only.

## Governance guidance

### Before rollout
- Decide with the privacy owner which option of the **Enable version monitoring** toggle to use, since it sets DiagnosticData to optional data across the tenant and one option also sends URL data.
- Check Group Policy and MDM for existing DiagnosticData and ExtensionSettings values on Windows devices.
- Decide which Cloud configuration policies should accept requests for blocked extensions, and who answers them.

### At rollout
- Turn on **Enable monitoring dashboard**, then **Extensions monitoring**, under Settings > Microsoft Edge in the Microsoft 365 admin center.
- Set **Manage request settings** to **Enabled** on the Requests tab of each chosen configuration policy.
- Tell users how a request for a blocked extension is handled, that from Microsoft Edge version 160 extensions explicitly blocked by extension ID can't be requested, and that a request can take up to 24 hours to reach administrators.

### After rollout
- Review the installed extensions list and the risk assessment scores for each deployed version on a fixed schedule, starting with the most widely installed.
- Set **Manage installation policy** to **Block** in the relevant configuration policy for extensions you decide against, and record why.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether extensions monitoring collects and shows the tenant's extension inventory</strong><br><small>Tenant</small><br><small class="controls__note">Opt-in. Learn does not name the tab holding the toggles. The toggle configures CloudProfileReportingEnabled, which the Edge policy reference does not list (December 2026).</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Enable monitoring dashboard › Extensions monitoring <a href="https://learn.microsoft.com/deployedge/microsoft-edge-extensions-monitoring" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users covered by a configuration policy can request blocked extensions</strong><br><small>Group</small><br><small class="controls__note">Set to Enabled. Cloud policies only. From Edge 160, extensions blocked by ID can't be requested. The registry policy needs EdgeManagementEnabled and blocking set through the service, not Group Policy or Intune.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › Requests › Manage request settings <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a requested or installed extension is allowed, blocked or force-installed</strong><br><small>Group</small><br><small class="controls__note">installation_mode values include blocked and force_installed. On Windows, force-installing extensions from outside the Microsoft Edge Add-ons website needs an Active Directory domain or Microsoft Azure Active Directory join.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › extension › Manage installation policy <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionSettings (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Level of Edge diagnostic data sent to Microsoft, which the monitoring dashboard toggle sets to optional</strong><br><small>Tenant</small><br><small class="controls__note">Toggle options: Send optional diagnostic data without URL data, or with URL data. Registry values: 0 Off, 1 RequiredData, 2 OptionalData.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Enable version monitoring <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DiagnosticData (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/diagnosticdata" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can send extension installation requests to the Edge management service</strong><br><small>User</small><br><small class="controls__note">Needs EdgeManagementEnabled, and ExtensionSettings or BlockExternalExtensions set through the service; no requests if either is set by Group Policy or Intune. Enabling it blocks extensions by default unless ExtensionSettings overrides.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Manageability › Microsoft Edge management extensions feedback enabled <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All management service controls need the Microsoft Edge Administrator role; the service has no finer role restrictions of its own, unlike Intune policies, where Intune role-based access control applies. By default, conflicting GPO or MDM settings override management service settings; EdgeManagementPolicyOverridesPlatformPolicy can reverse that precedence ([Control policy source precedence](https://learn.microsoft.com/deployedge/microsoft-edge-management-service#control-policy-source-precedence)). Between conflicting Cloud configuration policies, the higher priority wins (0 is highest); Intune configuration policies do not have priority, and their conflicts are not automatically resolved.

The **Extensions monitoring** toggle configures `CloudProfileReportingEnabled` in a configuration policy, but the Edge policy reference lists no policy of that name, and no automation equivalent is documented at the time of writing (December 2026). The extensions monitoring page names its prerequisite toggle **Enable monitoring dashboard**, while the monitoring dashboard page names its toggle **Enable version monitoring**; treat them as the same switch only after checking the console.

EdgeManagementExtensionsFeedbackEnabled (rows 2 and 5) controls whether Edge lets users send extension installation requests to the management service when an extension is blocked. EdgeManagementEnabled must be enabled, and ExtensionSettings or BlockExternalExtensions must be configured through the Edge management service; requests aren't sent if either is set through Group Policy or Microsoft Intune, even if also configured in the management service or merged with PolicyDictionaryMultipleSourceMergeList. Enabling it blocks extensions by default unless overridden in ExtensionSettings.

## Open questions

- Does the request list or the exported inventory identify which user asked for or installed an extension, or only counts? Watch the extensions monitoring page on Learn.
- Will `CloudProfileReportingEnabled` be added to the Edge policy reference so that it can be set by Group Policy or Intune, and does a conflicting local policy stop the extension report? Watch the Edge policy reference and release notes.
- What, if anything, does Edge or the management service send to Akamai Security and Spin.AI to produce risk scores, and when do the scores leave public preview?
- When will extensions data cover macOS and mobile devices?
- Is any licence beyond what the management service needs required for extensions monitoring or the risk scores? Watch Message center and the Learn page.

<!-- rationale
risk: Low. Nothing is collected until an administrator turns on two toggles; turning them on sends extension reports to the Edge management service.
cost: Low. No licence or meter specific to extensions monitoring is published; the known cost is administrator time to review the inventory and the request queue.
impact: Low. Edge administrators see the new page; users notice only if administrators let them request blocked extensions or block extensions they already use.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].governs; Why it matters; Risk assessment: Data exposure; Governance guidance: Before rollout / behaviour: Enable version monitoring sets the DiagnosticData browser policy to optional across the tenant. | Found: ForceDiagnosticData is an Edge management service-managed setting used by the monitoring experience. It isn't the same as directly configuring the DiagnosticData browser policy. | Fix: Replace this statement wherever repeated with: 'Enable version monitoring creates a service-managed Monitoring Policy for All Users with ForceDiagnosticData set to 2 (optional diagnostic data); this is not the DiagnosticData browser policy.' In controls[3].governs use 'Optional diagnostic data and URL data sent by version monitoring'. Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard
- [unsupported, blocker] Risk assessment: Data exposure / applicability: Selecting Send optional diagnostic data with URL data enables UrlDiagnosticDataEnabled. | Found: Searched: site:learn.microsoft.com/deployedge "Enable version monitoring" "UrlDiagnosticDataEnabled"; opened Monitoring dashboard and read the UrlDiagnosticDataEnabled search excerpt. Neither maps the monitoring option to that browser policy. | Fix: Replace the policy-name mapping with: 'Send optional diagnostic data with URL data enables optional diagnostic data and allows data about page URLs and per-page usage to be sent.' Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard.
- [unsupported, blocker] Risk assessment: Data exposure / applicability: Selecting the option without URL data disables UrlDiagnosticDataEnabled. | Found: Searched: "Enable version monitoring" "UrlDiagnosticDataEnabled" configuration; opened Monitoring dashboard and read the UrlDiagnosticDataEnabled search excerpt. The current text describes the result, not this policy mapping. | Fix: Replace the policy-name mapping with: 'Send optional diagnostic data without URL data enables the optional diagnostic data required for monitoring without sending data about page URLs and per-page usage.' Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard.
- [contradicted, blocker] controls[3].api; Risk assessment: Data exposure; Governance controls / command: Setting the DiagnosticData REG_DWORD value under SOFTWARE\Policies\Microsoft\Edge is the automation equivalent of the version-monitoring toggle. | Found: if DiagnosticData is set to 0 (Off) through Microsoft Intune or Group Policy, the monitoring configuration takes precedence and enables the diagnostic data required for monitoring. | Fix: Set controls[3].api to null and remove its note's 'Registry values: 0 Off, 1 RequiredData, 2 OptionalData.' sentence from both front matter and the rendered table. Replace 'Control: the toggle's option, or the DiagnosticData policy (row 4)' in Data exposure with 'Control: the version-monitoring toggle and its URL-data option; the service-managed monitoring configuration takes precedence even when the separate DiagnosticData browser policy is Off.' DiagnosticData exists, but does not configure the same monitoring control. Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance controls / behaviour: By default, conflicting GPO or MDM settings override management-service settings. | Found: Any policies you apply with Microsoft Edge management service will be overridden if they conflict with an existing Group Policy Object (GPO) or Mobile Device Management (MDM) policy that's set on the device. | Fix: Keep this general rule but add: 'Version monitoring is an exception: its monitoring configuration takes precedence even when DiagnosticData is set to 0 (Off) through Intune or Group Policy.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard#policy-precedence, whose specific monitoring guidance differs from the general service page. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
-->
