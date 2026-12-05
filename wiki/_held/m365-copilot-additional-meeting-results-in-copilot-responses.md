---
title: "Microsoft Copilot (Microsoft 365): more than 25 meeting results in Copilot responses"
slug: "m365-copilot-additional-meeting-results-in-copilot-responses"
roadmapId: 559111
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to raise the 25-meeting cap on meeting results in Copilot responses for users with large calendars. No admin switch is documented; no admin action is needed beyond telling Copilot users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","Developer","iOS","Linux","Mac","Teams and Surface Devices","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The roadmap lists this under Microsoft Copilot (Microsoft 365). Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. No licence or meter specific to this change is published, nor whether Copilot Chat users without that licence get it."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-chat","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 559111"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559111"
    kind: "roadmap"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Release Notes for Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "docs"
  - title: "Which users hold a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-find-meetings-based-on-topics-and-keywords","licensing","m365-copilot-meeting-prepare-from-up-next"]
controls:
  - governs: "Switch or setting for the number of meeting results Copilot returns"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this at the time of writing (December 2026)."
  - governs: "Which users hold a Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs access to Microsoft Copilot as a whole, not this change alone."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-28T22:45:03"
changes:
  - date: "2026-12-01"
    note: "New briefing: planned increase to the 25-meeting limit on meeting results in Copilot responses; no admin setting documented."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 36 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: a longer meeting list is described as organisational data the user has permission to view, not only their own calendar; the licence-holder route now covers group-based assignments."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-05"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "15becfe33bdc64fc0393e8d0b3e757d5"
---

## What's changing

Microsoft plans to raise the number of meetings Copilot can show in a single response. The roadmap item states that today Copilot can show up to 25 meeting results, which can limit visibility in larger calendars, and that Microsoft is expanding this limit so users can see more relevant meetings at once. The roadmap does not give the new limit.

Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the higher limit arrives automatically or whether anything has to be enabled, which surfaces (the Microsoft 365 Copilot app, Outlook, Teams) apply it, or how the meetings shown are chosen and ordered.

The roadmap item is **In development**, targeted for **June CY2026**, in General Availability, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, Developer, iOS, Linux, Mac, Teams and Surface Devices, and Web. The June CY2026 target has passed and the record still shows In development; it was last modified on 28 April 2026. No Message center post was supplied for this item.

## Why it matters

This is a change in how much Copilot returns, not in what it can reach. A user who asks Copilot about their week, or for meetings on a subject, may get a longer list than before. Microsoft states that Copilot only surfaces organisational data to which individual users have at least view permissions, so a longer list still contains organisational data the user has permission to view.

Microsoft has not stated what happens on arrival. No source says any setting or existing behaviour beyond the result count changes. Expect the effect to show in support questions ("why does Copilot now list 40 meetings?") and in adoption guidance that mentions the 25-meeting ceiling, rather than in admin work.

## Risk assessment

**Data exposure**
- No new data is described: the change raises how many meetings appear in a response. Copilot only surfaces organisational data the user has at least view permissions to, so a longer list draws on the same calendars and meetings the user can already open.

**Security & identity**
- No change: the roadmap describes no new identity, permission or sign-in behaviour.

**Autonomy & actions**
- No change: the roadmap describes more results to review, not new actions Copilot takes on meetings.

**Change & support**
- User-facing guidance or training material that cites the 25-meeting limit will be out of date once the change arrives. Microsoft has not published the new limit, so guidance cannot yet give the replacement number.

## Cost and licensing

The roadmap lists the change under Microsoft Copilot (Microsoft 365). The [License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options) page states that Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans, and lists the eligible prerequisite plans.

No licence, price or meter specific to this change is published. Microsoft has also not said whether Copilot Chat users without a Microsoft Copilot licence get the higher limit; the Microsoft 365 Copilot release notes do describe Copilot Chat in Outlook reasoning over the user's calendar and meetings without requiring a Microsoft 365 Copilot license, so the question is a real one.

The indirect cost is small: updating user guidance and answering questions about longer meeting lists.

## Scope

