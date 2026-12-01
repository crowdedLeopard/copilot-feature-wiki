---
title: "Microsoft Teams on Windows: annotate over a single shared window"
slug: "microsoft-teams-annotations-on-teams-single-window-sharing-on-windows-os"
roadmapId: 555239
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Windows desktop lets presenters who share one app window, rather than the whole desktop, let participants annotate on it. The roadmap lists it as Launched. Existing meeting policy settings for annotations and Whiteboard decide who can use it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and the Teams service description lists screen sharing in Business and Enterprise plans. No licence specific to annotation is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","meeting-policy","screen-sharing","whiteboard","meeting-controls"]
sources:
  - title: "Microsoft 365 Roadmap item 555239"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555239"
    kind: "roadmap"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Manage chat for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
  - title: "Supported Microsoft Teams resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-teams-resources"
    kind: "docs"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["microsoft-teams-annotations-on-teams-single-window-sharing-on-macos","meeting-policy","microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari","microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin"]
controls:
  - governs: "Whether users can use annotations while screen sharing in Teams meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Collaborative annotations"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowAnnotations $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user meeting policy, On by default. Requires Whiteboard on. The content-sharing page names -AllowCollaborativeAnnotations; the cmdlet reference lists -AllowAnnotations."
  - governs: "Whether users can share Whiteboard in meetings, which annotations depend on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Whiteboard"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowWhiteboard $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user meeting policy. If Whiteboard or Collaborative annotations is disabled, users don't have access to annotations."
  - governs: "Whether a user can share a desktop or window in meetings (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode SingleApplication"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user. Single application allows application sharing; the setting decides what can be shared, not whether participants can annotate."
  - governs: "Setting specific to annotation on single-window shares or on Windows"
    scope: "tenant"
    ui: null
    api: null
    note: "The general annotation settings above apply; no separate control for this case is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-21T23:00:01"
changes:
  - date: "2026-12-01"
    note: "New briefing: annotation on single-window shares in Teams on Windows, with the meeting policy settings that govern annotations and screen sharing."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "b08f72f8790f02510388da79b3e06067"
---

## What's changing

Presenters using Teams on Windows desktop can share a single application window and let participants annotate directly on top of it, without sharing the whole desktop. Microsoft Learn documents annotations in general, a feature that allows participants to collaborate while sharing their screen in a Teams meeting, but has no page for this single-window case on Windows, so what follows about the window-sharing behaviour is the roadmap's description.

The roadmap item describes the presenter as the one who enables participants to annotate. Microsoft Learn states that by default Teams allows meeting attendees to use annotation while sharing a screen, and that administrators can turn it off for people and groups through meeting policies in the Teams admin center. The Teams settings and policies reference lists **Collaborative annotations** as **On** by default.

The roadmap item lists the change as **Launched**, with a target of March CY2026, in the General Availability and Targeted Release phases, for the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For tenants that keep screen sharing to single windows, this brings annotation to Windows presenters without asking them to expose their desktop. The Teams admin center's **Single application** screen sharing mode allows application sharing in the meeting, where **Entire screen** also allows full desktop sharing, so organisations that use it to limit what presenters show can offer annotation within that limit.

No admin action is needed for the capability to appear where meeting policy already allows annotations; each presenter then chooses whether to turn it on. Expect questions from presenters who see annotation offered on a window share for the first time, and check whether your meeting policies allow it for the people you expect.

## Risk assessment

**Data exposure**
- Sharing one window rather than the desktop narrows what participants see; annotations are drawn over content the presenter already shows. Where annotation output is kept is not described on the content-sharing page (see Open questions).

**Security & identity**
- No change to sign-in or identity. Who can annotate is decided per user by the **Collaborative annotations** meeting policy setting, which needs **Whiteboard** on as well.

**Autonomy & actions**
- No change: the feature takes no action on its own; a presenter starts it in a meeting.

**Change & support**
- Presenters may share a window expecting it to be view-only and find participants drawing on it. Brief presenters who run training sessions and client meetings on how to turn annotation on and off.

## Cost and licensing

- **Licence:** the Teams service description says Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists screen sharing as available in Teams Business and Enterprise plans. Annotation is a meeting capability within Teams; no licence specific to it is published.
- **Meter:** Microsoft publishes no meter or charge for annotation.
- **Indirect costs:** admin time to review meeting policies, and communication to Windows presenters.

## Scope

