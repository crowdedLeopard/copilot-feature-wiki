---
title: "Microsoft Teams: Facilitator on mobile takes notes of in-person conversations with speaker attribution"
slug: "microsoft-teams-focus-on-the-conversation-while-facilitator-in-teams-mobile-takes-the-note"
roadmapId: 579864
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Facilitator in Teams on Android and iOS will transcribe in-person conversations and attribute speakers. Microsoft says it reaches Microsoft 365 Copilot users automatically from mid-December 2026; decide who should have Facilitator first."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Learn states Facilitator is included with a Microsoft Copilot licence and subject to available capacity; MC1577158 says the feature is available automatically to all users with a Microsoft 365 Copilot licence. No price or meter specific to mobile speaker attribution is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","facilitator","mobile","speaker-attribution","meeting-transcripts","m365-copilot","privacy","app-management"]
sources:
  - title: "MC1577158: Microsoft Teams mobile: Take notes with Facilitator for in-person conversations, now with speaker attribution"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1577158"
    kind: "message-center"
  - title: "Microsoft 365 Roadmap 579864"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579864"
    kind: "roadmap"
  - title: "Set up Facilitator in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft Facilitator"
    url: "https://learn.microsoft.com/purview/ai-teams-facilitator"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "docs"
videos: []
related: ["app-management","microsoft-teams-ai-powered-notes-for-in-person-meetings-with-facilitator-in-teams-rooms-on","meeting-transcripts","microsoft-teams-ai-powered-notes-for-in-person-meetings-with-facilitator-in-teams-r-560318"]
controls:
  - governs: "Who can use Facilitator: everyone, specific users or groups, or no one"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Built-in Teams agents > agent > Edit availability"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Covers Facilitator as a whole, not mobile capture alone. The cmdlet reference does not say it covers the Built-in Teams agents page."
  - governs: "Whether Facilitator is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Facilitator > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Learn says Facilitator is allowed by default unless all apps are blocked for the organisation."
  - governs: "A switch specific to mobile note-taking or speaker attribution"
    scope: "tenant"
    ui: null
    api: null
    note: "Not yet documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-19"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:11:24"
changes:
  - date: "2026-11-19"
    note: "First briefing: roadmap-only for speaker attribution on mobile; Learn documents Facilitator licensing and availability controls but nothing mobile-specific."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 62 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: added the documented Update-M365TeamsApp availability command, and removed wording that said mobile speaker attribution attaches names; the roadmap says only that it distinguishes who said what."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected: the controls notes no longer call the agent and app management page the later of the two Facilitator pages; the availability control's note now says it controls who can use built-in Teams agents such as Facilitator."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
  - date: "2026-12-03"
    note: "Added Message center notice MC1577158: rollout from mid-December 2026, on automatically for Microsoft 365 Copilot users with no admin action; default now on and action act-now; added the Manage apps Allow or Block row."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Corrected the After rollout step on retention and discovery so it no longer names Purview controls without table rows; the roadmap status in the text now reads Rolling out, as the record does."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 57
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "2ff080a7e623dda8e79e5ae5d0077504"
---

## What's changing

Facilitator, the AI note-taking agent in Teams, gains speaker attribution when a user starts note-taking from Teams on a phone. Microsoft's notice MC1577158 says users start note-taking from their phone to capture and transcribe an in-person discussion, speaker attribution helps distinguish who said what in the transcript, and afterwards the user gets notes, summaries and follow-up actions.

MC1577158 says no admin action or configuration changes are required and that the feature will be available automatically to all users with a Microsoft 365 Copilot licence. Microsoft Learn's Facilitator setup page already lists "Mobile capture of ad-hoc discussions and action items" as generally available, but does not yet describe speaker attribution on mobile, so what follows about that behaviour is Microsoft's description in the roadmap item and the notice.

The roadmap item (status Rolling out, release phase General Availability) targets December CY2026 for Android and iOS in the Worldwide (Standard Multi-Tenant) cloud. MC1577158 gives the rollout as beginning mid-December 2026 and completing by mid-December 2026. The notice sets no act-by date.

## Why it matters

This puts AI transcription of in-person speech, with speaker attribution, into a phone app outside any scheduled meeting or meeting room. Because Microsoft says it arrives automatically for Microsoft 365 Copilot users, anyone in your tenant who holds that licence and is allowed to use Facilitator will be able to transcribe a hallway or customer conversation from mid-December 2026 unless you narrow Facilitator's availability first.

The open issue for a service owner is the record it creates: Microsoft documents where Facilitator notes from meetings are kept and how Purview retains them, but not where notes from a phone-started conversation go. Decide who should have Facilitator, and what staff must tell the people they are transcribing, before the rollout rather than after.

## Risk assessment

**Data exposure**
- Facilitator transcribes an in-person conversation and generates notes, summaries and follow-up actions, per MC1577158. For meetings, Learn says Facilitator data is stored as a .loop file in the Meetings folder in the OneDrive of the user who initiated Facilitator and is treated as meeting transcript data. Where notes from mobile capture are stored is not yet documented.
- Learn's Purview guidance for Facilitator names retention locations for Facilitator interactions and notes in meetings; it does not name a location for notes captured on a phone.

**Security & identity**
- Learn says only licensed users can initiate Facilitator. How mobile speaker attribution tells speakers apart is not yet documented, so confirm it before telling staff what is captured about them.

