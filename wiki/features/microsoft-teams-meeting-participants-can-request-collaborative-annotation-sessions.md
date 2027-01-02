---
title: "Microsoft Teams: meeting participants can ask to start collaborative annotations on a shared screen"
slug: "microsoft-teams-meeting-participants-can-request-collaborative-annotation-sessions"
roadmapId: 89975
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams meeting participants who are not sharing can ask the presenter to start collaborative annotations; the presenter approves. Organisers choose who can start annotations. Admins govern annotations through meeting policy."
status: "launched"
releasePhase: ["General Availability","Targeted Release (Entire Organization)"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Teams is licensed through qualifying Microsoft 365 offerings or a standalone Teams SKU. Microsoft has not published a licensing requirement specific to collaborative annotations or its request flow."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","screen-sharing","meeting-policy","meeting-controls","whiteboard","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 89975"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=89975"
    kind: "roadmap"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy (MicrosoftTeams)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
  - title: "onlineMeetingBase resource type"
    url: "https://learn.microsoft.com/graph/api/resources/onlinemeetingbase?view=graph-rest-beta"
    kind: "docs"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Use annotation while sharing your screen in Microsoft Teams"
    url: "https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473"
    kind: "docs"
  - title: "Manage data for Microsoft Whiteboard"
    url: "https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations?view=o365-worldwide"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage who can present and request control in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control"
    kind: "learn"
videos: []
related: ["screen-sharing","meeting-policy","teams-premium"]
controls:
  - governs: "Which users can use collaborative annotations in Teams meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Collaborative annotations"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowAnnotations $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy. Requires Whiteboard to be enabled. The content sharing page names the parameter -AllowCollaborativeAnnotations; the cmdlet reference lists -AllowAnnotations."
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
    note: "Per-user policy. If Whiteboard is disabled, users don't have access to annotations."
  - governs: "Admin default or enforcement for who can start annotations (Everyone or Active sharer)"
    scope: "tenant"
    ui: null
    api: null
    note: "Organisers and co-organisers set this per meeting in Meeting options under Participation, according to the roadmap item."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-12-06"
    note: "New briefing: participant requests for collaborative annotations, with the meeting policy settings that govern annotations."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 39 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected annotation storage and snapshots (saved to Whiteboard files in OneDrive), narrowed approval to participant requests, cited Microsoft Support for the request flow, and set licensing to included with Teams."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 49
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "0f5e1cf10f60e33aa4beb778df0cf979"
---

## What's changing

In Teams meetings, a participant who is not sharing their screen can now ask to start a collaborative annotation session while someone else is sharing a screen or window. According to the roadmap item, the active sharer (the presenter) must approve the request before annotations start for everyone in the meeting.

The roadmap item also describes a new Meeting options setting under **Participation** that lets organisers and co-organisers decide who can start annotations: **Everyone**, which is the default, or **Active sharer**. [Microsoft Support](https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473) documents selecting **Annotate** > **Request** while someone else presents and annotating after presenter approval; the **Everyone**/**Active sharer** Meeting options choice is described by the roadmap.

Annotations themselves are already governed by meeting policy. Microsoft's content sharing policy page describes **Collaborative annotations** as a per-user policy setting that lets users "use annotations, a feature that allows participants to collaborate while sharing their screen in a Teams meeting", and says it needs **Whiteboard** to be enabled first.

The roadmap item lists the feature as Launched, with a target of May CY2026, for Desktop and Mac, in General Availability and Targeted Release (Entire Organization).

## Why it matters

The change is about who can start an annotation session: with the roadmap's default of **Everyone**, participants who are not sharing can ask, and the presenter decides. Presenters will receive these requests in meetings without anyone in IT choosing this, so expect questions from presenters about what the request means and whether to accept it.

Microsoft Learn documents no admin setting specific to the request flow at the time of writing (December 2026). The lever admins have is the **Collaborative annotations** meeting policy setting (and the **Whiteboard** setting it depends on), which decides whether users can use annotations at all.

## Risk assessment

**Data exposure**
- Annotations draw over content that is already being shared: once the presenter approves a request, the participant can annotate on the screen and everyone in the meeting can see the annotations ([Microsoft Support](https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473)). Participants can save annotation snapshots to a Whiteboard file to view later. Whiteboards created in Teams meetings are stored in the OneDrive of the person who starts the whiteboard ([Manage data for Microsoft Whiteboard](https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations?view=o365-worldwide)). Microsoft does not document where annotations that are not saved as a snapshot are kept or for how long; check before allowing annotations in meetings that handle regulated content.

**Security & identity**
- The roadmap item puts the presenter's approval between a request and the start of annotations, so a participant's request alone does not start annotations on the presenter's screen. Which participant's meeting policy (the requester's, the presenter's or the organiser's) decides whether the request option appears is not documented.

**Autonomy & actions**
- A participant's annotation request does not start annotations until the active sharer approves it.

**Change & support**
- Presenters on desktop and Mac can receive annotation requests that require their approval. Organisers who want only the presenter to start annotations must change **Active sharer** per meeting in Meeting options; no admin default for that choice is documented.

## Cost and licensing

Teams is licensed through qualifying Microsoft 365 offerings or a standalone Teams SKU. Microsoft has not published a licensing requirement specific to collaborative annotations or its request flow ([Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description)). The [content sharing meeting policy page](https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing) describes the **Collaborative annotations** setting without naming a licence, and the [Teams Premium licensing page](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams) does not list annotations among Teams Premium features.

The cost an organisation can see is indirect: reviewing meeting policies and briefing presenters and organisers.

## Scope

- **Users:** meeting participants who are not sharing, presenters who share a screen or window, and organisers and co-organisers who set Meeting options (roadmap item).
- **Admin control:** the per-user **Collaborative annotations** and **Whiteboard** settings in Teams meeting policies, configured in the Teams admin center or with `Set-CsTeamsMeetingPolicy`.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop and Mac.
- **Release:** General Availability and Targeted Release (Entire Organization); status Launched, target May CY2026.

## Governance guidance

### Before rollout
- Check which meeting policies have **Collaborative annotations** turned on (Teams admin center > Meetings > Meeting policies > policy > Content sharing), since those users can use annotations and so the new request flow.
- Check the **Whiteboard** setting in the same policies, because the content sharing page says annotations are unavailable when Whiteboard is disabled.
- Decide whether groups that present sensitive material (board, HR, legal) should have **Collaborative annotations** turned off in their meeting policy.

### At rollout
- Tell presenters that participants can now ask to annotate their shared screen and that nothing starts until they approve.

### After rollout
- Test in a pilot meeting on Windows desktop and Mac which participant's meeting policy decides whether the request option appears.
- Watch the `Set-CsTeamsMeetingPolicy` reference and the content sharing policy page for an admin default or enforcement for who can start annotations.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use collaborative annotations in Teams meetings</strong><br><small>User</small><br><small class="controls__note">Per-user policy. Requires Whiteboard to be enabled. The content sharing page names the parameter -AllowCollaborativeAnnotations; the cmdlet reference lists -AllowAnnotations.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Collaborative annotations <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowAnnotations $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can share Whiteboard in meetings, which annotations depend on</strong><br><small>User</small><br><small class="controls__note">Per-user policy. If Whiteboard is disabled, users don't have access to annotations.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Whiteboard <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowWhiteboard $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin default or enforcement for who can start annotations (Everyone or Active sharer)</strong><br><small>Tenant</small><br><small class="controls__note">Organisers and co-organisers set this per meeting in Meeting options under Participation, according to the roadmap item.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Collaborative annotations** and **Whiteboard** are per-user meeting policy settings; the content sharing page says annotations are unavailable if either is disabled, so turning off Whiteboard for a policy also removes annotations. Microsoft's pages disagree on the PowerShell parameter: the content sharing page gives `-AllowCollaborativeAnnotations`, while the `Set-CsTeamsMeetingPolicy` reference lists `-AllowAnnotations` and does not list `-AllowCollaborativeAnnotations` at the time of writing (December 2026). The table uses the reference.

The choice between **Everyone** and **Active sharer** is made per meeting by organisers and co-organisers in Meeting options, according to the roadmap item. Microsoft Learn documents no meeting policy setting, cmdlet parameter or Microsoft Graph `onlineMeeting` property that sets or enforces it at the time of writing.

## Open questions

- Whose meeting policy decides whether a participant can request annotations: the requester's, the active sharer's or the organiser's? Watch the content sharing policy page.
- Will admins get a meeting policy default or enforcement for who can start annotations (Everyone or Active sharer), as they have for [**Who can present**](https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control)? Watch Message center and the `Set-CsTeamsMeetingPolicy` reference.
- Where are annotations that are not saved as a snapshot kept, and are they retained after the meeting? Watch the content sharing policy page and the Microsoft Support annotation page.
- Is there a licensing requirement specific to collaborative annotations or the request flow? Watch the Teams licensing pages.

<!-- rationale
risk: Low. A participant's annotation request does not start annotations until the active sharer approves it, and the Collaborative annotations meeting policy setting decides which users can use annotations at all.
cost: Low. The only cost shown is admin time and user communication; Teams is licensed through qualifying Microsoft 365 offerings or a standalone Teams SKU, and Microsoft has not published a licensing requirement specific to collaborative annotations.
impact: Medium. Presenters and participants in Teams meetings on desktop and Mac see a new request and approval step, and organisers get a new Meeting options choice.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Teams admin center > Meetings > Meeting policies > policy > Content sharing is the place to check Collaborative annotations. | Found: In the left navigation of the Teams admin center, go to Meetings > Meeting policies. Select the policy that you want to edit. Go to the Content sharing section. Select the settings you want to use. | Fix: Replace the first Before rollout bullet's parenthetical path with 'Teams admin center > Meetings > Meeting policies > policy > Content sharing > Collaborative annotations', matching controls[0].ui and https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing
-->
