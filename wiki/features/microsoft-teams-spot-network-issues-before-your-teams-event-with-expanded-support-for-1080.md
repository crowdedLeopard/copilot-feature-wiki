---
title: "Microsoft Teams: choose 720p or 1080p when scheduling a silent test for a town hall"
slug: "microsoft-teams-spot-network-issues-before-your-teams-event-with-expanded-support-for-1080"
roadmapId: 582565
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams admins will be able to pick 720p or 1080p (4 Mbps) for a silent test of a Teams event in the Teams admin center, to check a network before a 1080p town hall. Nothing runs until an admin schedules a test."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The Teams Silent Testing page says private preview customers need at least one Teams Premium licence to run Silent Test Town halls, which are expected to become available to Teams Enterprise customers in early 2027. No licence specific to the 1080p option is published."
audiences: ["m365-admin","service-owner"]
tags: ["teams","teams-events","silent-testing","ecdn","teams-premium"]
sources:
  - title: "Teams Silent Testing"
    url: "https://learn.microsoft.com/microsoftteams/teams-silent-testing"
    kind: "learn"
  - title: "Enable 1080p video resolution for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/enable-1080p-video-resolution"
    kind: "learn"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 582565"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582565"
    kind: "roadmap"
videos: []
related: ["teams-premium","microsoft-teams-troubleshoot-meetings-and-calls-with-automatic-issue-identification-and-re"]
controls:
  - governs: "Scheduling a silent test town hall, where the roadmap places the 720p or 1080p choice"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Analytics & reports > Silent Tests > Schedule Test > Town hall"
      docs: "https://learn.microsoft.com/microsoftteams/teams-silent-testing"
    api: null
    note: "Global Admin or Teams Admin role. Tests target IPv4 subnets in CIDR format. The Learn form does not yet list a resolution field."
  - governs: "Whether organisers' town halls can stream at 1080p, set per events policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Max resolution for events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -TownhallMaxResolution Max1080p"
      docs: "https://learn.microsoft.com/microsoftteams/enable-1080p-video-resolution"
    note: "Governs events, not silent tests. Parameter default is MicrosoftManaged; changes can take up to 24 hours. Name the policy with -Identity."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-08"
    note: "New briefing: 720p or 1080p choice for Silent Test Town halls, with licensing, network requirements and the 1080p events policy."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: added the Teams admin center path for the events policy's maximum resolution setting, removed two unsupported statements about roles and data access, and moved the firewall check to Scope."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-16"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "d9de2b0bc80dcf5bd02fd240591ed8cf"
---

## What's changing

Microsoft plans to let Teams admins choose between 720p and 1080p (4 Mbps) when they schedule a silent test for a Teams event in the Teams admin center. A silent test runs in the background on Teams desktop clients in the subnets an admin targets, so the network can be checked at the resolution an event will use, before the event.

The feature extends Teams Silent Testing, which Microsoft Learn already documents. Its **Silent Test Town halls** simulate large events optimised for large audiences (town halls); an admin schedules one under **Analytics & reports > Silent Tests** and results appear in the Microsoft eCDN Analytics pages. The Learn page does not yet describe a resolution choice, so what follows about the 720p and 1080p options is the roadmap's description.

The roadmap item is **In development**, targeted for **January CY2027** as General Availability, for Worldwide (Standard Multi-Tenant), on Desktop and Mac. The Learn page describes Silent Test Town halls as currently in private preview and expected to become available to Teams Enterprise customers in early 2027.

## Why it matters

Microsoft's 1080p events page says 1080p needs about 4 Mbps per stream, and that events downshift to 720p or 540p when the network cannot sustain 1080p, which interrupts the stream for attendees. Microsoft recommends testing the network ahead of time. A test at the resolution the event will actually use is the direct way to do that, rather than inferring 1080p headroom from a lower-resolution test.

Nothing changes for users unless an admin schedules a test: tests run at scheduled times and only Teams Admin or Global Admin can schedule them. The trade-off is that a 1080p test puts a heavier stream on the targeted subnets, so when and where tests run becomes a network operations decision.

## Risk assessment

**Data exposure**
- Town hall test results appear in the Microsoft eCDN Analytics pages, as they do for existing Silent Test Town halls.

