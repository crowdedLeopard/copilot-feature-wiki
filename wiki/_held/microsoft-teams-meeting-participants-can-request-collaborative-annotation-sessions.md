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
  model: "unknown"
  notes: "Not yet published. The content sharing policy page names no licence for Collaborative annotations, and the Teams Premium licensing page does not list annotations among its features."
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
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 33
  unconfirmed: 2
  contradicted: 4
  attempts: 1
  hash: "f687446cc38c6908c2913af7778ecc1a"
---

## What's changing

In Teams meetings, a participant who is not sharing their screen can now ask to start a collaborative annotation session while someone else is sharing a screen or window. According to the roadmap item, the active sharer (the presenter) must approve the request before annotations start for everyone in the meeting.

The roadmap item also describes a new Meeting options setting under **Participation** that lets organisers and co-organisers decide who can start annotations: **Everyone**, which is the default, or **Active sharer**. Microsoft Learn does not describe the request and approval flow or this Meeting options setting at the time of writing (December 2026), so what follows about their behaviour is the roadmap's description.

Annotations themselves are already governed by meeting policy. Microsoft's content sharing policy page describes **Collaborative annotations** as a per-user policy setting that lets users "use annotations, a feature that allows participants to collaborate while sharing their screen in a Teams meeting", and says it needs **Whiteboard** to be enabled first.

The roadmap item lists the feature as Launched, with a target of May CY2026, for Desktop and Mac, in General Availability and Targeted Release (Entire Organization).

## Why it matters

The change is about who can start an annotation session: with the roadmap's default of **Everyone**, participants who are not sharing can ask, and the presenter decides. Presenters will receive these requests in meetings without anyone in IT choosing this, so expect questions from presenters about what the request means and whether to accept it.

Microsoft Learn documents no admin setting specific to the request flow at the time of writing (December 2026). The lever admins have is the **Collaborative annotations** meeting policy setting (and the **Whiteboard** setting it depends on), which decides whether users can use annotations at all.

## Risk assessment

**Data exposure**
- Annotations draw over content that is already being shared, so a participant who starts a session sees nothing new. Microsoft Learn does not say where annotation content is stored or whether it persists after the meeting; check before allowing annotations in meetings that handle regulated content.

