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
  - title: "Microsoft 365 Roadmap item 552597"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552597"
    kind: "roadmap"
  - title: "Level of Edge diagnostic data sent to Microsoft, which the monitoring dashboard toggle sets to optional (API)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/diagnosticdata"
    kind: "learn"
  - title: "Whether Edge sends data about blocked extensions to the Edge management service (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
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
    api: null
    note: "Set to Enabled. Cloud configuration policies only. Email notification of new requests is set on the same tab."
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
  - governs: "Whether Edge sends data about blocked extensions to the Edge management service"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Manageability > Microsoft Edge management extensions feedback enabled"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    api:
      kind: "other"
      call: "Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    note: "Requires EdgeManagementEnabled. The policy page does not name the extensions monitoring page."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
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
version: 4
verification:
  status: "held"
  date: "2026-12-08"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 79
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "8d985ad30a7a1e85c63fd926833b6b42"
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
- Changes happen when an administrator selects a request and updates the extension's installation setting within individual configuration policies (row 3). The **Block** option can remove an extension users already installed, and **Force** installs it so users cannot remove it. On Windows, force-installing extensions from outside the Microsoft Edge Add-ons website requires the device to be joined to a Microsoft Active Directory domain or Microsoft Azure Active Directory ([ExtensionSettings](https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings)).

**Change & support**
- By default, conflicting GPO or MDM settings override management service settings, so a decision taken from this page may not apply where ExtensionSettings is already set locally; EdgeManagementPolicyOverridesPlatformPolicy can reverse that precedence.
- New requests can take up to 24 hours to appear on a policy's Requests tab, so users waiting for an approval will ask the help desk.

## Cost and licensing

Microsoft has not published a licence for extensions monitoring. The management service's own page (Get started with configuration policies) lists as prerequisites Microsoft Edge 115.0.1901.7 or greater, the Microsoft Edge Administrator role and a supported operating system, and names no licence. Microsoft's Edge for Business recommended configuration page lists configuring the Microsoft Edge management service among the steps "to get the most out of your E3 license"; that is a recommendation, not a statement of which licence entitles a tenant to the service.

No meter or charge for this feature is published at the time of writing (December 2026). The indirect cost is administrator time to review the inventory, the per-version risk scores and the request queue. Learn also notes that creating an Intune-type configuration policy needs an Intune licence, while extension requests are available only with Cloud policies.

## Scope

- **Who configures it:** holders of the Microsoft Edge Administrator role, in the Microsoft 365 admin center under **Settings > Microsoft Edge**. Learn notes GDAP roles are not fully supported.
- **Who is reported on:** managed users on Windows devices whose Edge profile is signed in with an identity from the managing tenant; for a user on several devices, only the most recently signed-in device.
- **Extension requests:** available only in Cloud configuration policies, and only where **Manage request settings** is set to **Enabled** for that policy.
- **Preview parts:** the third-party risk scores are in public preview.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Learn states that the Microsoft Edge management service is currently not available to customers with GCC plans.
- **Platforms:** the roadmap lists Web; Learn states the extensions data comes from Windows devices only.

## Governance guidance

### Before rollout
- Decide with the privacy owner which option of the **Enable version monitoring** toggle to use, since it sets DiagnosticData to optional data across the tenant and one option also sends URL data.
- Check Group Policy and MDM for existing DiagnosticData and ExtensionSettings values on Windows devices.
- Decide which Cloud configuration policies should accept requests for blocked extensions, and who answers them.

### At rollout
- Turn on **Enable monitoring dashboard**, then **Extensions monitoring**, under Settings > Microsoft Edge in the Microsoft 365 admin center.
- Set **Manage request settings** to **Enabled** on the Requests tab of each chosen configuration policy.
- Tell users how a request for a blocked extension is handled and that it can take up to 24 hours to reach administrators.

