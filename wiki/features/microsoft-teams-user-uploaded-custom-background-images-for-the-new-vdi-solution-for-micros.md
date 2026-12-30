---
title: "Microsoft Teams: users upload their own meeting background images on the new VDI solution"
slug: "microsoft-teams-user-uploaded-custom-background-images-for-the-new-vdi-solution-for-micros"
roadmapId: 410366
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users on the new VDI solution can upload their own background images in meetings. Images go to the user's OneDrive and need graph.microsoft.com reachable from the device. The existing video effects meeting policy controls it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "April CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's custom meeting backgrounds page says users can upload their own backgrounds regardless of whether they have a Teams Premium licence. The feature needs a OneDrive account with enough storage. Organisational backgrounds on the new VDI solution need Teams Premium."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","vdi","meeting-policy","azure-virtual-desktop","windows-365","onedrive","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 410366"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=410366"
    kind: "roadmap"
  - title: "New VDI solution for Teams"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2"
    kind: "learn"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "IT Admins- Manage and create custom meeting backgrounds for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds"
    kind: "learn"
  - title: "Install Teams for Virtualized Desktop Infrastructure (VDI)"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-vdi-requirements-deploy"
    kind: "learn"
  - title: "Whether users can blur, choose default backgrounds or upload custom background images in meetings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Whether a user gets the new SlimCore-based VDI optimisation at all (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-new-slimcore-based-optimization-for-microsoft-teams-in-vdi-support-for-mac","microsoft-teams-new-vdi-solution-for-omnissa-on-mac","microsoft-teams-vdi-optimization-monitoring-in-best-practice-configurations-dashboard","microsoft-teams-town-hall-media-optimization-for-vdi-attendees"]
controls:
  - governs: "Whether users can blur, choose default backgrounds or upload custom background images in meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Participants can use video effects"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -VideoFiltersMode BlurandDefaultBackgrounds"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy; default All video effects. AllFilters allows uploads; BlurandDefaultBackgrounds, BlurOnly and NoFilters do not."
  - governs: "Whether a user gets the new SlimCore-based VDI optimisation at all"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsVdiPolicy -Identity <policy name> -VDI2Optimization Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy"
    note: "Enabled by default. Disabling it removes the whole new optimisation, not only uploaded backgrounds. Assign with Grant-CsTeamsVdiPolicy."
  - governs: "VDI-only switch for user-uploaded backgrounds"
    scope: "user"
    ui: null
    api: null
    note: "The VDI policy's settings do not include backgrounds; the video effects setting is per user, not per device."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-29T23:07:26"
changes:
  - date: "2026-12-10"
    note: "New briefing: user-uploaded meeting backgrounds on the new VDI solution, with the video effects policy and VDI policy controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "bc42345579286df6acea9c18eb8f6604"
---

## What's changing

