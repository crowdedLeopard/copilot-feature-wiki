---
title: "Microsoft Teams: presenters join town halls by phone dial-in"
slug: "microsoft-teams-presenter-joins-townhalls-via-dial-in"
roadmapId: 476489
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Town hall organisers can share a phone dial-in code so a presenter joins by phone as an attendee and is promoted to presenter. Check Audio Conferencing licences and toll-free settings; no dedicated admin switch is documented."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft documents organiser licensing for Audio Conferencing meetings: an add-on licence for each person who schedules or hosts one, part of Microsoft 365 or Office 365 E5, or an add-on for Business Standard, E1 or E3. A prerequisite specific to town hall presenter dial-in is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","pstn","audio-conferencing","events-policy","gcc","gcc-high"]
sources:
  - title: "Microsoft Teams: Presenter joins Townhalls via dial-in"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=476489"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Schedule a town hall in Microsoft Teams"
    url: "https://support.microsoft.com/office/schedule-a-town-hall-in-microsoft-teams-d493b5cc-9f61-4dac-8027-d837dafb7a4c"
    kind: "docs"
  - title: "Green room for Teams meetings"
    url: "https://support.microsoft.com/office/green-room-for-teams-meetings-5b744652-789f-42da-ad56-78a68e8460d5"
    kind: "docs"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-town-halls"
    kind: "learn"
  - title: "Plan Audio Conferencing for Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365"
    kind: "learn"
  - title: "What are Communication Credits?"
    url: "https://learn.microsoft.com/microsoftteams/what-are-communications-credits"
    kind: "learn"
  - title: "Audio Conferencing common questions"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-common-questions"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Manage join verification for external presenters in Teams events"
    url: "https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification"
    kind: "learn"
  - title: "Whether toll-free numbers appear in invites created by users of an Audio Conferencing policy (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-toll-free-numbers-policy"
    kind: "learn"
  - title: "Whether toll-free numbers appear in invites created by users of an Audio Conferencing policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaudioconferencingpolicy"
    kind: "learn"
  - title: "Which organisers hold an Audio Conferencing licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which organisers hold an Audio Conferencing licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses"
    kind: "learn"
videos: []
related: ["events-policy","microsoft-teams-ability-to-separate-out-the-townhall-attendee-invites","microsoft-teams-noise-suppression-for-dial-in-participants-in-teams-audio-conferences","microsoft-teams-external-presenter-support-for-event-group-chat"]
controls:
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
    note: "Stops town halls altogether for users with the policy, not dial-in alone."
  - governs: "Presenter dial-in to town halls, as a setting of its own"
    scope: "tenant"
    ui: null
    api: null
    note: "The Teams events policy lists no dial-in or PSTN setting at the time of writing (December 2026)."
  - governs: "Whether toll-free numbers appear in invites created by users of an Audio Conferencing policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Audio Conferencing > policy > Edit > Include toll-free numbers in meetings created by users of this policy"
      docs: "https://learn.microsoft.com/microsoftteams/audio-conferencing-toll-free-numbers-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAudioConferencingPolicy -Identity <policy name> -AllowTollFreeDialin $False"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaudioconferencingpolicy"
    note: "The Global policy can't be changed in the Teams admin center. The page describes meeting invites and does not mention town halls."
  - governs: "Which organisers hold an Audio Conferencing licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $user -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses"
    note: "The Audio Conferencing SKU part name is MCOMEETADV. You must be at least a License or User Administrator to assign licenses."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-06-25T23:00:44"
changes:
  - date: "2026-12-12"
    note: "New briefing on presenters joining Teams town halls by phone, with Audio Conferencing licensing, toll-free settings and the events policy."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: cost now variable (toll-free calls billed per minute from Communications Credits); removed the claim that Audio Conferencing is a confirmed prerequisite; corrected how a new Audio Conferencing policy affects existing invites."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: Communications Credits now qualified for MCA billing accounts; licence role now 'at least a License or User Administrator'; added the external presenter join verification page as a source."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "328a8fce98e8825cb7656e392fb9c963"
---

## What's changing

