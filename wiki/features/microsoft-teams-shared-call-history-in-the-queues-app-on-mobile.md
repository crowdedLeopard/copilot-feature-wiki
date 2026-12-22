---
title: "Microsoft Teams: shared call history in the Queues app on mobile"
slug: "microsoft-teams-shared-call-history-in-the-queues-app-on-mobile"
roadmapId: 578858
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Shared call history for call queues is rolling out to the Queues app on Teams mobile from early December 2026. It needs Teams Premium; Microsoft asks for no admin action, but queue staff should be told."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says users must have a Teams Phone and a Teams Premium licence to use the Queues app, and MC1556098 says shared call history in the Queues app is included with a Teams Premium licence. No mobile-specific price is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-phone","teams-premium","call-queues","mobile","queues-app","shared-call-history","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 578858"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578858"
    kind: "roadmap"
  - title: "MC1556098: Microsoft Teams Mobile: Introducing shared call history in the Queues app"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1556098"
    kind: "message-center"
  - title: "Planning - Shared Call History for voice applications"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-plan-shared-call-history"
    kind: "learn"
  - title: "Setup - Shared Call History template for Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    kind: "learn"
  - title: "Setup - Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    kind: "learn"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
  - title: "Reference - Voice applications prerequisites and licensing"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-reference-prerequisites-licensing"
    kind: "learn"
  - title: "Which shared call history categories are visible, and to whom (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps"
    kind: "learn"
  - title: "Which call queues have shared call history (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-shared-call-history-in-queues-app","teams-premium","microsoft-teams-real-time-queue-metrics-in-the-queues-app-on-mobile","microsoft-teams-copilot-in-the-queues-app-on-mobile","microsoft-teams-intelligent-call-recap-for-call-queue-calls-on-mobile"]
controls:
  - governs: "Which shared call history categories are visible, and to whom"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Templates and resources > Templates > Shared call history > Add > Incoming missed calls permission"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    api:
      kind: "powershell"
      call: "New-CsSharedCallHistoryTemplate -Name <String> -Description <String> -IncomingMissedCalls AuthorizedUsersAndAgents -AnsweredAndOutboundCalls AuthorizedUsersOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps"
    note: "The template form sets the Incoming missed calls permission and Answered and outbound calls permission levels. The reference lists None, AuthorizedUsersOnly and AuthorizedUsersAndAgents."
  - governs: "Which call queues have shared call history"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Call queues > call queue > General info > Shared call history template"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    api:
      kind: "powershell"
      call: "Set-CsCallQueue -Identity <Guid> -SharedCallQueueHistoryTemplateId <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps"
    note: "Conference mode must be on. Not available when using a Teams channel for queue membership (ChannelId and ChannelUserObjectId are set). The setup steps say General info, but the August 17, 2026 change log says assignment moved to Templates."
confidence: "high"
created: "2026-11-19"
updated: "2026-12-16"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-11-19"
    note: "First briefing for this roadmap item, covering MC1556098 and the Learn pages for shared call history templates and the Queues app."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after the independent check: licensing model is now included with Teams Premium; removed two governance steps with no control row; extended two admin paths and added the Templates note."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-08"
    note: "Status moved to Rolling out; rollout window now current, history limit updated to per voice application, Queues app cloud availability added, and two Set-CsCallQueue notes dropped."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected after the independent check: added that shared call history is not available for call queues that use a Teams channel for membership, to the Set-CsCallQueue row note and Scope."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-22"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 62
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1cd6d5e68bf34e6b29831c03d7d17283"
---

## What's changing

Shared call history is coming to the Queues app on Teams mobile (Android and iOS). Representatives and supervisors with access can see calls handled across their call queue, including missed, answered, outgoing and voicemail calls, according to Microsoft's notice MC1556098, which describes this as extending the existing desktop experience to mobile.

Per that notice, users can filter by resolution status and tap a call to see the caller, call type, time, voicemail or forwarding information and a timeline of the call's progress through the queue. The system marks missed calls as Unresolved. Users can change a missed call to In progress or Resolved, and all queue members with access to shared call history can see the new status, who changed it and when. Users without shared call history enabled continue to see only their personal call history.