- **Users:** presenters using Teams on Windows desktop who share a single application window, and the participants in their meetings, subject to the meeting policy assigned to each user.
- **Platforms:** Desktop, as the roadmap record lists; the roadmap title names Windows OS.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Rollout:** General Availability and Targeted Release, status Launched, target March CY2026.
- **Prerequisites:** the content-sharing page says **Whiteboard** must be enabled before **Collaborative annotations** can be; if either is disabled, users don't have access to annotations.

## Governance guidance

### Before rollout
- Check which meeting policies have **Collaborative annotations** and **Whiteboard** turned on in the Teams admin center, and who those policies are assigned to.
- Check which meeting policies set **Screen sharing mode** to **Single application**, since those users share application windows rather than the full desktop.
- Decide whether groups that handle sensitive material should have annotations turned off through a separate meeting policy.

### At rollout
- Tell Windows presenters that participants can annotate on a single shared window when the presenter turns annotation on.
- Assign a policy with **Collaborative annotations** off to users who should not use annotations.

### After rollout
- Collect helpdesk questions about annotation on window shares and adjust policy assignments where needed.
- Watch Message center and the content-sharing Learn page for documentation specific to single-window annotation.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use annotations while screen sharing in Teams meetings</strong><br><small>User</small><br><small class="controls__note">Per-user meeting policy, On by default. Requires Whiteboard on. The content-sharing page names -AllowCollaborativeAnnotations; the cmdlet reference lists -AllowAnnotations.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Collaborative annotations <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowAnnotations $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can share Whiteboard in meetings, which annotations depend on</strong><br><small>User</small><br><small class="controls__note">Per-user meeting policy. If Whiteboard or Collaborative annotations is disabled, users don't have access to annotations.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Whiteboard <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowWhiteboard $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user can share a desktop or window in meetings (existing control)</strong><br><small>User</small><br><small class="controls__note">Per-user. Single application allows application sharing; the setting decides what can be shared, not whether participants can annotate.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode SingleApplication</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting specific to annotation on single-window shares or on Windows</strong><br><small>Tenant</small><br><small class="controls__note">The general annotation settings above apply; no separate control for this case is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All three settings are per-user meeting policy settings, edited in the Teams admin center under **Meetings** > **Meeting policies** or with Set-CsTeamsMeetingPolicy. **Collaborative annotations** depends on **Whiteboard**: if either is disabled, users don't have access to annotations. The content-sharing page names the PowerShell parameter -AllowCollaborativeAnnotations, while the Set-CsTeamsMeetingPolicy reference lists -AllowAnnotations; test in a non-production policy before scripting. Microsoft Learn documents no setting specific to annotation on single-window shares or on Windows at the time of writing (December 2026).

## Open questions

- Are annotations made on a single shared window saved anywhere after the meeting, and if so where? Watch the content-sharing Learn page.
- Does the Collaborative annotations policy of the presenter, the organiser or each participant decide whether a participant can annotate on a window share? Watch the content-sharing Learn page.
- Which of -AllowAnnotations and -AllowCollaborativeAnnotations is the current PowerShell parameter for the Collaborative annotations setting? Watch the Set-CsTeamsMeetingPolicy reference.

<!-- rationale
risk: Low. Annotation is drawn over a window the presenter already chose to show, and the per-user Collaborative annotations and Whiteboard meeting policy settings decide who can use it.
cost: Low. Screen sharing is part of the Teams Business and Enterprise plans in the Teams service description and no separate charge is published; the cost is admin time and presenter communication.
impact: Low. Only Windows desktop presenters who share a single window and choose to turn on annotation, and the participants in those meetings, notice the change.
-->

<!-- verifier-findings (2026-12-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: There is no change to sign-in or identity. | Found: Searched: Teams screen annotation sign in identity authentication presenter start annotations single window. Read content-sharing policies, the roadmap and sign-in-teams excerpts; none states that this change leaves sign-in and identity unchanged. | Fix: Remove 'No change to sign-in or identity.' Retain the following documented sentence about Collaborative annotations and Whiteboard.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Users / applicability: Annotation availability is subject to per-user meeting policy assignments. | Found: When you **Collaborative annotations** enable for users with an assigned policy, these users can use annotations | Fix: Replace the Users bullet with: 'Presenters using Teams on Windows desktop who share a single application window, and the participants in their meetings, subject to the Collaborative annotations and Whiteboard meeting policy settings.' The same cited article says external participants inherit the organiser's Whiteboard policy; narrowing the wording avoids implying that all dependencies follow each participant's own assignment without inferring annotation-specific inheritance. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing
-->
