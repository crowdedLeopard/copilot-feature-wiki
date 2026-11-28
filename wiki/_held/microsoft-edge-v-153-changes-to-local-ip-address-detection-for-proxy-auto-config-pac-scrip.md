---
title: "Microsoft Edge: new default probe addresses for PAC script local IP detection, with two override policies"
slug: "microsoft-edge-v-153-changes-to-local-ip-address-detection-for-proxy-auto-config-pac-scrip"
roadmapId: 568787
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "From version 153, Edge uses Chromium's default destinations to pick the local address it gives PAC scripts. Admins whose PAC scripts branch on myIpAddress() should check routes and can set two new policies."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "unknown"
  notes: "The policy pages and the version 153 release notes name no licence, plan or charge for this change or for the two policies. Not yet published."
audiences: ["m365-admin","security","service-owner"]
tags: ["microsoft-edge","proxy-auto-config","group-policy","admin-controls","macos"]
sources:
  - title: "Microsoft 365 Roadmap 568787"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568787"
    kind: "roadmap"
  - title: "PacMyIpAddressIPv4ProbeAddress"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress"
    kind: "learn"
  - title: "PacMyIpAddressIPv6ProbeAddress"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv6probeaddress"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
videos: []
related: ["group-policy"]
controls:
  - governs: "IPv4 destination Edge uses to choose the local address reported to PAC scripts"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Proxy server > Set the IPv4 route-probe address for PAC scripts"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress"
    api:
      kind: "other"
      call: "Registry value PacMyIpAddressIPv4ProbeAddress (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress"
    note: "Windows and macOS, version 153 or later. Mandatory only, machine-wide, restart required. Built-in PAC resolver only."
  - governs: "IPv6 destination Edge uses to choose the local address reported to PAC scripts"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Proxy server > Set the IPv6 route-probe address for PAC scripts"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv6probeaddress"
    api:
      kind: "other"
      call: "Registry value PacMyIpAddressIPv6ProbeAddress (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv6probeaddress"
    note: "Windows and macOS, version 153 or later. Mandatory only, machine-wide, restart required. Built-in PAC resolver only."
confidence: "high"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-11-28"
    note: "New briefing: version 153 PAC probe destinations, the routing risk Microsoft describes, and the two new override policies."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 70 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 64
  unconfirmed: 6
  contradicted: 0
  attempts: 1
  hash: "8999409357ccc1816fddafe90f0c2d2e"
---

## What's changing

Microsoft Edge has changed the destination addresses it uses to work out which local network address to report to proxy auto-config (PAC) scripts, and has added two policies to override them.

PAC scripts can ask the browser for the device's address through the `myIpAddress()` and `myIpAddressEx()` functions. The Edge release notes explain that, to answer, Edge connects a UDP socket to a fixed destination address and reports the source address the operating system selects for that route. From version 153, Edge uses Chromium's default destinations instead of Edge-specific ones: IPv4 changes from `20.76.201.171` to `8.8.8.8`, and IPv6 changes from `2603:1020:201:10::10f` to `2001:4860:4860::8888`, the Google Public DNS addresses. The release notes say Edge sends no packets to these addresses and that no firewall change is needed.

The new policies **PacMyIpAddressIPv4ProbeAddress** and **PacMyIpAddressIPv6ProbeAddress** set those destinations. Left unconfigured, Edge uses its built-in defaults, which the policy pages say can change between versions. The policies apply only when Edge evaluates PAC scripts with its built-in proxy resolver, not when a native or system resolver is used.

The roadmap item is Launched, General Availability, with a target of September CY2026, for Worldwide (Standard Multi-Tenant) and the Web platform. The change shipped in Stable version 153.0.4234.32 on September 10, 2026, after Beta version 153.0.4234.6 on August 27, 2026.

## Why it matters

This is a silent change to network behaviour that is already in Stable. Edge sends nothing to the new addresses, but the route the operating system picks for them decides which interface's address a PAC script sees. Where a PAC script chooses a proxy, or goes direct, based on `myIpAddress()`, a host route, policy-based route or null route covering `8.8.8.8` or `2001:4860:4860::8888` can now steer that decision to a different network than before.

