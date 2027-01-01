---
title: "Microsoft Teams: one-time email passcodes to verify external presenters in events"
slug: "microsoft-teams-one-time-email-passcodes-for-external-presenters-in-teams-events"
roadmapId: 557975
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Organisers can require anonymous external presenters in webinars and town halls to verify by sign-in or an emailed one-time passcode. Admins can make verification mandatory per events policy; by default it is the organiser's choice."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Meetings and events feature and capacity comparison lists Join verification for external presenters as available in events up to 1,000 attendees and events optimised for large audiences, not marked Premium. No separate licence or charge for it is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["teams","teams-events","authentication","meeting-controls","admin-controls","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 557975"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557975"
    kind: "roadmap"
  - title: "Manage join verification for external presenters in Teams events"
    url: "https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification"
    kind: "learn"
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
videos: []
related: ["microsoft-teams-external-presenters-can-access-production-controls-for-teams-events","microsoft-teams-external-presenter-support-for-event-group-chat","microsoft-teams-ability-to-separate-out-the-townhall-attendee-invites","teams-premium"]
controls:
  - governs: "Whether external presenters must verify before joining events created by organisers with the policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Verify external presenters before joining an event"
      docs: "https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -ExternalPresenterJoinVerification EOTP"
      docs: "https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification"
    note: "Values: Yes, verify accounts (EOTP) or No verification needed (None, the default). The cmdlet reference does not list this parameter at the time of writing."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-07-07T23:01:01"
changes:
  - date: "2026-11-29"
    note: "New briefing: events policy setting and PowerShell parameter to require external presenters to verify by sign-in or one-time email passcode."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 40 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 48
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "a75709e835787bb2dc183561f1ee2cde"
---

## What's changing

Teams events (webinars and town halls) can now ask external presenters who are not signed in to prove who they are before they join. Microsoft's admin page for the feature says that, when verification is required, external presenters with a personal Microsoft account or a work or school account are asked to sign in; those without an account receive a one-time passcode by email and must enter it to join, and a **Verified** label then appears next to their name.

There are two layers. Administrators set **Verify external presenters before joining an event** in a Teams events policy (`-ExternalPresenterJoinVerification` in PowerShell). Its default, **No verification needed**, lets each organiser decide. When the policy is set to **Yes, verify accounts**, organisers choose between **Yes verify accounts, only allowing invited presenters to join** and **Yes verify accounts, letting uninvited users with the link join the lobby** (the default in that case); **No verification needed** is not among the options Microsoft lists for that case. External presenters who sign in with a personal Microsoft account are always placed in the lobby when verification is required.

The roadmap item is **Launched**, targeted April CY2026, for General Availability and Targeted Release in Worldwide (Standard Multi-Tenant) on Desktop. Microsoft's Teams admin release notes list the feature under May 20, 2026.

## Why it matters

Microsoft's page says an external presenter in a Teams event who has not signed in is treated as an anonymous user. This control gives the tenant a way to require that the person joining as presenter controls the invited email address or account, and lets organisers keep uninvited people with the presenter link out, or in the lobby.

If nobody acts, the policy stays at **No verification needed** and organisers see verification as an option in Meeting options, defaulting to off. Tenants that run public-facing events with outside speakers should decide whether verification is mandatory, because the default leaves it to each organiser.

## Risk assessment

**Data exposure**
- The passcode is sent to the external presenter's email address; Microsoft does not describe what is recorded about the verification beyond the **Verified** label shown in the event.

**Security & identity**
- At the default (**No verification needed**), an external presenter who is not signed in joins as an anonymous user unless the organiser turns verification on; setting the events policy to **Yes, verify accounts** removes that choice for organisers holding the policy.
- With **letting uninvited users with the link join the lobby**, someone holding a forwarded presenter link can still reach the lobby; organisers admitting from the lobby are the remaining check.

**Autonomy & actions**
- No change: the feature performs no actions on its own.

**Change & support**
- External presenters without a Microsoft or work account must find and enter an emailed passcode before joining, and those using a personal Microsoft account wait in the lobby; expect organiser questions on event day if speakers are not told in advance.

## Cost and licensing

Microsoft's **Meetings and events feature and capacity comparison**, which the events admin page names as the reference for features by licence including Teams Premium, lists **Join verification for external presenters** with a tick for events up to 1,000 attendees and events optimised for large audiences, without the **Premium** marker. By contrast, the same table marks email-code verification for anonymous users in ordinary meetings as **Premium**.

Microsoft publishes no meter, separate licence or price for this feature. The indirect cost is admin time to set events policies and to brief organisers and external speakers.

## Scope

- **Who:** organisers of Teams events up to 1,000 attendees (webinars) and events optimised for a large audience (town halls), and the external presenters they invite. The comparison table lists the feature as not applicable to meetings.
- **Policy level:** the setting is part of the Teams events policy, so it applies to events created by organisers assigned that policy.
- **Clouds and platforms (roadmap record):** Worldwide (Standard Multi-Tenant); Desktop.
- **Release:** General Availability and Targeted Release; status Launched.

## Governance guidance

