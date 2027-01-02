---
title: "Microsoft Teams: AI-generated Event Highlights for events optimised for large audiences"
slug: "microsoft-teams-share-key-moments-from-your-large-events-with-event-highlights"
roadmapId: 581727
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Organisers of large Teams events (town halls) will be able to create and publish AI highlights from the event transcript in the Events app. Licensing and admin controls are not yet published; review transcription and attendee policies."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item says Event Highlights is 'coming soon for eligible users' without defining eligibility, and Microsoft's Teams events licensing overview does not list the feature at the time of writing (December 2026)."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","teams-events","ai","meeting-transcripts","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 581727"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581727"
    kind: "roadmap"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
videos: []
related: ["meeting-transcripts","intelligent-recap","microsoft-teams-ai-interpreter-for-teams-events","teams-premium"]
controls:
  - governs: "Whether organisers can create Event Highlights (a setting specific to this feature)"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or events policy parameter for Event Highlights at the time of writing (December 2026)."
  - governs: "Whether transcription, the roadmap's source for highlights, is allowed in events optimised for a large audience"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Transcription for events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TranscriptionForTownhall Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "On by default. Existing control over the event's transcript; not documented as a control over Event Highlights."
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
    note: "Existing control over the event type Event Highlights applies to; turning it off stops organisers with the policy creating events optimised for large audiences."
  - governs: "Who can attend events optimised for a large audience"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Defaults to Everyone. Governs event attendance; Microsoft has not said whether published highlights follow the same audience."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-12-02"
    note: "New briefing: Event Highlights for events optimised for large audiences, with the existing events policy settings that govern transcription and attendance."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Corrected Why it matters and the risk rationale: Microsoft describes AI-generated highlights, not a short written summary, and has not stated who can see them. Clouds and platforms now match the roadmap record (adds GCC, GCC High, DoD, Mac and Web)."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "2adbf6e22ba7cfa58f99434a389d3efc"
---

## What's changing

Microsoft plans to let organisers of large Teams events create AI-generated highlights after the event and publish them, so that people can catch up on what mattered. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that Event Highlights "uses AI to create highlights from the transcript of events optimized for scale (previously called town halls)", and that after the event ends the organiser goes back to the event's details in the Events app to create and publish highlights. The Events app is the Teams app for creating and managing events; Microsoft's planning page says it "is preinstalled for all Teams users". Events scheduled with **Optimize for large audience** turned on use the town hall settings of the Teams events policy.

The roadmap item is **In development**, targeted for **January CY2027**, for general availability on Desktop, Mac and Web in the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds. Microsoft has not stated whether the feature is available to eligible organisers on arrival or needs an administrator to enable it, nor who can see published highlights.

## Why it matters

Microsoft plans AI-generated highlights from the event transcript that an organiser can publish. AI-generated highlights of a leadership all-hands can misstate or over-simplify what was said, and once published they may reach the whole audience of an event that, under the default events policy, anyone can attend. The organiser, not IT, decides what is published, so communications teams who run town halls need to know about the review step before the first one.

Microsoft has not stated what happens on arrival, and no source says existing events change. Because highlights are built from the transcript, the town hall transcription setting in the Teams events policy is the existing control most closely related to this feature; whether turning it off also prevents highlights is not documented.

## Risk assessment

**Data exposure**
- Highlights are generated from the event transcript. Transcription for events optimised for a large audience is **On** by default in the events policy, so unless an admin has changed it, organisers can already transcribe these events.
- Attendance for events optimised for a large audience defaults to **Everyone**. Microsoft has not said whether published highlights reach the same audience as the event, or where they are stored.

**Security & identity**
- No change documented: the roadmap describes no new sign-in, connector or permission.

**Autonomy & actions**
- The roadmap describes an organiser creating and then publishing highlights, so a person chooses to publish. Microsoft has not described whether the organiser can edit the AI output before publishing.

**Change & support**
- Expect questions from event organisers and internal communications teams about accuracy and who can see published highlights. Microsoft documents no admin setting specific to Event Highlights at the time of writing (December 2026), so the levers are the existing events policy settings in the table below.

## Cost and licensing

The licence a user needs is **not yet published**. The roadmap item says the feature is coming "for eligible users" without saying which licences qualify. The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) sorts event capabilities into foundational and advanced features by licence, and does not list Event Highlights at the time of writing (December 2026).

For comparison only: the [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) page lists the existing intelligent recap for events under "Teams Premium and Microsoft Copilot", and says attendees don't have access to it. Whether Event Highlights follows that model is not yet published.

No meter is documented for this feature. Indirect costs are organiser time to review highlights before publishing and admin time to review events policies.

## Scope

- **Who**: organisers of events optimised for a large audience (town halls), described in the roadmap as "eligible users"; eligibility is not yet published.
- **Where**: the Events app in Teams, after the event ends.
- **Policy**: events with **Optimize for large audience** on use the town hall settings of the Teams events policy, which is a user-level policy assigned to organisers.
- **Clouds**: Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms**: Desktop, Mac and Web.
- **Rollout**: General Availability, targeted for January CY2027; status In development.