**Autonomy & actions**
- Facilitator generates follow-up actions from the conversation. Microsoft has not said whether these are sent or assigned to anyone from mobile capture; confirm in a pilot.

**Change & support**
- People in the conversation who are not using Teams may not know capture is running. Guidance on telling others before starting note-taking is the main mitigation, since Learn documents no mobile-specific switch at the time of writing (December 2026).
- MC1577158 suggests notifying users and updating internal guidance for in-person note-taking in Teams mobile.

## Cost and licensing

Learn's [Facilitator setup page](https://learn.microsoft.com/microsoftteams/facilitator-teams) states that Facilitator is included with a Microsoft Copilot licence and subject to available capacity, and lists three licensing requirements: an eligible Microsoft 365 base licence, an eligible Microsoft Teams licence and a Microsoft Copilot licence. MC1577158 says the feature will be available automatically to all users with a Microsoft 365 Copilot licence.

No price, meter or capacity figure specific to mobile speaker attribution is published. The cost the sources show is indirect: admin time to set availability and to brief users and their colleagues.

## Scope

MC1577158 says the feature is available to all users with a Microsoft 365 Copilot licence. The roadmap item lists Microsoft Teams on Android and iOS in the Worldwide (Standard Multi-Tenant) cloud; no other cloud is listed, which is not a statement that it is unavailable elsewhere.

Availability is set by a Teams administrator in the Teams admin center (see the controls table). Learn says Facilitator is allowed by default unless all apps are blocked for the organisation. Rollout is targeted for December CY2026, with the notice giving mid-December 2026.

## Governance guidance

### Before rollout
- Check Facilitator's availability in the Teams admin center under Teams apps > Built-in Teams agents, and narrow it to specific users or groups if not everyone with a Copilot licence should transcribe in-person conversations.
- Confirm whether Facilitator is allowed or blocked under Teams apps > Manage apps, since Learn documents both routes.
- Agree with your compliance and privacy teams what staff must tell others before starting note-taking on a phone, and publish it as MC1577158 suggests.

### At rollout
- Test mobile note-taking with a pilot group on Android and iOS, and record where the notes are saved, who can open them and how speakers are identified.
- Watch Message center for updates to MC1577158 and the Facilitator setup page for a mobile-specific setting.

### After rollout
- Record whether the pilot notes meet your compliance team's retention and discovery requirements, and narrow Facilitator's availability if they do not.
- Review whether follow-up actions created from in-person conversations reach anyone outside the user who started capture.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can use Facilitator: everyone, specific users or groups, or no one</strong><br><small>Tenant</small><br><small class="controls__note">Covers Facilitator as a whole, not mobile capture alone. The cmdlet reference does not say it covers the Built-in Teams agents page.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Built-in Teams agents › agent › Edit availability <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Facilitator is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Learn says Facilitator is allowed by default unless all apps are blocked for the organisation.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Facilitator › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/facilitator-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch specific to mobile note-taking or speaker attribution</strong><br><small>Tenant</small><br><small class="controls__note">Not yet documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn gives two routes for Facilitator availability. The Facilitator setup page says to allow or block Facilitator under Teams apps > Manage apps, and that Facilitator is allowed by default unless all apps are blocked for the organisation. The agent and app management overview says built-in agents such as Facilitator are managed from the Built-in Teams agents page, not the Manage apps page. Check which your tenant shows. Both are Facilitator-wide controls: they govern meetings and mobile capture alike, not mobile alone.

`Update-M365TeamsApp` updates app state and availability; the reference does not say whether it also covers the Built-in Teams agents page.

The Facilitator setup page documents the tenant-wide `IsCollabMeetingNotesFluidEnabled` setting as the control for AI-generated notes for meetings; it does not say whether it covers notes captured on a phone.

## Open questions

- Where are notes from a phone-started conversation stored, who can open them, and do Purview retention and eDiscovery reach them? Watch the Facilitator setup page and its Purview guidance.
- How does speaker attribution on mobile identify people, and does it rely on enrolled voice profiles? Watch the Facilitator setup page.
- Will Microsoft add a setting to turn off mobile capture or speaker attribution without blocking Facilitator in meetings? Watch Message center and the Teams admin center documentation.
- Does the capacity limit Learn mentions for Facilitator apply to mobile capture, and how is it reported? Watch the Facilitator setup page.

<!-- rationale
risk: Medium. Licensed users can transcribe in-person speech from a phone with no admin action, and Microsoft documents app-level availability controls but not where mobile notes are stored or a switch for mobile capture alone.
cost: Low. Learn states Facilitator is included with a Microsoft Copilot licence, subject to available capacity; no separate price or meter for mobile speaker attribution is published, so the known cost is admin and communication time.
impact: Medium. Copilot-licensed users on Teams mobile get it automatically, and colleagues in the conversation are transcribed without using Teams themselves.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table and prose; Governance guidance: Before rollout / admin-path: The setup page documents Teams admin center > Teams apps > Manage apps > Facilitator > Allow or Block. | Found: In the left rail navigation, select **Teams apps** > **Manage apps**. Select **Facilitator** from the app list. In the actions menu, select **Allow** or **Block**. | Fix: Replace controls[1].ui.path and the corresponding rendered table route with 'Teams apps > Manage apps > Facilitator > actions menu > Allow or Block', as documented at https://learn.microsoft.com/microsoftteams/facilitator-teams. | Source: https://learn.microsoft.com/microsoftteams/facilitator-teams
-->
