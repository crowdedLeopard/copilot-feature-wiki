---
title: "Microsoft Teams: SlimCore-based VDI optimisation for Mac endpoints on Citrix and Azure Virtual Desktop/Windows 365"
slug: "microsoft-teams-new-slimcore-based-optimization-for-microsoft-teams-in-vdi-support-for-mac"
roadmapId: 502524
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Mac users of Citrix, Azure Virtual Desktop and Windows 365 can now run Teams media through the SlimCore engine on their own Mac. It is allowed by default; admins should check client versions, networking and the Teams VDI policy."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Teams service description says all supported subscription plans are eligible for the Teams desktop clients. No licence specific to this optimisation is published; organisational custom backgrounds in the new optimisation need a Teams Premium licence."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["teams","vdi","macos","azure-virtual-desktop","windows-365","gcc","gcc-high","dod"]
sources:
  - title: "New VDI solution for Teams"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2"
    kind: "learn"
  - title: "Troubleshooting the new optimization"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2-troubleshooting"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 502524"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502524"
    kind: "roadmap"
  - title: "Whether users in a Teams VDI policy can be optimised with the SlimCore-based optimisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    kind: "learn"
  - title: "Which users a Teams VDI policy applies to (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-new-vdi-solution-for-omnissa-on-mac","microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard","microsoft-teams-town-hall-media-optimization-for-vdi-attendees","teams-premium"]
controls:
  - governs: "Whether users in a Teams VDI policy can be optimised with the SlimCore-based optimisation"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -VDI2Optimization Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    note: "VDI2Optimization is Enabled by default at the Global org-wide level. Citrix Studio and other partner policy engines do not control the new mode."
  - governs: "Which users a Teams VDI policy applies to"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVdiPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps"
    note: "Also has -Group with -Rank and -Global parameter sets. Assigning $Null as PolicyName falls back to the default tenant policy."
  - governs: "Whether users who are not optimised can make calls and join meetings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -DisableCallsAndMeetings $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    note: "Applies to users on a non-optimised VDI environment, such as Mac users of Teams as a published app, who fall back to server-side rendering."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-08-05T22:47:32"
changes:
  - date: "2026-12-10"
    note: "New briefing: SlimCore-based Teams VDI optimisation on Mac for Citrix and Azure Virtual Desktop/Windows 365, now generally available, with the Teams VDI policy controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 85 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 80 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 81 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-22"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 78
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "2c3288ce12be1e47b50b228ff4dc6dd6"
---

## What's changing

Mac devices that connect to Citrix, Azure Virtual Desktop or Windows 365 desktops can now use the new Teams VDI optimisation, which runs a media engine called SlimCore on the user's Mac instead of rendering calls on the virtual machine. The [New VDI solution for Teams](https://learn.microsoft.com/microsoftteams/vdi-2) page says "Mac is now rolled out 100% to General Availability for AVD/W365 and Citrix environments."

On the Mac, a plugin loaded by the remote desktop client (Windows App or Citrix Workspace app) establishes the virtual channel and, in Microsoft's words, handles "automatic and silent media engine installation on the Mac device". The Teams VDI policy setting that allows the new optimisation is enabled by default at the Global org-wide level, and once minimum requirements are met Teams "will attempt to load in SlimCore optimized mode, by default". Learn lists features the WebRTC-based optimisation lacks, including 1080p video, Gallery View 3x3 and 7x7, Quality of Service and presenter mode.

For Azure Virtual Desktop and Windows 365, only the non-store Windows App for Mac (the Microsoft AutoUpdate, or MAU, version) bundles the plugin; users of the App Store version stay on the WebRTC-based optimisation. For Citrix, Citrix Workspace app 2508.10 for Mac prompts the user to install the plugin, version 2603 supports deployment through Citrix's Global App Config Service or Studio policy, and Learn says CWA 2609 will install it automatically.

The roadmap item is Launched, with a target of February CY2026, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, on Mac, in General Availability and Targeted Release.

## Why it matters

This moves call media for Mac VDI users off the virtual machine and onto the Mac. Learn describes the SlimCore process on the endpoint making the signalling and media connections to peers and Teams servers, so the Mac's network, firewall and DNS now decide call quality, while outgoing screen sharing from Mac is sent from the virtual machine. Expect sign-in prompts or failed calls where Conditional Access uses Continuous Access Evaluation with strict location enforcement, because Learn says requests are evaluated against the endpoint IP rather than the virtual machine's.

Because the policy allows the optimisation by default, Mac users who meet the version requirements are moved to it without an admin acting. Organisations that want a pilot first need a Teams VDI policy with the setting disabled, created and assigned in PowerShell.

