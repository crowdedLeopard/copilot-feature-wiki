---
title: "Microsoft Teams: PowerPoint Live shown as still images on Cloud Video Interop room devices"
slug: "microsoft-teams-support-for-powerpoint-live-within-cloud-video-interop-cvi"
roadmapId: 413712
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Third-party video room devices that join Teams meetings through Cloud Video Interop (CVI) can show PowerPoint Live presentations as still images. Tenants using a CVI partner should confirm availability with the partner and brief presenters."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "per-user"
  notes: "Microsoft's CVI page says a licence is needed for each user who schedules meetings that a CVI-enabled device joins, with exact requirements from the CVI partner. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","cloud-video-interop","powerpoint","meeting-policy","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap item 413712"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=413712"
    kind: "roadmap"
  - title: "Manage and set up Cloud Video Interop for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/cloud-video-interop"
    kind: "learn"
  - title: "Grant-CsTeamsVideoInteropServicePolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvideointeropservicepolicy"
    kind: "docs"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
videos: []
related: ["microsoft-teams-cvi-support-for-townhall-and-webinar-presenters","meeting-policy","microsoft-teams-powerpoint-live-support-for-webinars-and-structured-meetings-on-teams-room"]
controls:
  - governs: "Whether a user's meetings are CVI meetings, and which CVI partner they use"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVideoInteropServicePolicy -PolicyName ServiceProviderDisabled -Identity <UserId>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvideointeropservicepolicy"
    note: "Existing CVI control, not specific to PowerPoint Live. -Global assigns a policy tenant-wide. Changes are cached for 6 hours."
  - governs: "Whether a user can share PowerPoint presentations (PowerPoint Live) in meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > PowerPoint Live"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowPowerPointSharing $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy for all meetings, not only those with CVI rooms. External participants inherit the organiser's policy."
  - governs: "Whether CVI room devices receive PowerPoint Live still images"
    scope: "tenant"
    ui: null
    api: null
    note: "No separate switch is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-08-18T23:00:53"
changes:
  - date: "2026-12-12"
    note: "New briefing: PowerPoint Live still images for CVI room devices, with the CVI policy and PowerPoint Live meeting policy controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 57 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 56
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "7f76e7c6dad53accae4b3856027d159a"
---

## What's changing

Video teleconferencing devices (VTCs: third-party SIP and H.323 room systems) that join Teams meetings through Cloud Video Interop (CVI) can show PowerPoint Live content. The roadmap item states that CVI partners can display still images when someone presents with PowerPoint Live in a Teams meeting; the presentation is displayed as video content and does not include animations or embedded videos.

CVI is a partner service rather than a Teams client. Microsoft's [CVI page](https://learn.microsoft.com/microsoftteams/cloud-video-interop) lists Pexip Infinity for Microsoft Teams, Cisco Webex Video Integration for Microsoft Teams and Poly CloudConnect powered by Pexip as the certified solutions. Its CVI release notes list "CVI Support for PowerPoint live" for CY25Q3: "VTCs are now able to see still content snapshots when Teams participants are presenting PowerPoint live in Teams meetings", with Microsoft status "Delivered to CVI Partners" and "Available" in both the Cisco and Pexip columns.

Microsoft has not stated whether a tenant or its partner has to do anything before room devices receive the snapshots. The roadmap item is Rolling out, with a target of August CY2025, for General Availability in the Worldwide (Standard Multi-Tenant) cloud, listed for Desktop, Mac and Web.

## Why it matters

For organisations that keep third-party room systems on CVI, PowerPoint Live presentations become visible in those rooms as still images. Expect questions from room audiences and presenters: per the roadmap item, animations and embedded videos in a deck do not come through. Because Microsoft has not stated what happens on arrival, the practical step is to ask the CVI partner when their service shows the snapshots for your tenant and to tell presenters what rooms will see.

The slides are displayed by a third-party service. Microsoft's CVI page says the Office 365 compliance and data protection commitments don't cover third-party systems outside the Office 365 infrastructure, and advises reviewing the third party's privacy and compliance statements. Tenants that assessed their CVI partner for meeting audio and video should confirm that the assessment also covers presented slide content.

## Risk assessment

**Data exposure**
- Slide content presented with PowerPoint Live is displayed by the CVI partner on room devices as video. Microsoft's CVI page says Office 365 compliance and data protection commitments don't cover third-party systems; the controls are the partner choice and the CVI policy (see the controls table).

**Security & identity**
- The partner app joins meetings under the consent the tenant already gave, which the CVI page lists as Calls.JoinGroupCall.All, Calls.JoinGroupCallasGuest.All, Calls.AccessMedia.All and OnlineMeetings.Read.All. The roadmap item describes no new permission for this feature.

**Autonomy & actions**
- No change: the feature displays content to devices already in the meeting and takes no action on its own.

**Change & support**
- Room users may report missing animations or embedded videos as faults; the roadmap item says they are not included.
- Microsoft's CVI page describes CVI as a partner-provided service: if a Teams client works on the same network segment as the failing device, contact the partner.

## Cost and licensing

**Licence.** Microsoft's [CVI page](https://learn.microsoft.com/microsoftteams/cloud-video-interop) says you need a licence for each user who schedules meetings in which you want a CVI-enabled device to join, and that the exact licensing requirements come from the CVI partner. This feature is part of CVI; Microsoft publishes no separate licence, price or meter for it at the time of writing (December 2026).

