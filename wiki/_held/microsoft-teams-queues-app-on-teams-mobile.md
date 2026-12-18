---
title: "Microsoft Teams: Queues app on iOS and Android for call queue representatives and supervisors"
slug: "microsoft-teams-queues-app-on-teams-mobile"
roadmapId: 559386
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Queues app reaches Teams on iOS and Android, so licensed call queue representatives and supervisors can change queue opt-in and see call history on a phone. Check voice applications policies and queue opt-out settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Users need both a Teams Phone and a Teams Premium licence to use the Queues app (Manage Queues app page). Supervisor actions such as opting representatives in or out also need Teams Premium (voice applications policies page)."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["queues-app","call-queues","teams-phone","teams-premium","mobile","ios","android","teams"]
sources:
  - title: "Microsoft 365 Roadmap 559386"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559386"
    kind: "roadmap"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
  - title: "Manage - Voice applications policies"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    kind: "learn"
  - title: "Setup - Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    kind: "learn"
  - title: "Grant-CsTeamsVoiceApplicationsPolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsvoiceapplicationspolicy"
    kind: "learn"
  - title: "Which users hold the Teams Premium and Teams Phone licences the Queues app requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Teams Premium and Teams Phone licences the Queues app requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether authorised users can change a representative's opt-in status (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy"
    kind: "learn"
  - title: "Whether representatives can opt themselves out of taking calls from a queue (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/set-cscallqueue"
    kind: "learn"
videos: []
related: ["microsoft-teams-real-time-queue-metrics-in-the-queues-app-on-mobile","microsoft-teams-shared-call-history-in-the-queues-app-on-mobile","microsoft-teams-copilot-in-the-queues-app-on-mobile","teams-premium","app-management"]
controls:
  - governs: "Which users hold the Teams Premium and Teams Phone licences the Queues app requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Users must also be voice enabled and in at least one call queue."
  - governs: "Whether the Queues app, with other Microsoft apps, is on for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Actions > Org-wide app settings > Microsoft apps"
      docs: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    api: null
    note: "Turning this off also turns off other Microsoft apps like Insights and Tasks."
  - governs: "Queues app on Teams mobile separately from desktop"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no mobile-only setting for the Queues app at the time of writing (December 2026)."
  - governs: "Whether authorised users can change a representative's opt-in status"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Edit > Opt agent in/out of queue"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -AllowCallQueueAgentOptChange $false"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy"
    note: "Default is False. Requires Teams Premium and Queues App for the authorised user."
  - governs: "Whether representatives can opt themselves out of taking calls from a queue"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Call queues > Add > Advanced setup > Agent selection > Call agents can opt out of taking calls"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    api:
      kind: "powershell"
      call: "Set-CsCallQueue -Identity <Guid> -AllowOptOut $false"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-cscallqueue"
    note: "Per call queue. The admin page gives this route when adding a queue."
  - governs: "Which users are authorised to make changes to a call queue"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Call queues > Add > Advanced setup > Authorized users"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    api:
      kind: "powershell"
      call: "Set-CsCallQueue -Identity <Guid> -AuthorizedUsers @(\"<user GUID>\")"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-cscallqueue"
    note: "Per call queue, up to 15 authorised users. Users must also have a voice applications policy assigned."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-08-05T22:47:32"
changes:
  - date: "2026-12-10"
    note: "New briefing: Queues app on Teams iOS and Android, its licences, default and the call queue and voice applications policy controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: removed the unqualified statement about when a queue's No Agents Opted/Logged In handling applies, and the checklist step that relied on it."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-18"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 51
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "d6dff194772ca5095d21e7df56dfa879"
---

## What's changing

The Queues app, the Teams app for working with Teams Phone call queues and auto attendants, is available in Teams on iOS and Android. The roadmap item states that call queue representatives (agents) and supervisor leads can view their assigned queues, opt in or out of a queue's call routing and review their call history from a mobile device, and that supervisor leads can bulk manage queue participation for their teams.

