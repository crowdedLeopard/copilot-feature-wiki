---
title: "Microsoft Teams: auto attendant shared voicemails in the Queues app"
slug: "microsoft-teams-view-and-manage-auto-attendant-shared-voicemails-directly-in-the-queues-ap"
roadmapId: 567457
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Shared voicemails left through an auto attendant can be tracked in the Queues app's Shared Call History once an admin assigns a Shared Call History template. Users need Teams Phone and Teams Premium. Nothing to do unless you want it."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Queues app users must have a Teams Phone and a Teams Premium licence (Manage Queues app page). The auto attendant itself needs the base voice application licensing: at least one Teams Phone licence and a free Teams Phone Resource Account licence per resource account."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","queues-app","shared-call-history","auto-attendants","shared-voicemail","teams-phone","teams-premium","gcc"]
sources:
  - title: "Setup - Shared Call History template for Auto Attendant"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history"
    kind: "learn"
  - title: "Manage Shared Voicemail for Auto Attendants and Call Queues"
    url: "https://learn.microsoft.com/microsoftteams/manage-shared-voicemail"
    kind: "learn"
  - title: "Planning - Shared Call History for voice applications"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-plan-shared-call-history"
    kind: "learn"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
  - title: "Reference - Voice applications prerequisites and licensing"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-reference-prerequisites-licensing"
    kind: "learn"
  - title: "Set-CsSharedCallHistoryTemplate"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cssharedcallhistorytemplate"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 567457"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567457"
    kind: "roadmap"
  - title: "Who can see auto attendant shared voicemail history in the Queues app (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate"
    kind: "learn"
  - title: "Whether an auto attendant's shared voicemail history is collected for the Queues app (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity"
    kind: "learn"
  - title: "Which users hold the Teams Premium licence the Queues app requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Teams Premium licence the Queues app requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-shared-call-history-in-queues-app","teams-premium","microsoft-teams-shared-call-history-in-the-queues-app-on-mobile","microsoft-teams-queues-app-for-microsoft-teams-in-gcc-high-and-dod","licensing"]
controls:
  - governs: "Who can see auto attendant shared voicemail history in the Queues app"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Templates and resources > Templates > Shared Call History > Add > Auto attendant and shared voicemails permissions"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history"
    api:
      kind: "powershell"
      call: "New-CsSharedCallHistoryTemplate -Name <String> -Description <String> -IncomingRedirectedCalls AuthorizedUsersAndGroupMembers"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate"
    note: "Values: None, AuthorizedUsersOnly, AuthorizedUsersAndGroupMembers; default None. Editing a template changes every auto attendant that references it."
  - governs: "Whether an auto attendant's shared voicemail history is collected for the Queues app"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Voice > Auto attendants > auto attendant > Shared Call History template"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history"
    api:
      kind: "powershell"
      call: "New-CsAutoAttendantCallableEntity -Identity <group object ID> -Type SharedVoicemail -SharedVoicemailHistoryTemplateId <template ID>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity"
    note: "The template is shown wherever calls are redirected to Voicemail. The reference marks the parameter as private preview only."
  - governs: "Which users hold the Teams Premium licence the Queues app requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Users also need Teams Phone and must be voice enabled. The Queues app can take up to 48 hours to appear after Teams Premium is assigned."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-08-03T22:55:03"
changes:
  - date: "2026-12-10"
    note: "New briefing: auto attendant shared voicemails in the Queues app, with the Shared Call History template controls and the conflicting availability statements on Learn."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 53
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "e39b3083376846b0ff3b7c18d520e32a"
---

## What's changing

Voicemails that callers leave after an auto attendant (the Teams Phone menu that answers a number and routes callers) sends them to shared voicemail will appear in the Queues app, the Teams Premium app that supervisors and representatives use to work call queues and auto attendants. The roadmap item says this gives teams one place to track, triage and respond to these messages.

Microsoft Learn documents it as **Shared Call History for auto attendants**: authorized users (the supervisors an admin delegates to manage the auto attendant) and voicemail group members see an evolving history of shared voicemails, and they need the Queues app to see it. An admin turns it on per auto attendant by creating a Shared Call History template, choosing its **Auto attendant and shared voicemails permissions** level, and selecting that template wherever the auto attendant redirects calls to voicemail. The PowerShell reference says that once the template is assigned, historical data for shared voicemails is collected and shown in the Queues app, that removing it stops further collection, and that it does not affect the shared voicemail experience in Outlook.

The roadmap record lists the item as Rolling out, targeted for August CY2026, for General Availability and Targeted Release on Desktop and Mac, in Worldwide (Standard Multi-Tenant) and GCC. Microsoft's own pages do not agree on its status at the time of writing (December 2026): the Teams admin center setup page documents the template without a preview label, the **Manage Shared Voicemail** page still says shared voicemails sent to an auto attendant will become available in a future update, and the reference for the `-SharedVoicemailHistoryTemplateId` parameter says it works only for customers in the Voice Applications private preview.

## Why it matters

