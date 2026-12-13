---
title: "Microsoft Teams: new sharing panel in meetings"
slug: "microsoft-teams-new-sharing-panel-in-meetings-improved-content-discovery-and-ease-of-shari"
roadmapId: 502520
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft is redesigning the sharing panel in Teams meetings. Notice MC1317197 says the new experience is on by default with no tenant-level off switch; no immediate action is required, but Microsoft recommends telling users and help desk."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Except for joining meetings anonymously, each user must have a Teams licence before they can use Teams (Manage Teams licenses). A licence requirement specific to the redesigned sharing panel is not yet published (December 2026)."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","meeting-controls","screen-sharing","meeting-policy","adoption","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "MC1317197: (Updated) Microsoft Teams: A refreshed in-meeting experience with simpler controls and a smarter share panel"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1317197"
    kind: "message-center"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 502520"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502520"
    kind: "roadmap"
videos: []
related: ["meeting-policy","microsoft-teams-search-in-quick-sharing-experience","microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin","microsoft-teams-annotations-on-teams-single-window-sharing-on-windows-os"]
controls:
  - governs: "A tenant-wide switch for the new sharing panel"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1317197 says the experience is enabled by default and cannot be disabled at the tenant level."
  - governs: "Whether a user can share an entire screen, a single application, or neither in meetings (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy> -ScreenSharingMode <mode>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Per-user policy that controls whether a user can share a desktop and window in a Teams meeting. It is not documented as a control over the new panel."
confidence: "medium"
created: "2026-11-16"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-11-16"
    note: "First briefing for this item: a roadmap-only description, with existing content sharing meeting policy settings listed as the nearest documented controls."
  - date: "2026-11-16"
    note: "Corrected after verification: default is on per MC1317197 (no tenant-level off switch), scope widened to Windows, Mac and web, notice rollout windows added, and the content sharing path now includes the policy step."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected the Screen sharing mode PowerShell call to Set-CsTeamsMeetingPolicy -Identity <policy> -ScreenSharingMode <mode>, linked to the cmdlet reference."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 61 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 78 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected the screen sharing mode statements (Learn says it controls whether a user can share a desktop and window in a meeting), ended the admin path at Screen sharing mode, and added the Teams licence requirement."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 83 statements confirmed"
  - date: "2026-12-02"
    note: "Roadmap now gives a January CY2027 preview and a February CY2027 target (was January CY2027), with Preview replacing Targeted Release; the page notes these disagree with MC1317197's 2026 schedule."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-13"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 72
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "0106b57d804cfcf983b0682b607c5e0c"
---

## What's changing

Microsoft plans a new sharing panel for Teams meetings. The roadmap item says the panel in today's meetings is the default place for content discoverability and sharing, and that the new interface is intended to modernise and simplify default tasks such as window sharing, and to make sharing options and file sharing easier to find. Microsoft Learn does not describe the new panel yet (December 2026), so what follows about its behaviour comes from the roadmap item and Microsoft's notice.

Microsoft's notice MC1317197, which is associated with roadmap items 560321 and 502520, says the redesigned share panel may include live previews of screens and windows, a tabbed layout and a two-step share confirmation to reduce accidental sharing; it labels its share panel screenshot "not final UI". The notice says the new experience is enabled by default and cannot be disabled at the tenant level. During rollout, users may opt in early and can temporarily return to the previous experience from Teams settings. That opt-out is controlled by individual users and cannot be managed at the tenant level; Microsoft says it is a temporary adoption aid that will be retired in a future release, with advance notice in a separate Message Center post.

The roadmap record lists the item as In development, with a preview date of January CY2027 and a target date of February CY2027. These are Microsoft's targets, not commitments. Release phases are Preview and General Availability; platforms are Desktop and Mac; clouds are Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

MC1317197 (updated 23 September 2026) gives an earlier schedule: Targeted Release of the redesigned meeting controls from late July to mid-August 2026, with redesigned sharing controls beginning in September 2026; General Availability in Worldwide from mid-October to late October 2026; in GCC and GCC High from late October to mid-December 2026; and in DoD from mid-December 2026 to early January 2027. The roadmap record, modified on 1 December 2026, now places preview in January CY2027 and the target in February CY2027. The two disagree, and the notice has not been updated since September 2026. MC1317197 sets no act-by date.

## Why it matters

This changes the screen every presenter uses to choose what to show in a meeting. Expect help desk questions about where window, screen and file options have moved, and about the new confirmation step before sharing starts. Because MC1317197 says the experience is on by default with no tenant-level switch, the work is communication, not configuration.

The dates are unsettled: the notice's sharing controls rollout was due to begin in September 2026, while the roadmap now targets preview in January CY2027 and release in February CY2027. Check a current Teams desktop client in your tenant before assuming the change is still ahead. Microsoft recommends communicating the redesigned controls to users, help desk and internal support teams, and updating internal documentation and training to reflect the updated share panel experience.

## Risk assessment

**Data exposure**
- The roadmap describes more discoverable file sharing, but does not say which files the panel lists or where they come from. What a user may share in a meeting stays governed by the content sharing settings in their meeting policy, such as Screen sharing mode; Microsoft has not said the new panel changes them.
- MC1317197 says the redesign is meant to reduce accidental shares of unintended content, including through a two-step share confirmation. In the wiki's view this lowers, rather than raises, the chance of a presenter showing the wrong window.

