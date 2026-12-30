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
  - title: "Microsoft Edge Proxy Support"
    url: "https://learn.microsoft.com/deployedge/configure-microsoft-edge-proxy-support"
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
    note: "Windows and macOS, version 153 or later. Mandatory only, not per profile, restart required. Built-in PAC resolver only."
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
    note: "Windows and macOS, version 153 or later. Mandatory only, not per profile, restart required. Built-in PAC resolver only."
confidence: "high"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-11-28"
    note: "New briefing: version 153 PAC probe destinations, the routing risk Microsoft describes, and the two new override policies."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 70 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected after the independent check: removed unsupported identity and no-actions statements, reworded the meter statement, described both policies as not per profile, and narrowed the impact rationale."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 92 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 92
  confirmed: 91
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "e0ab5f8d03dac712ba2b91ee4b665d3a"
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
- The release notes state Edge sends no packets to the probe addresses, so the new Google Public DNS destinations are routing sentinels, not traffic to Google.

**Autonomy & actions**
- The route probe sends no application data.

**Change & support**
- Microsoft's release notes say a route covering the destination on a device with more than one active connection, such as VPN and Wi-Fi together, can cause a PAC script to receive an address from an unintended network, and that a route leaving the destination unreachable makes Edge fall back to its other address-detection methods.
- The built-in defaults can change between versions, so a tenant that depends on a particular routing outcome is exposed to future changes unless it sets the policies.
- Policy changes take effect only after a browser restart.

## Cost and licensing

No licence is named for this change. The two policy pages and the version 153 Stable and Beta release notes describe the behaviour and the policies without naming a licence, plan or charge; licensing specific to this change is not yet published.

Microsoft documents no meter for this change at the time of writing (November 2026). The indirect cost is admin and network team time: checking routing tables and VPN split-tunnel configuration for the old and new destinations, reviewing PAC scripts that call `myIpAddress()` or `myIpAddressEx()`, and deploying the policies where needed.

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
<tr><td data-label="Control"><strong>IPv4 destination Edge uses to choose the local address reported to PAC scripts</strong><br><small class="controls__note">Windows and macOS, version 153 or later. Mandatory only, not per profile, restart required. Built-in PAC resolver only.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Proxy server › Set the IPv4 route-probe address for PAC scripts <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PacMyIpAddressIPv4ProbeAddress (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv4probeaddress" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>IPv6 destination Edge uses to choose the local address reported to PAC scripts</strong><br><small class="controls__note">Windows and macOS, version 153 or later. Mandatory only, not per profile, restart required. Built-in PAC resolver only.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Proxy server › Set the IPv6 route-probe address for PAC scripts <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv6probeaddress" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PacMyIpAddressIPv6ProbeAddress (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/pacmyipaddressipv6probeaddress" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both policies are mandatory-only, not per profile and need a browser restart. They have no effect when a native or system resolver evaluates the PAC script. The IPv4 policy rejects host names, IPv6, loopback, link-local and multicast addresses, addresses in 0.0.0.0/8 and 240.0.0.0/4, and the limited broadcast address; the IPv6 policy rejects host names, IPv4, loopback, link-local, multicast, IPv4-mapped and unspecified addresses. An empty string means the built-in default. On macOS each policy is set through a preference key with the same name.

## Open questions

- Which of your devices evaluate PAC scripts with Edge's built-in resolver rather than a system resolver, and so fall under this change?
- Will Microsoft announce future changes to the built-in probe destinations in the Edge release notes, given the policy pages say they can change between versions?
- Does your VPN client add routes for `8.8.8.8` or `2001:4860:4860::8888` that would change which interface PAC scripts see?

<!-- rationale
risk: Medium. On devices with more than one active connection, such as VPN and Wi-Fi, a route covering the new destination can give a PAC script an address from an unintended network, so traffic may take the wrong proxy path.
cost: Low. The only cost the sources show is admin time to review routes and PAC scripts and, where needed, set the two policies. No licence or charge is published for this change.
impact: Medium. The change is on by default from version 153, but users whose PAC scripts depend on local IP detection may notice different proxy behaviour when routing changes the address returned.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The medium impact rating fits the assessment scale for this change to default behaviour. | Found: Page: impact: "medium"; rationale: "The change is on by default from version 153". Assessment scale: "high: most users, or a change to default behaviour." | Fix: Set impact to "high". Replace the impact rationale with: "High. The change alters default behaviour from version 153; users whose PAC scripts depend on local IP detection may notice different proxy behaviour when routing changes the address returned."
-->
