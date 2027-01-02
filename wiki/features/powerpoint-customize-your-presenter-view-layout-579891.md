---
title: "PowerPoint desktop: customise the Presenter view layout"
slug: "powerpoint-customize-your-presenter-view-layout-579891"
roadmapId: 579891
topic: "modern-work"
products: ["PowerPoint"]
summary: "PowerPoint desktop presenters will be able to move and resize speaker notes, set their text size and arrange slides and notes. The existing layout stays the default. No admin setting is documented, so the work is communication."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Current Channel release notes cover new features for Microsoft 365 Apps for enterprise and Microsoft 365 Apps for business; Office LTSC 2024 doesn't receive feature updates after launch. To use Microsoft 365 Apps, users need the appropriate licence. No licence, price or meter specific to this feature is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["powerpoint","microsoft-365-apps","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 579891"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579891"
    kind: "roadmap"
  - title: "Release notes for Current Channel"
    url: "https://learn.microsoft.com/officeupdates/current-channel"
    kind: "learn"
  - title: "Overview of update channels for Microsoft 365 Apps"
    url: "https://learn.microsoft.com/microsoft-365-apps/updates/overview-update-channels"
    kind: "learn"
  - title: "Change the Microsoft 365 Apps update channel for devices in your organization"
    url: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    kind: "learn"
  - title: "Overview of Office LTSC 2024"
    url: "https://learn.microsoft.com/office/ltsc/2024/overview"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Group Policy Management Console"
    url: "https://learn.microsoft.com/windows-server/identity/ad-ds/manage/group-policy/group-policy-management-console"
    kind: "learn"
  - title: "Overview of licensing and activation in Microsoft 365 Apps"
    url: "https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps"
    kind: "learn"
videos: []
related: ["powerpoint-customize-your-presenter-view-layout","powerpoint-present-with-ease-using-a-modernized-presenter-view-577178"]
controls:
  - governs: "Switch for Presenter view layout customisation in PowerPoint desktop"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting, policy or API is documented at the time of writing (December 2026)."
  - governs: "Which Microsoft 365 Apps update channel a device uses, and so when new PowerPoint features arrive"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Computer Configuration > Policies > Administrative Templates > Microsoft Office 2016 (Machine) > Updates > Update Channel"
      docs: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    api:
      kind: "other"
      call: "setup.exe /configure yourconfigfile.xml"
      docs: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    note: "Computer-scoped Group Policy Object. The Office Deployment Tool configuration file sets the channel in the Updates element, for example Channel=\"Current\". Decides timing only, not whether the feature can be used."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "New briefing: desktop Presenter view layout controls; no admin setting, licence or default beyond the roadmap is documented, and update channels decide timing."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the update channel row's admin surface to Group Policy Management Editor, and added the Microsoft 365 Apps licence requirement to the licensing notes."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 52
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "86fb6f9fa9e71704a82699a4f68bf8dd"
---

## What's changing

PowerPoint on the desktop is getting controls that let a presenter reposition and resize the speaker notes in Presenter view, set the notes to a specific text size, and arrange slides and notes into a layout of their choice. This is the roadmap item's description.

The roadmap item states that the existing layout remains the default unless the user changes it. Microsoft Learn has no page that describes this feature yet, so what this page says about its behaviour is the roadmap's description. The Current Channel release notes for Microsoft 365 Apps, up to Version 2611 (November 23), list no Presenter view layout change at the time of writing (December 2026).

The roadmap record lists the item as In development, targeted for January CY2027, in the Worldwide (Standard Multi-Tenant) cloud, on the Desktop platform, at General Availability. The target is Microsoft's plan, not a confirmed release date. Microsoft lists the same feature for PowerPoint for Mac under a separate roadmap item, 579892, covered in [its own briefing](/features/powerpoint-customize-your-presenter-view-layout/).

## Why it matters

This is a presenter-side change to how notes and slides are arranged on the presenter's own screen. Because the roadmap says the current layout stays the default, a presenter who does nothing keeps the layout they have today, and the people who notice are those who choose to customise it.

For a service owner the effect is on support and training rather than on data or spend. When the feature reaches a given device depends on that device's Microsoft 365 Apps update channel, so presenters on Current Channel may see it months before colleagues on Monthly Enterprise Channel, and help desk staff should expect presenters to describe layouts that differ from each other's.

## Risk assessment

**Data exposure**
- No change is described: the roadmap item covers where notes and slides sit on the presenter's screen and names no new data access.

**Security & identity**
- No change is described: the roadmap item mentions no new permission, sign-in or sharing behaviour.

**Autonomy & actions**
- No change is described: the controls are for the presenter to use, and nothing in the roadmap item says the app acts on its own.