Today, shared voicemail from an auto attendant lands in Outlook: in the Microsoft 365 group's folder, or as a copy in each member's Inbox for a distribution list or mail-enabled security group. This feature adds a second place to see and act on it, with history kept for the last 3,000 entries or 6 months of calls per voice application. For reception desks and after-hours lines that already run call queues through the Queues app, it closes the gap where auto attendant voicemail sat outside the shared view.

If nobody acts, the sources describe nothing changing for an auto attendant: history is collected only once a template is assigned. The decisions are who should see the history (authorized users only, or authorized users and group members) and whether the people who need it hold Teams Premium.

## Risk assessment

**Data exposure**
- The template's permissions level decides who sees the voicemail history. A level that includes authorized users can show it to supervisors who are not members of the voicemail group; confirm whether they also hear the message itself before choosing it.
- Microsoft warns that sharing one shared voicemail group across several queues or auto attendants lets every group member manage all their voicemails, and recommends a separate group for each auto attendant or call queue.

**Security & identity**
- No change to sign-in or identity is documented. Access rests on Queues app licensing, authorized-user assignment and group membership.

**Autonomy & actions**
- No automated action is described. People act on the voicemails.

**Change & support**
- One template can serve many auto attendants, and editing it changes all of them, so a permissions change made for one line reaches every auto attendant that uses the template.
- Business hours, After hours and Holiday call flows that use the same shared voicemail destination cannot have different templates.
- Microsoft's pages disagree on availability (see What's changing), so expect support questions if the template is assigned and nothing appears in the Queues app.

## Cost and licensing

**Licence.** All Queues app users require a Teams Premium licence, and the Manage Queues app page says users must have both a Teams Phone and a Teams Premium licence; it can take up to 48 hours after Teams Premium is assigned for the app to appear (Voice applications prerequisites and licensing; Manage Queues app for Microsoft Teams).

**Base licensing for the auto attendant.** At least one Teams Phone licence to enable the auto attendant service, and a free Microsoft Teams Phone Resource Account licence for each resource account.

**Meter.** Microsoft documents no meter for viewing auto attendant shared voicemails in the Queues app.

**Indirect costs.** Admin time to create templates and assign them per auto attendant, and to review voicemail group membership.

## Scope

- **Who sees it:** authorized users and voicemail group members of the auto attendant, according to the template's permissions level, if they have the Queues app.
- **Queues app eligibility:** enabled by default for users who hold Teams Premium and Teams Phone licences and are voice enabled.
- **Shared voicemail targets:** a Microsoft 365 group, distribution list or mail-enabled security group; the Manage Shared Voicemail page lists all three as visible in the Queues app.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** Desktop and Mac in the roadmap record. The Queues app is not supported on web clients.
- **Rollout:** General Availability and Targeted Release, status Rolling out, target August CY2026.

## Governance guidance

### Before rollout
- List the auto attendants that redirect calls to shared voicemail, and the group behind each, in the Teams admin center under Voice > Auto attendants.
- Split any shared voicemail group that serves several auto attendants or call queues, as Microsoft recommends, before exposing its history in the Queues app.
- Decide per line whether history goes to authorized users only or to authorized users and group members, and create one Shared Call History template for each choice.
- Check that the authorized users and group members who need the view hold Teams Premium and Teams Phone licences.

### At rollout
- Assign the template on each voicemail redirection of the chosen auto attendants, remembering that one template applies to all call flows using the same voicemail destination.
- Confirm with one test call that the voicemail appears in the Queues app before telling the team, given that Microsoft's pages disagree on availability.
- Tell reception and after-hours teams that Outlook delivery continues unchanged alongside the Queues app view.

### After rollout
- Review template permissions before editing a shared template, because the change reaches every auto attendant that references it.
- Remove the template from an auto attendant to stop further history collection when a line is retired or its team changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can see auto attendant shared voicemail history in the Queues app</strong><br><small class="controls__note">Values: None, AuthorizedUsersOnly, AuthorizedUsersAndGroupMembers; default None. Editing a template changes every auto attendant that references it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Templates and resources › Templates › Shared Call History › Add › Auto attendant and shared voicemails permissions <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsSharedCallHistoryTemplate -Name &lt;String&gt; -Description &lt;String&gt; -IncomingRedirectedCalls AuthorizedUsersAndGroupMembers</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an auto attendant's shared voicemail history is collected for the Queues app</strong><br><small>App</small><br><small class="controls__note">The template is shown wherever calls are redirected to Voicemail. The reference marks the parameter as private preview only.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Auto attendants › auto attendant › Shared Call History template <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsAutoAttendantCallableEntity -Identity &lt;group object ID&gt; -Type SharedVoicemail -SharedVoicemailHistoryTemplateId &lt;template ID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Teams Premium licence the Queues app requires</strong><br><small>User</small><br><small class="controls__note">Users also need Teams Phone and must be voice enabled. The Queues app can take up to 48 hours to appear after Teams Premium is assigned.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Two controls work together: the template sets who can see auto attendant shared voicemail history, and assigning it to an auto attendant's voicemail redirection starts collection for that line. Neither changes Outlook delivery, which group membership governs.

