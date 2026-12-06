---
title: "Microsoft Teams: schedule webinars and town halls from a shared or delegated mailbox"
slug: "microsoft-teams-shared-and-delegate-mailbox-scheduling-for-events"
roadmapId: 561912
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Delegates such as chiefs of staff can organise Teams events from a shared or delegated mailbox so invites come from that mailbox. Admins should review who holds mailbox permissions and whether shared mailboxes need a Teams licence."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Teams events capabilities come with eligible Teams licences and vary with the organiser's licence (Teams events licensing overview). For webinars and town halls run from a shared mailbox, Learn says the shared mailbox itself needs a Teams licence."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["teams","teams-events","shared-mailboxes","delegation","exchange"]
sources:
  - title: "Microsoft 365 Roadmap item 561912"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561912"
    kind: "roadmap"
  - title: "Teams meeting features for shared mailboxes"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/meetings/teams-meeting-with-shared-mailboxes"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Shared mailboxes in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Who can open a shared mailbox and create calendar items in it (Full Access) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-mailboxpermission"
    kind: "learn"
  - title: "Who can send messages that appear to come from the shared mailbox (Send As) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-recipientpermission"
    kind: "learn"
  - title: "Teams licence on a shared mailbox, needed for webinars and town halls (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Teams licence on a shared mailbox, needed for webinars and town halls (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["outlook-new-scheduling-and-event-creation-experience","microsoft-teams-invite-attendees-to-register"]
controls:
  - governs: "Who can open a shared mailbox and create calendar items in it (Full Access)"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Full Access (Read and manage)"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes"
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <shared mailbox> -User <user> -AccessRights FullAccess"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-mailboxpermission"
    note: "FullAccess also gives access to all items in the mailbox, including calendar items marked Private."
  - governs: "Who can send messages that appear to come from the shared mailbox (Send As)"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Send As"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes"
    api:
      kind: "powershell"
      call: "Add-RecipientPermission -Identity <shared mailbox> -AccessRights SendAs -Trustee <user>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-recipientpermission"
    note: "Whether event invites use Send As or Send on Behalf is not documented for this feature."
  - governs: "Teams licence on a shared mailbox, needed for webinars and town halls"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "A shared mailbox has an active user account. Requires at least License or User Administrator."
  - governs: "Whether organisers can create events with up to 1,000 attendees (webinars)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "On by default. Not documented whether the delegate's or the mailbox's policy applies to events created this way."
  - governs: "Whether organisers can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "On by default. Not documented whether the delegate's or the mailbox's policy applies to events created this way."
  - governs: "Tenant-wide switch for scheduling events from a shared or delegated mailbox"
    scope: "tenant"
    ui: null
    api: null
    note: "Use the mailbox permission and events policy rows above in its place."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-20T22:37:15"
changes:
  - date: "2026-12-06"
    note: "New briefing: scheduling Teams events from shared or delegated mailboxes, with the mailbox permission, licence and events policy controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 55 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 49
  unconfirmed: 4
  contradicted: 2
  attempts: 1
  hash: "f3a89b45cf566e9ef2c89472471e6d9a"
---

## What's changing

Delegates can organise Microsoft Teams events (such as webinars and town halls) on behalf of a leader or a team, using a shared mailbox or a mailbox they have delegate access to, so that invitations are sent from the chosen mailbox rather than from the delegate's own account. The roadmap item names chiefs of staff and other delegated roles as the intended users.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the option appears for every user with delegate access when it arrives, or whether anything has to be enabled first.

The roadmap record lists the item as **Launched**, with a target of June CY2026, for General Availability and Targeted Release, on the Desktop and Mac platforms, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Event invitations, registration emails and the organiser shown to attendees will carry the identity of a shared or leader's mailbox, so the people who hold delegate permissions on those mailboxes effectively decide who can speak for that leader or team in Teams events. In most tenants those permissions were granted for email and calendar work, not with event hosting in mind, and they are worth reviewing before delegates start using them this way.

