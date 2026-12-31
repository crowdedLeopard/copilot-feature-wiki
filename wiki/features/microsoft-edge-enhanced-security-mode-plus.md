---
title: "Microsoft Edge: Lockdown Mode adds admin-set restrictions on top of Enhanced Security Mode"
slug: "microsoft-edge-enhanced-security-mode-plus"
roadmapId: 566871
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Microsoft plans Lockdown Mode, optional admin-configured Edge restrictions on network protocols, hardware-access web APIs, WebGL and external protocol launches. Targeted February CY2027; no policy is documented yet."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for Lockdown Mode. Microsoft Learn's Enhanced Security Mode page names no licence at the time of writing (December 2026), and the roadmap record lists none."
audiences: ["m365-admin","security"]
tags: ["microsoft-edge","enhanced-security-mode","group-policy","policy","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 566871"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566871"
    kind: "roadmap"
  - title: "Browse more safely with Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-security-browse-safer"
    kind: "learn"
  - title: "EnhanceSecurityMode"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/enhancesecuritymode"
    kind: "learn"
  - title: "Disable3DAPIs"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/disable3dapis"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
videos: []
related: ["group-policy"]
controls:
  - governs: "Lockdown Mode preset or custom modes"
    scope: "other"
    ui: null
    api: null
    note: "The roadmap describes admin-configurable preset and custom modes; the Edge policy reference lists no Lockdown Mode policy at the time of writing (December 2026)."
  - governs: "Whether Enhanced Security Mode is on, and in which mode"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enhance the security state in Microsoft Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/enhancesecuritymode"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value EnhanceSecurityMode (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/enhancesecuritymode"
    note: "Existing ESM policy: 0 = StandardMode (enhanced mode off), 1 = BalancedMode, 2 = StrictMode. The roadmap says Lockdown Mode builds on ESM. Per profile."
  - governs: "WebGL access for web pages (existing alternative to a Lockdown Mode WebGL restriction)"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Disable support for 3D graphics APIs"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/disable3dapis"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value Disable3DAPIs (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/disable3dapis"
    note: "Existing policy, not a Lockdown Mode setting. Covers WebGL and the Pepper 3D API only. Per profile; does not apply to a profile signed in with a Microsoft account."
confidence: "medium"
created: "2026-11-21"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-11-21"
    note: "New briefing: Plus is known only from the roadmap; the existing ESM and WebGL policies are listed as today's controls."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 63 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after the independent check: the unconfigured-Plus bullet now says Microsoft has not stated the behaviour, and the three controls rows carry scope Other, with the per-profile notes from Learn."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-08"
    note: "Roadmap item is now titled Lockdown Mode and its target moved to February CY2027; the page now uses that name and says the roadmap does not state whether ESM must be on."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 65
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "b2ae1e37d8affb6a8d66383d129ae1f9"
---

## What's changing

Lockdown Mode is a planned set of extra browser restrictions for Microsoft Edge. The roadmap item says it adds optional, admin-configurable protections on top of Enhanced Security Mode (ESM) to further reduce the browser's attack surface. Admins can configure preset or custom modes to restrict selected network protocols and compression behaviour, hardware-access web APIs, WebGL and external protocol launches when Lockdown Mode is enabled. The roadmap does not name the protocols or APIs, or say what each preset contains.

Microsoft Learn does not describe Lockdown Mode yet, so what is said here about its behaviour is the roadmap's description. Learn does document ESM itself: it disables just-in-time (JIT) JavaScript compilation and enables additional operating system protections. Learn's ESM page describes a user setting, **Enhance your security on the web**, with Off (default), Balanced and Strict choices, and notes that some users might see ESM turned on by default because of ongoing development and testing.

The roadmap lists the item as In development, with a target of February CY2027, release phase General Availability, for Worldwide (Standard Multi-Tenant) on the Web platform. These dates are Microsoft's targets, not commitments.

## Why it matters

Lockdown Mode, as the roadmap describes it, would let administrators remove more of the browser's capabilities than ESM's JIT restriction does. Blocking WebGL, hardware-access web APIs or external protocol launches is the kind of change that alters how line-of-business sites behave (3D viewers, device-connected web apps, links that open desktop apps), so expect compatibility testing to be the main work once the settings are documented.

Microsoft has not stated what happens on arrival, and no source says existing ESM settings change. The roadmap calls the protections optional, so there is nothing to configure before the policy appears, but a security team that already runs ESM in Strict mode for high-risk users should plan a pilot.

## Risk assessment

**Data exposure**

- No change documented: the roadmap description covers restrictions on browser capabilities and names no new data that Edge reads or sends.

**Security & identity**

- The roadmap says Lockdown Mode sits on top of ESM, but does not say whether ESM must be on for it to apply. Today, an EnhanceSecurityMode policy left at StandardMode turns the enhanced mode off, so record where ESM is set before planning Lockdown Mode.
- Microsoft has not stated what happens if Lockdown Mode is left unconfigured. This assessment assumes today's behaviour continues.

**Autonomy & actions**

- No change: the roadmap description involves no agent or automated action.

**Change & support**

- Restricting WebGL, hardware-access web APIs, network protocols or external protocol launches can break sites that depend on them. Learn already warns that Strict ESM means users "may report some challenges accomplishing their usual tasks".
- The presets' contents and the policy names are not published, so help-desk guidance and scripted deployment cannot be prepared yet.

## Cost and licensing

Not yet published: Microsoft has published no licence, price or meter for Lockdown Mode at the time of writing (December 2026). Learn's Enhanced Security Mode page (Browse more safely with Microsoft Edge) names no licence, and the roadmap record lists none.

The cost the sources show is indirect: admin time to choose a preset or custom mode, test business sites and brief the help desk.

## Scope

The roadmap item lists Worldwide (Standard Multi-Tenant) as the cloud and Web as the platform, with release phase General Availability. No other cloud is listed on the item.

The roadmap describes Lockdown Mode as protections on top of ESM. Learn lists the existing EnhanceSecurityMode policy for Windows and macOS from version 98 and marks Android and iOS as not supported; whether Lockdown Mode has the same platform limits, which Edge version introduces it and which role configures it are not stated.

## Governance guidance

### Before rollout

- Record where the EnhanceSecurityMode policy is set today and to which value, because the roadmap describes Lockdown Mode as building on ESM.
- List the business sites that use WebGL, hardware-access web APIs or external protocol launches, so they can be tested as soon as Lockdown Mode settings are documented.
- Watch the Microsoft Edge policy reference and the roadmap item for the Lockdown Mode policy; none is documented at the time of writing (December 2026).

### At rollout

- Pilot with a small group that already runs ESM, using a preset before building a custom mode.
- Use the existing Disable3DAPIs policy only if WebGL must be blocked now; it is a separate policy and not a Lockdown Mode setting.

### After rollout

- Review help-desk reports of broken sites against the pilot's test list before widening the group.
- Check whether users in scope still reach line-of-business apps that launch desktop applications through external protocols.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Lockdown Mode preset or custom modes</strong><br><small class="controls__note">The roadmap describes admin-configurable preset and custom modes; the Edge policy reference lists no Lockdown Mode policy at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Enhanced Security Mode is on, and in which mode</strong><br><small class="controls__note">Existing ESM policy: 0 = StandardMode (enhanced mode off), 1 = BalancedMode, 2 = StrictMode. The roadmap says Lockdown Mode builds on ESM. Per profile.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enhance the security state in Microsoft Edge <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/enhancesecuritymode" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value EnhanceSecurityMode (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/enhancesecuritymode" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>WebGL access for web pages (existing alternative to a Lockdown Mode WebGL restriction)</strong><br><small class="controls__note">Existing policy, not a Lockdown Mode setting. Covers WebGL and the Pepper 3D API only. Per profile; does not apply to a profile signed in with a Microsoft account.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Disable support for 3D graphics APIs <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/disable3dapis" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value Disable3DAPIs (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/disable3dapis" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn's Edge policy reference lists no Lockdown Mode policy at the time of writing (December 2026), so the first row is empty. The EnhanceSecurityMode policy is the existing ESM control that the roadmap says Lockdown Mode builds on; its Learn page does not mention Lockdown Mode. Disable3DAPIs is an existing, separate policy listed as today's alternative for WebGL only: it covers WebGL and the Pepper 3D API, not network protocols, hardware-access web APIs or external protocol launches. Both existing policies are per profile; Disable3DAPIs does not apply to a profile signed in with a Microsoft account.

## Open questions

- Which Edge policy configures the Lockdown Mode preset and custom modes, and in which Edge version will it appear in the Edge policy reference?
- Which network protocols, compression behaviours and hardware-access web APIs does each preset restrict?
- Does Lockdown Mode require ESM to be on, does it apply under both Balanced and Strict, and do ESM's site exception lists apply to it?
- Will Lockdown Mode need a licence, which platforms will support it, and what is its default state? Watch the Edge policy reference, the Edge release notes and Message center.

<!-- rationale
risk: Low. The roadmap describes the protections as optional and admin-configurable, and no source says existing browser behaviour changes on arrival, so the exposure left at default is today's behaviour.
cost: Low. The only cost the sources show is admin time to test sites and brief the help desk; a licence for Lockdown Mode is not yet published.
impact: Low. Admins configure it, so users notice only where an admin turns on restrictions on WebGL, hardware-access web APIs, network protocols or external protocol launches.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / default: Users notice Lockdown Mode restrictions only where an administrator turns them on. | Found: Searched: "Edge" "Lockdown" "default"; "Microsoft Edge" "Lockdown Mode" "enabled" "administrator". Read roadmap, ESM article and EnhanceSecurityMode; searched Edge policy index. Optional and admin-configurable do not establish an admin-activation default. | Fix: Replace the impact rationale with: "Low. The roadmap describes admin-configurable protections; Microsoft has not stated what happens on arrival." Keep defaultState as unknown.
-->
