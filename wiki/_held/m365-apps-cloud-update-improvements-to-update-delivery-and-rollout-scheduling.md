---
title: "Microsoft 365 Apps cloud update: schedules sent ahead, adjustable throttling, local-time windows and a stronger pause"
slug: "m365-apps-cloud-update-improvements-to-update-delivery-and-rollout-scheduling"
roadmapId: 582983
topic: "modern-work"
products: ["Microsoft 365","Microsoft 365 app"]
summary: "Cloud update plans to deliver schedules to devices in advance, make throttling adjustable, run schedules and exclusion windows in device local time and let pause stop downloads. Admins using cloud update should recheck schedules before March 2027."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "March CY2027"
previewDate: "February CY2027"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Cloud update requires users to hold one of the plans on its requirements page (Microsoft 365 A3/A5, Business Standard/Premium, Office 365 E3/E5, Microsoft 365 E3/E5). Nothing specific to these improvements is published."
audiences: ["m365-admin","service-owner"]
tags: ["cloud-update","microsoft-365-apps"]
sources:
  - title: "Configure rollout waves and update deadlines"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline"
    kind: "learn"
  - title: "Pause and rollback"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    kind: "learn"
  - title: "Configure exclusion windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusion-windows"
    kind: "learn"
  - title: "Configure exclusions"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions"
    kind: "learn"
  - title: "Requirements for cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements"
    kind: "learn"
  - title: "Audit cloud update activity with Microsoft Purview"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview"
    kind: "learn"
  - title: "New changes coming to cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-enhancements"
    kind: "learn"
  - title: "Overview of cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 582983"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582983"
    kind: "roadmap"
videos: []
related: ["m365-apps-cloud-update-enhanced-rollout-waves","m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel","m365-apps-cloud-update-simplified-channel-management","m365-apps-cloud-update-update-health"]
controls:
  - governs: "Throttling limits on how fast cloud update rolls out an update (planned)"
    scope: "other"
    ui: null
    api: null
    note: "Roadmap plans this as optional and adjustable. Today Learn describes only the internal cloud update throttle and the global throttle, with no setting."
  - governs: "Order and timing in which Monthly Enterprise devices receive updates (rollout waves)"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Settings > Rollout configuration > Yes, create rollout waves"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline"
    api: null
    note: "Disabled by default. Waves use Microsoft Entra groups; combined wave delays and update deadline can't exceed 25 days."
  - governs: "How long users can postpone installation after an update is available (update deadline)"
    scope: "other"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > profile > Settings > Rollout configuration > Update deadline"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline"
    api: null
    note: "Default 3 days, 0 to 14 days. On the Current profile the page names the item Deadline instead of Rollout configuration."
  - governs: "Whether update activity stops for the Monthly Enterprise profile (pause)"
    scope: "other"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Overview > Pause updates"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    api: null
    note: "Today an installation already in progress continues; the roadmap plans pause to stop downloads already started."
  - governs: "Date ranges in which updates don't download or apply (exclusion windows)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Settings > Exclusion windows > Add exclusion window"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusion-windows"
    api: null
    note: "Monthly Enterprise profile only; up to 28 days; can be scoped to a Microsoft Entra group. Uses UTC today; the roadmap plans device local time."
  - governs: "Which devices or users are kept out of cloud update management (exclude groups)"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Settings > Exclude groups > Exclude specific groups of devices and/or users"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions"
    api: null
    note: "Removes devices from cloud update altogether, not only from the new scheduling."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-12-10T00:09:47"
changes:
  - date: "2026-12-10"
    note: "New briefing: planned cloud update scheduling changes compared with today's documented throttling, UTC exclusion windows and pause behaviour."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 72 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 69
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "7877257beaeb1f56dca8e76bd7fb32fd"
---

## What's changing

Microsoft plans to change how cloud update in the Microsoft 365 Apps admin center delivers and schedules updates for Microsoft 365 Apps. Microsoft Learn does not describe this item yet, so what follows about the new behaviour is the roadmap's description, set against how cloud update is documented today.

The roadmap item lists five changes:

- **Schedules sent ahead.** Each device receives its update schedule in advance, so updates can start on the scheduled start date without waiting for policy generation and device check-in.
- **Eligibility you can see.** Update eligibility becomes visible for all devices in the admin center, for the default rollout and for custom waves.
- **Adjustable throttling.** Previous throttling limits become optional and adjustable, so rollouts move as quickly or slowly as the admin defines, including on release day. Today Learn documents that, without rollout waves, Monthly Enterprise devices receive updates over four to five days in coordination with the internal cloud update throttle, and Current profile devices within one to two days in coordination with the global throttle.
- **Local time.** Rollout schedules and exclusion windows follow each device's local time rather than UTC. Today exclusion windows use Coordinated Universal Time (UTC).
- **Stronger pause.** Pausing stops an update even after it has started downloading. Today Learn documents that if an update is already in progress on a device when a profile is paused, the installation continues.

