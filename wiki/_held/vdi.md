---
kind: "concept"
title: "Virtual desktop infrastructure (VDI): how Teams media optimisation works in a virtual desktop, and who controls it"
slug: "vdi"
summary: "In a virtual desktop, Teams can offload calls and meetings to the user's own device instead of rendering them on the virtual machine. Administrators use the Teams VDI policy to decide who gets the SlimCore-based optimisation and what unoptimised users may do."
created: "2026-12-10"
updated: "2026-12-10"
version: 1
tags: ["vdi","azure-virtual-desktop","meeting-policy","ecdn","conditional-access","powershell","monitoring","macos"]
covers: []
sources:
  - title: "New VDI solution for Teams"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2"
    kind: "learn"
  - title: "Set-CsTeamsVdiPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    kind: "learn"
  - title: "Grant-CsTeamsVdiPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps"
    kind: "learn"
  - title: "Best practice configurations dashboard for Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/best-practice-dashboard"
    kind: "learn"
  - title: "Install Teams for Virtualized Desktop Infrastructure (VDI)"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-vdi-requirements-deploy"
    kind: "learn"
related: ["microsoft-teams-new-slimcore-based-optimization-for-microsoft-teams-in-vdi-support-for-mac","microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard","microsoft-teams-town-hall-media-optimization-for-vdi-attendees","meeting-policy","teams-premium","endpoint-privilege-management"]
controls:
  - governs: "Whether users can be optimised with the SlimCore-based (VDI 2.0) optimisation"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -VDI2Optimization Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    note: "Enabled by default. Microsoft calls this the only configuration point for the new mode; VDI vendor policies do not control it."
  - governs: "Which users, groups or tenant a Teams VDI policy applies to"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVdiPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps"
    note: "The cmdlet also accepts -Group with -Rank, or -Global."
  - governs: "Whether unoptimised users can make calls, join meetings and screen share from chat"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -DisableCallsAndMeetings $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    note: "Default False. Applies only to users on a non-optimised VDI environment."
  - governs: "Whether unoptimised users can hold person-to-person audio and video calls"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -DisableAudioVideoInCallsAndMeetings $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    note: "Default False. Users can still join a meeting, share a screen and move audio to a phone."
  - governs: "Viewing and exporting locations and users on unoptimised VDI connections"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Best practice configurations > Optimize for virtual desktop environment"
      docs: "https://learn.microsoft.com/microsoftteams/best-practice-dashboard"
    api: null
    note: "User-list export needs one of the listed Teams or Global roles; not supported for administrative-unit-scoped admins."
confidence: "medium"
dependents: 8
changes:
  - date: "2026-12-10"
    note: "New page explaining Teams media optimisation in virtual desktops, the Teams VDI policy and the unoptimised VDI dashboard."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 67
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "02d74a8bc0b6d28257c46a142b2cfe39"
---

## What it is

Virtual desktop infrastructure (VDI) means the user's Windows desktop runs on a virtual machine in a data centre or cloud and is streamed to the device in front of them. For Teams, the question that matters is where audio, video and screen sharing are processed: on the virtual machine, or offloaded ("optimised") to the user's own device.

### Three ways Teams runs in a virtual desktop

| Mode | Where media is processed | Who switches it |
| --- | --- | --- |
| New VDI solution (SlimCore, shown as "VDI 2.0") | A media engine on the user's device | Teams VDI policy, `VDI2Optimization` |
| WebRTC-based optimisation | On the user's device, through the VDI vendor's stack | The VDI vendor's policy engine or registry key |
| Unoptimised (server-side rendering) | On the virtual machine | Happens when neither mode connects |

Microsoft describes the new VDI solution as "a new architecture for optimizing the delivery of multimedia workloads in virtual desktops". It has three parts: a bridge module bundled with Teams on the virtual machine, a small plugin loaded by the VDI client on the device (Windows App, Citrix Workspace app, Omnissa Horizon Client or Amazon WorkSpaces), and SlimCore, an MSIX media engine the plugin downloads from Microsoft's public content delivery network. On the device, a process called MsTeamsVdi.exe makes all of Teams' network connections for calls and meetings.