If nobody acts, devices on version 153 or later use the new Chromium defaults. In most tenants nothing visible happens. Where it does, the symptoms are web traffic bypassing or wrongly hitting a proxy on VPN-connected devices, which reaches the help desk as intermittent site access problems rather than as a browser change.

## Risk assessment

**Data exposure**
- A PAC script that receives an address from an unintended network may send traffic direct instead of through an inspecting proxy, or the reverse. The two probe-address policies let administrators pin the lookup to a destination that routes over the intended network.

**Security & identity**
- No change to identity or sign-in. The release notes state Edge sends no packets to the probe addresses, so the new Google Public DNS destinations are routing sentinels, not traffic to Google.

**Autonomy & actions**
- No change: the feature takes no actions and reads no new data.

**Change & support**
- Microsoft's release notes say a route covering the destination on a device with more than one active connection, such as VPN and Wi-Fi together, can cause a PAC script to receive an address from an unintended network, and that a route leaving the destination unreachable makes Edge fall back to its other address-detection methods.
- The built-in defaults can change between versions, so a tenant that depends on a particular routing outcome is exposed to future changes unless it sets the policies.
- Policy changes take effect only after a browser restart.

## Cost and licensing

No licence is named for this change. The two policy pages and the version 153 Stable and Beta release notes describe the behaviour and the policies without naming a licence, plan or charge; licensing specific to this change is not yet published.

There is no meter. The indirect cost is admin and network team time: checking routing tables and VPN split-tunnel configuration for the old and new destinations, reviewing PAC scripts that call `myIpAddress()` or `myIpAddressEx()`, and deploying the policies where needed.

## Scope

- **Users:** everyone running Edge version 153 or later where Edge evaluates PAC scripts with its built-in proxy resolver.
- **Platforms:** the roadmap lists Web. Both policies support Windows and macOS from version 153 and are not supported on Android or iOS.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant).
- **Policy type:** both policies can be mandatory only (not recommended), are not per profile, do not refresh dynamically, and apply to a profile signed in with a Microsoft account.
- **Out of scope:** devices where a native or system resolver evaluates the PAC script.

## Governance guidance

### Before rollout
- Ask the network team which PAC scripts in use call `myIpAddress()` or `myIpAddressEx()` and what decisions depend on the result.
- Check VPN client and device routing for host routes, policy-based routes or null routes covering `20.76.201.171`, `8.8.8.8`, `2603:1020:201:10::10f` and `2001:4860:4860::8888`, as Microsoft's release notes advise.
- Decide whether to pin the lookup with an address that routes over the intended network, using a valid IPv4 or IPv6 literal (private addresses are supported).

### At rollout
- Set **Set the IPv4 route-probe address for PAC scripts** and **Set the IPv6 route-probe address for PAC scripts** through Group Policy or the registry on Windows, or the matching preference keys on macOS, where a fixed destination is needed.
- Tell help desk staff that proxy behaviour on VPN-connected devices can depend on these settings and that policy changes need a browser restart.