**Security & identity**
- The roadmap item puts the presenter's approval between a request and the start of annotations, so a participant's request alone does not start annotations on the presenter's screen. Which participant's meeting policy (the requester's, the presenter's or the organiser's) decides whether the request option appears is not documented.

**Autonomy & actions**
- No change: nothing starts without a person approving it.

**Change & support**
- Presenters on desktop and Mac will see approval prompts they have not seen before. Organisers who want only the presenter to start annotations must change **Active sharer** per meeting in Meeting options; no admin default for that choice is documented.

## Cost and licensing

Microsoft has not published which licence covers collaborative annotations or the new request flow. The [content sharing meeting policy page](https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing) describes the **Collaborative annotations** setting without naming a licence, and the [Teams Premium licensing page](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams) does not list annotations among Teams Premium features.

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
- Tell organisers of sensitive meetings that they can set who can start annotations to **Active sharer** under **Participation** in Meeting options.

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
- Will admins get a meeting policy default or enforcement for who can start annotations (Everyone or Active sharer), as they have for **Who can present**? Watch Message center and the `Set-CsTeamsMeetingPolicy` reference.
- Where is annotation content stored during and after the meeting, and is it kept? Watch the content sharing policy page.
- Which licence covers collaborative annotations and the request flow? Watch the Teams licensing pages.

<!-- rationale
risk: Low. Annotations start only after the active sharer approves the request, and the Collaborative annotations meeting policy setting decides which users can use annotations at all.
cost: Low. The only cost shown is admin time and user communication; Microsoft has not published which licence covers collaborative annotations.
impact: Medium. Presenters and participants in Teams meetings on desktop and Mac see a new request and approval step, and organisers get a new Meeting options choice.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: A participant who starts an annotation session sees nothing new. | Found: Searched: Teams annotation shared screen data access content sees background content. Read content-sharing policy and Support's complete annotation page, including snapshots and restarted sessions; neither states that starting annotations reveals no additional content. | Fix: Remove 'so a participant who starts a session sees nothing new'; retain only the statement that annotations are drawn over shared content.
- [contradicted, blocker] Risk assessment: Data exposure; Open questions: storage / absence: Microsoft does not document where annotation content is stored. | Found: Whiteboards are created in the OneDrive folder of the person who starts the whiteboard. SharePoint isn't yet supported. This process applies to all whiteboards created in the standalone Whiteboard applications, and in Microsoft Teams meetings, chats, and channels. | Fix: Replace the storage gap with: 'Annotation snapshots can be saved to Whiteboard files. Whiteboards created in Teams meetings are stored in the OneDrive of the person who starts the whiteboard.' Cite https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473 and https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations?view=o365-worldwide. Narrow the storage open question to unsaved annotation-session data rather than saved snapshots. | Source: https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations?view=o365-worldwide
- [contradicted, blocker] Risk assessment: Data exposure; Open questions: persistence / absence: Whether annotation content can persist after a meeting is undocumented. | Found: Want to look back at the annotations from your Whiteboard session later? Take a snapshot to automatically save the annotations to a Whiteboard file. | Fix: Replace the persistence gap with: 'Participants can save annotation snapshots to a Whiteboard file to view later.' Cite https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473. Narrow the open question to retention of unsaved annotations; do not imply saved snapshots cannot be retained. | Source: https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473
- [contradicted, blocker] Risk assessment: Autonomy & actions; rationale: risk / behaviour: Annotations start only after the active sharer approves a request. | Found: Turn annotation on: Bring your cursor to the top of the screen you're sharing to surface the presenter toolbar. Select Annotate. | Fix: Narrow the risk rationale and Autonomy & actions bullet to: 'A participant's annotation request does not start annotations until the active sharer approves it.' Presenter-initiated annotations do not require a separate request approval. The roadmap supports the narrower sentence. | Source: https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473
- [unsupported, major] Risk assessment: Change & support / behaviour: Presenters will see approval prompts they have not seen before. | Found: Searched: Teams collaborative annotations request approval active sharer Participation who can start annotations admin policy Graph. Read roadmap description and Support request instructions; they describe current requests and approval, not the history of prompts presenters previously saw. | Fix: Replace 'Presenters on desktop and Mac will see approval prompts they have not seen before' with 'Presenters on desktop and Mac can receive annotation requests that require their approval.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: documentation caveat / absence: Microsoft Learn does not describe the new request-and-approval flow or the Everyone/Active sharer Meeting Options choice. | Found: Searched: Teams collaborative annotations request approval active sharer Participation who can start annotations admin policy Graph; "who can start annotations" "Active sharer". Read Learn results and content-sharing policy; Support documents requests, but Learn results do not. | Fix: Replace the caveat with: 'Microsoft Support documents selecting Annotate > Request while someone else presents and annotating after presenter approval; the Everyone/Active sharer Meeting Options choice is described by the roadmap.' Cite https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; Open questions; rationale: cost / licensing: The licensing model is unknown because Microsoft has not published which licence specifically covers annotations or the request flow. | Found: Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. | Fix: Set licensing.model to 'included'. Replace the licensing notes and first licensing sentence with: 'Teams is licensed through qualifying Microsoft 365 offerings or a standalone Teams SKU. Microsoft has not published a licensing requirement specific to collaborative annotations or its request flow.' Cite https://learn.microsoft.com/office365/servicedescriptions/teams-service-description and use the same narrower gap in the cost rationale and licensing open question. | Source: https://learn.microsoft.com/office365/servicedescriptions/teams-service-description
- [supported, minor] Risk assessment: Data exposure / behaviour: Annotations are drawn over the content being shared. | Found: Once your request is approved by the presenter, you can annotate on the screen and everyone in the meeting will be able to see your annotations. | Fix: Cite https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473 for the statement that annotations are drawn on the shared screen. | Source: https://support.microsoft.com/office/use-annotation-while-sharing-your-screen-in-microsoft-teams-876ba527-7112-437e-b410-5aec7363c473
- [supported, minor] Open questions: admin default as for Who can present / behaviour: Administrators have a meeting-policy default for Who can present. | Found: This setting is a per-user policy that lets you choose the default value for the Who can present setting that organizers see in their Meeting options. | Fix: Cite https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control for the Who can present comparison, or remove 'as they have for Who can present'. | Source: https://learn.microsoft.com/microsoftteams/meeting-who-present-request-control
- [contradicted, minor] Governance guidance: At rollout, organiser instruction; controls / consistency: The checklist tells organisers to set Active sharer, but the controls table has no row for that per-meeting control. | Found: Tell organisers of sensitive meetings that they can set who can start annotations to Active sharer under Participation in Meeting options. / Admin default or enforcement for who can start annotations ... Not yet documented | Fix: The At rollout checklist's Active sharer instruction has no corresponding organiser-control row; controls[2] concerns an absent admin default instead. Remove that checklist bullet, retaining the already documented description in What's changing; do not add an unverified control row.
-->
