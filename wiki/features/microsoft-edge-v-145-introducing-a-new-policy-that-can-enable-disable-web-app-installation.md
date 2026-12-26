---
title: "Microsoft Edge: policy to stop users installing web apps from the browser"
slug: "microsoft-edge-v-145-introducing-a-new-policy-that-can-enable-disable-web-app-installation"
roadmapId: 542183
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 145 adds the WebAppInstallByUserEnabled policy, which lets administrators stop users installing web apps through the browser on Windows and macOS. Nothing is restricted unless an administrator disables it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "The policy's reference page names no licence. Deploying Edge settings as an Intune-type policy from the Edge management service needs an Intune licence; licensing for the policy itself is not yet published."
audiences: ["m365-admin","security"]
tags: ["microsoft-edge","group-policy","macos","web-apps"]
sources:
  - title: "WebAppInstallByUserEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled"
    kind: "learn"
  - title: "WebAppInstallForceList"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "Microsoft Edge: v.145 - Introducing a new policy that can enable/disable web app installation from the browser"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542183"
    kind: "roadmap"
videos: []
related: ["group-policy","microsoft-edge-v-145-securely-enable-ai-generated-applications"]
controls:
  - governs: "Whether users can install web apps through Microsoft Edge"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable User Web App Install From Browser"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled"
    api:
      kind: "other"
      call: "Registry value WebAppInstallByUserEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled"
    note: "Edge 145+, Windows and macOS (preference key WebAppInstallByUserEnabled). Disabled (0x00000000) blocks installs. Mandatory only, per profile, needs a browser restart. Not for Microsoft account profiles."
  - governs: "Which web apps are installed silently for users"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Configure list of force-installed Web Apps"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist"
    api:
      kind: "other"
      call: "Registry value WebAppInstallForceList (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist"
    note: "Existing control. Installs listed apps regardless of WebAppInstallByUserEnabled; users can't uninstall them. Dynamic refresh, per profile."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-03"
roadmapModified: "2026-02-20T00:00:24"
changes:
  - date: "2026-12-02"
    note: "New briefing: Edge 145 policy that lets administrators stop users installing web apps from the browser."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected three statements: web apps can open in a separate window rather than always outside the browser, removed 'the policy reads no data', and noted that Group Policy or MDM overrides management service settings by default."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f00c51cb5947c993f2b509f50c4f6e06"
---

## What's changing

Microsoft Edge version 145 adds a policy, **WebAppInstallByUserEnabled** (shown in Group Policy as **Enable User Web App Install From Browser**), that decides whether users can install web apps through the browser.

The policy reference describes the behaviour: if the policy is enabled or not configured, users can install web apps through the browser; if it is disabled, they cannot, and the "apps" data type is excluded from synchronisation. The policy does not refresh dynamically, so any change takes effect only after Edge restarts. It applies per profile and does not apply to a profile signed in with a Microsoft account. Web apps that administrators push with the existing **WebAppInstallForceList** policy are installed regardless of this setting.

The policy is supported on Windows and macOS from version 145, and not on Android or iOS. The Edge Stable release notes list it as a new policy in version 145.0.3800.58 (February 14, 2026). The roadmap item is Launched, General Availability, with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Installed web apps can open in a separate window, so they behave like lightweight desktop software that users add without a software request. Organisations that control which applications users run now have a browser-level switch for this route, and can still deliver approved web apps centrally through WebAppInstallForceList, which this policy does not block.

If nobody acts, nothing is restricted: with the policy not configured, users can install web apps through the browser. The decision is whether user-installed web apps are acceptable in your organisation, and if not, which users and devices to target.

## Risk assessment

**Data exposure**
- Disabling the policy excludes the "apps" data type from Edge sync, so a user's installed web apps no longer sync.

**Security & identity**
- The reference page states the policy does not apply to a profile signed in with a Microsoft account, so a personal profile in Edge is outside its reach. Plan the restriction for work profiles.

**Autonomy & actions**
- No change: the policy takes no action on its own. Web apps listed in WebAppInstallForceList still install silently whatever this policy says.

**Change & support**
- A change takes effect only after Edge restarts, so expect a lag between deployment and enforcement, and help desk questions when installing stops working.
- Microsoft has not documented what happens to web apps users installed before the policy was disabled; test this before broad deployment.