Town hall organisers get a Public Switched Telephone Network (PSTN) code in the town hall's share event dialog, which they can pass to presenters. A presenter who uses the code dials in by phone, joins as an attendee and is then promoted to presenter, reaching either the green room (the backstage area for organisers and presenters) or the live session. Microsoft Learn does not describe this feature on a page of its own, so what follows about its behaviour is the roadmap's description.

Microsoft's Teams admin release notes for May 22, 2025 describe a related change: for town halls, email invitations for organiser, presenter and attendee carry dial-in details such as meeting ID and passcode, which also lets presenters using PSTN join sessions. The end-user article on scheduling a town hall says organisers and co-organisers receive email invites with dial-in codes for joining by phone, and that dial-in codes are also on the event details page in the Events app.

The sources disagree on attendees. Microsoft's Plan for Teams events page marks **Attendees can dial in to join** as not available for events optimised for large audiences, in-org and public alike, while the May 2025 release note says attendee invitations carry dial-in details. The roadmap item covers presenters only.

The roadmap lists the item as Rolling out, General Availability and Targeted Release, with a target of May CY2025, on Desktop and Mac, for Worldwide, GCC and GCC High.

## Why it matters

This gives town hall production teams a fallback for a presenter with no usable Teams client or network: a phone line. For the service owner, Microsoft documents organiser licensing for Audio Conferencing meetings; a prerequisite specific to town hall presenter dial-in is not yet published.

The roadmap describes this as something organisers can do and presenters choose to use, Microsoft’s May 2025 release note says presenter invitations carry the dial-in details, and the Teams events policy reference lists no setting for it. The open point for most tenants is whether a phone caller with the code can reach a town hall restricted to the organisation or to named people, which Microsoft has not said.

## Risk assessment

**Data exposure**
- A caller with the code hears the session they join. Confirm whether the code admits callers to a town hall whose event access is **Your organization** or **People and groups**; Microsoft has not said, and Plan for Teams events lists dial-in as unavailable to attendees.

**Security & identity**
- For Audio Conferencing meetings, Microsoft says anyone with the dial-in number and conference ID can join unless the organiser has locked the meeting. The roadmap says the presenter joins as an attendee and is promoted, but not who promotes them or how the caller is recognised, so production staff decide who gets the presenter role.

**Autonomy & actions**
- No change: the feature takes no action on its own.

**Change & support**
- Organisers need to know the code is in the share event dialog and that a dial-in presenter must be promoted before presenting.

## Cost and licensing

**Licence.** The Plan Audio Conferencing page says Audio Conferencing needs an extra Teams add-on licence for each person in the organisation who will schedule or host an Audio Conferencing meeting, and that attendees who dial in need no extra licence. Audio Conferencing licences come with Microsoft 365 or Office 365 E5 and are an add-on for Microsoft 365 Business Standard, E1 or E3. A prerequisite specific to town hall presenter dial-in is not yet published.

**Meter.** Where Communications Credits apply, toll-free Audio Conferencing calls are billed per minute and require a positive Communications Credits balance. Microsoft Customer Agreement (MCA) billing supports post-usage billing; Communications Credits cannot be purchased when the Calling and Audio Conferencing subscriptions, or the default billing account, use MCA. With toll numbers, the caller pays for the call.

**Spend control.** The Audio Conferencing policy decides whether toll-free numbers appear in invites created by users of that policy (row 3 of the controls table). Its page describes meeting invites and does not mention town halls.

**Indirect costs.** Briefing organisers and production staff on promoting dial-in presenters.

## Scope

- **Who:** organisers of events optimised for a large audience (town halls), and the presenters they share the code with. The roadmap lists Desktop and Mac.
- **Prerequisites:** an events policy that lets the organiser create town halls.
- **Roles:** Teams events and Audio Conferencing policies are set in the Teams admin center; Microsoft's licence assignment page says: "You must be at least a License or User Administrator to assign licenses."
- **Clouds:** Worldwide, GCC and GCC High, as the roadmap record lists them.
- **Rollout:** General Availability and Targeted Release, status Rolling out, target May CY2025.

## Governance guidance

### Before rollout
- Check which town hall organisers hold an Audio Conferencing licence in the Microsoft 365 admin center; Microsoft documents organiser licensing for Audio Conferencing meetings, but a prerequisite specific to town hall presenter dial-in is not yet published.
- Decide whether toll-free numbers should appear in invites, and set **Include toll-free numbers in meetings created by users of this policy** in the Audio Conferencing policy assigned to organisers.
- Confirm with Microsoft whether a dial-in code admits callers to town halls restricted to your organisation or to named people before telling organisers to use it for internal events.

