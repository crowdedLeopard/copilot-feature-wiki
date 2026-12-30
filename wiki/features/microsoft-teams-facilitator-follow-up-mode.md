---
title: "Microsoft Teams: Facilitator follow-up mode answers related questions in meeting chat without an @mention"
slug: "microsoft-teams-facilitator-follow-up-mode"
roadmapId: 566523
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Facilitator will treat untagged messages in Teams meeting chat as follow-ups when it judges they are meant for it. Rolling out from early April 2027 to Copilot-licensed users; no separate switch is documented. Brief users and support."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "April CY2027"
previewDate: "April CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Learn says Facilitator is included with a Microsoft Copilot licence, subject to available capacity, and also requires an eligible Microsoft 365 base licence and Teams licence. MC1574663 says follow-up mode is for Copilot-licensed users."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["facilitator","teams","m365-copilot","agents","ai","app-management"]
sources:
  - title: "MC1574663: (Updated) Microsoft Teams: Facilitator follow-up mode"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1574663"
    kind: "message-center"
  - title: "Microsoft 365 Roadmap 566523"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566523"
    kind: "roadmap"
  - title: "Set up Facilitator in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Understand Microsoft Teams apps and their capabilities"
    url: "https://learn.microsoft.com/microsoftteams/apps-in-teams"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft Facilitator"
    url: "https://learn.microsoft.com/purview/ai-teams-facilitator"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["microsoft-teams-facilitator-detects-and-answers-questions","app-management","microsoft-teams-unified-agent-and-app-availability-management-across-m365-and-teams-admin","microsoft-teams-facilitator-can-help-manage-tasks-and-create-documents","microsoft-teams-facilitator-s-enhanced-protection-skill-can-alert-you-to-potential-scams"]
controls:
  - governs: "Who can use Facilitator, and so follow-up mode"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Built-in Teams agents > agent > Edit availability"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api: null
    note: "Learn says you can make an agent available to everyone, specific users or groups, or no one. It governs Facilitator as a whole, not follow-up mode."
  - governs: "Whether Facilitator is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > actions menu > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "A general Teams app control; its reference does not confirm it manages built-in Facilitator. Its examples describe -IsBlocked $true as unblocking, so check the value. Differs from the Built-in Teams agents page."
  - governs: "A tenant-wide switch for follow-up mode itself"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such control at the time of writing (December 2026); MC1574663 says no action is required."
confidence: "medium"
created: "2026-11-22"
updated: "2026-12-22"
roadmapModified: "2026-12-22T00:09:31"
changes:
  - date: "2026-11-22"
    note: "First briefing: roadmap describes Facilitator follow-up mode; Learn does not yet, so default, licence detail and controls specific to it are not stated."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Corrected after the independent check: availability controls now described as governing Facilitator as a whole, Allow or Block route and Update-M365TeamsApp note clarified, and checklist items without a controls row removed."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: removed three statements that said Facilitator's visibility rule, licensed-user rule and current prerequisites and limits were not stated for follow-up mode."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-01"
    note: "Added MC1574663: follow-up mode reaches Copilot-licensed users from mid December 2026 with no action required, so the default is now on and the action is act-now; behaviour described from the notice."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 89 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Corrected after the independent check: replaced the claim that users must @mention Facilitator before it answers with what the setup page says, and fixed the checklist path; rollout updated to MC1574663's revised dates (Public Preview from early April 2027), so the action is now prepare."
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-22"
    note: "Roadmap record now targets April CY2027 for both preview and release, matching MC1574663's revised rollout; text updated to the new dates."
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
version: 6
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 85
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "a8b23da157dc9b5f5b064835e33e5466"
---

## What's changing

Facilitator, the AI meeting agent in Microsoft Teams, will answer follow-up messages in meeting chat without users having to @mention it each time. Microsoft's notice [MC1574663](https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1574663) says that after Facilitator responds, it uses recent conversation context to determine whether subsequent messages are intended as follow-ups; when uncertain, it remains silent, and users can still @mention it at any time.

