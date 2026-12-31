---
title: "Microsoft Teams: presenters join town halls from third-party video room systems through Cloud Video Interop"
slug: "microsoft-teams-cvi-support-for-townhall-and-webinar-presenters"
roadmapId: 476487
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Presenters can join and present in Teams town halls from SIP or H.323 room systems through a certified Cloud Video Interop partner. Nothing is used until CVI is deployed and a CVI policy is assigned; organisers need a partner licence."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop","Mac","Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "per-user"
  notes: "Microsoft's CVI page says a licence is needed for each user who schedules meetings in which a CVI-enabled device is to join, with exact requirements from the CVI partner. Microsoft Learn publishes no price; the partner sets it."
audiences: ["m365-admin","service-owner","security"]
tags: ["teams","teams-events","cloud-video-interop","third-party-apps","app-consent","powershell","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap item 476487"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=476487"
    kind: "roadmap"
  - title: "Manage and set up Cloud Video Interop for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/cloud-video-interop"
    kind: "learn"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Grant-CsTeamsVideoInteropServicePolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsvideointeropservicepolicy"
    kind: "learn"
  - title: "New-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamseventspolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-ability-to-separate-out-the-townhall-attendee-invites","microsoft-teams-external-presenter-support-for-event-group-chat","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars","microsoft-teams-one-time-email-passcodes-for-external-presenters-in-teams-events"]
controls:
  - governs: "Whether CVI is turned off for the tenant, except for users with an explicit CVI policy"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVideoInteropServicePolicy -PolicyName ServiceProviderDisabled"
      docs: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsvideointeropservicepolicy"
    note: "Policy changes are cached for 6 hours. Microsoft Learn documents no Teams admin center setting for CVI policy."
  - governs: "Which CVI partner, or none, a user who schedules events gets"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsVideoInteropServicePolicy -PolicyName ServiceProviderDisabled -Identity <UserId>"
      docs: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsvideointeropservicepolicy"
    note: "Use the partner's pre-constructed policy name instead of ServiceProviderDisabled to enable CVI. A user can hold only one CVI policy."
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
    note: "Governs town halls as a whole, not CVI in them."
  - governs: "A switch for CVI in town halls separate from CVI in meetings"
    scope: "user"
    ui: null
    api: null
    note: "Not in the Teams events policy at the time of writing (December 2026); CVI policy applies to the user who schedules."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-06T23:15:10"
changes:
  - date: "2026-12-06"
    note: "New briefing: CVI presenters in Teams town halls, with the CVI policy cmdlets, the town hall events policy and the partner licence requirement."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 68 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 64
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "48844fb30f25e46701efbfa1066649e5"
---

## What's changing

Presenters can join and present in a Teams town hall from a third-party video conferencing room system (a VTC, meaning a SIP or H.323 video device) through Cloud Video Interop (CVI), the partner service that lets such devices join Teams meetings. The roadmap title names town halls and webinars, but Microsoft's CVI page states that in Teams events the feature is available only in events optimised for large audiences, which is the town hall format.

The organiser copies the joining details from the event's **Share event** dialog, under **Joining details for organizer, co-organizer and presenter**, and sends them to co-organisers and presenters. According to the CVI page, a trusted CVI device that uses the join code enters the event as an attendee, is promoted to presenter, and moves to the green room or live session; its presenters can collaborate in the green room before the event begins and use supported features such as private event chat. The Plan for Teams events page adds that VTCs aren't able to join when event access is restricted to people and groups.

CVI itself must be in place first: a partner certified by Microsoft (Pexip, Cisco or Poly), consent to the partner's app in the tenant, and a CVI policy assigned to the users who schedule. The CVI release notes list "CVI Support for Teams town halls" for CY25Q2 as delivered to CVI partners and available from Cisco and Pexip.

The roadmap item is **Launched**, with a target of May CY2025, for General Availability and Targeted Release on desktop, Mac and web.

## Why it matters

For an organisation that already runs CVI, this lets a presenter take part in a town hall from an existing room system instead of a Teams client. The presenter's session then depends on the partner's service: Microsoft's CVI page reminds customers that third-party services may store, transmit and process customer data on third-party systems that Office 365 compliance and data protection commitments don't cover.

