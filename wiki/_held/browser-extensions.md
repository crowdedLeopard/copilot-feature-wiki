---
kind: "concept"
title: "Browser extensions in Microsoft Edge: which extensions can users install, and what can they reach?"
slug: "browser-extensions"
summary: "Edge extension policies decide which add-ons users may install, which are installed for them, which permissions and websites extensions may use, and whether users can sideload or request blocked ones."
created: "2026-12-12"
updated: "2026-12-12"
version: 2
tags: ["browser-extensions","microsoft-edge","edge-management-service","edge-for-business","group-policy","third-party-apps","admin-controls"]
covers: []
sources:
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "Extensions management"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    kind: "learn"
  - title: "A detailed guide to configuring extensions using the ExtensionSettings policy"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions-ref-guide"
    kind: "learn"
  - title: "Use group policies to manage Microsoft Edge extensions"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions-policies"
    kind: "learn"
  - title: "Extensions monitoring"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-extensions-monitoring"
    kind: "learn"
  - title: "ExtensionSettings"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings"
    kind: "learn"
  - title: "ExtensionInstallBlocklist"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist"
    kind: "learn"
  - title: "ExtensionInstallForcelist"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallforcelist"
    kind: "learn"
  - title: "ExtensionDeveloperModeSettings"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings"
    kind: "learn"
  - title: "EdgeManagementExtensionsFeedbackEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    kind: "learn"
  - title: "Learn about and configure Insider Risk Management browser signal detection"
    url: "https://learn.microsoft.com/purview/insider-risk-management-browser-support"
    kind: "learn"
  - title: "Configure Microsoft Edge policy settings on Windows devices"
    url: "https://learn.microsoft.com/deployedge/configure-microsoft-edge"
    kind: "learn"
related: ["microsoft-edge-extensions-monitoring-in-the-edge-management-service","microsoft-edge-v-145-adding-protection-against-malicious-sideloaded-extensions","microsoft-edge-v-145-securely-enable-ai-generated-applications","group-policy","insider-risk-management","endpoint-dlp"]
controls:
  - governs: "Whether users can install extensions by default, or only those explicitly allowed"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Extensions > Manage extensions > Block all extensions"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    api:
      kind: "other"
      call: "Registry value ExtensionSettings (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings"
    note: "In the JSON value, installation_mode in the \"*\" scope sets the default. Group Policy name: Configure extension management settings."
  - governs: "Whether a specific extension is allowed, blocked, force-installed or installed normally"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Extensions > extension > Manage installation policy"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    api:
      kind: "other"
      call: "Registry value ExtensionSettings (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings"
    note: "installation_mode in the extension's own entry; force_installed and normal_installed also need update_url."
  - governs: "Which extensions users cannot install; '*' blocks all and all unpacked extensions"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Administrative Templates > Microsoft Edge > Extensions > Control which extensions cannot be installed"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist"
    api:
      kind: "other"
      call: "Registry key SOFTWARE\\Policies\\Microsoft\\Edge\\ExtensionInstallBlocklist, values 1, 2, 3 (REG_SZ) set to <extension ID> or *"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist"
    note: "Can be overwritten by ExtensionSettings. Already installed extensions are disabled, not uninstalled."
  - governs: "Which extensions are installed silently and cannot be removed"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Administrative Templates > Microsoft Edge > Extensions > Control which extensions are installed silently"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallforcelist"
    api:
      kind: "other"
      call: "Registry key SOFTWARE\\Policies\\Microsoft\\Edge\\ExtensionInstallForcelist, values 1, 2, 3 (REG_SZ) set to <extension ID>;<update URL>"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallforcelist"
    note: "Supersedes ExtensionInstallBlocklist. Does not apply to InPrivate mode."
  - governs: "Which required API permissions block an extension's install or load; optional ones are declined at runtime"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Extensions > Manage extensions > Block extensions that require these permissions"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    api:
      kind: "other"
      call: "Registry value ExtensionSettings (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings"
    note: "The JSON field blocked_permissions sets this, in the \"*\" scope or an extension's own entry."
  - governs: "Which websites extensions may not read or modify"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Extensions > Manage extensions > Blocked hosts"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    api:
      kind: "other"
      call: "Registry value ExtensionSettings (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings"
    note: "The JSON field runtime_blocked_hosts sets this; up to 100 entries."
  - governs: "Whether users can turn on developer mode on edge://extensions, the route for loading unpacked extensions"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Administrative Templates > Microsoft Edge > Extensions > Control the availability of developer mode on extensions page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings"
    api:
      kind: "other"
      call: "Registry value ExtensionDeveloperModeSettings (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge, 1 = Disallow"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings"
    note: "Edge 128 and later on Windows and macOS."
  - governs: "Whether users can request blocked extensions from administrators"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Configuration policies > policy > Extensions > Requests > Manage request settings"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions"
    api:
      kind: "other"
      call: "Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled"
    note: "Cloud policies only. Configure ExtensionSettings or BlockExternalExtensions through the management service; requests are not sent if either policy is set through Group Policy or Intune."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-12"
    note: "New concept page explaining how Microsoft Edge extension policies, the Edge management service and extensions monitoring govern browser extensions."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 95 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected blocked_permissions (optional permissions are declined at runtime), the developer-mode policy interplay, management-service precedence (override policy exists) and the extension-request prerequisite (ExtensionSettings or BlockExternalExtensions)."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 121 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-12"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 121
  confirmed: 120
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "245aff80877ff4191ea31267f8c5cb80"
---