Microsoft's admin page for the app, [Manage Queues app for Microsoft Teams in your organization](https://learn.microsoft.com/microsoftteams/manage-queues-app), says the Queues app is supported on Teams desktop, Mac, VDI, Teams phones (touch devices only) and iOS and Android mobile clients, and not on web clients. It also says the app is enabled by default for every Teams user who holds both a Teams Premium and a Teams Phone licence and is voice enabled. The platform support table on [Microsoft Teams Premium - Overview for admins](https://learn.microsoft.com/microsoftteams/enhanced-teams-experience) still lists the Queues app as "No" for Mobile at the time of writing (December 2026), so the two Microsoft pages disagree on mobile support.

The roadmap item is **Launched**, with a General Availability target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android and iOS.

## Why it matters

Queue membership changes become something a supervisor can do from a phone, away from a desk. Whether a supervisor can opt a representative in or out is still decided by the voice applications policy assigned to them and by whether they are an authorised user of that queue, so a tenant that has not granted the **Opt agent in/out of queue** permission sees no new supervisor capability. Representatives' own opt-in and opt-out depends on each queue's **Call agents can opt out of taking calls** setting.

For licensed, voice-enabled users the Queues app is on by default, and Microsoft documents mobile as a supported client, so expect representatives to find it on their phones without an admin step. The practical consequence is support load: a representative who opts out from a phone and forgets stops receiving queue calls, and Microsoft's call queue page says an opted-out representative can't receive calls regardless of availability status.

## Risk assessment

**Data exposure**
- Queue call history becomes viewable on representatives' and supervisors' phones, per the roadmap item. Include those phones in the mobile device rules that already apply to Teams.

**Security & identity**
- No new permission model: authorised users act only on the queues they are authorised for, with the capabilities their voice applications policy grants. The global, org-wide default policy disables all configuration change capabilities for all users.

**Autonomy & actions**
- A supervisor with **Opt agent in/out of queue** allowed can change a representative's opt-in status; the roadmap item says supervisors can do this in bulk on mobile. A mistaken bulk opt-out removes those representatives from routing until someone opts them back in.

**Change & support**
- The two Microsoft pages disagree on whether mobile is supported, so helpdesk staff may give conflicting answers. Microsoft's Queues app page says it can take up to 48 hours after a user is licensed for Teams Premium for the app to appear.

## Cost and licensing

