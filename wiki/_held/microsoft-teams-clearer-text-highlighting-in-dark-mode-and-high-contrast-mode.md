---
title: "Microsoft Teams: clearer highlighted text when composing messages in dark mode and high contrast mode"
slug: "microsoft-teams-clearer-text-highlighting-in-dark-mode-and-high-contrast-mode"
roadmapId: 566858
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams changes how highlighted text looks in the message compose box for users in dark mode or high contrast mode. Microsoft calls it a visual change only and says no admin action is required."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Teams and Surface Devices","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft documents that removing a Teams licence from a user disables Teams for that user. The change is part of Teams message composition; neither the roadmap item nor MC1462470 names any further licence for it."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","accessibility","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 566858"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566858"
    kind: "roadmap"
  - title: "MC1462470: Microsoft Teams: Clearer text highlighting in dark mode and high contrast mode"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1462470"
    kind: "message-center"
  - title: "Accessibility guide for Microsoft Teams Admins"
    url: "https://learn.microsoft.com/microsoftteams/accessibility-guide-admin"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Colors for your Microsoft Teams app"
    url: "https://learn.microsoft.com/microsoftteams/platform/concepts/design/design-teams-app-color"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-add-alternate-text-to-images-shared-from-onedrive-and-sharepoint"]
controls:
  - governs: "Whether the new highlighted-text rendering in dark and high contrast modes is applied"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1462470 states no action is required; Microsoft Learn documents no admin setting or cmdlet parameter for this change at the time of writing (November 2026)."
confidence: "low"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-09-10T23:01:27"
changes:
  - date: "2026-11-29"
    note: "New briefing: visual change to highlighted text in the Teams compose box in dark and high contrast modes, rolling out per MC1462470."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 30 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 30
  confirmed: 29
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "2c5eb3faf3de80eace581757fd23f5b6"
---

## What's changing

Microsoft Teams is changing how highlighted text appears while a user composes a message in dark mode or high contrast mode. The roadmap item says the aim is "a more consistent editing experience". Microsoft Learn does not describe this change at the time of writing (November 2026), so what follows about its behaviour comes from the roadmap item and Microsoft's notice to administrators.

Microsoft's notice MC1462470 says highlighted text will display more consistently in dark mode and high contrast mode, and that users may notice improved readability. It calls this "a visual enhancement only" that "does not change existing text-highlighting functionality or user workflows". It names the affected users as those who compose messages using dark mode or high contrast mode. Microsoft's developer guidance states that Teams web and desktop support default (light), dark and high-contrast themes.

The roadmap item's status is Rolling out, with a target of September CY2026, for Desktop, Mac, Teams and Surface Devices, and Web. MC1462470 gives the rollout window: Targeted Release (Worldwide) from mid-September 2026 to late September 2026, and General Availability (Worldwide, GCC, GCC High, DoD) from late September 2026, expected to be complete by early October 2026. The post sets no act-by date and states that no action is required.

## Why it matters

For most tenants this is a change users will see rather than one administrators manage. It arrives with the normal Teams rollout and needs no configuration, according to MC1462470. Its value is to users who rely on high contrast mode or work in dark mode, for whom highlighted text in the compose box is meant to become easier to read.

The practical effect for a service owner is on support: a user who notices highlighted text looking different in the compose box may report it as a fault. A short note to the service desk is enough. Organisations that track accessibility of their collaboration tools may want their accessibility lead to check the new rendering with the high contrast themes their users actually use.

## Risk assessment

**Data exposure**
- No change: MC1462470 describes a change to how highlighted text is displayed while composing, and nothing about what data Teams reads or stores.

**Security & identity**
- No change: the notice names no new permission, sign-in or identity behaviour.

**Autonomy & actions**
- No change: the feature takes no action on its own; MC1462470 describes a change to how highlighted text looks while a user composes a message.

**Change & support**
- Highlighted text in the compose box looks different for users in dark mode or high contrast mode. Expect occasional questions to the service desk; MC1462470 says existing highlighting functionality and workflows do not change.
- Microsoft Learn documents no admin setting that turns this change on or off at the time of writing (November 2026), and MC1462470 asks administrators for no action.