### After rollout
- Review the installed extensions list and the risk assessment scores for each deployed version on a fixed schedule, starting with the most widely installed.
- Set **Manage installation policy** to **Block** in the relevant configuration policy for extensions you decide against, and record why.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether extensions monitoring collects and shows the tenant's extension inventory</strong><br><small>Tenant</small><br><small class="controls__note">Opt-in. Learn does not name the tab holding the toggles. The toggle configures CloudProfileReportingEnabled, which the Edge policy reference does not list (December 2026).</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Enable monitoring dashboard › Extensions monitoring <a href="https://learn.microsoft.com/deployedge/microsoft-edge-extensions-monitoring" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users covered by a configuration policy can request blocked extensions</strong><br><small>Group</small><br><small class="controls__note">Set to Enabled. Cloud configuration policies only. Email notification of new requests is set on the same tab.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › Requests › Manage request settings <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a requested or installed extension is allowed, blocked or force-installed</strong><br><small>Group</small><br><small class="controls__note">installation_mode values include blocked and force_installed. On Windows, force-installing extensions from outside the Microsoft Edge Add-ons website needs an Active Directory domain or Microsoft Azure Active Directory join.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › extension › Manage installation policy <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionSettings (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Level of Edge diagnostic data sent to Microsoft, which the monitoring dashboard toggle sets to optional</strong><br><small>Tenant</small><br><small class="controls__note">Toggle options: Send optional diagnostic data without URL data, or with URL data. Registry values: 0 Off, 1 RequiredData, 2 OptionalData.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Enable version monitoring <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DiagnosticData (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/diagnosticdata" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Edge sends data about blocked extensions to the Edge management service</strong><br><small>User</small><br><small class="controls__note">Requires EdgeManagementEnabled. The policy page does not name the extensions monitoring page.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Manageability › Microsoft Edge management extensions feedback enabled <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All management service controls need the Microsoft Edge Administrator role; the service has no finer role restrictions of its own, unlike Intune policies, where Intune role-based access control applies. By default, conflicting GPO or MDM settings override management service settings; EdgeManagementPolicyOverridesPlatformPolicy can reverse that precedence ([Control policy source precedence](https://learn.microsoft.com/deployedge/microsoft-edge-management-service#control-policy-source-precedence)). Between conflicting Cloud configuration policies, the higher priority wins (0 is highest); Intune configuration policies do not have priority, and their conflicts are not automatically resolved.

The **Extensions monitoring** toggle configures `CloudProfileReportingEnabled` in a configuration policy, but the Edge policy reference lists no policy of that name, and no automation equivalent is documented at the time of writing (December 2026). The extensions monitoring page names its prerequisite toggle **Enable monitoring dashboard**, while the monitoring dashboard page names its toggle **Enable version monitoring**; treat them as the same switch only after checking the console. EdgeManagementExtensionsFeedbackEnabled (row 5) controls whether Edge sends data about blocked extensions to the management service; its page does not name the extensions monitoring page.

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

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; Scope: Extension requests; Governance guidance: At rollout / behaviour: Enabling Manage request settings allows policy users to request blocked extensions, without qualifying the blocking method. | Found: Starting in Microsoft Edge version 160, users can request extensions blocked by the default block-all setting or store-level blocking rules. Extensions explicitly blocked by extension ID can't be requested; blocking an extension by ID rejects the request and shows it as blocked in the store. | Fix: Qualify the request-setting note and Scope statement: 'Set Manage request settings to Enabled. Starting in Edge 160, users can request extensions blocked by default block-all or store-level rules, but not extensions explicitly blocked by extension ID; blocking by ID rejects the request and shows it as blocked in the store.' Keep the Cloud-policy qualification. Use this same restriction when explaining the request process in the rollout guidance. Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions
- [contradicted, blocker] controls[1].api; Governance controls table / absence: An automation control for allowing blocked-extension installation requests is not documented. | Found: Controls whether Microsoft Edge lets users send extension installation requests to the Microsoft Edge management service when an extension is blocked. Value name: EdgeManagementExtensionsFeedbackEnabled Value type: REG_DWORD | Fix: Replace controls[1].api null with kind 'other', call 'Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge', and docs https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled. Qualify the note: 'Enabling this policy blocks extensions by default unless overridden in ExtensionSettings. EdgeManagementEnabled must be enabled, and ExtensionSettings or BlockExternalExtensions must be configured through the Edge management service; requests are not sent when either blocking policy is set through Group Policy or Intune, even if also configured in the service or merged with PolicyDictionaryMultipleSourceMergeList.' Retain the Edge 160 request restriction described in the request-setting correction. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled
- [contradicted, blocker] controls[4].governs, note; Governance controls table and notes / applicability: Row 5 presents the feedback policy as a blocked-extension reporting switch with EdgeManagementEnabled as its stated prerequisite. | Found: 'ExtensionSettings' or 'BlockExternalExtensions' must also be configured through the Microsoft Edge management service. Requests aren't sent if either policy is set through Group Policy or Microsoft Intune | Fix: Narrow controls[4].governs and the matching prose to 'Whether users can send extension installation requests to the Edge management service'. Keep the EdgeManagementEnabled requirement and add: 'ExtensionSettings or BlockExternalExtensions must be configured through the Edge management service. Requests are not sent when either is set through Group Policy or Intune, even if also configured in the service or merged with PolicyDictionaryMultipleSourceMergeList. Enabling feedback blocks extensions by default unless overridden in ExtensionSettings.' Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; Risk assessment: Autonomy & actions / applicability: On Windows, force-installing extensions outside Edge Add-ons requires Active Directory domain join or Microsoft Azure Active Directory join. | Found: On Windows instances, apps and extensions from outside the Microsoft Edge Add-ons website can only be forced installed if the instance is joined to a Microsoft Active Directory domain or joined to Microsoft Azure Active Directory | Fix: Append to this sentence and controls[2].note: 'For self-hosted extensions, Microsoft's separate guidance says Entra-joined devices must be hybrid joined; the two pages differ.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions-webstore, which states: 'Self-hosted extensions won't work for Microsoft Entra joined devices unless they're Microsoft Entra hybrid joined.' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings
-->