The new solution supports Windows devices on Azure Virtual Desktop/Windows 365, Citrix, Omnissa and Amazon; Mac devices are supported on Azure Virtual Desktop/Windows 365 and Citrix. When a user moves between a device that supports SlimCore and one that does not, Teams tries SlimCore first and then WebRTC. Web browsers do not support Teams optimisation.

The tag is also used on briefings where a virtual desktop is only the setting, such as [Endpoint Privilege Management](/concepts/endpoint-privilege-management/) on single-session Azure Virtual Desktop. Those mechanisms are explained on their own pages.

## Why it matters

Optimisation decides call quality and where the load falls. Unoptimised users fall back to server-side rendering, where the virtual machine handles all multimedia; for event attendees Microsoft notes this means high CPU, RAM and virtual-channel bandwidth use on the virtual desktop. Several features, including 1080p video, Quality of Service, presenter mode and media bypass, are listed as available only with the new optimisation.

The SlimCore mode is on by default: the `VDI2Optimization` parameter defaults to Enabled and the policy is enabled at the Global org-wide level. Microsoft calls the Teams VDI policy the only configuration point for the new mode, so a Citrix, Omnissa or Azure Virtual Desktop setting that turns off WebRTC optimisation does not turn off SlimCore. The shift also moves networking to the device: media leaves from the user's home or office network, not the data centre.

## Cost and licensing

Not yet documented: Microsoft's Teams VDI pages do not state a separate licence or charge for the optimisation itself. Licensing for the virtual desktop platform (Azure Virtual Desktop, Windows 365, Citrix, Omnissa, Amazon WorkSpaces) is outside this page.

One feature inside the optimisation is licensed: organisational custom backgrounds on the new optimisation need a Teams Premium licence (see [Teams Premium](/concepts/teams-premium/)). The indirect cost is compute: unoptimised sessions put media load on the virtual machines you pay for.

## Risks and limits