**Indirect costs.** Admin and service desk time to confirm availability with the partner and brief presenters and room users.

## Scope

- **Tenants:** those with a CVI deployment from a certified partner. The CVI release notes show the feature as Available for Cisco and Pexip.
- **Meetings:** after CVI is enabled for a user, Teams meetings they schedule include the details compatible devices need to join (CVI page). The presenter needs PowerPoint Live allowed by their meeting policy.
- **Cloud and platforms:** Worldwide (Standard Multi-Tenant); Desktop, Mac and Web, as the roadmap item lists them.
- **Out of scope:** animations and embedded videos, per the roadmap item.

## Governance guidance

### Before rollout
- Ask your CVI partner whether their service shows PowerPoint Live snapshots for your tenant and whether anything must be enabled on their side.
- Take stock of which users have a CVI policy with Get-CsOnlineUser | Format-List UserPrincipalName,TeamsVideoInteropServicePolicy and Get-CsTeamsVideoInteropServicePolicy Global, as the Grant-CsTeamsVideoInteropServicePolicy reference lists.
- Review the CVI partner's privacy and compliance statements for presented slide content, as Microsoft's CVI page advises for third-party services.

### At rollout
- Tell presenters who use PowerPoint Live in meetings with room systems that rooms see still images without animations or embedded videos.
- Brief the service desk that missing animations and videos on CVI rooms are expected, and that CVI faults go to the partner once a Teams client works on the same network segment.

### After rollout
- Check reporting in the partner's administrative interface, which Microsoft's CVI page says each partner provides.
- Use the PowerPoint Live meeting policy setting only for users who must not share PowerPoint presentations in any meeting; it is not specific to CVI rooms.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user's meetings are CVI meetings, and which CVI partner they use</strong><br><small>User</small><br><small class="controls__note">Existing CVI control, not specific to PowerPoint Live. -Global assigns a policy tenant-wide. Changes are cached for 6 hours.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVideoInteropServicePolicy -PolicyName ServiceProviderDisabled -Identity &lt;UserId&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsvideointeropservicepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user can share PowerPoint presentations (PowerPoint Live) in meetings</strong><br><small>User</small><br><small class="controls__note">Per-user policy for all meetings, not only those with CVI rooms. External participants inherit the organiser's policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › PowerPoint Live <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowPowerPointSharing $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether CVI room devices receive PowerPoint Live still images</strong><br><small>Tenant</small><br><small class="controls__note">No separate switch is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns PowerPoint Live snapshots for CVI devices on or off on their own at the time of writing (December 2026). The two existing controls act more broadly: the CVI policy decides whether a user's meetings are CVI meetings and with which partner, and the PowerPoint Live meeting policy setting decides whether a user can share PowerPoint presentations in a meeting at all. PowerPoint Live is a per-user policy; external participants, including anonymous, guest and external access users, inherit the meeting organiser's policy. CVI policy assignments are cached for 6 hours. Device and licence management for CVI sits in each partner's own administrative interface.

## Open questions

- Does a tenant or its CVI partner need to enable anything before room devices receive PowerPoint Live snapshots? Watch the CVI release notes on Microsoft Learn and Message center.
- Does Poly CloudConnect, which the release notes do not list in a column of its own, show PowerPoint Live snapshots?
- How often are the still images refreshed as the presenter moves through the deck?
- Do VTC presenters in Teams town halls, which CVI also supports, see PowerPoint Live snapshots, or only participants in Teams meetings?

<!-- rationale
risk: Low. Slides are shown as still images to room devices that are already in the meeting through the tenant's existing CVI partner deployment, without animations or embedded videos.
cost: Low. CVI already needs a partner licence for each user who schedules CVI-enabled meetings; Microsoft publishes no separate licence or price for this feature, so the cost is partner checks and communication.
impact: Low. People in meeting rooms with third-party video devices joined through CVI notice it, when a Teams participant presents with PowerPoint Live.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on its own, so autonomous actions are unchanged. | Found: Searched: '"Cloud Video Interop" "PowerPoint Live" autonomous automatic permissions refresh Poly town hall'. Read the roadmap record and Cloud Video Interop page; they describe displaying snapshots, not the absence of autonomous actions or a comparison with previous autonomy. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes this feature as displaying PowerPoint Live still images to CVI devices in a Teams meeting.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: Microsoft advises contacting the CVI partner if a Teams client works on the same network segment as the failing device. | Found: If Teams functions correctly on this segment, and you followed all the networking and configuration guidelines your partner provided, you should contact the partner for further troubleshooting. | Fix: In both troubleshooting statements, add 'and you have followed all the networking and configuration guidelines your partner provided' to the condition that the Teams client works on the same network segment. | Source: https://learn.microsoft.com/microsoftteams/cloud-video-interop
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist instruction to check partner reporting has a corresponding controls-table row. | Found: Check reporting in the partner's administrative interface ... Controls: Whether a user's meetings are CVI meetings ... Whether a user can share PowerPoint presentations ... Whether CVI room devices receive PowerPoint Live still images | Fix: Remove the After rollout checklist bullet beginning 'Check reporting in the partner's administrative interface': that monitoring step has no corresponding row in the controls table.
-->