The `-SharedVoicemailHistoryTemplateId` parameter is marked in its reference as working only for customers in the Voice Applications private preview, while the Teams admin center steps carry no such label.

The Queues app itself can be turned off in the Teams admin center under Teams apps > Manage apps > Actions > Org-wide app settings > Microsoft apps, but the Manage Queues app page says this also turns off other Microsoft apps like Insights and Tasks.

## Open questions

- Is auto attendant shared voicemail in the Queues app generally available, given that the Manage Shared Voicemail page still calls it a future update and the PowerShell parameter is labelled private preview? Watch the Manage Shared Voicemail page.
- Can authorized users who are not members of the voicemail group play the recording or read the transcription in the Queues app, or only see the history entry? Watch the Shared Call History planning page.
- Does the Queues app record who listened to or resolved an auto attendant voicemail in a way admins can audit? Watch the Shared Call History pages.
- Will mobile Queues app clients show auto attendant shared voicemails? The roadmap record lists Desktop and Mac only.

<!-- rationale
risk: Low. Voicemail history only reaches the Queues app when an admin assigns a Shared Call History template to the auto attendant, and the template's permissions level decides who sees it.
cost: Medium. Every Queues app user needs a Teams Premium licence on top of Teams Phone, so tenants without Teams Premium pay for the add-on for each person who will use this view.
impact: Low. Only the auto attendant's authorized users and voicemail group members who hold Queues app licences see the change, and only after an admin opts the auto attendant in.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api / command: New-CsAutoAttendantCallableEntity -Identity <group object ID> -Type SharedVoicemail -SharedVoicemailHistoryTemplateId <template ID> changes whether an auto attendant collects voicemail history. | Found: The New-CsAutoAttendantCallableEntity cmdlet lets you create a callable entity for use with call transfers from the Auto Attendant service. | Fix: Replace the row's call with 'Set-CsAutoAttendant -Instance <auto attendant object>' and its docs with https://learn.microsoft.com/powershell/module/microsoftteams/set-csautoattendant. State in the note: 'Persist the auto attendant object after configuring its shared-voicemail callable entity with SharedVoicemailHistoryTemplateId. New-CsAutoAttendantCallableEntity creates that destination object; it does not save it to an auto attendant.' Retain the private-preview qualification for SharedVoicemailHistoryTemplateId and cite its existing reference. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity
- [unsupported, blocker] Why it matters: history kept / behaviour: Shared Call History is kept for the last 3,000 entries or six months of calls per voice application. | Found: Searched: '"auto attendant" "Shared Call History" "retention"'. Opened Shared Call History planning and auto attendant template setup. Planning says 'shows the last 3,000 entries, or 6 months of calls'; it does not establish a retention period. | Fix: Replace 'with history kept for the last 3,000 entries or 6 months of calls per voice application' with 'with Shared Call History showing the last 3,000 entries or 6 months of calls per voice application', as documented at https://learn.microsoft.com/microsoftteams/aa-cq-plan-shared-call-history. Do not describe this display limit as retention.
- [contradicted, blocker] Scope: Shared voicemail targets / applicability: Microsoft 365 groups, distribution lists and mail-enabled security groups are visible as shared voicemail targets in Queues app without a Microsoft 365 group configuration qualification. | Found: If you select a non-Teams supported Microsoft 365 group, then your organization can only manage voicemails addressed to this group in Outlook. | Fix: Add to the Shared voicemail targets bullet: 'For a Microsoft 365 group, Microsoft requires Teams support; voicemails addressed to a non-Teams-supported Microsoft 365 group can only be managed in Outlook.' Keep the existing group-type comparison and cite https://learn.microsoft.com/microsoftteams/manage-shared-voicemail. | Source: https://learn.microsoft.com/microsoftteams/manage-shared-voicemail
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; rationale: cost / licensing: Queues app entitlement requires the Teams Premium add-on, supporting an add-on licensing model and medium cost. | Found: Microsoft Teams Premium is a Teams add-on license that allows organizations with Microsoft 365 subscriptions to enhance their Teams experience | Fix: Add https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams to sources to substantiate the add-on classification. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
- [supported, minor] What's changing: auto attendant definition / behaviour: An auto attendant answers incoming calls and routes callers through menu options. | Found: The primary purpose of an auto attendant is to direct a caller to an appropriate person or department based on the caller's input to the provided menu options. | Fix: Add https://learn.microsoft.com/microsoftteams/aa-cq-plan-overview to sources for the auto attendant definition. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-overview
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: Every control the governance checklist asks administrators to configure appears in the controls table. | Found: Checklist: 'Split any shared voicemail group that serves several auto attendants or call queues'. The table covers template permissions, template assignment and licence assignment, but not shared voicemail group configuration. | Fix: Remove 'Split any shared voicemail group that serves several auto attendants or call queues, as Microsoft recommends, before exposing its history in the Queues app' from the governance checklist. Retain the already-supported separate-group recommendation in Risk assessment; do not add a control row in this correction.
-->