## Risk assessment

**Data exposure**
- Learn says media flows as Secure Real-time Transport Protocol (SRTP) between the SlimCore process on the device and the peer, relay or conference server. Custom background images uploaded by users are copied to their OneDrive and downloaded by the engine on the Mac.

**Security & identity**
- A Microsoft media engine package is fetched from Microsoft's public content delivery network and installed on the Mac by the plugin, which Learn describes as transparent to users and administrators. Mac device management teams should expect it under the user's Library folder.
- With strict-location Continuous Access Evaluation, authentication is evaluated against the Mac's IP; Learn suggests relaxing strict location enforcement or adding endpoint or ISP ranges to trusted locations.

**Autonomy & actions**
- No change: the engine processes media only for calls and meetings the user starts or joins.

**Change & support**
- Learn lists features unsupported on Mac, including town hall optimisation as an attendee, sharing system audio, outgoing screen sharing in end-to-end encrypted meetings, Remote App or published apps and, for Azure Virtual Desktop and Windows 365, cross-cloud meetings and authenticated proxies.
- Citrix Studio and other partner policy engines do not control the new mode: Learn says the Teams VDI policy is "the only configuration point" for it.
- Mac outgoing screen sharing is sent from the virtual machine, so the virtual machine's network must allow endpoint IDs 11 and 12 from Microsoft 365 URLs and IP address ranges.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says "All supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps." The optimisation is part of the Teams desktop client in the virtual desktop; Microsoft publishes no separate licence for it.