## What it is

A browser extension is an add-on that a user adds to Microsoft Edge, from the Microsoft Edge Add-ons website, another store such as the Chrome Web Store, or a self-hosted location. Administrators govern extensions with Edge browser policies that decide which extensions may be installed, which are installed automatically, and which permissions and websites extensions may use.

### How it works

The central policy is **ExtensionSettings** (Group Policy name: *Configure extension management settings*). It holds a JSON configuration with a default scope, written as `*`, and optional entries for individual extension IDs or store update URLs. An extension takes its settings from one scope: its own entry if it has one, otherwise the default. Within each scope, `installation_mode` sets the outcome:

| Mode | Effect |
|---|---|
| allowed | Users can install it (the default when no mode is defined) |
| blocked | Users can't install it |
| removed | Users can't install it, and Edge removes it if already installed |
| force_installed | Installed without user interaction; users can't remove it |
| normal_installed | Installed without user interaction; users can disable it |

`blocked_permissions` prevents installation or loading when an extension requires a blocked API permission. If the permission is optional, the extension installs as usual and the blocked permission is declined at runtime. Other fields stop extensions reading or changing named websites (`runtime_blocked_hosts`) and set a minimum version. Older single-purpose policies (ExtensionInstallBlocklist, ExtensionInstallAllowlist, ExtensionInstallForcelist) can also be set, and ExtensionSettings can overwrite them.

The same settings can be set in three places: Group Policy or the registry on Windows, Microsoft Intune, or the **Microsoft Edge management service** in the Microsoft 365 admin center, where a configuration policy's **Extensions** tab edits them and is assigned to Microsoft Entra groups. Users must be signed in to Edge to receive management service policies.

A second sense of the term appears in compliance briefings: Microsoft Purview uses the Microsoft Compliance Extension to bring Insider Risk Management and Endpoint DLP signals to Google Chrome. That is covered on [Insider Risk Management](/concepts/insider-risk-management/) and [Endpoint DLP](/concepts/endpoint-dlp/).

## Why it matters

Extensions run inside the browser session where users open mail, files and Copilot, so an extension with broad host permissions can read and change those pages. The policy reference states that if ExtensionInstallBlocklist isn't set, the user can install any extension in Microsoft Edge, and that `allowed` is the default installation mode. A tenant that sets no extension policy is therefore relying on users' own choices.

The mechanism lets an organisation move from that position to an allowlist (block `*`, allow named IDs), push required extensions such as security or compliance tools, and narrow what permitted extensions can touch without blocking them. The [sideloaded-extension protection in Edge 145](/features/microsoft-edge-v-145-adding-protection-against-malicious-sideloaded-extensions/) and [extensions monitoring](/features/microsoft-edge-extensions-monitoring-in-the-edge-management-service/) briefings show Microsoft adding detection and visibility on top of these policies.

## Cost and licensing

The Edge policy reference pages for these extension policies publish no licence or price for setting them. The Microsoft Edge management service's getting-started page lists Edge 115.0.1901.7 or later, the Microsoft Edge Administrator role and a supported operating system as prerequisites and names no licence; creating an Intune-type configuration policy there needs an Intune licence.

## Risks and limits

