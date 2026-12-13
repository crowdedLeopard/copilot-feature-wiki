---
title: "Microsoft Edge: Safe Hosting extension for AI-generated apps, now retired"
slug: "microsoft-edge-v-145-securely-enable-ai-generated-applications"
roadmapId: 525366
topic: "m365-copilot"
products: ["Microsoft Edge","Microsoft Copilot (Microsoft 365)"]
summary: "Edge 145 added a component extension that Edge installed for Microsoft services such as the Microsoft 365 Copilot app to run AI-generated code. From Edge 158 it is retired and removed; Microsoft says no admin action is needed."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "unknown"
  notes: "Not yet published. The EdgeSafeHostingExtensionEnabled policy page and the Edge 145 release notes name no licence, plan or charge for the Safe Hosting extension."
audiences: ["m365-admin","security"]
tags: ["microsoft-edge","group-policy","m365-copilot","browser-extensions"]
sources:
  - title: "EdgeSafeHostingExtensionEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Microsoft Edge release notes for Stable and Extended Stable Channels"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-stable-channel"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 525366"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=525366"
    kind: "roadmap"
videos: []
related: ["group-policy"]
controls:
  - governs: "Whether Edge automatically installs the Microsoft Edge Safe Hosting extension (versions 145 to 157)"
    scope: "user"
    ui:
      surface: "Group Policy (ADMX)"
      path: "Administrative Templates > Microsoft Edge > Extensions > Control Microsoft Edge Safe Hosting Extension (deprecated)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled"
    api:
      kind: "other"
      call: "Registry value EdgeSafeHostingExtensionEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled"
    note: "Deprecated from version 158, obsolete from 164; from 158 Edge removes automatically installed copies whatever the setting. Per profile. macOS preference key: EdgeSafeHostingExtensionEnabled."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-20T00:00:24"
changes:
  - date: "2026-11-29"
    note: "New briefing: the Edge 145 Safe Hosting extension and its policy, now deprecated in Edge 158 with automatic removal of the extension."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-13"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 50
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "a58f7857f03e7bff581266fcc90ddccb"
---

## What's changing

Microsoft Edge version 145 added the Microsoft Edge Safe Hosting extension, which the roadmap item describes as letting apps "leverage some new security improvements for safely executing AI generated code", so that people can build prototypes, learning applications or interactive reports in Edge. The Edge 145 Stable release notes (version 145.0.3800.58, February 14, 2026) list it as "Securely enable AI generated applications" and name the [EdgeSafeHostingExtensionEnabled](https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled) policy as the control.

Microsoft's policy page describes it as a component extension that Edge installed automatically when users visited supported Microsoft services, such as the Microsoft 365 Copilot app, and the policy controlled whether that happened. Microsoft Learn does not describe how the extension isolates or checks AI-generated code, so what is known about its purpose is the roadmap's description.

The extension is now being retired. Starting in Edge version 158 (Stable 158.0.4370.33, November 19, 2026), the policy is deprecated and will become obsolete in version 164. Microsoft says the services that required the extension no longer depend on it, that the browser no longer installs it automatically and removes any existing automatically installed copy regardless of how the policy is configured, and that no replacement policy or admin action is needed.

The roadmap item is Launched, with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud and the Web platform, at General Availability.

## Why it matters

For most tenants this item is now a clean-up note. Between version 145 and version 157, Edge installed a Microsoft component extension in the background when users opened supported Microsoft services, and the only documented way to stop that was the EdgeSafeHostingExtensionEnabled policy. Organisations that set that policy, or that inventory extensions on managed devices, will see the extension disappear and the policy marked deprecated after devices reach version 158.

The point to watch is the gap between channels. The retirement is tied to version 158, and the Stable release notes list Extended Stable at version 156 in November 2026, so devices on Extended Stable keep the version 145 behaviour until they move to version 158 or later. Keep the policy setting in place until then, and remove it before version 164, when it becomes obsolete.

## Risk assessment

**Data exposure**
- Microsoft has not described what data the extension could read or how it handled AI-generated code, beyond the roadmap's statement that it supported safely executing that code. From version 158 it is removed, so this matters only for devices still below that version.

**Security & identity**
- Edge installed the extension automatically for supported Microsoft services such as the Microsoft 365 Copilot app; on versions 145 to 157 the EdgeSafeHostingExtensionEnabled policy is the documented control over that installation.
- The policy page notes that the policy never affected whether users can manually install extensions from the Microsoft Edge Add-ons website, so it is not a general extension control.