**Security & identity**
- No change documented: neither the roadmap item nor MC1317197 mentions new permissions, identity or authentication.

**Autonomy & actions**
- No change documented: the sources describe user-driven sharing only.

**Change & support**
- A new layout, tabs and a confirmation step will prompt support questions from regular presenters. MC1317197 says the experience cannot be disabled at the tenant level, so plan communications rather than a configuration change.
- The temporary opt-out back to the previous experience is set by each user in Teams settings and will be retired later, so expect users who opted out to meet the new panel a second time.

## Cost and licensing

Except for joining Teams meetings anonymously, each user in the organisation must have a Teams licence before they can use Teams, according to the Learn page Manage Teams licenses. A licence requirement specific to the redesigned sharing panel is not yet published (December 2026).

The cost the sources show is indirect: admin time to check meeting policies, and the communications and training work MC1317197 recommends.

## Scope

The roadmap record lists Microsoft Teams on Desktop and Mac, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, with release phases Preview and General Availability.

MC1317197 gives a wider scope: all Teams work and school users joining meetings, on Teams for Windows desktop, Teams for Mac desktop and Teams for the web. It lists Teams (consumer), iOS, Android, Teams Rooms and Linux as not in scope. Where a user on Teams in a web browser is assigned the **Single application** value of Screen sharing mode, Learn says that setting functions as **Not enabled**.

A Teams licence is needed to use Teams (see Cost and licensing). Microsoft has not published a role or prerequisite specific to the new panel; Screen sharing mode is a per-user meeting policy setting.

## Governance guidance

### Before rollout
- Check a current Teams desktop client in your tenant for the new panel, since MC1317197's sharing rollout dates have passed while the roadmap now targets January CY2027 for preview and February CY2027 for release.
- Review the **Screen sharing mode** value on each meeting policy in the Teams admin center (Meetings > Meeting policies > policy > Content sharing > Screen sharing mode) so you know who can share an entire screen, a single application or nothing.
- Draft a short note for presenters and help desk staff on the new layout, the two-step share confirmation and the temporary user opt-out in Teams settings.
- Track MC1317197 and roadmap item 502520 in Message center for updated dates.

### At rollout
- Test the panel on Windows and Mac desktop with users assigned each Screen sharing mode value, and record what the panel shows for each.
- Update internal guides and training material that show the old sharing panel, as MC1317197 recommends.

### After rollout
- Compare help desk tickets about sharing in meetings before and after the change.
- Watch Message center for the separate post Microsoft says will announce retirement of the user opt-out, and tell users who opted out before it is removed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>A tenant-wide switch for the new sharing panel</strong><br><small>Tenant</small><br><small class="controls__note">MC1317197 says the experience is enabled by default and cannot be disabled at the tenant level.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a user can share an entire screen, a single application, or neither in meetings (existing control)</strong><br><small>User</small><br><small class="controls__note">Per-user policy that controls whether a user can share a desktop and window in a Teams meeting. It is not documented as a control over the new panel.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -ScreenSharingMode &lt;mode&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to the new sharing panel at the time of writing (December 2026), and the Set-CsTeamsMeetingPolicy reference lists no parameter for it. MC1317197 says the experience cannot be disabled at the tenant level; the temporary opt-out it describes is set by individual users in Teams settings and cannot be managed at the tenant level.

The second row is an existing control, not a control over the new panel: Screen sharing mode is a per-user policy that controls whether a user can share a desktop and window in a Teams meeting. How the redesigned panel presents an option that this setting turns off is not yet documented (December 2026).

## Open questions

- When does the new sharing panel reach each cloud: on MC1317197's 2026 schedule, or the roadmap's January CY2027 preview and February CY2027 target? Watch for an update to MC1317197.
- How will the new panel show options that a meeting policy turns off, such as Screen sharing mode set to **Not enabled** or **Single application**?
- Which files does the panel offer for file sharing, and from which locations?
- When will Microsoft retire the user-level toggle that returns to the previous experience? MC1317197 says a separate Message Center post will give advance notice.
- Does the new panel carry a licence requirement beyond the Teams licence?

<!-- rationale
risk: Low. The change redesigns how presenters choose what to share; Microsoft has not said it reaches new data, and the existing Screen sharing mode meeting policy setting still decides what each user may share.
cost: Low. The cost the sources show is admin and communications time. Teams needs a Teams licence; a licence requirement specific to the new panel is not yet published.
impact: High. MC1317197 says the redesigned experience is enabled by default for all Teams work and school users joining meetings on Windows desktop, Mac desktop and the web, and cannot be disabled at the tenant level.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout, first bullet / date: MC1317197's sharing rollout dates have passed. | Found: General Availability (DoD): We will begin rolling out in mid-December 2026 (previously late November) and expect to complete by early January 2027 (previously late December 2026). | Fix: Replace the first Before rollout bullet with: 'Check a current Teams desktop client in your tenant for the new panel, since MC1317197 scheduled sharing controls to begin rolling out in September 2026 while the roadmap now targets January CY2027 for preview and February CY2027 for release.' This refers only to the elapsed start date, not the still-current GCC/GCC High and future DoD windows.
-->
