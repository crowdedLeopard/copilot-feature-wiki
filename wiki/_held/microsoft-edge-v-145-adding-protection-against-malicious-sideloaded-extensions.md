---
title: "Microsoft Edge: detection and revocation of malicious sideloaded extensions"
slug: "microsoft-edge-v-145-adding-protection-against-malicious-sideloaded-extensions"
roadmapId: 503593
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge detects and revokes malicious sideloaded (locally installed, unpacked) extensions. Launched in Edge 145; no admin switch is documented. Admins can also restrict developer mode, the route for sideloading."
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
  notes: "Not yet published. The Edge release notes and the Microsoft Edge for Business overview name no licence for this protection."
audiences: ["security","m365-admin"]
tags: ["microsoft-edge","browser-extensions","group-policy","threat-detection","edge-management-service"]
sources:
  - title: "Microsoft 365 Roadmap 503593"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503593"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Sideload an extension to install and test it locally"
    url: "https://learn.microsoft.com/microsoft-edge/extensions/getting-started/extension-sideloading"
    kind: "learn"
  - title: "Extension hosting"
    url: "https://learn.microsoft.com/microsoft-edge/extensions/publish/hosting-and-updating"
    kind: "learn"
  - title: "Extensions monitoring"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-extensions-monitoring"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Whether users can turn on developer mode on edge://extensions, the route for loading unpacked extensions (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings"
    kind: "learn"
  - title: "Which extensions users cannot install; '*' blocks all and all unpacked extensions (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist"
    kind: "learn"
videos: []
related: ["microsoft-edge-extensions-monitoring-in-the-edge-management-service","group-policy"]
controls:
  - governs: "Whether Edge's detection and revocation of malicious sideloaded extensions is on, or which extensions it exempts"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no policy for this protection at the time of writing (December 2026)."
  - governs: "Whether users can turn on developer mode on edge://extensions, the route for loading unpacked extensions"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Extensions > Control the availability of developer mode on extensions page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings"
    api:
      kind: "other"
      call: "Registry value ExtensionDeveloperModeSettings (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge, 1 = Disallow"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings"
    note: "Existing control, not specific to this feature. Windows and macOS, version 128 or later. Per profile; not applied to Microsoft account profiles."
  - governs: "Which extensions users cannot install; '*' blocks all and all unpacked extensions"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Extensions > Control which extensions cannot be installed"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist"
    api:
      kind: "other"
      call: "Registry key SOFTWARE\\Policies\\Microsoft\\Edge\\ExtensionInstallBlocklist, values 1, 2, 3 (REG_SZ) set to extension IDs or *"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist"
    note: "Existing control. Installed extensions that are blocked are disabled. With '*', allowlisted extensions are allowed only if signed (packed)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-12"
    note: "New briefing: Edge 145 detection and revocation of malicious sideloaded extensions, with the developer-mode and blocklist policies that restrict sideloading."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 48
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "b2357447e516bf80e651196ebd950b41"
---

## What's changing

Microsoft Edge detects malicious sideloaded extensions and revokes them. A sideloaded extension is one installed locally from files on the device rather than from the Microsoft Edge Add-ons website or through enterprise policy; Microsoft's developer documentation describes loading an unpacked extension directory when Edge is in developer mode.

Microsoft describes the feature in one sentence: "Microsoft Edge will detect and revoke malicious sideloaded extensions." The release notes present it as something the browser does itself and name no policy or admin step to turn it on. Microsoft has not described how an extension is judged malicious, what the user sees when one is revoked, or whether the revocation is reported to administrators.

The roadmap item targets February CY2026 and its status is Launched, for Edge version 145, general availability, in the Worldwide (Standard Multi-Tenant) cloud. The Edge Stable channel release notes list the feature under version 145.0.3800.58 (February 14, 2026). They also list it earlier, under version 143.0.3650.66 (December 4, 2025), as a controlled feature rollout.

## Why it matters

Sideloading installs an extension from local files without publishing it to the Microsoft Edge Add-ons website, so it is a route by which code that has not been through the store can run in a browser profile. This change means Edge now revokes extensions it judges malicious on that route without an administrator acting. Microsoft describes the protection as acting on malicious sideloaded extensions, not on sideloading in general.

In practice, expect the occasional helpdesk call from a developer whose locally loaded extension disappears, with little for the helpdesk to go on, since Microsoft has not documented the signals or any user notice. Organisations that want sideloading closed, rather than filtered, still need the developer-mode and blocklist policies in the controls table.

## Risk assessment

**Data exposure**
- No new data access is described: Microsoft states only that Edge detects and revokes malicious sideloaded extensions.

**Security & identity**
- Microsoft describes the protection as acting on malicious sideloaded extensions, so sideloading itself remains available unless restricted. **Control the availability of developer mode on extensions page** (ExtensionDeveloperModeSettings) set to Disallow stops users turning on developer mode, the documented route for loading unpacked extensions.

**Autonomy & actions**
- Edge revokes the extension itself, with no administrator approval described. Microsoft Learn documents no policy to turn the protection off or to exempt an extension at the time of writing (December 2026).

**Change & support**
- A developer's in-house extension loaded unpacked could be revoked if Edge flags it; Microsoft has not described an appeal or allow mechanism, so plan for helpdesk questions from extension developers.

## Cost and licensing

Microsoft has not published licensing for this protection: the Edge release notes entry and the Microsoft Edge for Business overview name no licence and no charge for it. Microsoft documents no meter for it.

The indirect cost is admin and helpdesk time: deciding whether to restrict developer mode, and answering users whose sideloaded extension is revoked.