**Autonomy & actions**
- No change: the extension takes no action of its own that Microsoft documents; it served AI-generated apps that users ran in supported services.

**Change & support**
- From version 158 the browser removes automatically installed copies regardless of the policy, so an extension inventory or compliance baseline that expects it will report it missing.
- The policy becomes obsolete in version 164; a baseline that still sets it after then carries a setting with no effect.

## Cost and licensing

Microsoft has not published a licence, plan or charge for the Safe Hosting extension: the [EdgeSafeHostingExtensionEnabled policy page](https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled) and the Edge 145 Stable release notes describe the extension and its policy and name no licence. Microsoft documents no meter for the extension.

The indirect cost is admin time: removing the deprecated policy setting from Group Policy objects or device configuration once all devices run version 158 or later, and before version 164.

## Scope

- **Platforms:** the policy page lists Windows and macOS from version 145; Android and iOS are not supported.
- **Profiles:** the policy applies per profile, including a profile signed in with a Microsoft account.
- **Services:** the extension was installed when users visited supported Microsoft services, such as the Microsoft 365 Copilot app; Microsoft does not list the others.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Versions:** introduced in version 145; deprecated and no longer installed from version 158; the policy becomes obsolete in version 164.

## Governance guidance

### Before rollout
- Check which Edge channel and version your managed devices run, and list any on Extended Stable or otherwise below version 158.
- Find any Group Policy object or registry baseline that sets EdgeSafeHostingExtensionEnabled, and note who owns it.

### At rollout
- Leave the EdgeSafeHostingExtensionEnabled setting in place for devices still below version 158 if your organisation chose to disable the extension.
- Tell the team that runs extension inventory that the Microsoft Edge Safe Hosting extension will be removed automatically from version 158.

### After rollout
- Remove the EdgeSafeHostingExtensionEnabled setting from Group Policy objects and device baselines once all devices run version 158 or later, and before version 164.
- Confirm in your extension inventory that automatically installed copies of the Safe Hosting extension are gone from devices on version 158 or later.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge automatically installs the Microsoft Edge Safe Hosting extension (versions 145 to 157)</strong><br><small>User</small><br><small class="controls__note">Deprecated from version 158, obsolete from 164; from 158 Edge removes automatically installed copies whatever the setting. Per profile. macOS preference key: EdgeSafeHostingExtensionEnabled.</small></td><td data-label="Admin UI"><strong>Group Policy (ADMX)</strong><br>Administrative Templates › Microsoft Edge › Extensions › Control Microsoft Edge Safe Hosting Extension (deprecated) <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeSafeHostingExtensionEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The policy is deprecated from version 158 and, from that version, has no effect on installation: Microsoft says the browser removes automatically installed copies regardless of how it is configured. It is a mandatory-only policy (it cannot be set as recommended) and supports dynamic refresh. It never governed manual installs from the Microsoft Edge Add-ons website, so it is not a substitute for the general extension policies.

## Open questions

- What did the Safe Hosting extension do to isolate AI-generated code, and what data could it access? Watch the Edge release notes and the policy page.
- Which Microsoft services besides the Microsoft 365 Copilot app used the extension, and how do they now run AI-generated apps without it?
- When will devices on Extended Stable reach version 158 and lose the extension? Watch the Stable and Extended Stable release notes.

<!-- rationale
risk: Low. From Edge 158 the browser no longer installs the Safe Hosting extension and removes automatically installed copies, whatever the policy says, so the exposure left is on devices still below version 158.
cost: Low. Microsoft publishes no licence or meter for the extension; the cost the sources show is admin time to retire the deprecated EdgeSafeHostingExtensionEnabled policy setting.
impact: Low. Edge installed it in the background for supported Microsoft services, and Microsoft says those services no longer depend on it; administrators who track extensions are the ones who notice.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters / applicability: Between Edge 145 and 157, EdgeSafeHostingExtensionEnabled was the only documented way to stop automatic Safe Hosting installation. | Found: Searched: "EdgeSafeHostingExtensionEnabled" "only"; "Safe Hosting" "ExtensionSettings" block component extension; "Microsoft Edge" "component extensions" "block". Read the policy and general extension-policy excerpts; none establishes exclusivity for Safe Hosting. | Fix: Replace 'the only documented way to stop that was the EdgeSafeHostingExtensionEnabled policy' with 'the EdgeSafeHostingExtensionEnabled policy controlled that automatic installation', as documented at https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgesafehostingextensionenabled.
-->