**Security & identity**
- Scheduling needs the Global Admin or Teams Admin role.
- Tests need outbound access on port 443 to *.ecdn.teams.microsoft.com and *.ecdn.teams.cloud.microsoft; both domains are required during the Unified Domains transition.

**Autonomy & actions**
- Tests run in the background on desktop clients in the targeted subnets, only when the device is idle (the user is not in an active Teams call), with no notifications, sounds or visible changes.

**Change & support**
- A 1080p test stream is about 4 Mbps per stream on Microsoft's figure for 1080p events. A long or recurring test on a busy subnet could slow other traffic; town hall tests can be configured to run up to 180 minutes. Schedule 1080p tests outside peak hours until the eCDN analytics show what they cost the network.

## Cost and licensing

- **Licence:** the [Teams Silent Testing](https://learn.microsoft.com/microsoftteams/teams-silent-testing) page says Silent Test Town halls are in private preview, that customers in the preview must have at least one Teams Premium licence to start testing, and that they are expected to become available to Teams Enterprise customers in early 2027. Silent Test Calls require Teams Premium.
- **Meter:** Microsoft publishes no separate charge or meter for the 720p or 1080p option.
- **Indirect costs:** network capacity on targeted subnets during tests, and admin time to plan subnets and read eCDN analytics.
- **Not yet published:** whether the 1080p option needs anything beyond the licence that Silent Test Town halls need at general availability.

## Scope

- **Who configures it:** Global Admin or Teams Admin, in the Teams admin center.
- **Where tests run:** Teams desktop clients on Windows and macOS in the targeted subnets; subnets are entered in CIDR format and only IPv4 is currently supported. The device must be on, with Teams installed and running.
- **Prerequisite:** confirm the firewall and proxy allow port 443 to *.ecdn.teams.microsoft.com and *.ecdn.teams.cloud.microsoft for the subnets you plan to test.
- **Events covered:** Silent Test Town halls apply to Teams events optimised for large audiences.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap item.
- **Rollout:** In development, targeted for January CY2027 (General Availability).
- **Partner eCDN:** Microsoft's event planning guidance says that tenants using an eCDN partner solution should work with their provider to run a silent test.

## Governance guidance

### Before rollout
- Check which events policies set -TownhallMaxResolution to Max1080p, so you know which organisers can run 1080p town halls and need a 1080p test.
- Agree with network operations which subnets may receive a 4 Mbps test stream and at what times.

### At rollout
- Schedule a first 1080p Silent Test Town hall on one subnet, under Analytics & reports > Silent Tests, with a short duration.
- Compare the result with a 720p test on the same subnet in the Microsoft eCDN Analytics pages.

### After rollout
- Run a 1080p test before each 1080p town hall for the sites with the most attendees.
- Edit or abort recurring schedules that no longer match the events you run.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Scheduling a silent test town hall, where the roadmap places the 720p or 1080p choice</strong><br><small class="controls__note">Global Admin or Teams Admin role. Tests target IPv4 subnets in CIDR format. The Learn form does not yet list a resolution field.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Analytics &amp; reports › Silent Tests › Schedule Test › Town hall <a href="https://learn.microsoft.com/microsoftteams/teams-silent-testing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers' town halls can stream at 1080p, set per events policy</strong><br><small>User</small><br><small class="controls__note">Governs events, not silent tests. Parameter default is MicrosoftManaged; changes can take up to 24 hours. Name the policy with -Identity.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Max resolution for events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/settings-policies-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -TownhallMaxResolution Max1080p</code> <a href="https://learn.microsoft.com/microsoftteams/enable-1080p-video-resolution" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Scheduling silent tests needs the Global Admin or Teams Admin role. The Teams Silent Testing page gives the scheduling route but its form does not yet list a resolution field, so the exact place of the 720p or 1080p choice is the roadmap's description until Learn is updated. Microsoft Learn documents no PowerShell cmdlet or Graph API for scheduling silent tests at the time of writing (December 2026).

The silent test and the events policy are separate: the test only measures the network, while -TownhallMaxResolution in the events policy decides whether organisers' town halls can stream at 1080p. Events policy changes can take up to 24 hours to take effect. Microsoft says 1080p with Ultra-Low Latency streaming is supported only with Microsoft eCDN; third-party eCDN solutions use HLS (HTTPS Live Streaming).

## Open questions

- Which resolution will the schedule form select by default, and can a recurring test's resolution be changed after it is scheduled? Watch the Teams Silent Testing page.
- Will the 1080p option be available to tenants that reach Silent Test Town halls through Teams Enterprise in early 2027, or only to those with Teams Premium? Watch the licensing section of the Teams Silent Testing page and Message center.
- Does a 1080p test with many participants on one subnet rely on Microsoft eCDN peering to limit traffic, as a real town hall does? Watch the Microsoft eCDN silent testing documentation.
- Will Microsoft publish a PowerShell or Graph way to schedule silent tests, so tests before each event can be scripted?

<!-- rationale
risk: Low. A test runs only when a Teams Admin or Global Admin schedules one against chosen subnets; the new exposure is the load of a 1080p (4 Mbps) test stream on those subnets.
cost: Low. Silent Test Town halls need at least one Teams Premium licence in the tenant during the private preview and are expected to reach Teams Enterprise customers in early 2027; no separate charge for the 1080p option is published.
impact: Low. Only Teams admins see the option. Users on targeted subnets run tests in the background, which Microsoft says brings no notifications, sounds or visible changes.
-->

<!-- verifier-findings (2026-12-16, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: The mixed licensing description reflects the Silent Testing page's Premium private-preview requirement and expected Enterprise availability. | Found: Customers participating in private preview must have at least one Teams Premium license to start testing. Expected to become available to Teams Enterprise customers in early 2027. | Fix: Keep the attributed private-preview requirement and expected availability, but add to licensing.notes and Cost and licensing: 'The Teams events licensing overview already lists Silent Test under Advanced event features and says event features previously in Teams Premium moved to Teams Enterprise in April 2026. Its current table names eligible Enterprise and faculty plans and Teams Premium Legacy, and requires the Microsoft Teams Events service plan to be enabled; this differs from the Silent Testing page's private-preview and early-2027 wording.' Add https://learn.microsoft.com/microsoftteams/events-licensing to sources. | Source: https://learn.microsoft.com/microsoftteams/teams-silent-testing
- [supported, minor] Why it matters; Risk assessment: Change & support / behaviour: Microsoft's 1080p events page gives about 4 Mbps per stream as the 1080p bandwidth requirement. | Found: 1080p requires about 4 Mbps per stream. | Fix: After the attributed event-bandwidth statement add: 'The Plan for Teams events page instead estimates 3 Mbps for 1080p without an eCDN; Microsoft's pages differ.' Cite https://learn.microsoft.com/microsoftteams/plan-events. Keep the roadmap's 4 Mbps silent-test figure. | Source: https://learn.microsoft.com/microsoftteams/enable-1080p-video-resolution
- [supported, minor] controls[1].api; Governance guidance: Before rollout; Governance controls / command: Set-CsTeamsEventsPolicy -TownhallMaxResolution Max1080p enables a maximum event resolution of 1080p. | Found: In SetCsTeamsEventsPolicy, set the -TownhallMaxResolution parameter to Max1080p. | Fix: Add to controls[1].note: 'The Set-CsTeamsEventsPolicy reference still labels this policy as preview.' The reference at https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy says: 'Note that this policy is currently still in preview.' The linked command and its parameter/value exist; the pre-check's literal-name mismatch is not a missing command. | Source: https://learn.microsoft.com/microsoftteams/enable-1080p-video-resolution
- [supported, minor] Open questions: eCDN peering / behaviour: Microsoft eCDN uses peering to reduce network traffic for real town halls. | Found: With P2P, viewers source the video stream not only from the original source but also from other viewers within the same local network, alleviating most of the bandwidth load from the physical internet connection. Microsoft eCDN supports Town Hall, Teams Live Events and Viva Engage. | Fix: Add https://learn.microsoft.com/ecdn/troubleshooting/faq to sources for the peering premise in Open questions. | Source: https://learn.microsoft.com/ecdn/troubleshooting/faq
-->
