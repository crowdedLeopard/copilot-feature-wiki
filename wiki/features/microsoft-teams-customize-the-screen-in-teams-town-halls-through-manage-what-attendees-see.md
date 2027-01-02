---
title: "Microsoft Teams: town hall producers customise layouts, backgrounds and name tags in Manage what attendees see"
slug: "microsoft-teams-customize-the-screen-in-teams-town-halls-through-manage-what-attendees-see"
roadmapId: 503299
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "People who control production tools in Teams town halls can choose the stage layout, background and name tags attendees see. No admin switch is documented; check which organisers hold the licence the feature needs."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Roadmap: Teams Premium. The events licensing page lists Manage what attendees see in advanced event features (Office 365 E1, E3, E5; Microsoft 365 E3, E5, E7), which need the Microsoft Teams Events service plan enabled. Teams Premium bought before April 1, 2026 keeps its former features until it expires; Teams Premium bought after April 2026 doesn't directly provide them."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","teams-premium","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 503299"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503299"
    kind: "roadmap"
  - title: "Manage what attendees see in Microsoft Teams"
    url: "https://support.microsoft.com/office/manage-what-attendees-see-in-teams-meetings-19bfd690-8122-49f4-bc04-c2c5f69b4e16"
    kind: "docs"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "IT Admins- Manage and create custom meeting backgrounds for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds"
    kind: "learn"
  - title: "Whether organisation-uploaded custom backgrounds are available to Teams Premium users with the policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingbrandingpolicy"
    kind: "learn"
  - title: "Which users hold a Teams Premium licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Teams Premium licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-upload-custom-backgrounds-for-teams-events","microsoft-teams-expand-presenter-visibility-in-manage-what-attendees-see-for-teams-events","microsoft-teams-preloaded-video-for-teams-events-and-meetings","teams-premium","licensing"]
controls:
  - governs: "Admin switch for town hall screen customisation (layouts, backgrounds, name tags)"
    scope: "tenant"
    ui: null
    api: null
    note: "Plan for Teams events lists No control. for admins over Manage what attendees see in events optimised for large audiences."
  - governs: "Whether users can create town halls (events optimised for a large audience)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Blunt fallback: stops all town hall creation for users with the policy, not only screen customisation. The cmdlet reference marks the policy as preview."
  - governs: "Who can attend town halls created under a policy, and so who sees the customised stage"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default is Everyone."
  - governs: "Whether organisation-uploaded custom backgrounds are available to Teams Premium users with the policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Customization policies > policy > Meeting backgrounds > Use background images from my organization"
      docs: "https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingBrandingPolicy -Identity <policy name> -EnableMeetingBackgroundImages $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingbrandingpolicy"
    note: "Documented for presenters' video backgrounds; not stated to feed the town hall Customize screen background list. Images are uploaded only in the Teams admin center."
  - governs: "Which users hold a Teams Premium licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The roadmap names Teams Premium; Microsoft's events licensing page lists Manage what attendees see under advanced event features instead."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-16"
roadmapModified: "2025-10-21T23:15:01"
changes:
  - date: "2026-12-07"
    note: "New briefing: town hall screen layouts, backgrounds and name tags, with the licensing difference between the roadmap and Microsoft's April 2026 events licensing page."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the licensing text: Microsoft's events licensing page puts customization and production controls in Advanced event features; On with preview now described as checking presenter and shared-content arrangements."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the licensing: Teams Premium bought before April 1, 2026 keeps its event features until it expires, and newer Teams Premium does not provide them; action set to review; removed the On with preview checklist step."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Added that the Microsoft Teams Events service plan must be enabled to use advanced event features; removed the description of On with preview."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 73
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "55616ab06955da2bd989ec5661c9b5b2"
---

## What's changing

In Teams town halls, the people who control production tools can now customise the stage that attendees see. Microsoft's support article [Manage what attendees see in Microsoft Teams](https://support.microsoft.com/office/manage-what-attendees-see-in-teams-meetings-19bfd690-8122-49f4-bc04-c2c5f69b4e16) describes a **Customize screen** option in the event window: the producer chooses a layout, a background and name tag colour, each change applies as soon as it is selected, and Teams shows up to seven presenters at a time depending on the view. **Last updated by** shows who last changed the live screen.

The options the article lists are:

- **Speaker layouts**: Classic (the presenter's full camera view), Panelist (the presenter without their video background) and Dynamic (presenter videos arranged as presenters are added).
- **Content layouts**: Speaker focus, Content focus and Content only.
- **Backgrounds**: a Microsoft background, a background provided by your organisation, one the producer uploads, or none.
- **Name tags**: on or off, with a custom colour picked from a colour wheel.

The roadmap description also mentions theme colours. In a town hall, Manage what attendees see is **On** by default, and organisers can set it to **Off**, **On** or **On with preview**. The customisations are applied only when a producer selects them.

The roadmap item is **Rolling out** (General Availability), with a target of October CY2025, for Desktop in the Worldwide (Standard Multi-Tenant) cloud. It states that the feature is available to organisers with a Teams Premium licence.

## Why it matters

This is a production feature, not a policy change, but it lets a small group of producers decide what may be thousands of attendees see. An uploaded background appears behind presenters for everyone watching, and the events policy's default attendee setting is **Everyone**, so a town hall can be open to people outside the organisation. Microsoft's [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) lists **No control.** for admins over both Manage what attendees see and who has control of production tools, so governance runs through who can create town halls, who can attend them, which organisation backgrounds exist and who holds the licence.

If nobody acts, producers in town halls whose organiser holds the required licence see the Customize screen option and can use it. The licensing is the harder question: the roadmap says Teams Premium, while the events licensing page updated for April 2026 moved Manage what attendees see to advanced event features in enterprise suites. Expect organisers to ask why they do or do not see the option.

## Risk assessment

**Data exposure**
- A producer can upload their own background, which every attendee then sees. With **Who can attend events optimized for a large audience** at its default of **Everyone**, that audience can include people outside the organisation. Restrict attendance in the events policy where that matters. Microsoft has not stated where uploaded background images are stored.

**Security & identity**
- No change to who can act: the article says only people with control of production tools can customise the screen, and the organiser chooses those people. Plan for Teams events lists no admin control over that choice.

**Autonomy & actions**
- No change: each customisation is applied by a person when they select it.

**Change & support**
- Producers get new layout, background and name tag controls; brief them before high-profile events, since screen customisations apply automatically when selected.
- The support article says attendees joining from Firefox or Safari see only the standard Teams meeting experience for presenter view.
- The roadmap and Microsoft's events licensing page describe the entitlement differently, which is likely to produce help-desk questions about who sees the option.

## Cost and licensing

**Licence.** The roadmap item says the feature is available to organisers with a Teams Premium licence. The [Microsoft Teams Premium licensing](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams) page says Teams Premium is licensed on a per-user subscription basis, that users need both a Teams licence and a Teams Premium licence, and that from April 1, 2026 Teams Premium continues to offer branding and personalisation.

The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) lists **Manage what attendees see** among advanced event features, which come with licences including Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7, and says event features previously in Teams Premium moved to Teams Enterprise in April 2026. The roadmap names Teams Premium, while the current events licensing overview says Advanced event features licences provide the full Teams events feature set, including customization and production controls, and lists Manage what attendees see in that category. To use advanced event features, the Microsoft Teams Events service plan must be enabled. Teams Premium licences purchased before April 1, 2026 keep the previously included Teams Premium features until they expire; Teams Premium licences purchased after April 2026 don't directly provide these event capabilities.

**Organisation backgrounds.** The [custom meeting backgrounds](https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds) page says only Teams Premium licensed users assigned the policy can use the backgrounds an admin uploads.

**Indirect costs.** Expect producer briefing time and admin time to upload and assign organisation backgrounds.

## Scope

- **Who uses it**: organisers, co-organisers and presenters who have control of production tools in a town hall. The roadmap says the feature is for organisers with a Teams Premium licence; see Cost and licensing for the events licensing page's different wording.
- **Who sees it**: town hall attendees.
- **Prerequisite**: the organiser's events policy must allow **Events optimized for a large audience**, which is **On** by default.
- **Clouds**: Worldwide (Standard Multi-Tenant) on the roadmap item; GCC, GCC High and DoD are not listed.
- **Platforms**: Desktop on the roadmap item.
- **Rollout**: Rolling out, General Availability, target October CY2025.

## Governance guidance

### Before rollout
- List town hall organisers and check their advanced event features licences, including any unexpired legacy Teams Premium subscriptions purchased before April 1, 2026, in Microsoft 365 admin center (Billing > Licenses).
- Decide with the communications team whether to upload organisation backgrounds in a customization policy (Teams admin center > Meetings > Customization policies) and assign it to town hall producers.
- Check the events policy settings for who can create town halls and who can attend them (Teams admin center > Meetings > Events policies).

### At rollout
- Brief town hall producers on Customize screen, the layout options, name tags and **Last updated by**.
- Agree who approves an uploaded background for town halls open to people outside the organisation.