- **Per-extension entries do not inherit default restrictions.** A per-ID entry inherits only `installation_mode` and `update_url` from `*`; blocked permissions and blocked hosts set in the default scope do not apply to an extension that has its own entry.
- **ExtensionSettings overrides the older policies.** Setting it alongside ExtensionInstallBlocklist or ExtensionInstallForcelist in Group Policy can replace what those set.
- **Force-installed extensions gain more.** ExtensionInstallForcelist grants permissions implicitly, including the enterprise.deviceAttributes and enterprise.platformKeys APIs, and supersedes the blocklist. It does not apply to InPrivate mode.
- **Blocking disables, it does not uninstall.** A blocked, already installed extension is disabled and the user cannot re-enable it; use `removed` to take it off.
- **Sideloading needs its own control.** A blocklist of `*` blocks all unpacked extensions. If ExtensionDeveloperModeSettings is not set, users can enable developer mode unless DeveloperToolsAvailability is DeveloperToolsDisallowed (2). When ExtensionDeveloperModeSettings is set, Allow (0) permits and Disallow (1) prevents developer mode; DeveloperToolsAvailability no longer controls it.
- **Microsoft account profiles.** The ExtensionSettings and ExtensionInstallBlocklist pages state that they don't apply to a profile signed in with a Microsoft account.
- **Precedence.** By default, conflicting GPO or MDM policies on the device override management-service policies. Management service policies take effect only after Edge restarts.
- **Host lists are capped.** `runtime_blocked_hosts` and `runtime_allowed_hosts` accept up to 100 entries each; extra entries are discarded.
- **Government clouds.** The management service is in public preview for GCC and not available for GCC High or DoD; there, the Group Policy and registry rows in the table are the documented route.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can install extensions by default, or only those explicitly allowed</strong><br><small>Group</small><br><small class="controls__note">In the JSON value, installation_mode in the &quot;*&quot; scope sets the default. Group Policy name: Configure extension management settings.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › Manage extensions › Block all extensions <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionSettings (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a specific extension is allowed, blocked, force-installed or installed normally</strong><br><small>Group</small><br><small class="controls__note">installation_mode in the extension's own entry; force_installed and normal_installed also need update_url.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › extension › Manage installation policy <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionSettings (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which extensions users cannot install; '*' blocks all and all unpacked extensions</strong><br><small class="controls__note">Can be overwritten by ExtensionSettings. Already installed extensions are disabled, not uninstalled.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Administrative Templates › Microsoft Edge › Extensions › Control which extensions cannot be installed <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry key SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallBlocklist, values 1, 2, 3 (REG_SZ) set to &lt;extension ID&gt; or *</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which extensions are installed silently and cannot be removed</strong><br><small class="controls__note">Supersedes ExtensionInstallBlocklist. Does not apply to InPrivate mode.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Administrative Templates › Microsoft Edge › Extensions › Control which extensions are installed silently <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallforcelist" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry key SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallForcelist, values 1, 2, 3 (REG_SZ) set to &lt;extension ID&gt;;&lt;update URL&gt;</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallforcelist" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which required API permissions block an extension's install or load; optional ones are declined at runtime</strong><br><small>Group</small><br><small class="controls__note">The JSON field blocked_permissions sets this, in the &quot;*&quot; scope or an extension's own entry.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › Manage extensions › Block extensions that require these permissions <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionSettings (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which websites extensions may not read or modify</strong><br><small>Group</small><br><small class="controls__note">The JSON field runtime_blocked_hosts sets this; up to 100 entries.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › Manage extensions › Blocked hosts <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionSettings (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionsettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can turn on developer mode on edge://extensions, the route for loading unpacked extensions</strong><br><small class="controls__note">Edge 128 and later on Windows and macOS.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Administrative Templates › Microsoft Edge › Extensions › Control the availability of developer mode on extensions page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionDeveloperModeSettings (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge, 1 = Disallow</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can request blocked extensions from administrators</strong><br><small>Group</small><br><small class="controls__note">Cloud policies only. Configure ExtensionSettings or BlockExternalExtensions through the management service; requests are not sent if either policy is set through Group Policy or Intune.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Configuration policies › policy › Extensions › Requests › Manage request settings <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-extensions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeManagementExtensionsFeedbackEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgemanagementextensionsfeedbackenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Opening the management service needs the Microsoft Edge Administrator role; the page notes that GDAP roles are not fully supported and that the service has no role restrictions of its own, unlike Intune RBAC. Settings on an individual extension override the policy's default extension settings.

Extension requests work only in a Cloud-type configuration policy, with ExtensionSettings or BlockExternalExtensions configured through the management service; requests are not sent if either policy is set through Group Policy or Intune. From Edge 160, an extension blocked by its ID can't be requested. New requests can take up to 24 hours to appear.

**Watching.** Extensions monitoring is opt-in: turn on **Enable monitoring dashboard**, then **Extensions monitoring**, which configures CloudProfileReportingEnabled across the tenant. It lists installed and requested extensions with user counts and risk scores from Akamai Security and Spin.AI, which Microsoft does not guarantee. Data comes only from Windows devices, and from a user's most recently signed-in device.

## What to check

- Open edge://policy on a managed device and confirm whether ExtensionSettings, ExtensionInstallBlocklist and ExtensionInstallForcelist are set, and by which source.
- Check whether the default scope blocks all extensions or leaves installation allowed.
- Review every per-extension entry for the permission and host restrictions it no longer inherits from the default.
- List force-installed extensions and confirm each is still needed, given the APIs they receive.
- Confirm ExtensionDeveloperModeSettings is set to Disallow where sideloading is not wanted.
- Decide whether to enable extension requests, and confirm ExtensionSettings or BlockExternalExtensions is delivered by the management service if so.

## Open questions

- Will Microsoft publish a Microsoft Graph or other API for configuration policy extension settings in the Edge management service?
- What licensing or charges will apply to the third-party risk scores in extensions monitoring when they leave public preview?
- When will extensions monitoring report from macOS and mobile devices?
- Does Edge's detection and revocation of malicious sideloaded extensions have an administrator setting or exemption list?

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is: sentence introducing installation modes table / behaviour: Within each scope, installation_mode can produce all five outcomes in the table, including force_installed and normal_installed. | Found: The following keys are allowed at the global scope (*): ... installation_mode - only "blocked", "allowed", or "removed" are the valid values in this scope. ... You can't use this setting with * because Microsoft Edge wouldn't know which extension to automatically install. | Fix: Replace 'Within each scope, installation_mode sets the outcome:' with 'For an individual extension entry, installation_mode sets the outcome:' so the table no longer presents force_installed and normal_installed as valid default or update-URL scope modes. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions-ref-guide
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui / admin-path: Control which extensions cannot be installed is at Administrative Templates > Microsoft Edge > Extensions in Group Policy Management Editor. | Found: GP name: Control which extensions cannot be installed; GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions | Fix: Give the full route: Computer Configuration or User Configuration > Policies > Administrative Templates > Microsoft Edge > Extensions > Control which extensions cannot be installed. The opening scope steps are documented at https://learn.microsoft.com/deployedge/configure-microsoft-edge. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist
- [supported, minor] controls[3].ui / admin-path: Control which extensions are installed silently is at Administrative Templates > Microsoft Edge > Extensions in Group Policy Management Editor. | Found: GP name: Control which extensions are installed silently; GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions | Fix: Give the full route: Computer Configuration or User Configuration > Policies > Administrative Templates > Microsoft Edge > Extensions > Control which extensions are installed silently. The opening scope steps are documented at https://learn.microsoft.com/deployedge/configure-microsoft-edge. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallforcelist
- [supported, minor] controls[6].ui / admin-path: Control the availability of developer mode on extensions page is at Administrative Templates > Microsoft Edge > Extensions in Group Policy Management Editor. | Found: GP name: Control the availability of developer mode on extensions page; GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions | Fix: Give the full route: Computer Configuration or User Configuration > Policies > Administrative Templates > Microsoft Edge > Extensions > Control the availability of developer mode on extensions page. See https://learn.microsoft.com/deployedge/configure-microsoft-edge. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings
- [supported, minor] What it is; Why it matters; controls[6]; Open questions / behaviour: The definition, broad host-permission reach, developer-mode unpacked loading and Edge 145 detection example are supported by Microsoft pages missing from sources. | Found: Host permissions require the extension to list webpages it may view or modify. | Fix: Add these Microsoft sources: https://learn.microsoft.com/microsoft-edge/extensions/; https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions; https://learn.microsoft.com/microsoft-edge/extensions/publish/hosting-and-updating; https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel; https://learn.microsoft.com/graph/browser-edge-concept-overview. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-manage-extensions
-->
