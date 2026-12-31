---
title: "Microsoft Teams: network strength icon with bandwidth suggestions on desktop and Mac"
slug: "microsoft-teams-network-strength-icon-to-understand-strength-of-your-network"
roadmapId: 414513
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on desktop and Mac shows users a network strength icon, with suggestions to save bandwidth when their connection struggles. The roadmap lists it as launched. No admin action is documented; tell your service desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Comes with Microsoft Teams, which the Teams service description says can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. Nothing specific to the network strength icon is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","meeting-policy","user-experience","macos","network-quality","gcc"]
sources:
  - title: "Microsoft 365 Roadmap item 414513"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=414513"
    kind: "roadmap"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsNetworkRoamingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsnetworkroamingpolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Prepare your organization's network for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/prepare-network"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-admin-center-intelligent-insights-for-meeting-quality","microsoft-teams-spot-network-issues-before-your-teams-event-with-expanded-support-for-1080"]
controls:
  - governs: "Switch to show or hide the network strength icon"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for the icon is documented at the time of writing (December 2026)."
  - governs: "Media bit rate used for audio, video and app sharing in each user's calls and meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video > Media rate (Kbps)"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -MediaBitRateKb <UInt32>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Existing per-user bandwidth setting, not a control over the icon. Does not affect the Teams web client. Minimum 30 Kbps."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-11"
    note: "New briefing: network strength icon with bandwidth suggestions in Teams on desktop and Mac."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 37 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 41
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6d7c3b496bf338390ad822d59cb2c95b"
---

## What's changing

Microsoft Teams adds a network strength icon so that users can see how strong their network connection is, together with suggestions to conserve bandwidth when they are having network problems. Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item does not say where in the client the icon appears, what the suggestions are, or whether the client acts on them for the user. Microsoft has not stated whether the icon is shown by default. Separately, the Teams meeting policy documentation states that if there isn't enough bandwidth for a meeting, participants see a message that indicates poor network quality; Microsoft has not described how the new icon relates to that message.

The roadmap item lists the feature as **Launched**, with a target date of February CY2026, for General Availability and Targeted Release, on Desktop and Mac, in Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

This is a user-facing diagnostic. Users who can see their own network strength are more likely to report "my network is weak" with something to point at, and suggestions to conserve bandwidth may lead them to change how they join calls and meetings. Expect service desk questions about what the icon means and whether its advice should be followed, particularly from home workers and users on Wi-Fi or VPN.

Microsoft has not stated what happens on arrival. No source says existing call or meeting behaviour changes, and no admin setting for the icon is documented, so the practical work is preparing the service desk and knowing which bandwidth settings you already control.

## Risk assessment

**Data exposure**
- No new data access is described: the roadmap describes an indicator of the user's own network strength and suggestions shown to that user.

**Security & identity**
- No change described. The roadmap mentions no new sign-in, permission or identity.

**Autonomy & actions**
- The roadmap describes suggestions to conserve bandwidth. It does not say whether the client applies any of them without the user choosing; confirm on a test device before telling users what to expect.

**Change & support**
- Users may raise tickets citing the icon. Microsoft Learn documents no admin setting to show or hide it at the time of writing (December 2026), so the service desk needs a short explanation rather than a policy change.
- The **Media bit rate (Kbps)** meeting policy setting sets the bandwidth Teams uses for each user. Microsoft has not said whether the icon takes it into account, so check the value before treating reports as network faults.

## Cost and licensing

- **Licence:** the Teams service description states that Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The roadmap item and that page publish nothing specific to the network strength icon.
- **Meter:** none is described for this feature on the roadmap or in Microsoft Learn.
- **Indirect costs:** service desk time answering questions about the icon and its suggestions, and a short user communication.

## Scope

- **Users:** users of the Teams desktop app on Windows and the Teams app on Mac, the platforms the roadmap record lists. The Teams web client and mobile apps are not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Rollout:** General Availability and Targeted Release; status Launched, with a target date of February CY2026.
- **Prerequisites and roles:** none are documented for this feature.

## Governance guidance

### Before rollout
- Check the **Media rate (Kbps)** value in the meeting policies assigned to your users (Teams admin center > Meetings > Meeting policies), so that the service desk knows which users have a configured bit rate when they report network problems.
- Confirm on a Teams desktop or Mac test device where the network strength icon appears and what suggestions it offers.

### At rollout
- Brief the service desk on what the icon shows and which suggestions users may receive, so that tickets citing it are triaged consistently.
- Tell users in your Teams adoption channel that the icon reflects their own connection and how to report persistent problems.

### After rollout
- Watch service desk volume for call and meeting quality tickets that mention the icon, and compare it with the weeks before the feature reached your users.
- Watch Message center and the roadmap item for any admin setting for the icon.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Switch to show or hide the network strength icon</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for the icon is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Media bit rate used for audio, video and app sharing in each user's calls and meetings</strong><br><small>User</small><br><small class="controls__note">Existing per-user bandwidth setting, not a control over the icon. Does not affect the Teams web client. Minimum 30 Kbps.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video › Media rate (Kbps) <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -MediaBitRateKb &lt;UInt32&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that shows or hides the network strength icon at the time of writing (December 2026). The **Media bit rate (Kbps)** setting does not govern the icon; it is listed because it sets the bandwidth Teams uses for each user, and the meeting policy documentation states that participants see a poor network quality message when there isn't enough bandwidth for a meeting. It is a per-user policy and does not affect the Teams web client. A Teams network roaming policy, assigned to a network site, can apply a different MediaBitRateKb value to clients connected to that site.

## Open questions

- Where in the Teams desktop and Mac clients does the network strength icon appear: in meetings, in calls, or elsewhere? Watch the roadmap item and the Teams support documentation.
- What bandwidth-saving suggestions does it make, and does the client apply any of them without the user choosing?
- Is the icon shown to all users by default, and will Microsoft add an admin setting to hide it? Watch Message center.
- How does the icon relate to the existing poor network quality message, and does it take the user's Media bit rate (Kbps) policy into account?

<!-- rationale
risk: Low. The roadmap describes an indicator and suggestions shown to the user, with no new data access, sharing or automated action described.
cost: Low. The only cost the sources show is service desk and communication time; Teams is licensed through qualifying Microsoft 365 offerings or a standalone SKU, and no separate licence for this icon is published.
impact: Medium. Users of the Teams desktop and Mac apps get a new icon, with suggestions when they have network problems, and the service desk may get questions about it; Microsoft has not stated whether it is shown by default.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Users / availability: Windows and Mac are the Teams desktop client platforms discussed. | Found: This data represents Windows or Mac Teams desktop clients and not web or mobile clients, but some Room devices may also show up. | Fix: Add https://learn.microsoft.com/microsoftteams/teams-client-usage-report to sources to support the interpretation of Desktop and Mac as Windows and Mac desktop clients. | Source: https://learn.microsoft.com/microsoftteams/teams-client-usage-report
-->
