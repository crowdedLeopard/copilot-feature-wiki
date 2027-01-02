---
title: "Outlook: users transfer a meeting or meeting series to a new organiser"
slug: "outlook-change-the-organizer-of-a-meeting"
roadmapId: 569431
topic: "modern-work"
products: ["Microsoft 365","Outlook"]
summary: "Microsoft plans to let users hand a meeting or recurring series to a colleague, who must accept. No admin switch for the user option is documented; admins can already transfer meetings with Invoke-ChangeMeetingOrganizer."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Exchange Online service description says each user who accesses Exchange Online must be assigned a subscription plan. Microsoft has not published licensing specific to transferring a meeting."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","exchange","teams","powershell","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Change the organizer of a meeting"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569431"
    kind: "roadmap"
  - title: "Invoke-ChangeMeetingOrganizer"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-changemeetingorganizer?view=exchange-ps"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether users can transfer their meetings to another organiser (tenant or per-user switch)"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither Outlook on the web mailbox policies nor Set-OrganizationConfig documents such a setting at the time of writing (December 2026)."
  - governs: "Admin transfer of a meeting or meeting series to a new organiser"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Invoke-ChangeMeetingOrganizer -Identity <current organizer mailbox> -EventId <EventId> -NewOrganizer <SMTP address>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-changemeetingorganizer?view=exchange-ps"
    note: "Existing admin alternative, not a control over the user option. Cloud-only; default calendar only; not for Group or Shared mailboxes. Optional -TransferSeriesStartDate sets a future effective date."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-17"
roadmapModified: "2026-12-17T00:04:13"
changes:
  - date: "2026-12-06"
    note: "New briefing: planned user transfer of meeting ownership, with the existing Invoke-ChangeMeetingOrganizer admin cmdlet as today's alternative."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 51 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Corrected two held statements: removed the claim that the new organiser gets the meeting's content through the user option, and restated Autonomy & actions from the roadmap. Status now Rolling out, as the record lists."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 62
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "d640f121a16d61a831fe2018c7c95a87"
---

## What's changing

Microsoft plans to let a user hand over ownership of a meeting, or of a whole recurring meeting series, to another person in the organisation. The roadmap item states that the new organiser must accept the transfer before it is completed, and that the existing event is preserved for attendees. Microsoft Learn does not describe this user-facing option yet, so what follows about its behaviour is the roadmap's description.

The roadmap description names Outlook for Windows, Outlook on the web and the Teams calendar as the places it will be available. The record's platform field lists only Web. It does not say whether "Outlook for Windows" means classic Outlook, the new Outlook, or both.

Administrators can already change an organiser from Exchange Online PowerShell. The [Invoke-ChangeMeetingOrganizer](https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-changemeetingorganizer?view=exchange-ps) cmdlet "changes the organizer of a meeting or meeting series", effective from the next instance or a future date. Instances before that date stay on the original organiser's calendar. Microsoft has not said whether the user option works the same way.

The roadmap record lists the item as Rolling out, for General Availability, with a target of September CY2026. The record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. No Message center post was supplied for this item.

## Why it matters

A user-led handover with acceptance lets an organiser pass a long-running series to a successor before leaving or changing role, while attendees keep the existing event. Expect fewer requests for an administrator to run Invoke-ChangeMeetingOrganizer, though leavers who have already gone will still need it.

Microsoft has not said what happens when the option arrives or whether an administrator can turn it off, so plan on users being able to transfer meetings once it reaches them. For admins, the practical points are where it fits in the leaver process and what to tell organisers about Teams meeting links and attachments, which the cmdlet's own page warns may not carry over cleanly.

## Risk assessment

**Data exposure**

- For the admin cmdlet, Microsoft says the meeting's properties transfer "as-is" and that the new organiser might not have access to OneDrive attachments and links. Microsoft has not said whether the user option behaves the same way. Ask organisers to check attachments before they transfer a meeting.

**Security & identity**

- The roadmap item limits transfers to people in your organisation and requires the new organiser to accept. No new external sharing is described. Microsoft Learn documents no admin setting that restricts who may transfer meetings or to whom (row 1 of the controls table).

**Autonomy & actions**

- The roadmap describes a user transferring ownership and requires the new organiser to accept before the transfer completes.

**Change & support**

- If the user option follows the cmdlet's documented behaviour, external attendees and on-premises (hybrid) attendees receive a cancellation and a new invitation and have to respond again. Internal attendees are updated silently. Microsoft has not confirmed this for the user option, so expect some attendee questions after transfers that include external guests.
- For the cmdlet, Microsoft notes that the new organiser might not be able to manage the existing online meeting and should add new online meeting details. Expect Teams join-link questions after transfers.

## Cost and licensing

The [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) says each user who accesses Exchange Online must be assigned to a subscription plan. Meetings and calendars are part of that service. Microsoft has not published any licence, add-on or charge specific to transferring a meeting, and no meter is documented for it.

