---
title: "Microsoft Teams: Copilot in the Queues app on mobile"
slug: "microsoft-teams-copilot-in-the-queues-app-on-mobile"
roadmapId: 578859
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Copilot answers questions about recorded call queue calls in the Queues app on Teams for Android and iOS. Users need Teams Premium and Microsoft 365 Copilot licences; Microsoft says no admin action is required."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "Microsoft's notice MC1552391 says users need a Teams Premium licence to use the Queues app and a Microsoft 365 Copilot licence to use Copilot. The Queues app also requires Teams Phone. Microsoft publishes no separate price or meter for this feature."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","m365-copilot","mobile","queues-app","call-queues","teams-premium","teams-phone","shared-call-history","transcripts","auditing","retention"]
sources:
  - title: "Microsoft 365 Roadmap 578859"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578859"
    kind: "roadmap"
  - title: "MC1552391: Microsoft Teams: Copilot in the Queues app on Mobile"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1552391"
    kind: "message-center"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/release-notes"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Manage Microsoft Copilot in Teams calls"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    kind: "learn"
  - title: "Setup - Automatic Recording template for Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-recording-automatic"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Learn about retention for Copilot & AI apps"
    url: "https://learn.microsoft.com/purview/retention-policies-copilot"
    kind: "learn"
  - title: "Which users hold the Teams Premium, Teams Phone and Microsoft 365 Copilot licences the feature needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Teams Premium, Teams Phone and Microsoft 365 Copilot licences the feature needs (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/user-assignlicense"
    kind: "learn"
  - title: "Which call queues record calls, and which recordings representatives can access (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue"
    kind: "learn"
videos: []
related: ["microsoft-teams-use-copilot-chat-after-a-call-in-queues-app","microsoft-teams-automatic-recording-and-transcription-for-teams-call-queues","shared-call-history","teams-premium","microsoft-teams-queues-app-on-teams-mobile"]
controls:
  - governs: "Which users hold the Teams Premium, Teams Phone and Microsoft 365 Copilot licences the feature needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id | userPrincipalName}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/user-assignlicense"
    note: "General licence assignment. The request body sets addLicenses and removeLicenses. Admin centre: at least License or User Administrator. Graph delegated: License Administrator, User Administrator or Directory Writers."
  - governs: "Which call queues record calls, and which recordings representatives can access"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Call queue > call queue > Templates > Automatic recording template"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-recording-automatic"
    api:
      kind: "powershell"
      call: "Set-CsCallQueue -Identity <Guid> -AutoRecordingTemplateId <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue"
    note: "Not Copilot-specific. Teams admin must also be SharePoint site admin for the template's site. -AutoRecordingTemplateId is for Voice applications private preview customers only."
  - governs: "Whether Copilot can be used in Teams calls (documented for one-to-one and group calls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    note: "General control: its page applies to 1:1 Teams calls and PSTN calls; whether it covers Copilot in the Queues app is not stated."
  - governs: "Org-wide availability of Microsoft apps, including the Queues app"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Actions > Org-wide app settings > Microsoft apps"
      docs: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    api: null
    note: "Off also turns off other Microsoft apps like Insights and Tasks, not Copilot alone."
  - governs: "A separate switch for Copilot in the Queues app on mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "No such control is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-16"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:12:27"
changes:
  - date: "2026-11-16"
    note: "First briefing for roadmap item 578859, using Message Center post MC1552391 and the Queues app, call queue recording and Copilot in Teams calls pages on Microsoft Learn."
  - date: "2026-11-16"
    note: "Corrected the recording PowerShell row (private-preview limit), replaced the audit and retention gaps with Microsoft's general Copilot documentation, added a licence assignment row and moved action to act-now."
  - date: "2026-11-17"
    note: "Corrected the Graph licence-assignment role note (delegated role or custom role; application permission) and reworded the first licensing checklist bullet to separate Microsoft's recommendation to review from the advice to assign."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected four statements: licence wording now refers to entitlements rather than separate add-on purchases, the audit and retention uncertainty is replaced by Microsoft's general Copilot rules, and the recording-access sentence now depends on the Copilot licence."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected: added the SharePoint site administrator requirement for assigning the recording template, replaced the claim that licence assignment is the only documented control with the notice's Copilot licence statement, and marked rollout completion dates as expected."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the controls: the recording row now notes the private-preview limit on -AutoRecordingTemplateId, and the Queues app row is narrowed to the org-wide Microsoft apps setting, with Update-M365TeamsApp named for per-app availability."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Named the assignLicense request-body properties (addLicenses, removeLicenses) in the licence assignment row, and updated the roadmap status in the text to Rolling out to match the record."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 77 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 77 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 77 statements confirmed"
  - date: "2026-12-23"
    note: "Status moved to Launched; re-checked the licence, recording and calling policy controls, cited the Teams Premium licensing page for the add-on licence, and dropped the app-centric management note."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 8
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 72
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "42b5282f0b2eff37994c85a1eec187ed"
---