Teams users on the new VDI solution can now upload any image as their meeting background, as well as blurring their background or choosing a built-in Teams background. The new VDI solution is Microsoft's SlimCore-based optimisation for Teams in virtual desktops, in which a media engine runs on the user's own device. Its [feature list](https://learn.microsoft.com/microsoftteams/vdi-2#feature-list-with-the-new-optimization) marks the user-uploaded background effect as available on the new optimisation and not on the WebRTC-based optimisation, and the [WebRTC page](https://learn.microsoft.com/microsoftteams/teams-client-vdi-requirements-deploy#features-not-supported-in-vdi) lists custom backgrounds uploaded by users as unsupported there.

The user uploads the image through the Teams interface, so the file must be available in the virtual desktop, directly or through Client Drive Mapping. Teams then uploads the file to the user's OneDrive folder and tells the media engine on the user's device to download it for local processing. The device's network must allow access to graph.microsoft.com. Microsoft does not support placing background files by script in the user's AppData profile, and the feature is not supported when someone joins a meeting as a guest.

On arrival, users on the new optimisation can upload backgrounds without an administrator doing anything: the new VDI optimisation is enabled by default at the global (org-wide) level, and the **Participants can use video effects** meeting policy setting defaults to **All video effects**, which includes uploading custom images. Each user decides whether to upload one.

The roadmap item is Launched, with a target of April CY2025, for General Availability and Targeted Release on Desktop, in Worldwide, GCC, GCC High and DoD.

## Why it matters

Virtual desktop users get the same choice of meeting background that the video effects policy already gives other Teams users. For support teams it brings three practical dependencies: the image has to be inside the virtual desktop before it can be uploaded, the user's OneDrive must have space for it, and the endpoint must reach graph.microsoft.com.

If nobody acts, VDI users whose meeting policy is left at **All video effects** can show any image they choose to the people in their meetings. Teams doesn't screen uploaded images, so organisations that restrict backgrounds through meeting policy should confirm which policy their VDI users are assigned.

## Risk assessment

**Data exposure**
- Each uploaded image is copied to the user's OneDrive and downloaded to a folder in the user's profile on the endpoint. An image that shows internal information is visible to everyone who sees the user's video. The **Participants can use video effects** policy is the control.

**Security & identity**
- The endpoint needs access to graph.microsoft.com for background effects; endpoints on networks that block it will not get uploaded backgrounds. Microsoft describes no new sign-in or permission for this feature.

**Autonomy & actions**
- No change: the feature acts only when a user picks an image.

**Change & support**
- Teams doesn't screen uploaded images; Microsoft advises internal policies against offensive, inappropriate or unlicensed images when **All video effects** is in use.
- Expect tickets from users whose image is not reachable in the virtual desktop, whose OneDrive lacks storage, or who join meetings as guests, where the feature is not supported.

## Cost and licensing

**Licence.** Microsoft's [custom meeting backgrounds page](https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds) says users can upload their own backgrounds regardless of whether they have a Teams Premium licence. The [new VDI solution page](https://learn.microsoft.com/microsoftteams/vdi-2) names Teams Premium only for organisational custom backgrounds, and names no licence for user-uploaded ones.

**Meter.** Microsoft Learn documents no meter for this feature at the time of writing (December 2026).

**Indirect costs.** A OneDrive account with enough storage is required for the feature to work, so each uploaded image uses the user's OneDrive storage. Allow-listing graph.microsoft.com on endpoint networks and telling VDI users how uploads work take admin time.

## Scope

- **Users:** Teams users optimised with the new VDI solution. The new optimisation supports Windows endpoints for Azure Virtual Desktop/Windows 365, Citrix, Omnissa and Amazon; Mac is supported only on Azure Virtual Desktop/Windows 365 and Citrix.
- **Not covered:** users on the WebRTC-based optimisation, and anyone who joins a meeting as a guest.
- **Prerequisites:** the image available in the virtual desktop (directly or through Client Drive Mapping), a OneDrive account with enough storage, and endpoint access to graph.microsoft.com.
- **Clouds (roadmap record):** Worldwide, GCC, GCC High and DoD. **Platform:** Desktop. **Release phase:** General Availability and Targeted Release.

## Governance guidance

### Before rollout
- Check the **Participants can use video effects** value in each meeting policy assigned to VDI users, and decide whether they keep **All video effects**.
- Confirm that endpoint networks allow graph.microsoft.com, which Microsoft lists as required for SlimCore downloads and background effects.
- Confirm that VDI users have OneDrive with storage to spare.

### At rollout
- Tell VDI users that the image must be reachable in the virtual desktop, directly or through Client Drive Mapping, before they upload it.
- Publish an acceptable-use rule for meeting backgrounds, since Teams doesn't screen uploaded images.

### After rollout
- Route support tickets about missing backgrounds to checks on OneDrive storage, guest joins and graph.microsoft.com access.
- Use the VDI policy's VDI2Optimization setting only to take users off the new optimisation altogether, not to remove uploaded backgrounds alone.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can blur, choose default backgrounds or upload custom background images in meetings</strong><br><small>User</small><br><small class="controls__note">Per-user policy; default All video effects. AllFilters allows uploads; BlurandDefaultBackgrounds, BlurOnly and NoFilters do not.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Participants can use video effects <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -VideoFiltersMode BlurandDefaultBackgrounds</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user gets the new SlimCore-based VDI optimisation at all</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Disabling it removes the whole new optimisation, not only uploaded backgrounds. Assign with Grant-CsTeamsVdiPolicy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVdiPolicy -Identity &lt;policy name&gt; -VDI2Optimization Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvdipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>VDI-only switch for user-uploaded backgrounds</strong><br><small>User</small><br><small class="controls__note">The VDI policy's settings do not include backgrounds; the video effects setting is per user, not per device.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Participants can use video effects** is a per-user meeting policy setting, so it follows the user rather than the device. Microsoft Learn documents no setting that allows uploaded backgrounds on physical desktops while blocking them on the new VDI solution at the time of writing (December 2026). The Teams VDI policy is documented through PowerShell: its VDI2Optimization argument decides whether a user gets the new optimisation at all, so setting it to Disabled removes every feature of the new optimisation, not just uploaded backgrounds. Grant-CsTeamsVdiPolicy assigns a VDI policy to a user.

## Open questions

- Where in the user's OneDrive does Teams store uploaded background images, and is the copy removed when the user deletes the background in Teams? Watch the [new VDI solution page](https://learn.microsoft.com/microsoftteams/vdi-2).
- What does the user see if their OneDrive lacks storage at the moment of upload?
- Will a Teams admin center page for the VDI policy, or a VDI-only video effects setting, be added? Watch Message center.

<!-- rationale
risk: Low. The user chooses a background for their own video, the image is stored in their own OneDrive, and the per-user Participants can use video effects policy already governs it, though Teams doesn't screen uploaded images.
cost: Low. Microsoft says users can upload their own backgrounds without a Teams Premium licence; the costs are OneDrive storage, network allow-listing for graph.microsoft.com and telling VDI users.
impact: Medium. Only users on the new VDI optimisation notice, because the older WebRTC-based optimisation does not support user-uploaded backgrounds.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: User-uploaded meeting backgrounds are included in the existing Teams entitlement. | Found: | Use standard and custom meeting backgrounds at the user level | ![](/en-us/office/media/icons/success-teams.png) | ![](/en-us/office/media/icons/success-teams.png) | | Fix: Keep licensing.model as included. Add 'User-level standard and custom meeting backgrounds are included with a Teams licence' to licensing.notes and cite https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams#how-does-teams-premium-compare-to-teams. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
- [supported, minor] Scope: Users / availability: Mac is supported only on Azure Virtual Desktop/Windows 365 and Citrix. | Found: Mac is only supported on AVD/W365 and Citrix. / Mac is now rolled out 100% to General Availability for AVD/W365 and Citrix environments, and public preview for Omnissa. | Fix: Replace the Mac clause with 'Mac support is generally available on Azure Virtual Desktop/Windows 365 and Citrix; Omnissa Mac is in public preview.' Cite https://learn.microsoft.com/microsoftteams/vdi-2#mac-endpoints and note that the same page's feature-list introduction still lists only AVD/W365 and Citrix. | Source: https://learn.microsoft.com/microsoftteams/vdi-2
-->