The indirect costs are admin time to update the leaver process and helpdesk guidance, and organisers' time to re-add online meeting details or attachments after a transfer.

## Scope

- **Users:** the roadmap describes users transferring a meeting or series to another person in the organisation, who must accept. It names no licence or role requirement.
- **Clients:** the roadmap description names Outlook for Windows, Outlook on the web and the Teams calendar. The record's platform field lists Web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Admin alternative:** Invoke-ChangeMeetingOrganizer is available only in the cloud-based service. It can transfer only meetings on the user's default calendar and cannot transfer meetings in Group or Shared mailboxes. Its page says that if it isn't yet available in your organisation, it returns "Transfer meeting action is disabled".
- **Rollout:** Rolling out, with a target of September CY2026. No rollout mechanics or default state are published.

## Governance guidance

### Before rollout

- Add meeting transfer to the leaver and role-change process: ask departing organisers to hand recurring series to a named successor before their last day.
- Decide who in the Exchange admin team handles transfers the user cannot do, using Invoke-ChangeMeetingOrganizer, and confirm they hold the permissions the cmdlet needs.
- Prepare helpdesk guidance on Teams meeting links and OneDrive attachments, which may need updating after a transfer.

### At rollout

- Tell meeting organisers and executive assistants that the new organiser has to accept a transfer before it completes.
- Test a transfer of a recurring series with an external attendee in a pilot group to see whether externals receive a cancellation and a new invitation.

### After rollout

- Keep using Invoke-ChangeMeetingOrganizer with -TransferSeriesStartDate for leavers who have already gone and cannot start a transfer themselves.
- Watch Message center and the Outlook documentation for any admin setting that governs the user option.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can transfer their meetings to another organiser (tenant or per-user switch)</strong><br><small>Tenant</small><br><small class="controls__note">Neither Outlook on the web mailbox policies nor Set-OrganizationConfig documents such a setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Admin transfer of a meeting or meeting series to a new organiser</strong><br><small>User</small><br><small class="controls__note">Existing admin alternative, not a control over the user option. Cloud-only; default calendar only; not for Group or Shared mailboxes. Optional -TransferSeriesStartDate sets a future effective date.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Invoke-ChangeMeetingOrganizer -Identity &lt;current organizer mailbox&gt; -EventId &lt;EventId&gt; -NewOrganizer &lt;SMTP address&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-changemeetingorganizer?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting in the Exchange admin center, Outlook on the web mailbox policies or Exchange Online PowerShell that turns the user-facing transfer option on or off, at the time of writing (December 2026).

Invoke-ChangeMeetingOrganizer is an admin action, not a switch for the user option. It changes one meeting or series at a time and identifies the current organiser's mailbox with -Identity. The series is identified with -EventId or -Subject, and -EventId must identify the recurring series, not an individual instance. -TransferSeriesStartDate takes a future date; previous instances cannot be transferred. After a transfer, the part of the series left on the original organiser's calendar can't be transferred again. The cmdlet page says you need to be assigned permissions to run it and points to the Exchange procedure for finding the permissions required.

## Open questions

- Will administrators get a tenant or per-user setting to turn off user-initiated meeting transfers, for example in Outlook on the web mailbox policies? Watch Message center and the Set-OwaMailboxPolicy reference.
- Does the user option handle external attendees the same way as Invoke-ChangeMeetingOrganizer, with a cancellation and a new invitation that they must accept again?
- What happens to the Teams online meeting, its recordings and its chat when a series is transferred from the Teams calendar?
- Is a transfer recorded in the Microsoft Purview audit log, and under which operation name?
- Now that the item is Rolling out, will it come on by default?

<!-- rationale
risk: Low. The roadmap item limits transfers to people in your organisation and requires the new organiser to accept, so control of a meeting moves only between two consenting internal users.
cost: Low. The only cost the sources show is admin and helpdesk time; the feature comes within Exchange Online, and Microsoft has published no separate licence or charge for it.
impact: Medium. Meeting organisers, assistants and the helpdesk staff who deal with leavers' recurring meetings will notice; attendees see a new organiser on meetings that are transferred.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support / behaviour: On-premises hybrid attendees must respond again after a cmdlet transfer. | Found: Searched: 'Invoke-ChangeMeetingOrganizer hybrid re-RSVP'. Read the full Invoke-ChangeMeetingOrganizer reference and returned excerpts; hybrid attendees receive cancellation and invitation messages, but the explicit re-RSVP requirement names external attendees only. | Fix: Replace the first sentence of the Change & support bullet with: "If the user option follows the cmdlet's documented behaviour, external attendees and on-premises (hybrid) attendees receive a cancellation and a new invitation; external attendees have to respond again." Keep the following caveat that this is unconfirmed for the user option. Source: https://learn.microsoft.com/powershell/module/exchangepowershell/invoke-changemeetingorganizer?view=exchange-ps
-->