The notice says the experience will be available to Copilot-licensed users in meetings where Facilitator is enabled, and that no action is required. Microsoft Learn does not yet describe follow-up mode; the [Facilitator setup page](https://learn.microsoft.com/microsoftteams/facilitator-teams) still says licensed users interact with the agent by mentioning it in the chat. What follows about follow-up behaviour comes from the notice and the roadmap item.

MC1574663, updated on 21 December 2026, gives the rollout as: Public Preview (Worldwide) begins early April 2027 (previously mid-December 2026) and is expected to complete by mid-April 2027; General Availability (Worldwide) begins mid-April 2027 (previously late January) and is expected to complete by late April 2027. The notice sets no act-by date. The roadmap record gives the status In development, with a preview date and a target date of April CY2027, release phases General Availability and Preview, the Worldwide (Standard Multi-Tenant) cloud, and Android, Desktop, iOS, Mac and Web.

## Why it matters

The Facilitator setup page describes licensed users interacting with the agent by mentioning it in chat. With follow-up mode, Facilitator itself judges which messages are for it, and Learn says its responses appear in the meeting's conversation for everyone to see. Expect some replies that participants did not ask for, and some questions it stays silent on, and expect users to ask the help desk why.

The notice describes the mode as arriving for Copilot-licensed users in meetings where Facilitator is enabled, with no action required, and Learn says Facilitator is allowed by default. If nobody acts, follow-up mode reaches those users during the rollout. Microsoft Learn documents no setting for follow-up mode alone, so the way to keep it out of meetings is to restrict Facilitator itself.

## Risk assessment

**Data exposure**

- Learn says that when a user prompts Facilitator, all users can view that communication, and Facilitator displays its response within the meeting's conversation for everyone to see. A follow-up that Facilitator wrongly takes as meant for it produces an answer every participant reads.
- The [Purview page for Facilitator](https://learn.microsoft.com/purview/ai-teams-facilitator) marks sensitivity labels, data loss prevention and Insider Risk Management as not supported for Facilitator AI interactions. Learn also says Prevent copy and paste and Watermarks aren't applied to Facilitator's responses. Nothing published says follow-up mode changes this.

**Security & identity**

- Learn says unlicensed users can't prompt Facilitator but can see others' prompts and its responses, and the notice limits follow-up mode to Copilot-licensed users. Microsoft has not said how follow-up mode treats an untagged message from an unlicensed participant.

**Autonomy & actions**

- Learn's examples for Word document creation and for adding topics to the agenda use an @Facilitator mention. The notice describes follow-ups as related questions; it does not say whether an untagged follow-up can start those actions.

**Change & support**

- The notice says you may want to inform your support teams and users about the new conversational experience. Facilitator interactions are supported by Purview Audit, eDiscovery and Communication compliance, and the Purview page says to use a retention policy with the **Teams chats** option for Facilitator interactions in meetings.

## Cost and licensing

The [Facilitator setup page](https://learn.microsoft.com/microsoftteams/facilitator-teams) says Facilitator is included with a Microsoft Copilot license and subject to available capacity, and lists three licensing requirements: an eligible Microsoft 365 base licence, an eligible Microsoft Teams licence and a Microsoft Copilot licence. MC1574663 says follow-up mode will be available to Copilot-licensed users.

Microsoft publishes no separate price, meter or licence for follow-up mode. The indirect cost is admin and support time: reviewing who has Facilitator and briefing users and the help desk.

## Scope

**Users and licences:** Copilot-licensed users in meetings where Facilitator is enabled (MC1574663). Learn says only licensed users can initiate Facilitator.

**Where:** the notice describes Teams meeting chat. Learn says Facilitator isn't currently supported in 1:1 chats, group chats, or external chats and meetings.

**Prerequisites documented for Facilitator:** Loop experiences in Teams turned on for Facilitator in meetings; Teams Public preview participation for preview experiences.

**Admin access:** Learn's steps sign in to the Teams admin center with Teams admin credentials.

**Clouds and platforms:** the record lists Worldwide (Standard Multi-Tenant) and Android, Desktop, iOS, Mac and Web.

**Rollout:** Public Preview from early April 2027, General Availability from mid-April 2027 (MC1574663); the roadmap record targets April CY2027 for both.

## Governance guidance

### Before rollout

- Check who can use Facilitator in Teams admin center > Teams apps > Built-in Teams agents > agent > Edit availability (first controls row), and confirm the assignment is everyone, specific users or groups, or no one as intended.
- Brief the help desk, using MC1574663, that Facilitator may answer untagged follow-up messages in meeting chat and stays silent when unsure.
- Tell meeting organisers and users that Facilitator's replies are visible to everyone in the meeting chat, and that an @mention still addresses it directly.

### At rollout

- Watch Message center for updates to MC1574663 as Public Preview users receive the mode from early April 2027.
- Restrict Facilitator to specific users or groups through Edit availability if follow-up replies cause problems in sensitive meetings, since no follow-up-specific switch is documented.

### After rollout

- Collect user reports of unwanted or missing Facilitator replies and raise them with Microsoft support.
- Recheck the Facilitator setup page on Learn for a follow-up mode setting after General Availability in late April 2027.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can use Facilitator, and so follow-up mode</strong><br><small>Tenant</small><br><small class="controls__note">Learn says you can make an agent available to everyone, specific users or groups, or no one. It governs Facilitator as a whole, not follow-up mode.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Built-in Teams agents › agent › Edit availability <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Facilitator is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">A general Teams app control; its reference does not confirm it manages built-in Facilitator. Its examples describe -IsBlocked $true as unblocking, so check the value. Differs from the Built-in Teams agents page.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › actions menu › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/facilitator-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A tenant-wide switch for follow-up mode itself</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such control at the time of writing (December 2026); MC1574663 says no action is required.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn's Teams admin center overview says built-in Teams agents such as Facilitator are managed from the **Built-in Teams agents** page, not the **Manage apps** page, and the apps overview says they are no longer manageable from Manage apps. The Facilitator setup page still gives Allow or Block on Manage apps. The pages disagree, so check which page lists Facilitator in your tenant. Both govern Facilitator as a whole, not follow-up mode.

The Facilitator setup page's section on managing Facilitator skills documents only the tenant-wide `IsCollabMeetingNotesFluidEnabled` setting for AI-generated notes. Microsoft Learn documents no switch for follow-up mode at the time of writing (December 2026), which is the third row.

## Open questions

- Will Microsoft add a setting to turn follow-up mode off while keeping Facilitator available? Watch MC1574663 and the Facilitator setup page on Learn.
- How does Facilitator treat an untagged message from an unlicensed participant once follow-up mode is on? Watch the Facilitator limitations section on Learn.
- Can an untagged follow-up start actions such as creating a Word document or adding agenda topics, or only answer questions? Watch the Facilitator setup page.
- How much recent conversation does Facilitator use to judge a follow-up, and does that change what Purview audits for Facilitator? Watch the Purview page for Facilitator.
- Does follow-up mode reach channel meetings and Teams Rooms, or meeting chat only? Watch the Facilitator setup page.

<!-- rationale
risk: Medium. Facilitator will decide for itself whether an untagged message is meant for it and reply for everyone in the chat to see, and Purview marks data loss prevention and sensitivity labels as not supported for Facilitator AI interactions.
cost: Low. Learn says Facilitator is included with a Microsoft Copilot licence, so the known cost is admin and support time; Microsoft publishes no separate price or meter for follow-up mode.
impact: Medium. Copilot-licensed users in meetings where Facilitator is enabled notice the change, and everyone in those meeting chats sees Facilitator's replies.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: After rollout / record: The final checklist describes General Availability in late April 2027 as a settled milestone. | Found: General Availability (Worldwide): We will begin rolling out mid-April 2027 (previously late January) and expect to complete by late April 2027 (previously late January). | Fix: Replace the final checklist bullet with: 'Recheck the Facilitator setup page on Learn for a follow-up mode setting after General Availability rollout, which MC1574663 currently expects to complete by late April 2027.'
- [contradicted, minor] front matter: impact; rationale: impact / consistency: Impact is medium despite the verified change to default conversational behaviour. | Found: impact: "medium"; defaultState: "on". 'If nobody acts, follow-up mode reaches those users during the rollout.' The assessment scale assigns high to 'a change to default behaviour'. | Fix: Set impact to 'high' and replace the impact rationale with: 'High. This changes default conversational behaviour for Copilot-licensed users in meetings where Facilitator is enabled, and everyone in those meeting chats sees Facilitator's replies.'
-->
