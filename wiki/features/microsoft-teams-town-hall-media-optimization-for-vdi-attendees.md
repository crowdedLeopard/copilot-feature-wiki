---
title: "Microsoft Teams: town hall audio and video offloaded to the local device for VDI attendees"
slug: "microsoft-teams-town-hall-media-optimization-for-vdi-attendees"
roadmapId: 561648
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams town hall attendees in virtual desktops on the new SlimCore-based optimisation get audio and video processed on their Windows device. It arrives without admin action; check client versions, networking and eCDN behaviour."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "September CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description says all supported subscription plans are eligible for the Teams desktop clients and lists town halls as available across plans. Microsoft publishes no separate licence for town hall optimisation in VDI."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","teams-events","vdi","ecdn","azure-virtual-desktop","windows-365","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 561648"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561648"
    kind: "roadmap"
  - title: "New VDI solution for Teams"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2"
    kind: "learn"
  - title: "VDI support for Microsoft eCDN"
    url: "https://learn.microsoft.com/ecdn/technical-documentation/vdi"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Get-CsTeamsVdiPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsvdipolicy?view=teams-ps"
    kind: "learn"
  - title: "Whether users can be optimised with the new SlimCore-based VDI optimisation, which town hall offloading depends on (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    kind: "learn"
  - title: "Which users, groups or tenant a Teams VDI policy applies to (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-new-vdi-solution-for-omnissa-on-mac","microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard"]
controls:
  - governs: "Whether users can be optimised with the new SlimCore-based VDI optimisation, which town hall offloading depends on"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -VDI2Optimization Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps"
    note: "VDI2Optimization defaults to Enabled at the Global org-wide level. Disabling it removes the whole new optimisation, not town hall offloading alone."
  - governs: "Which users, groups or tenant a Teams VDI policy applies to"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVdiPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps"
    note: "The cmdlet also has a -Group parameter set with -Rank, and a -Global parameter set for the whole tenant."
  - governs: "Separate switch for town hall attendee offloading in VDI"
    scope: "tenant"
    ui: null
    api: null
    note: "The Teams VDI policy is the documented control for the new optimisation as a whole."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-12-08"
    note: "New briefing: town hall attendee media offloading for Teams in VDI, with the Teams VDI policy controls and the eCDN peering discrepancy."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the Get-CsTeamsVdiPolicy checklist step, which lists VDI policies rather than users, and removed two monitoring checks that had no control rows."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 67 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 66
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "8326d2353c792cbea052d21f278b1b23"
---

## What's changing

Teams town hall attendees who run Teams in a virtual desktop get the town hall's audio and video processed on their own Windows device rather than on the virtual machine, when the virtual desktop uses the new SlimCore-based optimisation (the media engine Teams runs on the endpoint). The roadmap item lists Azure Virtual Desktop and Windows 365, Citrix, Omnissa and Amazon WorkSpaces, Windows endpoints only, and says captions, DVR, reactions, streaming chat and Q&A remain supported, as do first-party and third-party eCDNs (enterprise content delivery networks that share a live stream between viewers on the corporate network).