The roadmap item is now Rolling out, with a target of December CY2026, release phase General Availability, on Android and iOS, and lists Worldwide (Standard Multi-Tenant) only. MC1556098 says Worldwide rollout begins in early December 2026 and is expected to complete by mid-December 2026. The notice says no new administrative action is required and that shared call history on mobile uses the same administrative settings as the desktop experience; it sets no act-by date.

## Why it matters

If your queues already use shared call history, MC1556098 says eligible users automatically receive the mobile experience, so this arrives during December 2026 without an admin decision. The practical effect is that missed-call statuses can now be changed from phones, which is where duplicate callbacks or ignored follow-ups arise if staff do not know the status is shared.

If you have not enabled shared call history, the notice does not say it will be switched on for you: it says you can enable it by creating a Shared Call History template and assigning it to call queues. Either way, give queue staff the briefing the notice recommends, particularly on how to update missed-call statuses.

## Risk assessment

**Data exposure**

- Learn's planning page says shared call history shows missed calls, shared voicemails, the status of each call log, call times and duration, and call participants. Mobile puts that data on phones. Who sees it is set by the template's **Incoming missed calls permission** and **Answered and outbound calls permission** levels, which the controls table covers.
- The cmdlet reference lists the values None, AuthorizedUsersOnly and AuthorizedUsersAndAgents for those two template settings. A template set to AuthorizedUsersAndAgents shows that category to representatives as well as authorised users.

**Security & identity**

- The notice names no new identity or permission model for mobile: it says mobile uses the same administrative settings as desktop. Check that representatives' phones are covered by your device management policy, since the call data is now available on them.

**Autonomy & actions**

- Users can set missed calls to In progress or Resolved, and every queue member with access sees the change, who made it and when (MC1556098). A wrong status set from a phone is visible to the whole queue, so brief staff on what each status means.

**Change & support**

- Expect questions from queue staff as the mobile screens appear during December 2026.
- Learn says that once a user is licensed for Teams Premium, it can take up to 48 hours for the Queues app to be available in the Teams client, which matters for staff licensed late.

## Cost and licensing

Learn's Queues app page says users must have a Teams Phone and a Teams Premium licence to use the Queues app, and the voice applications licensing page says all Queues app users require a Teams Premium licence. MC1556098 says shared call history in the Queues app is included with a Teams Premium licence. The shared call history planning page lists the Auto Attendant and Call Queue licensing (at least one Teams Phone licence) and the Queues app licensing as its requirements.

Neither the roadmap record nor MC1556098 names a separate licence or charge for the mobile experience, and the licensing page publishes no separate price for it. Budget for Teams Premium only for queue staff who are not yet licensed. Other costs are staff time for communication.

## Scope

**Who:** representatives and supervisors with access to shared call history in the Queues app (MC1556098). Access is decided by the template's permission levels.

**Platforms:** Teams mobile on Android and iOS, per the roadmap record. Learn lists iOS and Android mobile clients among those that support the Queues app.

**Cloud:** the roadmap record lists Worldwide (Standard Multi-Tenant) only; the notice gives a Worldwide rollout schedule. Learn says the Queues app itself is available in Commercial, GCC, GCC High and DoD environments.

**Prerequisites from Learn:** conference mode must be enabled on the call queue for shared call history, and users must be in at least one call queue to use the Queues app. Shared call history is not available when using a Teams channel for queue membership (ChannelId and ChannelUserObjectId are set), per the Set-CsCallQueue reference. The planning page says shared call history shows the last 3,000 entries, or 6 months of calls, per voice application.

**Rollout:** early December 2026 to mid-December 2026 per MC1556098; the roadmap status is Rolling out with a target of December CY2026.

## Governance guidance

### Before rollout

- List the call queues that have a Shared call history template, and check each template's two permission levels in the Teams admin center.
- Draft guidance for queue staff on the Unresolved, In progress and Resolved statuses, as MC1556098 recommends.

### At rollout

- Tell representatives and supervisors that the Queues app on mobile shows shared call history during December 2026 if their queue has a template.
- Create and assign a Shared call history template only for the queues where you want the history shared.
- Watch Message center for updates to MC1556098; rollout is expected to finish by mid-December 2026.

