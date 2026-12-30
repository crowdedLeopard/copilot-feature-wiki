---
title: "Microsoft Teams on Mac: annotate over a single shared window"
slug: "microsoft-teams-annotations-on-teams-single-window-sharing-on-macos"
roadmapId: 559611
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Mac lets presenters who share one app window, rather than the whole desktop, let participants annotate on it. The roadmap lists it as Launched. Existing meeting policy settings for annotations and Whiteboard decide who can use it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "May CY2026"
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
tags: ["teams","macos","meeting-policy","screen-sharing","whiteboard"]
sources:
  - title: "Microsoft 365 Roadmap item 559611"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559611"
    kind: "roadmap"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
  - title: "Manage chat for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari","microsoft-teams-prevent-presence-transition-to-do-not-disturb-setting-when-screen-sharing"]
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
    note: "Per-user meeting policy. Requires Whiteboard on. The content-sharing page names the parameter -AllowCollaborativeAnnotations; the cmdlet reference lists -AllowAnnotations."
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
  - governs: "Setting specific to annotation on single-window shares or on macOS"
    scope: "tenant"
    ui: null
    api: null
    note: "The general annotation settings above apply; no separate control for this case is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-02T23:00:40"
changes:
  - date: "2026-11-30"
    note: "New briefing: annotation on single-window shares in Teams on Mac, with the meeting policy settings that govern annotations."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 40 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 40 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 43 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 42
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "aa584f258a141060a13886971e4be45e"
---

## What's changing

Presenters using Teams on Mac can share a single application window and let participants annotate directly on top of it, without sharing the whole desktop. Microsoft Learn documents annotations in general, a feature that lets participants collaborate while a presenter shares their screen in a Teams meeting, but has no page for this macOS window-sharing case, so what follows about the Mac behaviour is the roadmap's description.

The roadmap item describes the presenter as the one who enables participants to annotate. Microsoft Learn states that by default Teams allows meeting attendees to use annotation while sharing a screen, and that administrators can turn it off for people and groups through meeting policies in the Teams admin center.

The roadmap item lists the change as **Launched**, with a target of May CY2026, in the General Availability and Targeted Release phases, for the Mac platform and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For tenants that keep screen sharing to single windows, this brings annotation to Mac presenters without asking them to expose their desktop. The Teams admin center's **Single application** screen sharing mode allows application sharing only, so organisations that use it to limit what presenters show can now offer annotation on Mac within that limit.

No admin action is needed for the capability to appear where meeting policy already allows annotations; each presenter then chooses whether to turn it on. Expect questions from Mac users who see annotation for the first time on a window share, and check whether your meeting policies allow it for the people you expect.

## Risk assessment

**Data exposure**
- Sharing one window rather than the desktop narrows what participants see; annotations are drawn over content the presenter already shows. Where annotation output is stored is not described on the content-sharing page (see Open questions).

**Security & identity**
- No change to sign-in or identity. Who can annotate is decided per user by the **Collaborative annotations** meeting policy setting, which needs **Whiteboard** on as well.

**Autonomy & actions**
- No change: the feature takes no action on its own; a presenter starts it in a meeting.

**Change & support**
- Mac presenters may share a window expecting it to be view-only and find participants drawing on it. Brief presenters on how to turn annotation on and off before training sessions and client meetings.

## Cost and licensing

- **Licence:** the Teams service description says Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists screen sharing as available in Teams Business and Enterprise plans. Annotation is a meeting capability within Teams; no licence specific to it is published.
- **Meter:** Microsoft publishes no meter or charge for annotation.
- **Indirect costs:** admin time to review meeting policies, and communication to Mac presenters.

## Scope

- **Users:** presenters using Teams on Mac who share a single application window, and the participants in their meetings, subject to the meeting policy assigned to each user.
- **Platforms:** Mac, as the roadmap record lists.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Rollout:** General Availability and Targeted Release, status Launched, target May CY2026.
- **Prerequisites:** the content-sharing page says **Whiteboard** must be enabled before **Collaborative annotations** can be; if either is disabled, users don't have access to annotations.