## What's changing

Copilot is now in the Queues app on Teams for Android and iOS. From shared call history, calling reps and supervisor leads can open Copilot on a recorded call, ask questions about it and get information and insights from the conversation without reviewing the whole call.

Microsoft's notice MC1552391 (published 2026-11-13) says Copilot is available for recorded call queue calls, as it is on desktop, and that the feature does not change how call recordings are created, stored or accessed. Microsoft Learn's Microsoft 365 Copilot release notes for October 27, 2026 describe the desktop version (Windows, Mac): open a recorded call from unified call history in the Queues app, select the **Recap** tab and launch the Copilot Chat sidecar. Microsoft Learn has no page for the mobile feature itself at the time of writing (December 2026).

The roadmap record shows status Launched, a target of December CY2026, release phase General Availability, Worldwide (Standard Multi-Tenant) only, on Android and iOS. The notice gave the rollout window: Targeted Release beginning late November 2026 and expected to complete by early December 2026; General Availability beginning early December 2026 and expected to complete by mid December 2026. The notice sets no act-by date and says no admin action is required before rollout.

## Why it matters

This puts an AI assistant in front of customer call content on phones, for the people who handle and supervise those calls. The notice says that once available, eligible users will be able to use Copilot on calls in shared call history, with no admin action required, so licensed users see Copilot on recorded calls as the rollout reaches them and unlicensed users do not. With the item now Launched, expect licence requests and support questions from queue teams.

The work is licensing and recording coverage. Copilot has a call to work with only where the call queue records calls, so the recording setup decides which calls can be queried, and the licence assignments decide who can query them.

## Risk assessment

**Data exposure**

- Copilot answers questions from recorded call queue calls opened from shared call history. Licensed users who can already open a recording there can now query it on their phone, so check which recordings the automatic recording template lets representatives access (recording row below). That setting can't be modified once the template is created.
- Microsoft's notice says the feature does not change how recordings are created, stored or accessed. The template's SharePoint site is where recordings and transcripts are stored.
- Microsoft's general Copilot documentation applies: audit logs are generated when a user interacts with Copilot, and retention policies for AI apps include user prompts and responses for Microsoft 365 Copilot, stored in a hidden folder in the user's mailbox that compliance administrators can search with eDiscovery tools.

**Security & identity**

- Eligibility follows licences: the notice names calling reps and supervisor leads with Teams Premium and Microsoft 365 Copilot. Microsoft Learn documents no separate permission for Copilot in the Queues app at the time of writing (December 2026).

**Autonomy & actions**

- The roadmap and the notice describe Copilot answering questions and surfacing insights for a person to act on. Neither describes Copilot taking actions on its own.

**Change & support**

- A Copilot entry appears on mobile for licensed users on recorded calls. Expect questions from agents whose queue does not record, or who lack a licence.
- Turning off the Queues app through the org-wide Microsoft apps setting also turns off other Microsoft apps like Insights and Tasks.

## Cost and licensing

Microsoft's notice MC1552391 says users need a Teams Premium licence to use the Queues app and a Microsoft 365 Copilot licence to use Copilot. The [Queues app page](https://learn.microsoft.com/microsoftteams/manage-queues-app) says users must have a Teams Phone and a Teams Premium licence to use the Queues app. Microsoft's [Teams Premium licensing page](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams) describes Teams Premium as an add-on licence to Teams.

Microsoft publishes no separate price, meter or Copilot Credits charge for this feature at the time of writing (December 2026). The cost is any missing Teams Premium, Teams Phone and Microsoft 365 Copilot licences for the intended users, plus admin time to assign them and to set up recording. Once a user is licensed for Teams Premium, the Queues app page says it can take up to 48 hours for the Queues app to be available in the Teams client.

## Scope

**Users:** calling reps and supervisor leads in call queues, per Microsoft's notice, who hold Teams Premium and Microsoft 365 Copilot licences. The Queues app is enabled by default for Teams users assigned both a Teams Premium and a Teams Phone licence who are voice enabled, and users must be in at least one call queue.

**Platforms and cloud:** Android and iOS; Worldwide (Standard Multi-Tenant) as the roadmap record lists it. The Queues app page lists iOS and Android mobile clients among its supported clients.

**Prerequisites:** the call must be recorded; the notice recommends confirming that automatic recording is turned on for the call queues where users should use Copilot. The automatic recording setup page lists Shared Call History enabled on the call queue among its prerequisites and says explicit recording consent must be Off.

## Governance guidance