Microsoft has not stated what happens on arrival or which policies and licences apply when a delegate organises from another mailbox. The practical exposure is licensing and support: Learn's existing guidance says webinars and town halls do not work for an unlicensed shared mailbox, so expect help-desk calls from delegates who try this from a shared mailbox without a Teams licence.

## Risk assessment

**Data exposure**
- Full Access lets a delegate open a shared mailbox and create calendar items in it. The Add-MailboxPermission reference notes that in Exchange Online a user granted FullAccess can access all items in the mailbox, including calendar items marked as Private. If Full Access is granted so someone can run events, the whole mailbox is open to them.

**Security & identity**
- With Send As, messages sent by a delegate appear to come from the shared mailbox itself, while Send on Behalf shows "<Delegate> on behalf of <Mailbox>". Which of these the event invites use is not documented for this feature; recipients may not be able to tell who actually sent an invite.
- Learn's shared mailbox guidance says to keep the shared mailbox account disabled and not to sign in with its credentials; delegates work under their own accounts.

**Autonomy & actions**
- No change: the feature acts only when a delegate chooses to schedule an event.

**Change & support**
- Learn says webinars and town halls are unsupported for unlicensed shared mailboxes, regardless of the organiser's meeting policy or licence. Delegates using an unlicensed shared mailbox will hit this.

## Cost and licensing

**Licence.** The Teams events licensing overview says all eligible Teams licences include the foundational capabilities to create and run events, and that event capabilities and attendee capacity vary with the organiser's licence. Microsoft has not said whether, for this feature, the organiser's licence is the mailbox's or the delegate's.

**Shared mailboxes.** The Learn article on Teams meeting features for shared mailboxes says webinars and town halls are unsupported for unlicensed shared mailboxes, and that to use them you must assign a Teams licence to the shared mailbox (controls table, licence row). Each shared mailbox used to run events is therefore a licence to budget for. For Teams meetings in a shared mailbox calendar, the same article says either the shared mailbox or the scheduling user needs a Teams licence.

**Meter.** Microsoft documents no meter for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to review mailbox permissions, and communication to delegates.

## Scope

- **Users:** delegates who hold permissions on a shared mailbox or another person's mailbox; the roadmap names chiefs of staff and delegated roles.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop and Mac, as the roadmap record lists.
- **Rollout:** General Availability and Targeted Release; status Launched, target June CY2026.
- **Prerequisites:** for a shared mailbox, delegate permissions on the mailbox in Exchange Online, and a Teams licence on the shared mailbox for webinars and town halls.
- **Roles:** assigning licences needs at least the License or User Administrator role, per the Microsoft 365 admin center licensing article.

## Governance guidance

### Before rollout
- List the shared mailboxes likely to be used to run events, and check who holds Full Access and Send As on each in the Exchange admin center.
- Remove Full Access from delegates who no longer need it, bearing in mind it exposes calendar items marked Private.
- Decide which shared mailboxes will host webinars or town halls and assign each a Teams licence in the Microsoft 365 admin center.

### At rollout
- Check the Teams events policies (Events up to 1k attendees, Events optimized for a large audience) assigned to delegates and to licensed shared mailboxes.
- Tell delegates which mailboxes they may organise events from, and that Learn lists webinars and town halls as unsupported for unlicensed shared mailboxes.