The roadmap says existing controls stay the same, with added options to configure. The item is In development, with preview targeted for February CY2027 and general availability for March CY2027, for Worldwide (Standard Multi-Tenant) on Desktop and Web. No Message center post was supplied for it.

## Why it matters

Cloud update schedules are set by date range and wave delay, and today's exclusion windows are documented in UTC with advice to plan for device time zones. If windows and schedules switch to device local time, a blackout period planned around UTC will start and end at a different local hour in each region, so tenants with devices across time zones should recheck every window and wave once the change lands.

Adjustable throttling moves a pacing decision from Microsoft to the administrator. A tenant that removes the throttle could put a new build on every device in a wave on release day, which is faster patching but also a larger blast radius if a build breaks a line-of-business add-in. Microsoft has not stated what happens on arrival: whether today's throttling stays as the default until an admin changes it, or whether the local-time switch applies to existing windows automatically. The stronger pause is a straightforward gain for incident response.

## Risk assessment

**Data exposure**
- No change: the roadmap describes scheduling and delivery changes, not new data the service reads.

**Security & identity**
- Faster rollout helps security updates reach devices sooner if throttling is reduced. Who can change the throttle will follow cloud update's roles: the requirements page lists Office Apps Administrator (recommended), Security Administrator and Global Administrator, and says Global Reader does not support cloud update.

**Autonomy & actions**
- Devices act on a schedule delivered in advance rather than waiting for check-in, so a schedule change needs to be made before the start date to take effect. Pause remains the emergency control; the roadmap says it will stop updates mid-download, where today an in-progress installation continues.

**Change & support**
- Exclusion windows set in UTC may shift by several hours for devices in other time zones once they follow local time; recheck windows set for month-end or trading blackouts.
- Removing throttling widens how many devices take a faulty build on day one. Rollout waves (up to a 25-day combined total with the update deadline on the Monthly Enterprise profile) remain the documented way to stage exposure.

## Cost and licensing

**Licence.** The cloud update requirements page says a user must be assigned to one of these plans: Microsoft 365 A3 or A5; Microsoft 365 Business Standard or Business Premium; Office 365 E3 or E5; Microsoft 365 E3 or E5. These improvements change cloud update itself, so that requirement applies; nothing specific to them is published.

**Meter.** None is documented for cloud update.

**Indirect costs.** Admin time to recheck exclusion windows, wave delays and the update deadline, decide on throttling and brief the service desk on new update timing.

**Not yet published.** Any licensing or pricing note specific to this item.

## Scope

- **Devices:** devices managed by cloud update. Rollout waves, exclusion windows and pause are documented as available only for devices managed by the Monthly Enterprise profile; how the throttling change applies to the Current profile is not stated.
- **Roles:** Office Apps Administrator (recommended), Security Administrator or Global Administrator, per the cloud update requirements page.
- **Licences:** the plans on the requirements page; Microsoft 365 operated by 21Vianet, Microsoft 365 GCC, and GCC High and DoD plans are listed there as not supported.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant).
- **Platforms:** the roadmap lists Desktop and Web.
- **Rollout:** preview targeted February CY2027, general availability March CY2027.

## Governance guidance

### Before rollout
- List every exclusion window under Cloud Update > Settings > Exclusion windows and note which ones were planned in UTC for devices in other time zones.
- Record the current rollout waves, wave delays and update deadline on the Monthly Enterprise profile so the effect of any throttling change can be compared.
- Decide, with the security team, whether the organisation wants release-day deployment once throttling is adjustable, and to which waves it would apply.

### At rollout
- Check the Monthly Enterprise profile for the new throttling options and the device eligibility view, and confirm what the throttling default is in your tenant.
- Reset exclusion windows to the intended local dates and times if the switch from UTC changes their effect.
- Tell the service desk that update timing may shift and that pause will stop downloads in progress.