## Governance guidance

### Before rollout
- Check which meeting policies have **Collaborative annotations** and **Whiteboard** turned on in the Teams admin center, and who those policies are assigned to.
- Decide whether groups that handle sensitive material should have annotations turned off through a separate meeting policy.

### At rollout
- Tell Mac presenters that participants can now annotate on a single shared window when the presenter turns annotation on.
- Assign a policy with **Collaborative annotations** off to users who should not use annotations.

### After rollout
- Collect helpdesk questions from Mac users about annotation on window shares and adjust policy assignments where needed.
- Watch Message center and the content-sharing Learn page for macOS-specific documentation.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use annotations while screen sharing in Teams meetings</strong><br><small>User</small><br><small class="controls__note">Per-user meeting policy. Requires Whiteboard on. The content-sharing page names the parameter -AllowCollaborativeAnnotations; the cmdlet reference lists -AllowAnnotations.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Collaborative annotations <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowAnnotations $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can share Whiteboard in meetings, which annotations depend on</strong><br><small>User</small><br><small class="controls__note">Per-user meeting policy. If Whiteboard or Collaborative annotations is disabled, users don't have access to annotations.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Whiteboard <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowWhiteboard $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting specific to annotation on single-window shares or on macOS</strong><br><small>Tenant</small><br><small class="controls__note">The general annotation settings above apply; no separate control for this case is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both settings are per-user meeting policy settings. The content-sharing page says annotations need **Whiteboard** enabled first, and that if **Whiteboard** or **Collaborative annotations** is disabled, users don't have access to annotations. Learn also says meeting organisers can't turn annotation off themselves; administrators do it through meeting policies.

The two Microsoft pages name the PowerShell parameter differently: the content-sharing page gives `-AllowCollaborativeAnnotations`, while the Set-CsTeamsMeetingPolicy reference lists `-AllowAnnotations` and, at the time of writing (November 2026), does not list `-AllowCollaborativeAnnotations` in its syntax. The table gives the reference's parameter. Microsoft Learn documents no setting specific to annotation on single-window shares or on macOS.

## Open questions

- Does the **Collaborative annotations** policy that applies come from the presenter, the meeting organiser or each participant, and do external and guest participants inherit the organiser's policy as they do for Whiteboard? Watch the content-sharing Learn page.
- Where are annotations made over a shared window stored, if anywhere, and are they covered by retention or audit? Watch the content-sharing page and Message center.
- Is `-AllowCollaborativeAnnotations` or `-AllowAnnotations` the parameter that governs annotations in current Teams clients? Watch the Set-CsTeamsMeetingPolicy reference.
- Is the Mac window-sharing behaviour documented separately from annotation on Windows? Watch Message center.

<!-- rationale
risk: Low. Participants draw on content the presenter already chose to show, and sharing one window exposes less than sharing the desktop; the Collaborative annotations meeting policy setting governs who can use annotations.
cost: Low. Teams is licensed through qualifying Microsoft 365 offerings or as a standalone SKU, and Microsoft publishes no separate licence or charge for annotation; the cost is admin time to check meeting policies and tell Mac presenters.
impact: Low. Only Mac presenters who share a single window and choose to turn on annotation, and the participants in those meetings, notice the change.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The change makes no change to sign-in or identity. | Found: Searched: Teams annotations single window macOS sign-in identity automatic autonomous admin action; "Teams" "annotation" "sign-in" "identity". Read roadmap, content-sharing guidance and sign-in search excerpts; none states this assurance. | Fix: Remove 'No change to sign-in or identity.' Keep the following sentence about the Collaborative annotations and Whiteboard meeting-policy settings.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on its own and introduces no autonomous behaviour. | Found: Searched: "Teams" "annotations" "automatically"; Teams annotations single window macOS sign-in identity automatic autonomous admin action. Read roadmap and content-sharing guidance; presenter initiation is stated, not this broader assurance. | Fix: Replace 'No change: the feature takes no action on its own; a presenter starts it in a meeting.' with 'The roadmap describes the presenter as enabling participants to annotate.'
-->