The [New VDI solution for Teams](https://learn.microsoft.com/microsoftteams/vdi-2) page documents this as "Townhall optimization", in public preview for Windows endpoints, with these minimum versions: Teams 26225.1803.5037.3180, Windows app 2.0.1186.0, Citrix Plugin 2026.15.1.1, Omnissa Horizon Client 2606 and Amazon WorkSpaces Client 5.33.0. The same page's section on large-scale events still says attendees of these events aren't optimised and default to server-side rendering, with high CPU, RAM and virtual channel use on the virtual desktop; the preview note sits under that text.

On arrival, the new optimisation is allowed by default: Learn says the Teams VDI policy setting VDI2Optimization defaults to Enabled at the Global org-wide level, and that once minimum requirements are met Teams attempts to load in SlimCore optimised mode by default. The roadmap item says no action is required if the new optimisation is already enabled.

The roadmap item is Rolling out, targeted for September CY2026, for General Availability and Targeted Release, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, on Desktop. Learn still marks the capability as public preview at the time of writing (December 2026); the two sources disagree on its status.

## Why it matters

For VDI estates, town halls have been an expensive workload: Learn describes unoptimised attendees as incurring high resource consumption on the virtual desktop. Offloading the stream to the endpoint should reduce that load, but it moves the traffic too. Learn says VDI optimisation "shifts some of the networking requirements to SlimCore running on the user's device", so branch and home networks, endpoint firewalls and proxies now carry town hall media that used to flow to the data centre or cloud hosting the virtual machines.

If nobody acts, eligible Windows users already on the new optimisation get this once their Teams and VDI client versions meet the town hall minimums. The point to settle first is eCDN: the roadmap says the attendee's endpoint makes peer-to-peer connections on the local device network, while the Microsoft eCDN VDI page says client-side peering is not supported and that town hall peer-to-peer traffic runs between virtual machines. Network teams sizing internet links for large town halls need to know which applies.

## Risk assessment

**Data exposure**
- The roadmap says town hall media streams are offloaded to the user's local device. Learn says MsTeamsVdi.exe, the SlimCore media engine on the device, executes all the network activities of the new optimisation, so town hall traffic leaves through the endpoint's network rather than the virtual machine's.

**Security & identity**
- The SlimCore media engine is an MSIX package that Learn says the plugin downloads and installs by default without user or admin intervention. Learn's endpoint requirements say Group Policy must not block MSIX installations, and that AppLocker or App Control for Business can also prevent MSIX package installation; check endpoint application control before expecting town hall offloading.

**Autonomy & actions**
- No change: the feature plays a stream the user chose to join and takes no action of its own.

**Change & support**
- Town hall bandwidth moves to endpoint networks. Where eCDN is used, the roadmap and the eCDN VDI page describe peering differently (see Open questions), so measure before a large event.
- Learn lists town hall optimisation as an attendee among unsupported features on Mac, so Mac endpoints are outside this change.
- The Teams VDI policy is the documented control, and it switches the whole new optimisation, calls and meetings included, not town halls alone.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says "All supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps", and its feature table lists town halls (Teams events) as available in Business, Enterprise, GCC, GCC High, DoD and Education plans. Microsoft publishes no separate licence for town hall optimisation in VDI.

**Meter.** Microsoft documents no meter or charge for this optimisation.

**Indirect costs.** Admin time to bring Teams, Windows App, the Citrix plugin, Horizon Client or WorkSpaces Client up to the town hall minimum versions; network team time to check endpoint networks and eCDN; help desk briefing. Any saving in virtual desktop CPU and RAM is the wiki's expectation from Learn's description of server-side rendering, not a figure Microsoft publishes.

## Scope

- **Users:** town hall attendees running Teams in a virtual desktop from a Windows endpoint, on the new SlimCore-based optimisation. Learn lists the capability as unsupported on Mac.
- **VDI platforms (roadmap):** Azure Virtual Desktop and Windows 365, Citrix, Omnissa, Amazon WorkSpaces.
- **Minimum versions (Learn):** Teams 26225.1803.5037.3180; Windows app 2.0.1186.0; Citrix Plugin 2026.15.1.1; Omnissa Horizon Client 2606; Amazon WorkSpaces Client 5.33.0.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop.
- **Configuration:** the Teams VDI policy, managed with the MicrosoftTeams PowerShell module.
- **Rollout:** Rolling out, targeted for September CY2026; public preview on Learn at the time of writing.

## Governance guidance

### Before rollout
- Inventory which town hall attendees use virtual desktops from Windows endpoints, and which Teams and VDI client versions they run against the town hall minimums.
- Use Get-CsTeamsVdiPolicy to inspect which VDI policies have VDI2Optimization set to Disabled.
- Ask the network team to plan for town hall media on endpoint networks, following the networking considerations on the New VDI solution for Teams page.
- Confirm with Microsoft or your eCDN provider where peer-to-peer traffic flows for optimised VDI attendees before the next large town hall.

### At rollout
- Pilot with a group whose Teams VDI policy has VDI2Optimization set to Enabled.
- Assign a policy with VDI2Optimization set to Disabled, using Grant-CsTeamsVdiPolicy, to users who must stay on the current optimisation.

### After rollout
- Compare virtual desktop CPU and RAM during town halls before and after the change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can be optimised with the new SlimCore-based VDI optimisation, which town hall offloading depends on</strong><br><small>User</small><br><small class="controls__note">VDI2Optimization defaults to Enabled at the Global org-wide level. Disabling it removes the whole new optimisation, not town hall offloading alone.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -VDI2Optimization Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups or tenant a Teams VDI policy applies to</strong><br><small>User</small><br><small class="controls__note">The cmdlet also has a -Group parameter set with -Rank, and a -Global parameter set for the whole tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVdiPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvdipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for town hall attendee offloading in VDI</strong><br><small>Tenant</small><br><small class="controls__note">The Teams VDI policy is the documented control for the new optimisation as a whole.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Teams VDI policy is the control Microsoft documents: Learn calls VDI2Optimization "the only configuration point to control whether or not a user can get the new optimization mode based on SlimCore" and says the VDI partner's policy engines don't control it. It covers the whole new optimisation, so disabling it for a user also takes away the SlimCore experience in calls and meetings. Microsoft Learn documents no setting that turns town hall offloading on or off by itself, and gives no Teams admin center path for the Teams VDI policy, at the time of writing (December 2026). Grant-CsTeamsVdiPolicy assigns a policy to a user, to a group with a rank, or to the tenant with -Global.

## Open questions

- When the endpoint is optimised, does eCDN peer-to-peer traffic for town halls run between endpoints on the local network, as the roadmap says, or between virtual machines, as the Microsoft eCDN VDI page says? Watch the eCDN VDI page.
- When will Learn move town hall optimisation from public preview to generally available, matching the roadmap's Rolling out status?
- Will Microsoft add a way to withhold town hall offloading without disabling the whole new optimisation for a user?
- Will town hall optimisation as an attendee be supported on Mac endpoints?

<!-- rationale
risk: Medium. Town hall media moves from the virtual machine to the SlimCore media engine on the user's own device, which shifts network and eCDN traffic to endpoint networks; the Teams VDI policy can withhold the new optimisation per user, but not for town halls alone.
cost: Low. Town halls and the Teams desktop clients come with all supported Teams plans; the cost the sources show is admin time for client updates, network checks and help desk briefing.
impact: Medium. Only people who attend town halls from Teams in a virtual desktop on a Windows endpoint notice it: playback moves to their device and the virtual desktop does less work.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature only plays a stream the user chose to join and takes no action of its own. | Found: Searched: Teams town hall VDI optimization autonomous actions stream attendee joins. Opened New VDI solution for Teams and VDI support for Microsoft eCDN; neither gives this absolute guarantee about autonomous actions. | Fix: Replace 'No change: the feature plays a stream the user chose to join and takes no action of its own.' with 'The roadmap describes a change to audio and video offloading for town hall attendees.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] rationale: cost / licensing: Town halls and Teams desktop clients come with all supported Teams plans. | Found: | Town halls (Teams events) | Yes | Yes | Yes | Yes | Yes | Yes | All supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps. | Fix: Replace 'Town halls and the Teams desktop clients come with all supported Teams plans' with 'The Teams service description lists town halls across its plan categories and makes desktop clients available to all supported subscription plans'. The table describes plan categories, not an unrestricted entitlement for every SKU. | Source: https://learn.microsoft.com/office365/servicedescriptions/teams-service-description
-->