### After rollout
- Watch the first monthly release on the Monthly Enterprise profile's wave chart and Devices tab against the new eligibility view.
- Search the Microsoft Purview audit log for cloud update activities to see who changed waves, deadlines or exclusions.
- Test pause on the next release with a pilot wave before relying on it during an incident.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Throttling limits on how fast cloud update rolls out an update (planned)</strong><br><small class="controls__note">Roadmap plans this as optional and adjustable. Today Learn describes only the internal cloud update throttle and the global throttle, with no setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Order and timing in which Monthly Enterprise devices receive updates (rollout waves)</strong><br><small>Group</small><br><small class="controls__note">Disabled by default. Waves use Microsoft Entra groups; combined wave delays and update deadline can't exceed 25 days.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Settings › Rollout configuration › Yes, create rollout waves <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How long users can postpone installation after an update is available (update deadline)</strong><br><small class="controls__note">Default 3 days, 0 to 14 days. On the Current profile the page names the item Deadline instead of Rollout configuration.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Settings › Rollout configuration › Update deadline <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether update activity stops for the Monthly Enterprise profile (pause)</strong><br><small class="controls__note">Today an installation already in progress continues; the roadmap plans pause to stop downloads already started.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Overview › Pause updates <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Date ranges in which updates don't download or apply (exclusion windows)</strong><br><small>Tenant</small><br><small class="controls__note">Monthly Enterprise profile only; up to 28 days; can be scoped to a Microsoft Entra group. Uses UTC today; the roadmap plans device local time.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Settings › Exclusion windows › Add exclusion window <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusion-windows" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which devices or users are kept out of cloud update management (exclude groups)</strong><br><small>Group</small><br><small class="controls__note">Removes devices from cloud update altogether, not only from the new scheduling.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Settings › Exclude groups › Exclude specific groups of devices and/or users <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All controls are in the Microsoft 365 Apps admin center and need Office Apps Administrator, Security Administrator or Global Administrator; Global Reader does not support cloud update. Microsoft Learn documents no PowerShell or Microsoft Graph interface for cloud update settings at the time of writing (December 2026).

Waves, the update deadline, exclusion windows and pause apply to the Monthly Enterprise profile. The rollout wave schedule keeps running while a profile is paused or an exclusion window is active, so waves that became eligible during a pause start immediately on resume. Exclude groups take devices out of cloud update management entirely, which is the fallback for devices that must not be paced by cloud update.

Cloud update admin actions, including rollout wave and deadline changes and excluded-device configuration, are recorded in the Microsoft 365 audit log and can be found in the Microsoft Purview portal by searching for cloud update in the activity list ([Audit cloud update activity with Microsoft Purview](https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview)).

## Open questions

- Will throttling stay at today's documented pace until an admin changes it, or does the new default differ? Watch Message center and the [New changes coming to cloud update](https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-enhancements) page.
- Do existing exclusion windows convert automatically from UTC to device local time, and how is a device's local time determined?
- Does adjustable throttling apply to the Current profile, which has no rollout waves, as well as Monthly Enterprise?
- Where will the throttling setting sit in the admin center, and will it be recorded in the audit log like other cloud update changes?
- Will a Message center post set a date for reviewing schedules before the change?

<!-- rationale
risk: Medium. Existing rollout waves, exclusion windows and pause will start behaving differently: windows move from UTC to each device's local time and throttling becomes adjustable, so schedules set today may land at different times. Microsoft has not stated the throttling default.
cost: Low. Cloud update is licensed through the subscription plans on its requirements page, such as Microsoft 365 E3 and E5; no separate licence or price for these changes is published. The cost is admin time to recheck schedules.
impact: Low. The people who notice are Microsoft 365 Apps administrators who run cloud update. Users may see updates arrive at different times of day where exclusion windows or throttling change.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: final paragraph; Governance guidance: After rollout / applicability: Cloud update admin actions are recorded in the Microsoft 365 audit log without a stated prerequisite. | Found: When auditing is enabled for Microsoft 365, cloud update audit records are generated for profile configuration changes, tenant-wide setting changes, and device actions that admins trigger. | Fix: Replace the final Governance controls paragraph's first sentence with: 'When auditing is enabled for Microsoft 365, cloud update admin actions, including rollout wave and deadline changes and excluded-device configuration, are recorded in the Microsoft 365 audit log and can be found in the Microsoft Purview portal by searching for cloud update in the activity list.' Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview
- [unsupported, blocker] Risk assessment: Autonomy & actions / date: A schedule change needs to be made before the start date to take effect. | Found: Searched: 'cloud update schedule change before start date eligibility advance throttling Current profile'; 'Microsoft 365 Apps cloud update schedule changes take effect after start date'. Read roadmap record, cloud-update-waves-deadline and cloud-update-enhancements. No change cutoff was stated. | Fix: Replace 'so a schedule change needs to be made before the start date to take effect' with 'so confirm how later schedule changes propagate to devices'. Advance schedule delivery does not establish a deadline after which changes cannot take effect.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells readers to search audit activities, but the controls table has no corresponding audit-search row. | Found: Search the Microsoft Purview audit log for cloud update activities to see who changed waves, deadlines or exclusions. | Table rows: throttling, rollout waves, update deadline, pause, exclusion windows, exclude groups. | Fix: The After rollout audit-search checklist step has no corresponding control row. Remove that checklist bullet; retain the corrected audit explanation and citation in Governance controls. Do not add a control row as part of this correction.
-->