### At rollout
- Tell town hall organisers and producers that the code is in the share event dialog and that a dial-in presenter joins as an attendee and must be promoted.
- Run a test town hall with one presenter dialling in, to check the green room and promotion steps before a live event.

### After rollout
- Review the events policy setting **Events optimized for a large audience** if you need to stop a group of users running town halls altogether.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Stops town halls altogether for users with the policy, not dial-in alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Presenter dial-in to town halls, as a setting of its own</strong><br><small>Tenant</small><br><small class="controls__note">The Teams events policy lists no dial-in or PSTN setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether toll-free numbers appear in invites created by users of an Audio Conferencing policy</strong><br><small>User</small><br><small class="controls__note">The Global policy can't be changed in the Teams admin center. The page describes meeting invites and does not mention town halls.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Audio Conferencing › policy › Edit › Include toll-free numbers in meetings created by users of this policy <a href="https://learn.microsoft.com/microsoftteams/audio-conferencing-toll-free-numbers-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAudioConferencingPolicy -Identity &lt;policy name&gt; -AllowTollFreeDialin $False</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaudioconferencingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which organisers hold an Audio Conferencing licence</strong><br><small>User</small><br><small class="controls__note">The Audio Conferencing SKU part name is MCOMEETADV. You must be at least a License or User Administrator to assign licenses.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $user -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns presenter dial-in for town halls on or off at the time of writing (December 2026); the controls above act on town halls as a whole or on Audio Conferencing in general. Turning **Events optimized for a large audience** off stops users with that policy creating town halls, and Microsoft notes that if it is changed to Off after an event is scheduled, the organiser can't run or start it. Numbers defined in a newly applied Audio Conferencing policy appear in new meeting invitations; existing and recurring invitations retain their numbers, but calls to an old toll-free number fail if the new policy disables toll-free dial-in. Microsoft's licence assignment page says: "You must be at least a License or User Administrator to assign licenses."

## Open questions

- Can a caller with the PSTN code join a town hall whose event access is limited to the organisation or to named people and groups? Watch the Plan for Teams events page.
- Does the admin setting for join verification of anonymous and unverified external presenters apply to a presenter who dials in?
- Does the Audio Conferencing policy, which its page describes in terms of meeting invites, also decide which numbers appear in town hall invites and the share event dialog?
- Will Microsoft update the Plan for Teams events page, which lists dial-in as unavailable to town hall attendees, to cover dial-in presenters?

<!-- rationale
risk: Low. By the roadmap description, a presenter who dials in joins as an attendee and presents only once promoted, so the phone route adds a fallback for presenters rather than a new way to present unchecked.
cost: Variable. Where Communications Credits apply, toll-free Audio Conferencing calls are billed per minute; Audio Conferencing can also require an add-on licence. A town-hall-specific licence prerequisite is not yet published.
impact: Low. Town hall organisers and the presenters they give a code to notice.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled prevents creation of events optimized for large audiences. | Found: To prevent organizers with this policy from creating events optimized for large audiences, run the following command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled | Fix: Keep the command and its cited guide. Add: 'The Set-CsTeamsEventsPolicy reference still labels the policy as preview, although the scheduling guide documents this control without a preview qualification.' The reference is https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy. | Source: https://learn.microsoft.com/microsoftteams/set-up-events
- [supported, minor] Risk assessment: Security & identity / record: The roadmap does not specify who promotes the dial-in attendee to presenter. | Found: With these codes, presenters will join as an attendee and promoted to a presenter to join either the green room or the live session. | Fix: Replace the promotion portion of the sentence with: 'The roadmap says the caller joins as an attendee; Microsoft's green-room article now says a presenter joining a town hall by phone remains an attendee until promoted by an organizer.' Retain the separate identity uncertainty. Cite the existing source https://support.microsoft.com/office/green-room-for-teams-meetings-5b744652-789f-42da-ad56-78a68e8460d5, which states 'they'll join as an attendee until they're promoted to presenter by an organizer.'
-->
