---
title: "Microsoft Teams: webinar co-organisers can edit details, publish and cancel the event"
slug: "microsoft-teams-co-organizer-updates-in-webinars"
roadmapId: 168524
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Webinar co-organisers gain the organiser's rights to edit event details, publish and cancel the event. The item is Launched. No admin setting for co-organiser rights is documented; brief organisers on who they name."
status: "launched"
releasePhase: ["General Availability","Targeted Release (Entire Organization)","Targeted Release (Select People)"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac","Web"]
targetDate: "January CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams events licensing overview says all eligible Teams licences include the foundational capabilities to create and run events. It names no licence specific to co-organiser permissions."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","powershell","microsoft-graph","gcc"]
sources:
  - title: "Microsoft Teams: Co-organizer updates in Webinars"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=168524"
    kind: "roadmap"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Manage email communications for events"
    url: "https://learn.microsoft.com/microsoftteams/manage-email-communications"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Virtual events webinar API use cases"
    url: "https://learn.microsoft.com/graph/cloud-communications-virtual-events-webinar-usecases"
    kind: "learn"
  - title: "virtualEventWebinar: cancel"
    url: "https://learn.microsoft.com/graph/api/virtualeventwebinar-cancel"
    kind: "learn"
videos: []
related: ["microsoft-teams-shared-and-delegate-mailbox-scheduling-for-events","microsoft-teams-ability-to-separate-out-the-townhall-attendee-invites","microsoft-teams-specify-who-has-control-of-production-tools-in-teams-meetings-and-events","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars"]
controls:
  - governs: "What webinar co-organisers may do, separately from organisers"
    scope: "tenant"
    ui: null
    api: null
    note: "Co-organisers are chosen per event by the organiser; the events planning page lists admin control over choosing co-organisers as No control."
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
    note: "Applies to users assigned the policy. Turning it off after an event is scheduled means the user can't run or start it."
  - governs: "Who can attend webinars created by organisers with the policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -EventAccessType EveryoneInCompanyExcludingGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default is Everyone. Applies to events created by organisers with this policy."
  - governs: "Whether organisers and co-organisers can edit event email templates, including the cancellation email"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Customize event emails"
      docs: "https://learn.microsoft.com/microsoftteams/manage-email-communications"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowEmailEditing Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-email-communications"
    note: "Default is On (Enabled). Custom emails require an organiser licence in the Advanced event features category of the Teams events licensing overview."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-14T23:01:02"
changes:
  - date: "2026-12-07"
    note: "New briefing: webinar co-organisers gain organiser rights to edit, publish and cancel; notes the Graph pages still describe publish and cancel as organiser-only."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: the webinar attendance setting is now described as applying to webinars created by organisers with the policy, and custom event emails are noted as needing an Advanced event features licence."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-16"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "c29a1f44b251597f0c99c15e4ad83bff"
---

## What's changing

Co-organisers of a Teams webinar can edit the webinar's details, publish the event and cancel it, as the organiser can. That is the whole of the roadmap item's description. Microsoft Learn does not describe this change on a page of its own, so what follows about its behaviour is the roadmap's description.

The roadmap item lists the change as **Launched**, with a target of January CY2025, for the Worldwide (Standard Multi-Tenant) and GCC clouds, on Desktop, Mac and Web. Release phases listed are General Availability, Targeted Release (Entire Organization) and Targeted Release (Select People). Microsoft has not stated whether any admin action is needed for it to take effect.

Microsoft's own documentation does not yet agree with the roadmap on the developer side. The Microsoft Graph webinar use-case page says "Just like in Teams, only the organizer can create, publish, and cancel webinar events", and the Graph reference for cancelling a webinar says "Only the Organizer can cancel a webinar." The same use-case page says co-organisers can update webinars through the Graph update API. At the time of writing (December 2026), the in-app behaviour rests on the roadmap item and the API behaviour on the Graph pages.

## Why it matters

With parity, the people an organiser names as co-organisers carry the same weight over a webinar's details and whether it goes ahead. That helps continuity for event teams when an organiser is unavailable, and it also means a co-organiser can cancel an event that registrants are expecting.

Microsoft has not stated what happens on arrival, and Microsoft Learn documents no admin setting for co-organiser rights at the time of writing (December 2026). Treat the choice of co-organisers as the control that matters: the events planning page puts it with each organiser, not with the admin.

## Risk assessment

**Data exposure**
- Publishing makes a webinar visible to its audience. Who can attend webinars is set by the **Who can attend events up to 1k attendees** setting in the Teams events policy, which defaults to **Everyone**. The setting applies to webinars created by organisers assigned the policy.

**Security & identity**
- No change to sign-in or identity is described. Co-organisers are chosen per event by the organiser; Microsoft's events planning page lists admin control over choosing co-organisers as "No control".

**Autonomy & actions**
- A co-organiser can cancel a webinar. Through Microsoft Graph, the cancel reference says only the organiser can cancel, so apps acting for co-organisers should not expect to cancel or publish until that page changes.
- **Event cancellation** is one of the email templates organisers and co-organisers can edit, unless **Customize event emails** is turned off in the events policy. Custom emails require an organiser licence in the Advanced event features category of the [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing).

**Change & support**
- Expect help-desk questions from organisers who did not know a co-organiser could edit or cancel their event, and from co-organisers whose Graph integrations still fail to cancel or publish.

## Cost and licensing

Microsoft's [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says all eligible Teams licences include the foundational capabilities needed to create and run events, and lists webinar capabilities by the organiser's licence. It names no licence, add-on or meter specific to co-organiser permissions, and the roadmap item names none either.

No meter is documented for this change. The indirect cost is time: telling event organisers what co-organisers can now do, and updating any internal event-running guidance.

## Scope

- **Who:** co-organisers of Teams webinars (events with up to 1,000 attendees). The roadmap item names webinars only; it does not mention town halls.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** Desktop, Mac and Web.
- **Rollout:** Launched; release phases General Availability, Targeted Release (Entire Organization) and Targeted Release (Select People).
- **Prerequisite:** the organiser must be allowed to create webinars by the **Events up to 1k attendees** setting in their Teams events policy.
- **Out of scope as documented:** the Microsoft Graph cancel and publish operations, which Microsoft's Graph pages describe as organiser-only.

## Governance guidance

### Before rollout
- Tell webinar organisers that anyone they add as a co-organiser can now edit, publish and cancel the event, so they choose co-organisers with that in mind.
- Check the **Who can attend events up to 1k attendees** setting in each Teams events policy, since co-organisers can now publish webinars.
- Decide whether organisers and co-organisers may edit event emails, including the cancellation email, with the **Customize event emails** setting.

### At rollout
- Update internal event-running guidance to name co-organisers as the people to ask when an organiser is unavailable to change or cancel a webinar.
- Confirm with an event team in a test webinar that a co-organiser can publish and cancel in your tenant.

### After rollout
- Review any Microsoft Graph integrations that publish or cancel webinars on behalf of users, since the Graph reference still describes those operations as organiser-only.
- Watch the Graph webinar reference pages for a change to the organiser-only statements.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>What webinar co-organisers may do, separately from organisers</strong><br><small>Tenant</small><br><small class="controls__note">Co-organisers are chosen per event by the organiser; the events planning page lists admin control over choosing co-organisers as No control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Applies to users assigned the policy. Turning it off after an event is scheduled means the user can't run or start it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend webinars created by organisers with the policy</strong><br><small>User</small><br><small class="controls__note">Default is Everyone. Applies to events created by organisers with this policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -EventAccessType EveryoneInCompanyExcludingGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers and co-organisers can edit event email templates, including the cancellation email</strong><br><small>User</small><br><small class="controls__note">Default is On (Enabled). Custom emails require an organiser licence in the Advanced event features category of the Teams events licensing overview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Customize event emails <a href="https://learn.microsoft.com/microsoftteams/manage-email-communications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowEmailEditing Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-email-communications" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

None of the rows governs co-organiser permissions themselves. The Teams events policy reference (`Set-CsTeamsEventsPolicy`) lists no parameter for what co-organisers may do at the time of writing (December 2026), and Microsoft's events planning page lists admin control over choosing co-organisers as "No control". The events policy settings apply to the users assigned the policy: **Events up to 1k attendees** decides whether those users can create webinars, and the attendance setting applies to events those organisers create. Changing **Events up to 1k attendees** to **Off** after a user has scheduled an event means they can't run or start it.

## Open questions

- Will the Microsoft Graph publish and cancel operations for webinars accept co-organisers, as the Teams client does per the roadmap? Watch the virtualEventWebinar reference.
- Does co-organiser parity extend to town halls, which the roadmap item does not mention? Watch Message center and the roadmap.

<!-- rationale
risk: Low. Only people an organiser has already named as co-organisers gain the new rights, and who can create webinars and who can attend them remain Teams events policy settings.
cost: Low. Microsoft's events licensing overview says eligible Teams licences include the capabilities to create and run events, and no licence specific to this change is published; the cost is briefing organisers.
impact: Low. Webinar organisers and the co-organisers they name notice the change; attendees notice only when a co-organiser edits or cancels an event.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].note; Risk assessment: Autonomy & actions; Governance controls table / licensing: The custom-email prerequisite is an organiser licence in the Advanced event features category, without mentioning service-plan enablement. | Found: To use advanced event features, the Microsoft Teams Events service plan must be enabled. ... | Custom emails | Organizers and co-organizers can customize the email templates sent to attendees. | Fix: Replace the custom-email licensing sentence in controls[3].note, its rendered table note and Risk assessment with: 'Custom emails require an organiser licence in the Advanced event features category, and the Microsoft Teams Events service plan must be enabled.' Retain the existing https://learn.microsoft.com/microsoftteams/events-licensing citation. This qualification concerns custom emails, not the launched co-organiser permissions update. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: roadmap-only framing; Open questions: town halls / behaviour: The roadmap documents these in-app rights, which the briefing frames as relying on the roadmap alone. | Found: Co-organizer experience updates in webinars and town halls: Coorganizer can edit event details, publish, and cancel the event, similar to the organizer. | Fix: Replace the roadmap-only framing in the first and third paragraphs with: 'The roadmap describes these webinar rights, and Microsoft's February 13, 2025 Teams admin release notes also document co-organisers editing details, publishing and cancelling events under "Co-organizer experience updates in webinars and town halls".' Add https://learn.microsoft.com/officeupdates/teams-admin#february-13,-2025 to sources. Remove the town-hall parity open question, which those notes answer. Retain the discrepancy with the Graph documentation. | Source: https://learn.microsoft.com/officeupdates/teams-admin#february-13,-2025
- [supported, minor] controls[1].api; Governance controls table / command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled prevents assigned organisers from creating webinars. | Found: To prevent organizers with this policy from creating events with up to 1,000 attendees, run the following command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled | Fix: Add to Governance controls: 'The Set-CsTeamsEventsPolicy reference labels the events policy as still in preview.' The already-cited https://learn.microsoft.com/powershell/module/teams/set-csteamseventspolicy states: 'Note that this policy is currently still in preview.' This qualification covers the three policy commands; the roadmap permissions update remains Launched. | Source: https://learn.microsoft.com/microsoftteams/set-up-events
-->