**Change & support**
- Presenters can move the notes and change their size, so screenshots in internal training on Presenter view may stop matching what a presenter sees. Expect questions only from those who customise, since the existing layout stays the default.
- Microsoft says a feature in Current Channel might not be available in Monthly Enterprise Channel for several months while it is still rolling out, so teams on different channels can see different Presenter view options for a while.

## Cost and licensing

Microsoft's Current Channel release notes describe new features for Microsoft 365 Apps for enterprise, Microsoft 365 Apps for business and the subscription desktop apps for Project and Visio. The Office LTSC 2024 overview says that, unlike Microsoft 365 Apps, Office LTSC 2024 doesn't receive feature updates after launch. The roadmap item names no add-on licence.

No licence, price or meter specific to this feature is published at the time of writing (December 2026). The indirect cost is admin time to brief presenters and update training material.

## Scope

The roadmap item lists the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud, at General Availability. It lists no other cloud. The Mac version is a separate roadmap item (579892).

Because Office LTSC 2024 doesn't receive feature updates after launch, expect the capability on Microsoft 365 Apps rather than on volume-licensed Office LTSC installations. Microsoft says it often rolls out features to Current Channel over a period of time, so users on the same version may not see it on the same day. Microsoft has not published the minimum version of PowerPoint that includes it.

## Governance guidance

### Before rollout
- Identify which teams present with Presenter view and speaker notes, such as trainers and executive briefing staff.
- Check which update channel their devices use (Group Policy Update Channel setting), since that decides when the feature reaches them.
- Add roadmap item 579891 to your release-readiness list with its January CY2027 target.

### At rollout
- Watch the Current Channel release notes for the version that lists the Presenter view layout controls.
- Tell presenters that the existing layout remains the default and that the new controls are theirs to use.
- Update internal training screenshots of Presenter view once a build with the feature reaches your users.

### After rollout
- Record the version in which the feature first appears on each update channel you run.
- Collect presenter questions and note whether a custom layout carries across their devices.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Switch for Presenter view layout customisation in PowerPoint desktop</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting, policy or API is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft 365 Apps update channel a device uses, and so when new PowerPoint features arrive</strong><br><small class="controls__note">Computer-scoped Group Policy Object. The Office Deployment Tool configuration file sets the channel in the Updates element, for example Channel=&quot;Current&quot;. Decides timing only, not whether the feature can be used.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Computer Configuration › Policies › Administrative Templates › Microsoft Office 2016 (Machine) › Updates › Update Channel <a href="https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>setup.exe /configure yourconfigfile.xml</code> <a href="https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or policy that turns this feature on or off, so the table records that gap. The Cloud Policy service overview, which says new user-based Office policy settings are added to Cloud Policy automatically, and the Microsoft 365 Apps release notes describe no Presenter view setting at the time of writing (December 2026).

The update channel row decides when an updated build is installed on a device, not whether presenters can use the feature once it is there. Microsoft's change-update-channel page also documents Cloud Update, Microsoft Intune, Windows Autopatch, Configuration Manager and the Microsoft 365 admin center as ways to set the channel, and gives the precedence between them.

## Open questions

- Which Microsoft 365 Apps version first includes the Presenter view layout controls, and when does it reach Monthly Enterprise Channel? Watch the Current Channel and Monthly Enterprise Channel release notes.
- Is a presenter's custom layout stored per device, per presentation or with the user's account? Microsoft has not said.
- Will an administrative template or Cloud Policy setting be offered to set or restrict the layout? None is documented yet; watch the Cloud Policy settings list and Message center.
- Does the January CY2027 target hold? The item is In development; watch the roadmap item for changes.

<!-- rationale
risk: Low. The roadmap describes layout controls for the presenter only and says the existing layout remains the default unless the user changes it; it names no new data access or automated action.
cost: Low. No separate licence, price or meter is published for this feature; the only cost the sources show is admin time to brief presenters. New features reach Microsoft 365 Apps through its update channels.
impact: Low. Only desktop presenters who choose to customise Presenter view notice it, because the roadmap says the existing layout stays the default.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / absence: Current Channel release notes checked up to Version 2611 (November 23) list no Presenter view layout change. | Found: Searched: Presenter|presenter and Version 261[12] in the fetched Current Channel release notes. No new layout controls appear; the latest entry is Version 2612: December 24, Build 20729.20116. | Fix: Replace the release-note sentence with: 'The Current Channel release notes for Microsoft 365 Apps, checked through Version 2612 (December 24, 2026), list no Presenter view layout change at the time of writing (December 2026).' Source: https://learn.microsoft.com/officeupdates/current-channel.
- [supported, minor] Why it matters; Risk assessment; rationale: risk / behaviour: Presenter view provides presenter-side control of notes and the presentation. | Found: Only Microsoft PowerPoint desktop app allows a presenter a behind-the-scene control of the presentation flow, notes, annotations, and zooming tools. | Fix: Add https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/powerpoint-online to sources for the Presenter view background in Why it matters. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/powerpoint-online
-->