- **Conditional Access with Continuous Access Evaluation.** With strict location enforcement, SlimCore users may see repeated sign-in prompts or failed calls, because authentication is evaluated against the device's IP, not the virtual machine's. Microsoft calls this by design. See [Conditional Access](/concepts/conditional-access/).
- **Blocked MSIX or network paths.** Group Policy must not block MSIX installation on the device, and the device needs UDP and TCP to Microsoft 365 endpoint IDs 11, 12, 47 and 127. Microsoft lists both as requirements for the new optimisation.
- **VPNs and packet shapers.** Microsoft does not recommend VPNs for media traffic, and packet inspection or shaping can degrade quality significantly.
- **QoS marking on the wrong process.** Endpoint-based QoS marking must be applied to MsTeamsVdi.exe, the process that handles media offloading on the device, or calls are not prioritised.
- **Citrix allow list.** On Citrix, the Virtual channels allow list must be configured as a prerequisite for the new optimisation.
- **Town halls.** Attendee optimisation for large events is in public preview for Windows devices; outside it, attendees render on the virtual machine and eCDN traffic runs there. See [eCDN](https://learn.microsoft.com/ecdn/technical-documentation/vdi).
- **Outdated clients.** A Teams version older than 60 days shows in-app alerts; older than 90 days, users see blocking pages.
- **Misread reports.** In the Call Quality Dashboard, the VdiMode value covers both SlimCore-optimised and unoptimised fallback sessions; use 'Second Client VDI Is Optimized' to tell them apart.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can be optimised with the SlimCore-based (VDI 2.0) optimisation</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Microsoft calls this the only configuration point for the new mode; VDI vendor policies do not control it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -VDI2Optimization Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups or tenant a Teams VDI policy applies to</strong><br><small>User</small><br><small class="controls__note">The cmdlet also accepts -Group with -Rank, or -Global.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVdiPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether unoptimised users can make calls, join meetings and screen share from chat</strong><br><small>User</small><br><small class="controls__note">Default False. Applies only to users on a non-optimised VDI environment.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -DisableCallsAndMeetings $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether unoptimised users can hold person-to-person audio and video calls</strong><br><small>User</small><br><small class="controls__note">Default False. Users can still join a meeting, share a screen and move audio to a phone.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -DisableAudioVideoInCallsAndMeetings $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Viewing and exporting locations and users on unoptimised VDI connections</strong><br><small>Tenant</small><br><small class="controls__note">User-list export needs one of the listed Teams or Global roles; not supported for administrative-unit-scoped admins.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Best practice configurations › Optimize for virtual desktop environment <a href="https://learn.microsoft.com/microsoftteams/best-practice-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents the Teams VDI policy only through the MicrosoftTeams PowerShell module (`New-`, `Set-`, `Grant-`, `Get-` and `Remove-CsTeamsVdiPolicy`); a Teams admin center page for it is not documented. Users with no assigned policy fall back to the organisation's default. `DisableCallsAndMeetings` and `DisableAudioVideoInCallsAndMeetings` both default to False and apply only to users who are not optimised, so they let you insist on optimisation rather than tolerate server-side rendering.

WebRTC optimisation is switched in the VDI vendor's tools (Citrix Studio, the VMware/Omnissa HTML5 ADMX template, or a registry key for Azure Virtual Desktop and Windows 365), not in Teams policy. Exporting the unoptimised-user list needs a Teams Administrator, Teams Communications Administrator, Teams Communications Support Engineer, Teams Telephony Administrator, Teams Reader, Global Administrator or Global Reader role, and is not supported for administrators scoped to an administrative unit. For per-session detail, `vdi_connection_info.json` on the virtual machine records optimisation status and component versions, and the user sees an optimisation indicator in Teams.

## What to check

- Run `Get-CsTeamsVdiPolicy` and confirm `VDI2Optimization` is Enabled in the Global policy and any custom policies.
- Decide whether to set `DisableCallsAndMeetings` or `DisableAudioVideoInCallsAndMeetings` for users who should not run media on the virtual machine.
- Review Meetings > Best practice configurations > Optimize for virtual desktop environment in the Teams admin center and export the affected users.
- Confirm devices can install MSIX packages and reach endpoint IDs 11, 12, 47 and 127.
- Check Conditional Access policies that use Continuous Access Evaluation with strict location enforcement against your VDI users' networks.
- Verify the Citrix Virtual channels allow list if you run Citrix.

## Open questions

- Will Microsoft add the Teams VDI policy to the Teams admin center, or a Microsoft Graph equivalent?
- When does town hall attendee optimisation leave public preview, and will it need its own setting?
- Does Microsoft intend any licence requirement for the optimisation beyond the Teams licence a user already has?

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is: MsTeamsVdi.exe; Why it matters: networking / behaviour: MsTeamsVdi.exe makes all call and meeting network connections on the device, so media leaves the user's network rather than the data centre. | Found: For Omnissa, Amazon or for MAC (Citrix or AVD/W365), the sharing is done directly between the user's virtual machine -the presenter- and the other peer -viewer- or conference server | Fix: Replace the all-connections statement with 'MsTeamsVdi.exe handles offloaded call and meeting traffic on the device.' Qualify the networking paragraph with 'Outgoing screen sharing originates on the virtual machine for Omnissa, Amazon and Mac endpoints on Citrix or AVD/Windows 365; VM-side screen sharing is also in public preview for Windows endpoints on Citrix and AVD/Windows 365.' Cite https://learn.microsoft.com/microsoftteams/vdi-2#screen-sharing. | Source: https://learn.microsoft.com/microsoftteams/vdi-2#screen-sharing
- [contradicted, blocker] Risks and limits: network paths; What to check / applicability: The connectivity requirements and checklist identify endpoint IDs 11, 12, 47 and 127 without the additional required endpoints. | Found: ID 184 is also required. | Fix: Replace the connectivity sentence and matching checklist item with 'Confirm endpoint connectivity to Microsoft 365 endpoint IDs 11, 12, 47, 69, 127 and 184 using the protocols and ports in Microsoft's current endpoint tables.' The cited VDI networking table marks 69 and 184 as required as well. | Source: https://learn.microsoft.com/microsoftteams/vdi-2#networking-considerations
- [contradicted, blocker] Risks and limits: Citrix allow list; What to check / applicability: Citrix administrators must configure the Virtual channels allow list as a prerequisite, without a version exception. | Found: VDA 2603 or higher now allows the three virtual channels by default, without requiring the specific configuration of the Citrix Studio policy ('Allowed'). | Fix: Qualify the Citrix prerequisite with 'VDA 2603 or higher allows the three Teams virtual channels by default and does not require this specific Citrix Studio policy configuration.' Change the checklist item to 'Verify that the Citrix Teams virtual channels are allowed; VDA 2603 or higher allows them by default.' | Source: https://learn.microsoft.com/microsoftteams/vdi-2#citrix-virtual-channel-allow-list
- [contradicted, blocker] Governance controls: only PowerShell; Open questions: Graph equivalent / absence: Microsoft documents the Teams VDI policy only through PowerShell and has not documented a Microsoft Graph equivalent. | Found: This resource implements Teams VDI Policies. DisableAudioVideoInCallsAndMeetings | Write | Boolean | Disables Audio and Video in Calls and Meeting. DisableCallsAndMeetings | Write | Boolean | Disables Calls and Meetings. | Fix: Remove 'only' from the PowerShell sentence, leaving 'Microsoft documents the Teams VDI policy through the MicrosoftTeams PowerShell module'. Narrow the Graph open question to 'Will Microsoft document a Microsoft Graph control for VDI2Optimization?' The TCM vdiPolicy resource already documents the two call-restriction properties, but does not list VDI2Optimization. Do not change the valid PowerShell calls. | Source: https://learn.microsoft.com/graph/utcm-teams-resources#vdipolicy-resource-type
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] sources: supporting pages not cited / behaviour: The WebRTC processing explanation, EPM applicability example, QoS process-matching consequence, Get-CsTeamsVdiPolicy usage and general Teams licensing premise have Microsoft support outside the cited pages. | Found: Endpoint Privilege Management supports the following virtual platforms: Azure Virtual Desktop (AVD) single-session virtual machines (VMs) | Fix: Add these supporting URLs to sources: https://learn.microsoft.com/azure/virtual-desktop/teams-on-avd ; https://learn.microsoft.com/intune/epm/deployment-planning ; https://learn.microsoft.com/microsoftteams/qos-in-teams-clients ; https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsvdipolicy?view=teams-ps ; https://learn.microsoft.com/microsoftteams/user-access . | Source: https://learn.microsoft.com/intune/epm/deployment-planning
- [contradicted, minor] What to check: Conditional Access / consistency: The checklist asks readers to review Conditional Access policies, but the controls table has no corresponding row. | Found: Check Conditional Access policies that use Continuous Access Evaluation with strict location enforcement against your VDI users' networks. The table contains VDI eligibility, policy assignment, two call restrictions and the dashboard only. | Fix: Remove the Conditional Access checklist bullet; the Conditional Access risk explanation can remain. This resolves the unmatched checklist control without adding an unverified table row.
- [contradicted, minor] What to check: MSIX installation / consistency: The checklist asks readers to check the MSIX installation control, but the table has no corresponding row. | Found: Confirm devices can install MSIX packages and reach endpoint IDs 11, 12, 47 and 127. The controls table has no MSIX installation policy row. | Fix: Remove 'can install MSIX packages and' from this checklist item, retaining the connectivity check as corrected above; keep the MSIX requirement in Risks and limits.
- [contradicted, minor] What to check: Citrix allow list / consistency: The checklist asks readers to verify the Citrix Virtual channels allow list, but the controls table has no corresponding row. | Found: Verify the Citrix Virtual channels allow list if you run Citrix. The controls table has no Citrix virtual-channel policy row. | Fix: Remove the Citrix allow-list checklist bullet rather than adding an unverified table row. Keep its prerequisite explanation in Risks and limits with the VDA 2603 exception specified above.
-->