Nothing is used in a tenant that has not set CVI up. The cmdlet reference states that a user needs a CVI policy assigned by an admin to create a CVI meeting, and the partner's app needs tenant consent. The decision for administrators is whether to extend CVI to town hall organisers, and which ones.

## Risk assessment

**Data exposure**
- The partner's app is granted application permissions that include Calls.AccessMedia.All (direct access to media streams in a call, without a signed-in user) and OnlineMeetings.Read.All. Extending CVI to town halls brings presenter audio, video and content in organisation-wide events within that reach. Review the partner's privacy and compliance statements, as the CVI page advises.

**Security & identity**
- A trusted CVI device that uses the join code is promoted to presenter. Treat the organiser's joining details as presenter credentials: the CVI page tells organisers to share them separately with co-organisers and presenters.
- Consent also grants Calls.JoinGroupCallasGuest.All, which lets the app join group calls and scheduled meetings anonymously as a guest.

**Autonomy & actions**
- The partner app acts without a signed-in user under its consented permissions, which let it join group calls and scheduled meetings in the organisation. Confirm with the partner which of these its town hall support relies on.

**Change & support**
- Troubleshooting sits with the partner: the CVI page describes CVI as a partner-provided service and says to contact the partner once Teams is shown to work on the same network segment.
- CVI policy is cached for 6 hours, so an organiser who has just been assigned a policy may not get CVI details on new events straight away.
- Learn and the roadmap differ on webinars; do not promise VTC presenters for webinars until Microsoft documents it.

## Cost and licensing