### After rollout
- Ask producers whether they see the Customize screen option, and compare the answers with their licences.
- Watch Message center and the Teams events licensing page.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin switch for town hall screen customisation (layouts, backgrounds, name tags)</strong><br><small>Tenant</small><br><small class="controls__note">Plan for Teams events lists No control. for admins over Manage what attendees see in events optimised for large audiences.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can create town halls (events optimised for a large audience)</strong><br><small>User</small><br><small class="controls__note">Blunt fallback: stops all town hall creation for users with the policy, not only screen customisation. The cmdlet reference marks the policy as preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend town halls created under a policy, and so who sees the customised stage</strong><br><small>User</small><br><small class="controls__note">Default is Everyone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisation-uploaded custom backgrounds are available to Teams Premium users with the policy</strong><br><small>User</small><br><small class="controls__note">Documented for presenters' video backgrounds; not stated to feed the town hall Customize screen background list. Images are uploaded only in the Teams admin center.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Customization policies › policy › Meeting backgrounds › Use background images from my organization <a href="https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingBrandingPolicy -Identity &lt;policy name&gt; -EnableMeetingBackgroundImages $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingbrandingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Teams Premium licence</strong><br><small>User</small><br><small class="controls__note">The roadmap names Teams Premium; Microsoft's events licensing page lists Manage what attendees see under advanced event features instead.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Plan for Teams events lists **No control.** for admins over Manage what attendees see and over who has control of production tools in events optimised for large audiences, so the first row has no path or command. The other rows govern the feature indirectly:

- **Events optimized for a large audience** stops town hall creation altogether for users with the policy; the page says that if it is set to Off after an event is scheduled, the organiser cannot run or start it. The Set-CsTeamsEventsPolicy reference says the policy is still in preview.
- Set-CsTeamsMeetingBrandingPolicy cannot upload images; the reference says to use the Teams admin center for that. The custom backgrounds page documents uploaded images for presenters' video feeds, and Microsoft has not stated whether the town hall background list draws on them.
- For admins to manage Teams Premium features, the tenant needs at least one user with an active Teams Premium licence.

## Open questions

- Does the "background provided by your organization" list in Customize screen come from the backgrounds uploaded in Teams admin center customization policies? Watch the custom meeting backgrounds page.
- Where are backgrounds that producers upload to a town hall stored, and for how long?
- Will Microsoft add an events policy setting to turn town hall screen customisation off? Watch the Set-CsTeamsEventsPolicy reference.
- Will the feature reach Mac, the web and the US Government clouds, which the roadmap item does not list?

<!-- rationale
risk: Low. The feature changes how the town hall stage looks and is used only by people the organiser gives production tools; the main exposure is an uploaded background image shown to every attendee.
cost: Medium. The roadmap ties the feature to a Teams Premium licence for organisers, a per-user add-on; Microsoft's events licensing page now lists Manage what attendees see under advanced event features in suites such as Microsoft 365 E3 and E5.
impact: Low. Town hall organisers, co-organisers and presenters with production tools see new options; attendees see a different stage only when a producer chooses a customisation.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout, licensing bullet / admin-path: Microsoft 365 admin center > Billing > Licenses is the checklist route for checking organizers' product license assignments. | Found: In the admin center, go to the Billing > Licenses page. ... Select a product. ... If a license is assigned directly to a user, the user appears individually in the list of assignments for that product. | Fix: Expand the checklist route to 'Microsoft 365 admin center > Billing > Licenses > product' to reach the product's license assignments, as documented at https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
- [supported, minor] Governance guidance: Before rollout, organization backgrounds bullet / admin-path: Teams admin center > Meetings > Customization policies is the checklist route for uploading organization backgrounds. | Found: Within your chosen policy, navigate to the Meeting Backgrounds section. ... When you toggle Use background images from my organization to On, an +Add button appears. | Fix: Expand the checklist route to 'Teams admin center > Meetings > Customization policies > policy > Meeting backgrounds > Use background images from my organization > +Add', as documented at https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds. | Source: https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds
- [supported, minor] Governance guidance: Before rollout, events policy bullet / admin-path: Teams admin center > Meetings > Events policies is the checklist route for checking creation and attendance settings. | Found: In the left navigation of the Teams admin center, go to Meetings > Events policies. ... Select an existing policy or create a new one. | Fix: Expand the checklist route to 'Teams admin center > Meetings > Events policies > policy', naming 'Events optimized for a large audience' and 'Who can attend events optimized for a large audience' as the settings to check, as documented at https://learn.microsoft.com/microsoftteams/set-up-events. | Source: https://learn.microsoft.com/microsoftteams/set-up-events
-->