- **Users:** people using Microsoft Copilot (Microsoft 365), per the roadmap. Whether Copilot Chat users without a Microsoft Copilot licence are in scope is not stated.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists. US Government clouds are not listed on the roadmap item.
- **Platforms:** Android, Desktop, Developer, iOS, Linux, Mac, Teams and Surface Devices, and Web.
- **Release phase:** General Availability; status In development, target June CY2026.
- **Rollout and prerequisites:** not stated. The new limit itself is not yet published.

## Governance guidance

### Before rollout
- Identify which users hold a Microsoft Copilot licence (Microsoft 365 admin center > Billing > Licenses > product) so communication reaches the people who will see longer meeting lists. Group-based assignments appear as groups; view their members under Teams & groups > Active teams & groups.
- Find any adoption material or help-desk scripts that mention the 25-meeting limit and mark them for update.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for the new limit and the surfaces it applies to, and update user guidance with the number Microsoft publishes.
- Tell help-desk staff that longer meeting lists in Copilot responses are expected behaviour, not a fault.

### After rollout
- Review help-desk tickets about Copilot meeting answers for confusion over longer lists or meetings users did not expect to see.
- Treat a report of an unexpected meeting in a Copilot answer as a permissions question: Copilot surfaces only data the user can already view.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Switch or setting for the number of meeting results Copilot returns</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">Governs access to Microsoft Copilot as a whole, not this change alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that changes the number of meeting results Copilot returns, or that turns this change on or off, at the time of writing (December 2026). The Copilot settings page in the Microsoft 365 admin center and the Microsoft Graph copilotPolicySetting API list no such setting.

The licence row governs access to Microsoft Copilot as a whole, not this change on its own. Copilot works within each user's existing view permissions, so a longer list draws on the same access the user has today.

## Open questions

- What is the new maximum number of meeting results, and is it fixed or adjustable? Watch the Microsoft 365 Copilot release notes.
- Does the higher limit reach users automatically, and on which surfaces (Microsoft 365 Copilot app, Outlook, Teams)? Watch Message center.
- Do Copilot Chat users without a Microsoft Copilot licence get the higher limit where Copilot Chat reasons over their calendar?
- The June CY2026 target has passed with the item still In development: what is the revised target? Watch the roadmap item.

<!-- rationale
risk: Low. Copilot lists more of the meetings it can already find; Microsoft states Copilot only surfaces organisational data the user has at least view permissions to, so nothing newly reachable is described.
cost: Low. The change sits inside Microsoft Copilot, which needs the Microsoft Copilot licence (in Microsoft 365 E7 or an add-on); no separate licence or meter for it is published, so the cost is user communication.
impact: Medium. Copilot users with busy calendars notice longer meeting lists in responses; administrators have nothing to configure.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; rationale: impact / default: No administrator action is needed beyond telling Copilot users, and administrators have nothing to configure. | Found: Searched: Copilot additional meeting results automatic rollout surfaces ordering maximum limit; Copilot meeting result count admin setting copilotPolicySetting Microsoft Graph PowerShell. Read roadmap and Copilot settings, and searched release notes; no statement that no admin action is required fou | Fix: Replace 'No admin switch is documented; no admin action is needed beyond telling Copilot users.' in the summary with 'No feature-specific admin switch is documented, and Microsoft has not stated whether enabling the change requires administrator action.' Replace 'administrators have nothing to configure' in the impact rationale with 'no feature-specific control is documented'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / licensing: The cited license-options article lists eligible prerequisite plans. | Found: The following plans are eligible prerequisite licenses for Microsoft Copilot. [...] You can also purchase Microsoft 365 Copilot without a qualifying Microsoft 365 subscription. | Fix: The search excerpt supports the older list, but the directly fetched article now gives different purchasing guidance. Replace ', and lists the eligible prerequisite plans' with '. It also states that Microsoft 365 Copilot can be purchased without a qualifying Microsoft 365 subscription; available experiences depend on each user's Microsoft 365 apps and services license.' Keep https://learn.microsoft.com/copilot/plan/copilot-license-options as the citation. | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options
-->