### After rollout
- Review delegate permissions on event-hosting mailboxes when assistants or chiefs of staff change roles.
- Confirm, with a test event, whose events policy and licence apply when a delegate organises from a shared mailbox.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open a shared mailbox and create calendar items in it (Full Access)</strong><br><small>User</small><br><small class="controls__note">FullAccess also gives access to all items in the mailbox, including calendar items marked Private.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › shared mailbox › Manage mailbox delegation › Full Access (Read and manage) <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;shared mailbox&gt; -User &lt;user&gt; -AccessRights FullAccess</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-mailboxpermission" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can send messages that appear to come from the shared mailbox (Send As)</strong><br><small>User</small><br><small class="controls__note">Whether event invites use Send As or Send on Behalf is not documented for this feature.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › shared mailbox › Manage mailbox delegation › Send As <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RecipientPermission -Identity &lt;shared mailbox&gt; -AccessRights SendAs -Trustee &lt;user&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-recipientpermission" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Teams licence on a shared mailbox, needed for webinars and town halls</strong><br><small>User</small><br><small class="controls__note">A shared mailbox has an active user account. Requires at least License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">On by default. Not documented whether the delegate's or the mailbox's policy applies to events created this way.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">On by default. Not documented whether the delegate's or the mailbox's policy applies to events created this way.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for scheduling events from a shared or delegated mailbox</strong><br><small>Tenant</small><br><small class="controls__note">Use the mailbox permission and events policy rows above in its place.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide switch specific to scheduling events from a shared or delegated mailbox at the time of writing (December 2026); the Set-CsTeamsEventsPolicy reference has no parameter for it. The controls available today are the Exchange Online mailbox permissions that make someone a delegate, the Teams licence on the shared mailbox, and the Teams events policies that decide who can create webinars and town halls. Microsoft has not said whether the events policy of the shared mailbox or of the delegate applies to an event created this way. Send on Behalf for a shared mailbox is not set in the Exchange admin center; the shared mailboxes article says to use Set-Mailbox with the GrantSendonBehalf parameter. If an events policy is changed to Off after an event is scheduled, the set-up-events page says the organiser can't run or start it.

## Open questions

- When a delegate creates an event from a shared mailbox, whose Teams events policy applies: the shared mailbox's or the delegate's? Watch the Learn page on managing who can schedule events.
- Whose licence sets the event's capabilities and attendee capacity: the mailbox's or the delegate's?
- Which mailbox permissions does the feature need (Full Access, Send As, Send on Behalf, or calendar delegate access), and how do invites show the sender?
- Does the Learn guidance that webinars and town halls need a Teams licence on the shared mailbox still hold for this feature?
- Is the feature available in Teams on the web and mobile, or only on Desktop and Mac as the roadmap lists?