- **Licence**: "Users must have a Teams Phone and a Teams Premium license to use Queues app" ([Manage Queues app](https://learn.microsoft.com/microsoftteams/manage-queues-app)). The page names no separate licence for the iOS and Android clients.
- **Supervisor actions**: the voice applications policies page marks **Opt agent in/out of queue** as requiring Teams Premium, and says the authorised user requires a Teams Premium licence and Queues App for it.
- **Meter**: no meter or consumption charge is described on the Queues app page.
- **Indirect costs**: admin time to review voice applications policies and queue opt-out settings, and a note to representatives about opting in and out from a phone.
- See [/concepts/teams-premium/](/concepts/teams-premium/) for what the Teams Premium add-on covers.

## Scope

- **Users**: Teams users assigned both Teams Premium and Teams Phone licences who are voice enabled, and who are members of at least one call queue (the Queues app page says users must be in at least one call queue to use the app).
- **Supervisors**: users assigned as authorised users of a queue (up to 15 per call queue) and given a custom voice applications policy.
- **Platforms**: Android and iOS (roadmap record). The Queues app page lists iOS and Android mobile clients as supported; the Teams Premium overview's platform table lists Mobile as "No".
- **Clouds**: the roadmap item lists Worldwide (Standard Multi-Tenant). The Queues app page says the app as a whole is available in Commercial, GCC, GCC High and DoD environments; it does not say so for the mobile clients specifically.
- **Limits**: the Queues app page advises no more than 100 call queues and auto attendants per user, with a hard limit of 200, and a limit of 200 agents per call queue.

## Governance guidance

### Before rollout
- List which call queues have **Call agents can opt out of taking calls** turned on, so you know which representatives can opt themselves out from a phone.
- Review which custom voice applications policies allow **Opt agent in/out of queue** and who holds them, before supervisors can bulk change opt-in from mobile.
- Confirm which users hold both Teams Phone and Teams Premium licences; only they get the Queues app.

### At rollout
- Tell representatives that opting out in the Queues app on a phone stops queue calls to them until they opt back in.
- Tell helpdesk staff that Microsoft's pages disagree on mobile support, and point them to the Manage Queues app page.

### After rollout
- Check each queue's authorised users list (15 at most) against who actually supervises it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Teams Premium and Teams Phone licences the Queues app requires</strong><br><small>User</small><br><small class="controls__note">Users must also be voice enabled and in at least one call queue.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Queues app, with other Microsoft apps, is on for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Turning this off also turns off other Microsoft apps like Insights and Tasks.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Actions › Org-wide app settings › Microsoft apps <a href="https://learn.microsoft.com/microsoftteams/manage-queues-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Queues app on Teams mobile separately from desktop</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no mobile-only setting for the Queues app at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether authorised users can change a representative's opt-in status</strong><br><small>User</small><br><small class="controls__note">Default is False. Requires Teams Premium and Queues App for the authorised user.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Edit › Opt agent in/out of queue <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -AllowCallQueueAgentOptChange $false</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether representatives can opt themselves out of taking calls from a queue</strong><br><small class="controls__note">Per call queue. The admin page gives this route when adding a queue.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queues › Add › Advanced setup › Agent selection › Call agents can opt out of taking calls <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -AllowOptOut $false</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-cscallqueue" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users are authorised to make changes to a call queue</strong><br><small class="controls__note">Per call queue, up to 15 authorised users. Users must also have a voice applications policy assigned.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queues › Add › Advanced setup › Authorized users <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -AuthorizedUsers @(&quot;&lt;user GUID&gt;&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-cscallqueue" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- A supervisor needs both a custom voice applications policy and authorised-user status on the queue: the call queue page says a user with only one of the two can't make any configuration changes. Assign the policy with `Grant-CsTeamsVoiceApplicationsPolicy -Identity <user> -PolicyName <policy name>`.
- The off switch the Queues app page gives is the org-wide **Microsoft apps** setting, which also turns off other Microsoft apps like Insights and Tasks.
- The Teams admin center routes for call queue settings are the ones Microsoft's call queue page gives when adding a queue.
- Representatives' own opt-out (queue setting) and supervisors' opt-in changes (voice applications policy) are separate controls; set both.

## Open questions

- Which Microsoft page is current on mobile support: the Manage Queues app page (iOS and Android supported) or the Teams Premium overview platform table (Mobile "No")? Watch both Learn pages.
- Will Microsoft document a way to offer the Queues app on desktop but not on Teams mobile? Watch the Manage Queues app page.
- Does the mobile app support every supervisor capability available on desktop, such as monitor, whisper, barge and takeover, or only the opt-in and call history features the roadmap item names?
- Is the Queues app on mobile available in GCC, GCC High and DoD, given the roadmap item lists only Worldwide?

<!-- rationale
risk: Low. What supervisors can change from a phone is set by voice applications policies, and the global policy disables every configuration change until an admin assigns a custom one.
cost: Medium. Microsoft's Queues app page requires both a Teams Phone and a Teams Premium licence per user; it names no separate licence for the mobile clients.
impact: Medium. Call queue representatives and supervisor leads who already hold the Queues app licences notice it; other Teams users do not get the app.
-->

<!-- verifier-findings (2026-12-18, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[5].ui; controls[5].note; Governance controls table; Governance guidance: After rollout / admin-path: The authorised-users control is presented at Teams admin center > Voice > Call queues > Add > Advanced setup > Authorized users without its conditional SharePoint site-administrator prerequisite. | Found: To assign an automatic recording template to a call queue or manage its authorized users list, the Teams administrator must also be a SharePoint site administrator for the site used by the template. | Fix: Keep the documented path and call. Append to controls[5].note and the corresponding rendered table note: 'For a call queue with an automatic recording template assigned, the Teams administrator managing its authorised users must also be a SharePoint site administrator for the site used by that template.' Add the same qualification to the existing After rollout authorised-users review bullet. This qualification is documented at https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue and explained at https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-recording-automatic#call-queue-management-and-sharepoint-interaction. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits the briefing's launched, default-on change with medium cost and controls to review. | Found: action: "prepare"; status: "launched"; defaultState: "on"; cost: "medium". The action scale specifies act-now for a launched change reaching users without admin action when a control or decision is needed and risk or cost is medium or higher. | Fix: Change action from 'prepare' to 'act-now': this launched change is enabled by default for eligible users, the briefing rates its cost medium, and it asks administrators to review queue opt-out settings and supervisor permissions.
-->