## Cost and licensing

Users need a Teams licence to use Teams at all: the **Manage Teams licenses** page states that when a Teams licence is removed from a user, Teams is disabled for that user. This change is part of composing messages in Teams, and neither the roadmap item nor MC1462470 names any further licence, add-on or charge for it.

The indirect cost the notice points to is communication: MC1462470 suggests informing users if your organisation communicates Microsoft 365 experience updates to end users.

## Scope

- **Users:** those who compose messages using dark mode or high contrast mode (MC1462470).
- **Surfaces:** MC1462470 lists "Microsoft 365 message-composition experiences that support text highlighting"; the roadmap item names Microsoft Teams.
- **Platforms (roadmap):** Desktop, Mac, Teams and Surface Devices, Web.
- **Clouds (roadmap):** Worldwide (Standard Multi-Tenant), GCC, GCC High, DoD.
- **Release phases (roadmap):** Targeted Release, then General Availability.
- **Prerequisites:** none named beyond a Teams licence; MC1462470 states that no action is required.

## Governance guidance

### Before rollout
- Decide whether to include the change in your end-user update communications; MC1462470 says no action is required and suggests telling users only if your organisation communicates Microsoft 365 experience updates.

### At rollout
- Tell service desk staff that, from late September 2026, highlighted text in the Teams compose box looks different in dark mode and high contrast mode, and that this is Microsoft's visual change rather than a client fault.
- Check MC1462470 in Message center for any update to the rollout window, which Microsoft expected to complete by early October 2026.

### After rollout
- Ask your accessibility lead, or users who rely on high contrast mode, to check that highlighted text in the compose box is legible in the themes they use.
- Raise any legibility problem with Microsoft support rather than looking for a tenant setting, since none is documented for this change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the new highlighted-text rendering in dark and high contrast modes is applied</strong><br><small>Tenant</small><br><small class="controls__note">MC1462470 states no action is required; Microsoft Learn documents no admin setting or cmdlet parameter for this change at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, policy or PowerShell setting for this change at the time of writing (November 2026). The Teams messaging policy reference (Set-CsTeamsMessagingPolicy) and the Accessibility guide for Microsoft Teams Admins list no option for highlighting or theme rendering.

## Open questions

- Does the change also apply to messages already sent, as displayed in the conversation, or only to text in the compose box? Watch MC1462470 for updates.
- Which highlight colours are adjusted in dark mode and high contrast mode, and do they meet the contrast standards your organisation measures against? Microsoft has not published details.
- Will Teams on mobile receive the same change? The roadmap item lists Desktop, Mac, Teams and Surface Devices, and Web only.

<!-- rationale
risk: Low. Microsoft's notice MC1462470 describes a visual enhancement only that does not change text-highlighting functionality or user workflows, so no new data or permissions are involved.
cost: Low. Neither the roadmap item nor MC1462470 names a licence, add-on or meter for this change; the cost that follows is the optional user communication Microsoft suggests.
impact: Low. Only users who compose messages in dark mode or high contrast mode and use text highlighting notice it, and Microsoft says their workflows do not change.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: first sentence / licensing: Users need a Teams licence to use Teams at all. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Replace "Users need a Teams licence to use Teams at all" with "Except for joining Teams meetings anonymously, each user in your organisation must have a Teams licence before they can use Teams", retaining the citation to https://learn.microsoft.com/microsoftteams/user-access. | Source: https://learn.microsoft.com/microsoftteams/user-access
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance guidance: At rollout / record: General Availability for Worldwide, GCC, GCC High and DoD is scheduled from late September 2026, with completion expected by early October 2026. | Found: General Availability (Worldwide, GCC, GCC High, DoD): Rollout will begin in late September 2026 and is expected to be complete by early October 2026. | Fix: Replace the first At rollout bullet with: "Tell service desk staff that MC1462470 scheduled the visual change to highlighted text in dark mode and high contrast mode from late September 2026; the notice says existing text-highlighting functionality and user workflows do not change." The notice gives a schedule, not confirmation that the change reached every user on that date.
-->