**Premium features.** The feature list on [New VDI solution for Teams](https://learn.microsoft.com/microsoftteams/vdi-2) marks organisational custom backgrounds as needing a Teams Premium licence.

**Meter.** Microsoft publishes no meter or charge for this optimisation.

**Indirect costs.** Admin time to move Mac users to the non-store Windows App or a current Citrix Workspace app and plugin, to open endpoint firewall and DNS paths for Teams media, and to create a Teams VDI policy for a staged rollout.

## Scope

- **Users:** people who run Teams in a Citrix, Azure Virtual Desktop or Windows 365 desktop from a Mac. Learn says Mac is not supported for the new optimisation on Omnissa or Amazon (see [/features/microsoft-teams-new-vdi-solution-for-omnissa-on-mac/](/features/microsoft-teams-new-vdi-solution-for-omnissa-on-mac/)).
- **Minimum versions (Learn):** Teams 26072.521.4595.7966 or higher for Mac endpoints; Windows App for MAC 11.3.4, non-App Store version; Citrix Workspace app for MAC 2508.10 with MsTeamsPluginCitrix 2025.49.x.x; macOS 14, 15 or 26 (requires CWA 2511).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Configuration:** the Teams VDI policy, managed with the MicrosoftTeams PowerShell module.
- **Out of scope:** Teams published as a Remote App or Citrix published app; Learn says Mac endpoints are not supported there and users fall back to server-side rendering.

## Governance guidance

### Before rollout
- Create a Teams VDI policy with VDI2Optimization set to Disabled and assign it to Mac VDI users who should stay on the current optimisation until tested.
- Ask network teams to allow the Mac endpoints UDP and TCP access to Microsoft 365 endpoint IDs 11, 12, 47, 127 and 184, and the virtual machines access to IDs 11 and 12 for screen sharing.

### At rollout
- Move Azure Virtual Desktop and Windows 365 Mac users from the App Store Windows App to the non-store MAU version, which bundles the plugin.
- Deploy the Citrix plugin for Mac (from aka.ms/macplugin or through Citrix Workspace app policy or a tool such as JAMF) where Citrix Workspace app is older than 2609.
- Tell Mac users which features are unsupported on Mac, such as sharing system audio, before they meet them in calls.

### After rollout
- Check the VDI Status Indicator or Settings > About on pilot Macs for SlimCore media optimisation.
- Watch the VDI optimisation failure errors in Teams client health and the VDI 2.0 Optimized category in Call Quality Dashboard reports.
- Assign the pilot policy back to $Null with Grant-CsTeamsVdiPolicy once tested, so users fall back to the default policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users in a Teams VDI policy can be optimised with the SlimCore-based optimisation</strong><br><small>User</small><br><small class="controls__note">VDI2Optimization is Enabled by default at the Global org-wide level. Citrix Studio and other partner policy engines do not control the new mode.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -VDI2Optimization Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users a Teams VDI policy applies to</strong><br><small>User</small><br><small class="controls__note">Also has -Group with -Rank and -Global parameter sets. Assigning $Null as PolicyName falls back to the default tenant policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVdiPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users who are not optimised can make calls and join meetings</strong><br><small>User</small><br><small class="controls__note">Applies to users on a non-optimised VDI environment, such as Mac users of Teams as a published app, who fall back to server-side rendering.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -DisableCallsAndMeetings $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Teams VDI policy is the switch for this optimisation, and Learn documents it only through PowerShell. Without an assigned policy, users get the org-wide default, in which VDI2Optimization is Enabled. Grant-CsTeamsVdiPolicy can also assign by group (-Group with -Rank) or tenant-wide (-Global). On Mac, delivery also depends on the client: users of the App Store Windows App get no plugin and stay on WebRTC-based optimisation, and a leftover DisableVdi2 client setting from Windows App versions older than 11.2.3 blocks the optimisation until removed, as the [New VDI solution for Teams](https://learn.microsoft.com/microsoftteams/vdi-2) page describes. VDI optimisation failures are reported in [Teams client health](https://learn.microsoft.com/microsoftteams/vdi-2-troubleshooting) in the Teams admin center.

## Open questions

- Will the Teams VDI policy, including VDI2Optimization, be added to the Teams admin center? Watch the Teams VDI policy section of the New VDI solution for Teams page.
- When will cross-cloud meetings and authenticated proxies be supported for Mac on Azure Virtual Desktop and Windows 365? Watch the Unsupported Features in Mac list.
- When will town hall optimisation as an attendee reach Mac endpoints? Watch Message center and the Learn page.
- Will Microsoft document a way for Mac admins to control the SlimCore package download, as it does for locked-down Windows thin clients?

<!-- rationale
risk: Medium. A media engine is installed silently on users' Macs and call traffic moves from the virtual machine to the Mac's own network, with the Teams VDI policy (PowerShell only) as the switch.
cost: Low. The Teams service description makes all supported plans eligible for the desktop clients and no meter is published for this optimisation; the cost is admin time on clients, plugins and firewall rules.
impact: Medium. Users who open Teams in a Citrix, Azure Virtual Desktop or Windows 365 desktop from a Mac notice a different media stack, new features and some unsupported ones.
-->

<!-- verifier-findings (2026-12-22, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: There is no autonomy change: the engine processes media only for calls and meetings the user starts or joins. | Found: Searched: Teams SlimCore only calls Silent Testing. Read vdi-2 networking, Mac, installation and profile sections and Teams Silent Testing excerpts; no exclusive user-action limit stated. | Fix: Remove 'No change: the engine processes media only for calls and meetings the user starts or joins.' The documentation checked does not establish this exclusive limit.
- [contradicted, blocker] Scope: Users / availability: Learn says Mac is not supported for the new optimisation on Omnissa. | Found: Mac is now rolled out 100% to General Availability for AVD/W365 and Citrix environments, and public preview for Omnissa. ... For Omnissa customers, Horizon Client 2609.1 bundles the Teams Plugin and can optimize users in Public Preview ring. | Fix: Replace 'Learn says Mac is not supported for the new optimisation on Omnissa or Amazon' with 'The Mac-specific section of Learn now documents Omnissa support in public preview with Horizon Client 2609.1, although its feature-list introduction still says Mac is supported only on AVD/W365 and Citrix; Amazon Mac is not listed as supported.' Keep the existing Omnissa briefing link. | Source: https://learn.microsoft.com/microsoftteams/vdi-2
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: After rollout / admin-path: Settings > About on pilot Macs can be used to check Teams media optimisation. | Found: Also, users can select the ellipsis (three dots ...) on the top bar, then selecting Settings > About. The Teams and client versions are listed there. | Fix: Replace 'Settings > About on pilot Macs' with 'the Teams top-bar ellipsis (...) > Settings > About on pilot Macs', following https://learn.microsoft.com/microsoftteams/vdi-2#verifying-that-the-endpoint-is-optimized. | Source: https://learn.microsoft.com/microsoftteams/vdi-2
- [contradicted, minor] Governance guidance; Governance controls / consistency: Every control the governance checklist asks readers to set or check appears in the controls table. | Found: Checklist: 'allow the Mac endpoints UDP and TCP access'; 'Check the VDI Status Indicator'; 'Watch the VDI optimisation failure errors ... and ... Call Quality Dashboard reports.' The table contains only VDI policy settings and assignment. | Fix: The Before rollout firewall allow-list step and the After rollout optimisation-status, Teams client health and Call Quality Dashboard monitoring steps have no matching controls-table rows. This finding does not request additional rows.
-->
