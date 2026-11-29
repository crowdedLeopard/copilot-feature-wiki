---
title: "Microsoft Teams: Queues app for call queue and auto attendant management in GCC High and DoD"
slug: "microsoft-teams-queues-app-for-microsoft-teams-in-gcc-high-and-dod"
roadmapId: 565218
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams Premium Queues app is now available in GCC High and DoD. It is on by default for voice-enabled users with Teams Premium and Teams Phone; admins decide who may change queues or monitor agents' calls."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "July CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "Users need a Teams Phone and a Teams Premium licence. Teams Premium is a Teams add-on licensed per user; its tenant requirement lists GCC High and DoD tenants (Microsoft Teams Premium licensing)."
audiences: ["m365-admin","service-owner","finops"]
tags: ["teams","queues-app","call-queues","teams-premium","teams-phone","call-routing","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 565218"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565218"
    kind: "roadmap"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
  - title: "Reference - Voice applications prerequisites and licensing"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-reference-prerequisites-licensing"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Manage - Voice applications policies"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    kind: "learn"
  - title: "Setup - Authorized Users"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-authorized-users"
    kind: "learn"
  - title: "Planning - Authorized users for voice applications"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-plan-authorized-users"
    kind: "learn"
  - title: "Setup - Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    kind: "learn"
  - title: "Office 365 GCC High and DoD"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod"
    kind: "learn"
  - title: "Set-CsTeamsAppPermissionPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsapppermissionpolicy"
    kind: "docs"
  - title: "Which users hold Teams Premium, and so get the Queues app (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which users are authorised users for a call queue (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue"
    kind: "learn"
  - title: "Whether authorised users can change who answers a call queue (Membership) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy"
    kind: "learn"
videos: []
related: ["teams-premium","microsoft-teams-intelligent-call-recaps-in-queues-app","microsoft-teams-automatic-recording-and-transcription-for-teams-call-queues","microsoft-teams-external-phone-call-routing-gcc-high-dod","licensing"]
controls:
  - governs: "Which users hold Teams Premium, and so get the Queues app"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > licence > Assign licenses"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-authorized-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The app is on by default for users with Teams Premium and Teams Phone who are voice enabled; it can take up to 48 hours to appear."
  - governs: "Which users are authorised users for a call queue"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Call queues > Add > Authorized users"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    api:
      kind: "powershell"
      call: "Set-CsCallQueue -Identity <Guid> -AuthorizedUsers <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue"
    note: "Step 8 of call queue setup. Maximum 15 authorised users per call queue; each also needs a custom voice applications policy."
  - governs: "Whether authorised users can change who answers a call queue (Membership)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Membership"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -AllowCallQueueMembershipChange $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy"
    note: "Default False. Requires Teams Premium for the authorised user."
  - governs: "Whether authorised users can monitor, whisper, barge into or take over agents' calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Agent monitor mode"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -CallQueueAgentMonitorMode Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy"
    note: "Default off. Values Disabled, Monitor, Whisper, Barge, Takeover. Queue needs conference mode and presence-based routing."
  - governs: "Agent monitor notification mode for authorised users"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Agent monitor notification mode"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -CallQueueAgentMonitorNotificationMode Agent"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy"
    note: "Default off. The admin page and cmdlet reference describe this setting differently; see the notes."
  - governs: "Which agents' real-time metrics authorised users see"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Voice applications policies > policy > Real-time agent metrics"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsVoiceApplicationsPolicy -Identity <policy name> -RealTimeAgentMetricsPermission AuthorizedOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy"
    note: "Default Disabled. AuthorizedOnly limits metrics to agents in queues the user is authorised for."
  - governs: "Whether Microsoft apps, including the Queues app, are on for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Actions > Org-wide app settings > Microsoft apps"
      docs: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    api: null
    note: "Turning this off also turns off other Microsoft apps such as Insights and Tasks."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-11T22:53:53"
changes:
  - date: "2026-11-29"
    note: "New briefing on the Queues app reaching GCC High and DoD: licensing, default state, and the voice applications policy and authorised user controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 74
  unconfirmed: 0
  contradicted: 6
  attempts: 1
  hash: "13b49b9af69e0b9495a02e36ed282292"
---

## What's changing

The Queues app, a Teams app for running call queues and auto attendants (the Teams Phone services that answer and distribute incoming calls), is now available in the GCC High and DoD clouds. The roadmap item states that it brings advanced call queue and auto attendant capabilities into Teams and that it is a Teams Premium feature.

The [Manage Queues app](https://learn.microsoft.com/microsoftteams/manage-queues-app) page describes real-time queue metrics, historical reports covering up to the past 45 days, and delegation: an administrator can make leads or supervisors *authorised users*, who can then change call queue membership, greetings and routing from the Teams client, and monitor, whisper to, barge into or take over agents' calls. What each authorised user may do is set by a voice applications policy.

On arrival the app is on for the people it targets. Learn states that it "is enabled by default for all Teams users in your organization who are assigned both a Teams Premium and Teams Phone license and who are voice enabled", that users must be in at least one call queue to use it, and that it can take up to 48 hours to appear after a Teams Premium licence is assigned. The delegated powers are not on by default: the global voice applications policy disables all configuration change capabilities, and agent monitoring defaults to off.

The roadmap item is Launched, in General Availability, with a target of July CY2026, and lists the Desktop and Mac platforms. The Learn page, which does not separate clouds, lists Teams desktop, Mac, VDI, Teams phones (touch devices only), iOS and Android, and says the app is not supported on web clients.

## Why it matters

In a GCC High or DoD tenant that already holds Teams Premium and runs call queues, the app reaches every licensed, voice-enabled queue user without an administrator doing anything; users who have not had it pinned still find it under **View more apps**. The larger change for the service owner is delegation. Once a user has a custom voice applications policy and is named as an authorised user on a queue, that user can change who answers calls and how they are routed, and can listen to or take over agents' customer calls, without access to the Teams admin center or a Teams Administrator role.

If nobody acts, licensed users get the app but authorised users have no configuration change powers and call monitoring stays off. The decisions to take now are who holds Teams Premium, which leads become authorised users on which queues, and whether supervisors may monitor calls and whether agents are told when they are.

## Risk assessment

**Data exposure**
- The app shows real-time and historical call queue and agent metrics. Which agents' metrics an authorised user sees is a policy setting (**Real-time agent metrics**: none, or only the queues they are authorised for); Microsoft states that the **All** value for real-time metrics is no longer supported.

**Security & identity**
- Authorised users need neither Teams admin center access nor a Teams Administrator role, so routing changes can be made outside the admin role model. A user gets these powers only with both a custom policy and an authorised user entry on at least one voice application, at most 15 per call queue.
- `Set-CsTeamsVoiceApplicationsPolicy` run without `-Identity` modifies the global policy, which Microsoft says should not be changed; a script that omits it grants the setting to every user who has no custom policy.

**Autonomy & actions**
- **Agent monitor mode** lets an authorised user listen to, whisper to, barge into or take over a representative's call queue calls. It is off by default and needs conference mode and presence-based routing on the queue.
- With **Membership** allowed, an authorised user can change which representatives answer a queue. Where a queue uses a distribution list, Microsoft 365 Group, Teams channel or Shifts, the group's owner can already add or remove representatives without Teams Premium or the Queues app.

**Change & support**
- The app is not supported on web clients, and authorised users cannot edit auto attendants or call queues nested without a resource account.
- Turning the app off through the Teams admin center also turns off other Microsoft apps such as Insights and Tasks.
- Microsoft gives a hard limit of 200 call queues assigned per user and 200 agents per call queue.

## Cost and licensing

**Licence.** Users must have a Teams Phone and a Teams Premium licence to use the Queues app ([Manage Queues app](https://learn.microsoft.com/microsoftteams/manage-queues-app)); the [voice applications prerequisites and licensing](https://learn.microsoft.com/microsoftteams/aa-cq-reference-prerequisites-licensing) page states that all Queues App users require a Teams Premium licence. [Microsoft Teams Premium licensing](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams) describes Teams Premium as a Teams add-on licensed on a per-user subscription basis, lists GCC High and DoD in its tenant requirement, and states that self-service trials are not available for Government customers.

**Per setting.** The [voice applications policies](https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies) page marks most settings authorised users exercise in the app (for example **Membership**, **Agent monitor mode** and the real-time metrics) as requiring Teams Premium, while several greeting changes are generally available without it.

**Indirect costs.** Microsoft's [GCC High and DoD service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod) states that Phone System is delivered in those clouds via Direct Routing, so voice-enabled queue users depend on a Direct Routing deployment. Expect admin time to design voice applications policies and maintain authorised user lists per queue.

## Scope

- **Users:** voice-enabled users with Teams Premium and Teams Phone licences who are in at least one call queue.
- **Authorised users:** must be Enterprise Voice enabled, hold a custom voice applications policy and be named on at least one auto attendant or call queue; up to 15 per call queue.
- **Admin prerequisite:** where a queue uses an automatic recording template, a Teams admin center administrator must also be a SharePoint site administrator for the template's site to change its authorised users.
- **Clouds:** the roadmap item lists GCC High and DoD. The Learn page states the app is available in Commercial, GCC, GCC High and DoD environments.
- **Platforms:** the roadmap item lists Desktop and Mac; the Learn page also lists VDI, Teams phones (touch devices only), iOS and Android, and not web.
- **Status:** Launched, General Availability, target July CY2026.

## Governance guidance

### Before rollout
- List the call queue agents and leads who need the app and assign Teams Premium only to them in the Microsoft 365 admin center (**Billing > Licenses**), checking they also hold Teams Phone and are voice enabled.
- Decide with HR and legal whether supervisors may monitor calls, at which level (Monitor, Whisper, Barge or Takeover), and whether representatives are notified.
- Check the global voice applications policy still grants no configuration changes before creating custom ones.

### At rollout
- Create custom voice applications policies under **Voice > Voice applications policies** with the minimum settings each lead role needs, and assign them only to named leads.
- Add each lead as an authorised user on the specific call queues they run, in the queue's **Authorized users** step or with `Set-CsCallQueue -AuthorizedUsers`.
- Tell queue agents the app appears under **View more apps** in Teams desktop and mobile clients, not on the web, and whether calls may be monitored.

### After rollout
- Review each call queue's authorised users list when leads change roles or leave.
- Re-check **Real-time agent metrics** and **Agent monitor mode** in each custom policy against the decision taken before rollout.
- Turn off **Microsoft apps** in org-wide app settings only if the app must be withdrawn tenant-wide, accepting that Insights and Tasks go with it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold Teams Premium, and so get the Queues app</strong><br><small>User</small><br><small class="controls__note">The app is on by default for users with Teams Premium and Teams Phone who are voice enabled; it can take up to 48 hours to appear.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › licence › Assign licenses <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-authorized-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users are authorised users for a call queue</strong><br><small class="controls__note">Step 8 of call queue setup. Maximum 15 authorised users per call queue; each also needs a custom voice applications policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queues › Add › Authorized users <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -AuthorizedUsers &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether authorised users can change who answers a call queue (Membership)</strong><br><small>User</small><br><small class="controls__note">Default False. Requires Teams Premium for the authorised user.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Membership <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -AllowCallQueueMembershipChange $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether authorised users can monitor, whisper, barge into or take over agents' calls</strong><br><small>User</small><br><small class="controls__note">Default off. Values Disabled, Monitor, Whisper, Barge, Takeover. Queue needs conference mode and presence-based routing.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Agent monitor mode <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -CallQueueAgentMonitorMode Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Agent monitor notification mode for authorised users</strong><br><small>User</small><br><small class="controls__note">Default off. The admin page and cmdlet reference describe this setting differently; see the notes.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Agent monitor notification mode <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -CallQueueAgentMonitorNotificationMode Agent</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which agents' real-time metrics authorised users see</strong><br><small>User</small><br><small class="controls__note">Default Disabled. AuthorizedOnly limits metrics to agents in queues the user is authorised for.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Voice applications policies › policy › Real-time agent metrics <a href="https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsVoiceApplicationsPolicy -Identity &lt;policy name&gt; -RealTimeAgentMetricsPermission AuthorizedOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsvoiceapplicationspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft apps, including the Queues app, are on for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Turning this off also turns off other Microsoft apps such as Insights and Tasks.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Actions › Org-wide app settings › Microsoft apps <a href="https://learn.microsoft.com/microsoftteams/manage-queues-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Delegation needs two controls.** A user can make no configuration changes with a policy but no authorised user entry, or with an authorised user entry but no policy. Policies can be assigned in the Teams admin center or with `Grant-CsTeamsVoiceApplicationsPolicy` (see [Set up authorized users](https://learn.microsoft.com/microsoftteams/aa-cq-setup-authorized-users)).
- **Leave the global policy alone.** Microsoft states that it disables all configuration change capabilities and should not be changed; `Set-CsTeamsVoiceApplicationsPolicy` without `-Identity` edits it.
- **Monitoring prerequisites.** Agent monitoring requires **Conference mode** and **Presence-based** routing on the queue, and an authorised user who is also a queue member must opt out to monitor.
- **The two pages differ on monitoring values.** The admin page names the defaults **Off**; the cmdlet reference uses `Disabled`. The admin page says **Agent monitor notification mode** controls whether representatives are notified, while the cmdlet reference describes its values as whether users may monitor agents.
- **Org-wide switch.** The Learn page's way to turn off the Queues app is the org-wide **Microsoft apps** setting, which also turns off other Microsoft apps. Microsoft Learn documents no PowerShell or Graph operation for that org-wide setting at the time of writing (November 2026); the app permission policy cmdlets, which can block Microsoft apps per policy, carry Microsoft's instruction not to use them to create or change policies.

## Open questions

- Does the GCC High and DoD release include every capability the Learn page describes, such as Monitor, Whisper, Barge and Takeover, given that the roadmap item lists only Desktop and Mac? Watch the Manage Queues app page.
- Are supervisor monitoring sessions and authorised user changes to routing recorded in the audit log, and under which activities? Watch the voice applications Learn pages.
- Which description of **Agent monitor notification mode** is correct: notifying representatives, or permitting monitoring? Watch the cmdlet reference.
- Can the Queues app be withheld from licensed users in GCC High and DoD without turning off all Microsoft apps? Watch the Manage Queues app page and Message center.

<!-- rationale
risk: Medium. Licensed, voice-enabled users get the app by default, and leads can be given powers to change queue routing and to listen in on or take over agents' calls; those powers stay off until an admin assigns a custom voice applications policy.
cost: Medium. Every Queues app user needs a Teams Premium licence, a per-user Teams add-on, as well as a Teams Phone licence.
impact: Medium. Call queue agents and leads notice it: the app reaches users who hold both Teams Premium and Teams Phone, are voice enabled and belong to a call queue.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: delegation paragraph / applicability: Once assigned a custom policy and authorized on a queue, a user can change membership and routing and listen to or take over calls. | Found: For example, you could have one voice application policy that allows the "team supervisor" to have access to both real-time and historical reporting and another policy for "shift leads" that allows access to real-time reporting and the ability to opt agents in and out of call queues. | Fix: Replace the sentence with: 'Once a user has a custom voice applications policy and is named as an authorised user on a queue, the user can exercise only the powers enabled in that policy, without access to the Teams admin center or a Teams Administrator role.' The policy-specific permission levels are documented at https://learn.microsoft.com/microsoftteams/manage-queues-app. | Source: https://learn.microsoft.com/microsoftteams/manage-queues-app
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: Voice > Call queues > Add > Authorized users is the Teams admin center route to assigning authorized users. | Found: Quick setup ... Step 2: Select who can answer the incoming calls ... select the Submit button ... Advanced setup ... Step 8: Authorized users | Fix: Replace controls[1].ui.path and the matching table path with 'Voice > Call queues > Add > Advanced setup > Authorized users > Add'. The cited page distinguishes Quick setup from Advanced setup; only the latter documents the Authorized users step. Keep the step-8 note. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue
- [contradicted, blocker] controls[2].ui; Governance controls table / admin-path: Voice > Voice applications policies > policy > Membership reaches the policy's Membership control. | Found: Select the option to the left of the policy name, and then select Edit. Change the settings you want to allow your authorized users to configure. | Fix: Replace controls[2].ui.path and the matching table path with 'Voice > Voice applications policies > policy > Edit > Membership', as documented at https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies. Selecting the policy without Edit does not follow the documented route to its settings. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
- [contradicted, blocker] controls[3].ui; Governance controls table / admin-path: Voice > Voice applications policies > policy > Agent monitor mode reaches the monitoring control. | Found: Select the option to the left of the policy name, and then select Edit. Change the settings you want to allow your authorized users to configure. | Fix: Replace controls[3].ui.path and the matching table path with 'Voice > Voice applications policies > policy > Edit > Agent monitor mode', as documented at https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
- [contradicted, blocker] controls[4].ui; Governance controls table / admin-path: Voice > Voice applications policies > policy > Agent monitor notification mode reaches the notification control. | Found: Select the option to the left of the policy name, and then select Edit. Change the settings you want to allow your authorized users to configure. | Fix: Replace controls[4].ui.path and the matching table path with 'Voice > Voice applications policies > policy > Edit > Agent monitor notification mode', as documented at https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
- [contradicted, blocker] controls[5].ui; Governance controls table / admin-path: Voice > Voice applications policies > policy > Real-time agent metrics reaches the metrics control. | Found: Select the option to the left of the policy name, and then select Edit. Change the settings you want to allow your authorized users to configure. | Fix: Replace controls[5].ui.path and the matching table path with 'Voice > Voice applications policies > policy > Edit > Real-time agent metrics', as documented at https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-manage-voice-applications-policies
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: opening parenthesis / behaviour: Auto attendants and call queues are services that answer and distribute incoming calls. | Found: Use auto attendants to allow callers to select the service they need, to find users in your organization and to control hours of operation. ... Use call queues when you have callers who need to hold for one or more representatives to answer their calls. | Fix: Add https://learn.microsoft.com/microsoftteams/aa-cq-plan-overview to sources for the opening explanation of auto attendants and call queues. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-overview
-->