<!-- rationale
risk: Medium. Anyone with delegate permissions on a leader's or team's mailbox can send event invites that carry that mailbox's identity; Exchange mailbox permissions and Teams events policies govern this, but need checking.
cost: Medium. Microsoft Learn says webinars and town halls are unsupported for unlicensed shared mailboxes and that a Teams licence must be assigned to the shared mailbox to use them.
impact: Medium. Executive assistants, chiefs of staff and other delegates who run events notice the change, as do the people who receive invites from shared or leaders' mailboxes.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Registration emails will carry the identity of the shared or leader's mailbox. | Found: Searched: 'Teams delegate registration mailbox events organizer'; opened Manage email communications for events and shared-mailbox meeting guidance. The former describes Microsoft-provided addresses or a verified custom domain, not this feature's chosen mailbox as the registration sender. | Fix: Remove 'registration emails' from the first sentence of Why it matters. The roadmap supports invitations from the chosen mailbox, not registration email identity.
- [unsupported, major] Why it matters: first paragraph / behaviour: The organiser displayed to attendees will be the shared or leader's mailbox. | Found: Searched: 'Teams delegate event organizer shown mailbox'; opened Teams meeting features for shared mailboxes, set-up-events and events-licensing. Neither these passages nor the roadmap states which organiser identity attendees see for this feature. | Fix: Replace the first sentence of Why it matters with: 'The roadmap says event invitations come from the chosen mailbox, so review who can act on behalf of that leader or team before delegates use the capability.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: There is no change in autonomy or actions, and the feature acts only when a delegate chooses to schedule an event. | Found: Searched: 'Teams delegate events default scheduling enabled'; read roadmap, set-up-events and shared-mailbox meeting guidance. The record describes delegated organisation and invitations, but no passage defines all actions or guarantees the stated absence of other behaviour. | Fix: Remove 'No change: the feature acts only when a delegate chooses to schedule an event.' The roadmap does not specify an exhaustive action or autonomy model.
- [contradicted, blocker] Why it matters: second paragraph / consistency: The blanket statement that Microsoft has not stated which licences apply to delegated organisation conflicts with the page's documented shared-mailbox Teams licence requirement. | Found: Microsoft has not stated ... which policies and licences apply when a delegate organises from another mailbox. / to use them you must assign a Teams licence to the shared mailbox | Fix: Replace that sentence with 'Microsoft has not stated what happens on arrival or whose events policy and organiser licence determine event capabilities when a delegate organises from another mailbox.' This preserves the narrower uncertainty without denying the published shared-mailbox Teams licence requirement.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: Full Access row / admin-path: Full Access is reached in Exchange admin center through Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Full Access (Read and manage). | Found: Select the shared mailbox, and then click Manage mailbox delegation. To grant or remove Full Access (Read and manage) and Send As permissions, click Edit next to the permission type. | Fix: Complete the path as 'Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Full Access (Read and manage) > Edit > Add permissions'. The printed route reaches the permission's page but stops before editing or granting it. | Source: https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes
- [supported, minor] controls[1].ui; Governance controls: Send As row / admin-path: Send As is reached in Exchange admin center through Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Send As. | Found: To grant or remove Full Access (Read and manage) and Send As permissions, click Edit next to the permission type. On the Manage mailbox delegation page ... grant the permission by clicking Add permissions | Fix: Complete the path as 'Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Send As > Edit > Add permissions'. The printed route reaches the permission's page but stops before editing or granting it. | Source: https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes
- [supported, minor] Governance controls / absence: The shared mailboxes article says Send on Behalf cannot be granted in Exchange admin center. | Found: You can't use the EAC to grant Send on Behalf permissions | Fix: Narrow the sentence to 'The Shared mailboxes in Exchange Online article says Send on Behalf cannot be granted in the EAC; the Create a shared mailbox article says it can.' Cite https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox alongside the existing article to disclose the disagreement. | Source: https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes
- [supported, minor] Governance controls / command: The shared mailboxes article directs administrators to Set-Mailbox with the GrantSendonBehalf parameter. | Found: you must use Set-Mailbox cmdlet with the GrantSendonBehalf parameter | Fix: Replace 'the GrantSendonBehalf parameter' with 'the GrantSendOnBehalfTo parameter' and cite https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailbox. That reference states: 'The GrantSendOnBehalfTo parameter specifies who can send on behalf of this mailbox'; the cited shared-mailbox article uses a shortened name. | Source: https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes
- [unsupported, minor] rationale: risk / role: Anyone with delegate permissions on a leader's or team's mailbox can send event invitations carrying that mailbox's identity. | Found: Searched: 'Teams shared delegated mailboxes scheduling events'; opened Shared mailboxes in Exchange Online, shared-mailbox meeting guidance and set-up-events. No source says any delegate permissions suffice for this feature. | Fix: Replace the risk rationale's first clause with 'Medium. The roadmap describes delegates sending event invitations from a chosen mailbox.' Keep the review advice, but do not assert that anyone with any delegate permissions is entitled to do so.
- [contradicted, minor] Governance controls: Teams events policies / consistency: The briefing presents the Teams events policy reference without disclosing its preview qualification. | Found: Briefing: 'The controls available today are ... the Teams events policies'. Reference: 'Note that this policy is currently still in preview.' | Fix: Add to Governance controls: 'The Set-CsTeamsEventsPolicy reference still labels the policy as preview, although the event-management article documents these controls without that qualification.' This refers to the policy documentation, not the roadmap feature's Launched status. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy
-->