### After rollout

- Ask supervisors whether missed calls are being followed up once rather than twice, the outcome the notice describes.
- Review the template permission levels if representatives report seeing calls or voicemails they should not.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which shared call history categories are visible, and to whom</strong><br><small class="controls__note">The template form sets the Incoming missed calls permission and Answered and outbound calls permission levels. The reference lists None, AuthorizedUsersOnly and AuthorizedUsersAndAgents.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Templates and resources › Templates › Shared call history › Add › Incoming missed calls permission <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsSharedCallHistoryTemplate -Name &lt;String&gt; -Description &lt;String&gt; -IncomingMissedCalls AuthorizedUsersAndAgents -AnsweredAndOutboundCalls AuthorizedUsersOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which call queues have shared call history</strong><br><small class="controls__note">Conference mode must be on. Not available when using a Teams channel for queue membership (ChannelId and ChannelUserObjectId are set). The setup steps say General info, but the August 17, 2026 change log says assignment moved to Templates.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queues › call queue › General info › Shared call history template <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -SharedCallQueueHistoryTemplateId &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Shared call history on mobile uses the same administrative settings as the desktop experience (MC1556098), so the two rows above cover it. Learn says the template defines the type of call queue history that is available and who can see it, and that changing a template changes every call queue that references it.

The Queues app itself can be turned off in the Teams admin center under Teams apps > Manage apps > Actions > Org-wide app settings > Microsoft apps > Off (Learn: Manage Queues app). That page says doing so also turns off other Microsoft apps such as Insights and Tasks, so it is a blunt control for this feature.

## Open questions

- Does the mobile experience show the same history window that Learn's planning page gives for shared call history (the last 3,000 entries or 6 months of calls per voice application)? Watch the Shared Call History planning page.
- Will the mobile experience reach GCC, GCC High and DoD tenants? The roadmap record lists Worldwide only; watch the roadmap item and Message center.
- Is any mobile-specific licence, price or limit planned beyond Teams Premium? Watch MC1556098 and the Queues app page.
- Do the template permission levels hide a call category on mobile in the same way as on desktop? Test with a pilot queue during rollout.

<!-- rationale
risk: Low. Microsoft's notice says mobile uses the same administrative settings as the desktop experience, so it adds a phone surface for call data users can already see, not a new audience.
cost: Low. Learn requires a Teams Premium licence for every Queues app user, and neither the roadmap nor MC1556098 adds a licence for mobile; the new cost is staff communication.
impact: Medium. Only representatives and supervisors in call queues with shared call history see the change, but they can edit missed-call statuses that every queue member with access then sees.
-->

<!-- verifier-findings (2026-12-22, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: platforms; What's changing; Scope: Platforms / record: The roadmap lists Android and iOS for the mobile rollout. | Found: "platforms": ["Android", "iOS"] | Fix: Add to Scope: Platforms: 'Microsoft documentation disagrees: the supported-configurations device table still marks Shared Call History unsupported on Teams Mobile App, and the Teams Premium overview marks Queues app unsupported on mobile, while MC1556098 announces the mobile rollout and Manage Queues app lists iOS and Android clients.' Cite https://learn.microsoft.com/microsoftteams/aa-cq-reference-limits-supported-configurations#call-queues and https://learn.microsoft.com/microsoftteams/enhanced-teams-experience#calls.
- [supported, minor] controls[1].note; Scope: Prerequisites from Learn; Governance controls / applicability: The Set-CsCallQueue reference says shared call history is unavailable with Teams channel queue membership when ChannelId and ChannelUserObjectId are set. | Found: Shared call history is not availble when using a Teams channel for queue membership - `-ChannelId` and `-ChannelUserObjectId` are set. | Fix: Add after the restriction in Scope: 'Microsoft documentation disagrees here: the supported-configurations table marks Shared Call History as supported for Channel Based Call Queues, while the Set-CsCallQueue reference says it is unavailable when ChannelId and ChannelUserObjectId are set.' Cite https://learn.microsoft.com/microsoftteams/aa-cq-reference-limits-supported-configurations#call-queues. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps
-->