### Before rollout
- Decide whether external presenter verification should be mandatory for all organisers or only for those who run public-facing events.
- Check the current value of **Verify external presenters before joining an event** in each Teams events policy (Teams admin center > Meetings > Events policies).
- Prepare a short note for organisers and external speakers explaining the sign-in or emailed passcode step and the lobby behaviour for personal Microsoft accounts.

### At rollout
- Set **Yes, verify accounts** on the events policies held by organisers of external events, or run `Set-CsTeamsEventsPolicy -Identity <policy name> -ExternalPresenterJoinVerification EOTP`.
- Tell organisers which Meeting options choice to use: invited presenters only, or uninvited users with the link to the lobby.

### After rollout
- Ask organisers whether external presenters had trouble with the passcode step and adjust the speaker briefing.
- Re-check the events policy value after policy changes, as organisers holding **No verification needed** decide for their own events whether to verify.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether external presenters must verify before joining events created by organisers with the policy</strong><br><small>User</small><br><small class="controls__note">Values: Yes, verify accounts (EOTP) or No verification needed (None, the default). The cmdlet reference does not list this parameter at the time of writing.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Verify external presenters before joining an event <a href="https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -ExternalPresenterJoinVerification EOTP</code> <a href="https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The admin setting decides whether organisers may skip verification; it does not choose between the two verified modes, which each organiser sets in Meeting options for the event. Microsoft documents the organiser-side choice only by its Meeting options labels. The `-ExternalPresenterJoinVerification` parameter is documented on the feature page; the Set-CsTeamsEventsPolicy cmdlet reference does not list it at the time of writing (November 2026).

## Open questions

- Is verification, or a failed passcode attempt, recorded in the Microsoft Purview audit log or the event's attendance report? Watch the feature's Learn page.
- How long is an emailed one-time passcode valid, and how many attempts are allowed? Watch the feature's Learn page.
- When will the Set-CsTeamsEventsPolicy reference document `-ExternalPresenterJoinVerification` and its values? Watch the cmdlet reference.
- Will verification reach Teams on the web, mobile and Mac, given the roadmap lists Desktop only? Watch the roadmap item.

<!-- rationale
risk: Low. This is a new control that tightens who can present; its documented default, No verification needed, leaves today's behaviour for unverified external presenters in place until an admin or organiser opts in.
cost: Low. Microsoft's feature comparison lists join verification for external presenters in both event types without the Premium marker; the cost is admin time to set the events policy and brief organisers.
impact: Low. Nothing changes by default; event organisers who turn verification on, and the external presenters they invite, are the people who notice the passcode step.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature performs no actions on its own. | Found: Searched: 'Teams external presenter verification autonomous actions Meeting options verification setting'. Read events-external-presenter-join-verification and Teams admin release notes; neither states that the feature performs no actions on its own. | Fix: Remove the sentence 'No change: the feature performs no actions on its own.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; What's changing; Governance guidance: At rollout; rendered controls table / command: Set-CsTeamsEventsPolicy -Identity <policy name> -ExternalPresenterJoinVerification EOTP requires external presenter verification. | Found: To require external presenters to verify their identity before joining events created by organizers with this policy, run the following command: Set-CsTeamsEventsPolicy -Identity <policy name> -ExternalPresenterJoinVerification EOTP | Fix: Keep the command. Append to the reference caveat: 'The cmdlet reference still describes the events policy as preview, although the roadmap marks this feature Launched.' The reference at https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy says 'this policy is currently still in preview'. | Source: https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; Scope; rationale: cost / licensing: Join verification for external presenters is included in Teams events rather than marked as a separate Premium feature. | Found: | Join verification for external presenters | Not applicable | [Image of a checkmark for yes.] | [Image of a checkmark for yes.] | | Fix: Keep licensing.model as included. Add to the licensing notes and Cost and licensing: 'Teams events require an eligible Teams licence; Microsoft's Teams events licensing overview lists Microsoft 365 Business Basic, Business Standard and Business Premium among licences with foundational event features.' Cite https://learn.microsoft.com/microsoftteams/events-licensing. | Source: https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison
- [supported, minor] Why it matters; rationale: risk and impact / default: Nothing changes by default until an administrator or organiser opts into verification. | Found: No verification needed | None | This is the default value. ... Verification not required for external presenters ... No verification needed (Default) | Fix: Replace 'Nothing changes by default' and equivalent absolute opt-in wording with 'By default, neither the events policy nor the organiser's Meeting options require verification.' Add: 'Microsoft reserves the right to enforce email one-time passcode verification for external event participants as a service-protection measure against fraud or abuse, independent of SKU tier.' Cite https://learn.microsoft.com/microsoftteams/events-licensing#service-protection; this reservation does not establish a changed normal default. | Source: https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: Every control the governance checklist tells the reader to choose has a row in the controls table. | Found: Checklist: 'Tell organisers which Meeting options choice to use: invited presenters only, or uninvited users with the link to the lobby.' Table: only 'Whether external presenters must verify before joining events created by organisers with the policy'. | Fix: Remove the At rollout bullet 'Tell organisers which Meeting options choice to use: invited presenters only, or uninvited users with the link to the lobby.' Keep the behaviour descriptions and existing administrator control row; do not add a row.
-->