## Scope

- **Who:** users of Microsoft Edge who sideload extensions.
- **Version:** Edge Stable 145 per the roadmap item; the release notes also list it in Stable 143 as a controlled feature rollout.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Web, as the roadmap item lists it. The related ExtensionDeveloperModeSettings policy is supported on Windows and macOS from version 128, and not on Android or iOS.
- **Prerequisites:** none stated beyond the Edge version.

## Governance guidance

### Before rollout
- Confirm managed devices run Edge Stable 145 or later, the version the roadmap item names.
- Identify teams that build or test extensions by loading them unpacked, since they are the users who would see a revocation.
- Decide whether sideloading should be allowed at all on managed devices, and if not, plan to set **Control the availability of developer mode on extensions page** to Disallow.

### At rollout
- Set ExtensionDeveloperModeSettings to Disallow (1) through Group Policy or the registry for users who do not need developer mode.
- Brief the helpdesk that Edge can revoke a sideloaded extension it judges malicious, so a vanished locally loaded extension is expected behaviour.

### After rollout
- Ask extension developers to report any in-house extension that Edge revokes, so the helpdesk can raise it with Microsoft support.
- Add any extension ID you want removed everywhere to **Control which extensions cannot be installed** (ExtensionInstallBlocklist).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge's detection and revocation of malicious sideloaded extensions is on, or which extensions it exempts</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no policy for this protection at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can turn on developer mode on edge://extensions, the route for loading unpacked extensions</strong><br><small>User</small><br><small class="controls__note">Existing control, not specific to this feature. Windows and macOS, version 128 or later. Per profile; not applied to Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Extensions › Control the availability of developer mode on extensions page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ExtensionDeveloperModeSettings (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge, 1 = Disallow</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensiondevelopermodesettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which extensions users cannot install; '*' blocks all and all unpacked extensions</strong><br><small>User</small><br><small class="controls__note">Existing control. Installed extensions that are blocked are disabled. With '*', allowlisted extensions are allowed only if signed (packed).</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Extensions › Control which extensions cannot be installed <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry key SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallBlocklist, values 1, 2, 3 (REG_SZ) set to extension IDs or *</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The protection itself has no documented switch; the other rows are existing Edge extension policies that narrow the route it guards. They do not configure the protection.

ExtensionDeveloperModeSettings takes precedence: once it is set, DeveloperToolsAvailability no longer controls extensions developer mode. If it is not set, users can turn on developer mode unless DeveloperToolsAvailability is set to DeveloperToolsDisallowed (2). Both policies are per profile and do not apply to a profile signed in with a Microsoft account.

For visibility, [extensions monitoring](https://learn.microsoft.com/deployedge/microsoft-edge-extensions-monitoring) in the Microsoft Edge management service is an opt-in inventory of installed extensions; extensions data is currently only available for Windows devices.

## Open questions

- What signals does Edge use to judge a sideloaded extension malicious, and can a legitimate in-house extension be flagged? Watch the Edge release notes.
- What does the user see when an extension is revoked, and is the event reported to administrators, for example in the extensions monitoring page?
- Will Microsoft add a policy to exempt specific sideloaded extensions or to turn the protection off? Watch the Edge policy reference.
- Does the protection apply equally to work and personal profiles and on macOS?

<!-- rationale
risk: Low. The change removes malicious extensions rather than adding access; the exposure left is sideloading itself, which existing Edge extension policies can restrict.
cost: Low. The only cost the sources show is admin and helpdesk time; Microsoft has not published licensing specific to this protection.
impact: Low. Only users who sideload extensions, typically developers testing their own, would notice a revoked extension.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; What's changing; Why it matters; Risk assessment: Autonomy & actions / default: The protection is on by default and revokes extensions without administrator action. | Found: Searched: '"malicious sideloaded" "default"' and 'Edge "malicious sideloaded" revocation notification detection reporting default'; read Stable 143/145 entries and Edge policy reference. They describe detection, revocation and rollout but do not state the default or activation requirements. | Fix: Set defaultState to "unknown". Replace assertions that protection acts without administrator action or approval with: "Microsoft documents detection and revocation but has not explicitly stated the default state." Keep the narrower statement that the release notes name no activation step.
- [unsupported, major] Why it matters; Governance guidance: At rollout; rationale: risk / behaviour: Revocation makes a locally loaded extension disappear or removes it from the browser. | Found: Searched: 'Edge "malicious sideloaded" revocation notification detection reporting default'; opened the Stable release notes and sideloading guide. Microsoft says 'revoke', but does not state removal, disappearance or the resulting user experience. | Fix: Replace the disappearance prediction with "Plan for helpdesk questions if Edge revokes an in-house sideloaded extension." Replace the At rollout helpdesk bullet with "Brief the helpdesk that Edge can revoke malicious sideloaded extensions; Microsoft has not documented what users see." In the risk rationale, replace "removes malicious extensions" with "revokes malicious sideloaded extensions".
- [contradicted, blocker] Governance guidance: After rollout / applicability: Adding an extension ID to ExtensionInstallBlocklist removes that extension everywhere. | Found: Extensions already installed will be disabled if blocked, without a way for the user to enable them. Per Profile: Yes Applies to a profile that is signed in with a Microsoft account: No | Fix: Replace the final After rollout bullet with "Add an extension ID to Control which extensions cannot be installed (ExtensionInstallBlocklist) to block installation and disable installed copies in profiles covered by the policy; it does not apply to profiles signed in with a Microsoft account." | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist
-->