**Licence.** The [CVI page](https://learn.microsoft.com/microsoftteams/cloud-video-interop) says you need a licence for each user who schedules meetings in which you want a CVI-enabled device to join, and that the exact licensing requirements come from your CVI partner. For this feature that means the town hall organisers whose events VTC presenters join.

**Where it is managed.** The same page says each partner provides an administrative interface that includes both licence and device management.

**Price.** Microsoft Learn publishes no price for CVI licences; the CVI page refers customers to the partner for licensing.

**Indirect costs.** If you self-host the video interop infrastructure, the page says to plan for VM capacity. The partner's deployment document covers firewall ports, IP ranges and device configuration changes, which take network and admin time.

## Scope

- **Organisers:** users who schedule town halls, hold the partner's licence and have a CVI policy assigned. Their events policy must allow **Events optimized for a large audience**.
- **Presenters:** VTC devices served by a CVI partner certified by Microsoft (Pexip Infinity, Cisco Webex Video Integration, Poly CloudConnect powered by Pexip).
- **Events:** town halls (events optimised for large audiences). Webinars are named in the roadmap title but not on Microsoft Learn. VTCs can't join when event access is restricted to people and groups.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap lists them. For GCC High, the CVI page says the Pexip Teams Connector must be hosted in the Arizona or Texas Azure regions.
- **Platforms and release:** Desktop, Mac and Web; General Availability and Targeted Release.

## Governance guidance

### Before rollout
- Confirm which certified CVI partner the tenant uses and that its release notes show town hall support (the CVI page lists Cisco and Pexip as Available).
- Ask the partner which permissions its consent link grants, and compare them with the list on the CVI page before relying on them for organisation-wide town halls.
- Decide which town hall organisers need VTC presenters, and confirm they hold the partner licence.
- Check that those organisers' events policy has **Events optimized for a large audience** turned on.

### At rollout
- Assign the partner's CVI policy to those organisers with Grant-CsTeamsVideoInteropServicePolicy, and allow 6 hours for the policy cache before they schedule.
- Assign ServiceProviderDisabled to users who should not create CVI meetings, after listing current assignments with Get-CsOnlineUser | Format-List UserPrincipalName,TeamsVideoInteropServicePolicy.
- Tell organisers to copy joining details from **Share event**, send them only to presenters, and not restrict event access to people and groups when a VTC presenter is expected.

### After rollout
- Use the partner's administrative interface for CVI reporting and device management.
- Recheck the CVI page for webinar support before offering VTC presenters for webinars.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether CVI is turned off for the tenant, except for users with an explicit CVI policy</strong><br><small>Tenant</small><br><small class="controls__note">Policy changes are cached for 6 hours. Microsoft Learn documents no Teams admin center setting for CVI policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVideoInteropServicePolicy -PolicyName ServiceProviderDisabled</code> <a href="https://learn.microsoft.com/powershell/module/teams/grant-csteamsvideointeropservicepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which CVI partner, or none, a user who schedules events gets</strong><br><small>User</small><br><small class="controls__note">Use the partner's pre-constructed policy name instead of ServiceProviderDisabled to enable CVI. A user can hold only one CVI policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsVideoInteropServicePolicy -PolicyName ServiceProviderDisabled -Identity &lt;UserId&gt;</code> <a href="https://learn.microsoft.com/powershell/module/teams/grant-csteamsvideointeropservicepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Governs town halls as a whole, not CVI in them.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch for CVI in town halls separate from CVI in meetings</strong><br><small>User</small><br><small class="controls__note">Not in the Teams events policy at the time of writing (December 2026); CVI policy applies to the user who schedules.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center page for CVI policy at the time of writing (December 2026). The CVI page lists PowerShell cmdlets for policy and sends device, licence and reporting management to the partner's administrative interface. Consent to the partner's app is given through a consent link the partner provides.

The controls interact: CVI only applies to town halls an organiser can create, so turning **Events optimized for a large audience** off also removes this route; the set-up page says that if the value is changed to Off after a user schedules an event, they can't run or start the event. A user can be assigned only one CVI policy, and per-user assignments override the tenant-wide one. Grant-CsTeamsVideoInteropServicePolicy also accepts -Group for group assignment.

## Open questions

- Will CVI presenters be supported in webinars (events up to 1,000 attendees), as the roadmap title says? Watch the [CVI page](https://learn.microsoft.com/microsoftteams/cloud-video-interop).
- In a tenant already running CVI with a tenant-wide policy, do town hall join codes appear for every organiser without further action?
- What makes a CVI device "trusted" for town halls, and does it depend on lobby bypass settings, as Watermark support does for meetings?
- Will Microsoft add an events policy setting to allow or block CVI in town halls separately from meetings?
- Does Poly CloudConnect support town halls? The release notes give status columns only for Cisco and Pexip.

<!-- rationale
risk: Low. CVI needs a certified partner, tenant consent to the partner's app and a CVI policy assigned by an admin before anyone can use it, so the exposure is a choice the tenant makes.
cost: Medium. Microsoft's CVI page requires a partner licence for each user who schedules meetings that CVI devices join; the partner sets the price and the licensing terms.
impact: Low. Only town hall organisers with a CVI policy and the presenters who join from video room systems notice the change.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] front matter: licensing.notes; rationale: cost / behaviour: The CVI partner sets the licence price. | Found: Searched: 'Cloud Video Interop license price partner pricing cost' and '"Cloud Video Interop" "license" "price"'; read cloud-video-interop and pricing search excerpts. Microsoft refers readers to partners for requirements but does not state who sets CVI prices. | Fix: Remove '; the partner sets it' from licensing.notes. In rationale: cost, replace 'the partner sets the price and the licensing terms' with 'exact licensing requirements come from the CVI partner', as documented at https://learn.microsoft.com/microsoftteams/cloud-video-interop.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].api; controls[2].note; Governance controls table / command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled prevents organisers with that policy creating large-audience events. | Found: To prevent organizers with this policy from creating events optimized for large audiences, run the following command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled | Fix: Append to controls[2].note: 'The TeamsEventsPolicy cmdlet references still label the policy as preview, although the event setup guide documents these controls without that qualification.' The cited https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamseventspolicy says 'Note that this policy is currently still in preview.' The Set-CsTeamsEventsPolicy reference also carries that note. | Source: https://learn.microsoft.com/microsoftteams/set-up-events
- [contradicted, minor] Governance guidance; Governance controls table / consistency: Every control the governance checklist directs readers to set or use is represented in the controls table. | Found: Checklist: 'not restrict event access to people and groups'; 'Use the partner's administrative interface for CVI reporting and device management.' Table: tenant CVI policy, user CVI policy, town hall creation and separate CVI switch absence. | Fix: Without adding rows, remove the After rollout partner-interface bullet. Replace the At rollout joining-details bullet with 'Tell organisers to copy joining details from Share event and send them separately to co-organisers and presenters.' Keep the access restriction and partner-management facts elsewhere in the body.
-->