### After rollout
- Confirm on a sample of VPN-connected devices that PAC scripts see the intended interface address after the policies apply.
- Recheck routing outcomes after major Edge updates if the policies are left unconfigured, because the built-in destinations can change between versions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>IPv4 destination Edge uses to choose the local address reported to PAC scripts</strong><br><small class="controls__note">Windows and macOS, version 153 or later. Mandatory only, machine-wide, restart required. Built-in PAC resolver only.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Proxy server › Set the IPv4 route-probe address for PAC scripts <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PacMyIpAddressIPv4ProbeAddress (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>IPv6 destination Edge uses to choose the local address reported to PAC scripts</strong><br><small class="controls__note">Windows and macOS, version 153 or later. Mandatory only, machine-wide, restart required. Built-in PAC resolver only.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Proxy server › Set the IPv6 route-probe address for PAC scripts <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv6probeaddress" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PacMyIpAddressIPv6ProbeAddress (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv6probeaddress" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both policies are mandatory-only, machine-wide (not per profile) and need a browser restart. They have no effect when a native or system resolver evaluates the PAC script. The IPv4 policy rejects host names, IPv6, loopback, link-local and multicast addresses, addresses in 0.0.0.0/8 and 240.0.0.0/4, and the limited broadcast address; the IPv6 policy rejects host names, IPv4, loopback, link-local, multicast, IPv4-mapped and unspecified addresses. An empty string means the built-in default. On macOS each policy is set through a preference key with the same name.

## Open questions

- Which of your devices evaluate PAC scripts with Edge's built-in resolver rather than a system resolver, and so fall under this change?
- Will Microsoft announce future changes to the built-in probe destinations in the Edge release notes, given the policy pages say they can change between versions?
- Does your VPN client add routes for `8.8.8.8` or `2001:4860:4860::8888` that would change which interface PAC scripts see?

<!-- rationale
risk: Medium. On devices with more than one active connection, such as VPN and Wi-Fi, a route covering the new destination can give a PAC script an address from an unintended network, so traffic may take the wrong proxy path.
cost: Low. The only cost the sources show is admin time to review routes and PAC scripts and, where needed, set the two policies. No licence or charge is published for this change.
impact: Medium. The change is on by default from version 153, but only users whose PAC scripts use myIpAddress() or myIpAddressEx() on devices with competing routes would notice different proxy behaviour.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The change makes no change to identity or sign-in. | Found: Searched: 'Microsoft Edge PAC myIpAddress probe changes identity sign-in actions new data'; read both policy pages, Stable and Beta 153 notes, and the User data and privacy in Microsoft Edge sign-in excerpt. None states this assurance for the change. | Fix: Remove 'No change to identity or sign-in.' Keep the following documented statement that Edge sends no packets to the probe addresses.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no actions. | Found: Searched: 'Microsoft Edge PAC myIpAddress probe changes identity sign-in actions new data'; read both policy pages and Stable and Beta 153 notes. They describe a UDP route lookup, not an assurance that the feature takes no actions. | Fix: Replace the Autonomy & actions bullet with 'The route probe sends no application data.', as stated at https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature reads no new data. | Found: Searched: 'Microsoft Edge PAC myIpAddress probe changes identity sign-in actions new data'; read both policy pages and Stable and Beta 153 notes. 'The route probe sends no application data' does not establish that no new data is read. | Fix: Replace the Autonomy & actions bullet with 'The route probe sends no application data.', as stated at https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress.
- [unsupported, blocker] Cost and licensing / cost: There is no meter. | Found: Searched: 'PacMyIpAddressIPv4ProbeAddress PacMyIpAddressIPv6ProbeAddress pricing license consumption meter'; read both policy pages, 153 Stable/Beta notes and Microsoft Edge for Business. None states that there is no meter. | Fix: Replace 'There is no meter.' with 'Microsoft documents no meter for this change at the time of writing (November 2026).'
- [unsupported, blocker] controls[0].note; controls[1].note; Governance controls / applicability: Both policies are machine-wide. | Found: Searched: 'Microsoft Edge policies Per Profile No machine wide user level policies HKCU HKLM'; '"PacMyIpAddressIPv4ProbeAddress" "machine"'; read both policy pages and Edge policy overview excerpts. They state 'Per Profile: No', not machine-wide enforcement. | Fix: Replace 'machine-wide' with 'not per profile' in both control notes and the rendered table. Change the opening Governance controls sentence to 'Both policies are mandatory-only, not per profile and need a browser restart.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: A PAC script determines whether a URL request uses a proxy or connects directly. | Found: This can be either a proxy server, or the target host. [...] PAC script - proxy resolution is defined using a JavaScript program, that is invoked whenever fetching a URL to get the list of proxy server identifiers to use. | Fix: Add 'Proxy Support in Microsoft Edge' at https://learn.microsoft.com/deployedge/configure-microsoft-edge-proxy-support to sources for the PAC proxy-versus-direct premise. | Source: https://learn.microsoft.com/deployedge/configure-microsoft-edge-proxy-support
- [unsupported, minor] rationale: impact / behaviour: Only users whose PAC scripts use the IP helper functions on devices with competing routes would notice different proxy behaviour. | Found: Searched: 'Microsoft Edge proxy auto config PAC script DIRECT proxy myIpAddress routing'; read Stable/Beta 153 notes and both policies. They describe unintended-interface and unreachable-destination cases, but do not limit all effects to devices with competing routes. | Fix: Replace the impact rationale with 'Medium. The change is on by default from version 153, but users whose PAC scripts depend on local IP detection may notice different proxy behaviour when routing changes the address returned.'
-->