### Before rollout

- Review Microsoft 365 Copilot and Teams Premium licence assignments for the intended users, as Microsoft's notice recommends, and confirm they also hold Teams Phone (licence assignment row).
- Confirm that automatic recording is turned on for the call queues where users should use Copilot, as the notice recommends (automatic recording row). The Teams administrator assigning the template must also be a SharePoint site administrator for the template's site.
- Check which recordings each automatic recording template lets representatives access, because that setting can't be modified once the template is created.

### At rollout

- Test with a licensed agent and a supervisor lead on Android and iOS: open a recorded call in shared call history and ask Copilot a question.
- Tell queue teams that Copilot works only on recorded calls and needs a Microsoft 365 Copilot licence.

### After rollout

- Handle licence requests from users who see the Queues app but not Copilot.
- Check the Microsoft Learn page on Copilot in Teams calls for a setting that covers call queue calls in the Queues app.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Teams Premium, Teams Phone and Microsoft 365 Copilot licences the feature needs</strong><br><small>User</small><br><small class="controls__note">General licence assignment. The request body sets addLicenses and removeLicenses. Admin centre: at least License or User Administrator. Graph delegated: License Administrator, User Administrator or Directory Writers.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id | userPrincipalName}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/user-assignlicense" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which call queues record calls, and which recordings representatives can access</strong><br><small class="controls__note">Not Copilot-specific. Teams admin must also be SharePoint site admin for the template's site. -AutoRecordingTemplateId is for Voice applications private preview customers only.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queue › call queue › Templates › Automatic recording template <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-recording-automatic" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -AutoRecordingTemplateId &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot can be used in Teams calls (documented for one-to-one and group calls)</strong><br><small>User</small><br><small class="controls__note">General control: its page applies to 1:1 Teams calls and PSTN calls; whether it covers Copilot in the Queues app is not stated.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Org-wide availability of Microsoft apps, including the Queues app</strong><br><small>Tenant</small><br><small class="controls__note">Off also turns off other Microsoft apps like Insights and Tasks, not Copilot alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Actions › Org-wide app settings › Microsoft apps <a href="https://learn.microsoft.com/microsoftteams/manage-queues-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>A separate switch for Copilot in the Queues app on mobile</strong><br><small>Tenant</small><br><small class="controls__note">No such control is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The recording template decides which calls exist for Copilot to use; it does not switch Copilot on or off. The template itself is created in Teams admin center under Voice > Templates and resources > Templates, with Automatic Recording as the template type. Its PowerShell parameter is restricted: the Set-CsCallQueue reference marks -AutoRecordingTemplateId as for Voice applications private preview customers only and says saving the call queue in Teams admin center removes it, so treat the Teams admin center path as the route to use.

The Teams calling policy **Copilot** setting is documented for one-to-one and group calls, and its page applies to 1:1 Teams calls and PSTN calls. Whether it governs Copilot on recorded call queue calls opened in the Queues app is not stated, so do not rely on it as a switch for this feature. Turning off Microsoft apps at org level is blunt and also turns off Insights and Tasks.

## Open questions

- Does the Teams calling policy **Copilot** setting, or any other policy, turn off Copilot on call queue calls in the Queues app? Watch the Learn page on managing Copilot in Teams calls.
- Will Microsoft add a separate admin switch for Copilot in the Queues app, on mobile or desktop? Watch Message center and the Queues app page.
- Does mobile match desktop for which queue and call types Copilot works on? Watch the Microsoft 365 Copilot release notes and the Queues app page.

<!-- rationale
risk: Low. Copilot works on call recordings that users can already open in shared call history, and Microsoft's notice says how recordings are created, stored and accessed does not change.
cost: Medium. Microsoft's notice says users need a Teams Premium licence for the Queues app and a Microsoft 365 Copilot licence for Copilot, so each agent or supervisor who wants it needs both.
impact: Low. Only calling reps and supervisor leads in call queues, with both licences and recorded calls, see it; most Teams users are unaffected.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].note; Risk assessment: Change & support; Governance controls explanation / applicability: Turning off Queues through the org-wide Microsoft apps setting also turns off other Microsoft apps such as Insights and Tasks. | Found: You can turn off the Queues app via the Teams admin center. However, doing so also turns off other Microsoft apps like Insights and Tasks. | Fix: Append to controls[3].note and the Governance controls explanation: 'Under app-centric management, org-wide app settings do not override individually saved app availability.' Add https://learn.microsoft.com/microsoftteams/app-centric-management#default-settings-for-app-availability to sources: it says org-wide settings do not apply to apps individually saved as Specific users and groups, Everyone or No one, qualifying the Queues app page's broader statement. | Source: https://learn.microsoft.com/microsoftteams/manage-queues-app
-->