## Governance guidance

### Before rollout
- Identify which events policies allow **Events optimized for a large audience** and which users they are assigned to, so you know who could publish highlights.
- Check the **Transcription for events optimized for a large audience** setting in each events policy, since the roadmap says highlights are built from the transcript.
- Check **Who can attend events optimized for a large audience** in each policy, which defaults to Everyone.
- Agree with internal communications that a named person reviews AI highlights before an organiser publishes them.

### At rollout
- Watch Message center and the Teams events Learn pages for the licence that defines "eligible users" and for any admin setting for Event Highlights.
- Brief town hall organisers on where highlights are created in the Events app and that publishing is their decision.

### After rollout
- Review the first published highlights against the recording for accuracy before the practice spreads.
- Revisit transcription and attendee access settings if Microsoft documents who can see published highlights.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can create Event Highlights (a setting specific to this feature)</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn documents no admin setting or events policy parameter for Event Highlights at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether transcription, the roadmap's source for highlights, is allowed in events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">On by default. Existing control over the event's transcript; not documented as a control over Event Highlights.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Transcription for events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TranscriptionForTownhall Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Existing control over the event type Event Highlights applies to; turning it off stops organisers with the policy creating events optimised for large audiences.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">Defaults to Everyone. Governs event attendance; Microsoft has not said whether published highlights follow the same audience.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All three existing settings sit in the Teams events policy, which the cmdlet reference describes as a user-level policy, so they apply to the organisers each policy is assigned to and not to individual events. Turning off **Events optimized for a large audience** removes the **Optimize for large audience** option for those organisers. The transcription and attendee access settings govern the event; Microsoft has not documented how either interacts with Event Highlights. The Set-CsTeamsEventsPolicy reference notes that the policy "is currently still in preview".

## Open questions

- Which licences make an organiser "eligible" for Event Highlights: Teams Enterprise, Teams Premium, Microsoft 365 Copilot or another? Watch the Teams events licensing overview.
- Will an admin setting or events policy parameter control Event Highlights, and is it on by default? Watch Message center and the Set-CsTeamsEventsPolicy reference.
- Who can see published highlights: everyone who could attend the event, or a narrower audience, and where are they stored?
- Does turning off transcription for events optimised for a large audience also prevent highlights from being created?
- Can organisers edit the AI-generated highlights before publishing, and can they be withdrawn afterwards?

<!-- rationale
risk: Medium. AI-generated highlights drawn from the transcript of an event that, by default, anyone can attend can be published by the organiser, but Microsoft has not stated who can see them, and Microsoft documents no switch for highlights themselves; the town hall transcription policy is the nearest existing control.
cost: Low. The only cost the sources show is admin and organiser time; the roadmap says the feature is for 'eligible users', and the licence that makes a user eligible is not yet published.
impact: Medium. Event organisers in the Events app gain the option; attendees of large events notice only when an organiser publishes highlights.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance controls: closing paragraph / behaviour: Turning off Events optimized for a large audience removes the Optimize for large audience option for assigned organisers. | Found: Searched: Teams AllowTownhalls Disabled "Optimize for large audience" removed hidden. Read set-up-events and Set-CsTeamsEventsPolicy; the former says the option is off and cannot be turned on, and the latter says disabled. Neither states that the option is removed. | Fix: Replace the sentence with: 'Turning off Events optimized for a large audience disables the Optimize for large audience option for those organisers.' This is documented at https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls: transcription row / command: Set-CsTeamsEventsPolicy -Identity <policy name> -TranscriptionForTownhall Disabled prohibits transcription for large-audience events. | Found: -TranscriptionForTownhall ... Disabled: Prohibit transcriptions in events optimized for a large audience. ... -Identity ... Unique identifier assigned to the Teams Events policy. | Fix: Keep the call unchanged. Add to controls[1].note: 'The cmdlet reference documents Enabled/Disabled; the transcription guidance instead shows $true/$false for the same parameter.' The differing guidance is at https://learn.microsoft.com/microsoftteams/meeting-transcription-captions#powershell. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy
- [supported, minor] front matter: licensing.model and notes; summary; Cost and licensing; Scope: Who; rationale: cost / licensing: The licensing model is unknown because Event Highlights-specific eligibility has not been published. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Set licensing.model to included under the standard's product-level licensing rule. Cite https://learn.microsoft.com/microsoftteams/user-access and replace the unqualified licensing gap in the notes, summary and Cost and licensing with: 'Organisers need a Microsoft Teams licence to use Teams. Event Highlights-specific eligibility and any additional licensing requirement are not yet published.' Keep the narrower feature-specific eligibility gap in Scope and the cost rationale. | Source: https://learn.microsoft.com/microsoftteams/user-access
-->