## Cost and licensing

Licensing for this policy is not yet published: the WebAppInstallByUserEnabled reference page names no licence. The Edge management service page states that creating an Intune-type configuration policy needs an Intune licence, which matters only if you deploy Edge settings that way. No meter is documented for this policy. The known cost is admin time to set the policy, test it and tell users.

## Scope

- **Platforms:** Windows and macOS, Edge 145 or later. Not supported on Android or iOS.
- **Profiles:** per profile; does not apply to profiles signed in with a Microsoft account.
- **Policy type:** mandatory only (cannot be set as recommended). Group Policy uses MSEdge.admx; on macOS the preference key is WebAppInstallByUserEnabled.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Out of scope:** web apps deployed through WebAppInstallForceList are installed regardless of this policy.

## Governance guidance

### Before rollout
- Decide whether users should install web apps themselves, and which users and devices the restriction targets.
- List the web apps the organisation relies on and add them to the Configure list of force-installed Web Apps policy, so they keep arriving after user installs are blocked.
- Confirm target devices run Edge 145 or later on Windows or macOS.
- Test on a pilot device what happens to web apps already installed when the policy is disabled.

### At rollout
- Set Enable User Web App Install From Browser to Disabled in Group Policy, or the registry value WebAppInstallByUserEnabled to 0x00000000; on macOS set the WebAppInstallByUserEnabled preference key to false.
- Tell users that installing web apps from Edge stops after their next browser restart, and where approved apps will come from.

### After rollout
- Check on pilot devices that users can no longer install web apps and that force-installed web apps still install.
- Track help desk requests for blocked web apps and add approved ones to the force-install list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can install web apps through Microsoft Edge</strong><br><small>User</small><br><small class="controls__note">Edge 145+, Windows and macOS (preference key WebAppInstallByUserEnabled). Disabled (0x00000000) blocks installs. Mandatory only, per profile, needs a browser restart. Not for Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable User Web App Install From Browser <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value WebAppInstallByUserEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which web apps are installed silently for users</strong><br><small>User</small><br><small class="controls__note">Existing control. Installs listed apps regardless of WebAppInstallByUserEnabled; users can't uninstall them. Dynamic refresh, per profile.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Configure list of force-installed Web Apps <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value WebAppInstallForceList (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two policies work together: WebAppInstallByUserEnabled stops users installing web apps, while WebAppInstallForceList installs the apps administrators choose, and the first does not affect the second. WebAppInstallByUserEnabled needs a browser restart to take effect; WebAppInstallForceList refreshes dynamically. Both apply per profile and not to profiles signed in with a Microsoft account. Edge settings can also be deployed from the Microsoft Edge management service in the Microsoft 365 admin center (Settings > Microsoft Edge), which requires the Microsoft Edge Administrator role; by default, its settings are overridden by a conflicting Group Policy or MDM policy on the device.

## Open questions

- What happens to web apps users installed before WebAppInstallByUserEnabled was disabled: do they keep working, or are they removed? Watch the policy reference page.
- Is WebAppInstallByUserEnabled offered in the Edge management service settings list and in the Intune settings catalog? Check under Add setting in each.
- How should organisations stop web app installs in Edge profiles signed in with a Microsoft account, which this policy does not cover? Watch the Edge policy reference.

<!-- rationale
risk: Low. This is a new control: left unconfigured, users can install web apps through the browser, and nothing is restricted until an administrator sets the policy to Disabled.
cost: Low. The only cost the sources show is admin time to deploy the policy and tell users; licensing specific to this policy is not yet published.
impact: Low. Administrators only, until the policy is disabled; then users who install web apps from Edge lose that option after a browser restart.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Open questions: settings availability / behaviour: The Intune settings catalog has a settings picker where administrators can check the available Edge settings. | Found: In Configuration settings, select Add settings, and search for Edge: Select the Microsoft Edge category. | Fix: Add 'Configure Microsoft Edge policy settings in Microsoft Intune' at https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-edge to sources. In the open question, replace 'Check under Add setting in each' with 'Check Add setting in the Edge management service and Add settings in the Intune settings catalog'. | Source: https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-edge
-->
