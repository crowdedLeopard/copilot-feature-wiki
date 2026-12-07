---
title: "Viva Pulse: share surveys by link, run them without an end date and collect named responses"
slug: "microsoft-viva-viva-pulse-new-pulse-customization-options"
roadmapId: 498639
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Pulse authors can send a survey by link instead of to a set audience, leave it open with no end date, and attribute answers to named respondents. Decide whether to allow named responses through a Viva feature access policy."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "August CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Sending a Pulse request with the full premium experience needs Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or the Viva Pulse Admin-led Trial; Microsoft Copilot licence holders also get full Viva Pulse functionality. No separate price for these options is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-pulse","viva-feature-access-management","privacy","survey-results-access","ediscovery"]
sources:
  - title: "Microsoft 365 Roadmap 498639"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498639"
    kind: "roadmap"
  - title: "Granular access controls for Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/granular-access-controls"
    kind: "learn"
  - title: "Set up the in-app Viva Pulse experience"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    kind: "learn"
  - title: "Viva Pulse licensing requirements"
    url: "https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements"
    kind: "learn"
  - title: "User roles in Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/roles-viva-pulse"
    kind: "learn"
  - title: "Measure Microsoft Copilot impact with Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/viva-integrations/measure-copilot-impact-in-your-organization"
    kind: "learn"
  - title: "Viva Pulse privacy and data protection"
    url: "https://learn.microsoft.com/viva/pulse/get-started/privacy-and-data-protection"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Use eDiscovery for Viva Pulse content"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/ediscovery-pulse"
    kind: "learn"
  - title: "Track Viva Pulse events in the Microsoft 365 audit log"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/track-pulse-events"
    kind: "learn"
  - title: "Whether survey senders may collect named responses (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Whether survey senders may collect named responses (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["viva-feature-access-management","microsoft-viva-copilot-dashboard-targeted-audience-surveys","microsoft-viva-viva-pulse-capture-targeted-copilot-sentiment-from-power-and-novice-users","m365-admin-center-new-feature-access-management-ui-in-admin-center"]
controls:
  - governs: "Whether survey senders may collect named responses"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId <FeatureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Can also target groups or users. Default on. The FeatureID for this setting is not printed on the granular access controls page; find it with Get-VivaModuleFeature."
  - governs: "Whether authors can share a survey by link instead of a predefined audience"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the Viva Pulse Manage tab nor the Viva feature access table lists a setting for link sharing at the time of writing."
  - governs: "Whether authors can send a survey with no end date"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the Viva Pulse Manage tab nor the Viva feature access table lists a setting for survey length at the time of writing."
  - governs: "Minimum number of recipients required to send a pulse"
    scope: "tenant"
    ui:
      surface: "Viva Pulse app"
      path: "Manage > Privacy > Minimum number of recipients and responses > Minimum recipients"
      docs: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    api: null
    note: "Viva Pulse admin role. Values 3 to 25. Microsoft has not said how it applies to a survey shared by link."
  - governs: "Minimum number of responses before authors can view feedback"
    scope: "tenant"
    ui:
      surface: "Viva Pulse app"
      path: "Manage > Privacy > Minimum number of responses required to see feedback"
      docs: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    api: null
    note: "Viva Pulse admin role. Values 1 to the current Minimum recipients value; applies to all pulses."
  - governs: "Organisational message shown to Pulse authors and responders"
    scope: "tenant"
    ui:
      surface: "Viva Pulse app"
      path: "Manage > Privacy > Customized organizational message"
      docs: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    api: null
    note: "Viva Pulse admin role. Shown when an author starts a request or a responder starts a response."
  - governs: "Deletion of past and current Pulse surveys and their responses"
    scope: "tenant"
    ui:
      surface: "Viva Pulse app"
      path: "Manage > Survey deletion > author > survey > Delete selected surveys"
      docs: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    api: null
    note: "Viva Pulse admin role. Hard deletion: no record of the survey or its responses remains."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-08-19T23:15:40"
changes:
  - date: "2026-12-07"
    note: "New briefing: link-shared, open-ended and named-response Viva Pulse surveys, with the named-responses access policy and the Pulse privacy thresholds."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 67 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 61
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "84641d0aa110d0c64fdb1eefecb0f609"
---

## What's changing

Viva Pulse survey authors get three new options when they start a survey. The roadmap item states that authors can send a survey without naming an audience first and gather feedback by sharing a link that people use to open and answer it; send a survey with no end date, for longer-term data collection with multiple responses from the same people over time; and collect identified responses, where each answer is attributed to the person who submitted it.

Microsoft Learn documents the named-responses part in most detail. The [granular access controls page](https://learn.microsoft.com/viva/pulse/setup-admin-access/granular-access-controls) describes a setting that decides whether a survey sender has the option to collect named responses, rather than responses always being non-identified. Where it is enabled, senders can change the survey's default (answers not attributed) so that the responder's name is shown with the response, and recipients can see when their name will be shown. The page lists this among Pulse features that are on by default for the tenant, so authors have the option unless an admin policy removes it, and each author chooses whether to use it. The Copilot impact page refers to the other two options only in passing: turning on a shareable link (dynamic audience) removes a pre-built audience from a survey. Beyond that, what follows about link sharing and surveys with no end date is the roadmap's description.

The roadmap lists the item as Rolling out, General Availability, with a target of August CY2025, for Worldwide (Standard Multi-Tenant) on Teams and Surface Devices and the Web. No Message center post was supplied for this item.

## Why it matters

Viva Pulse has been built around confidential, thresholded team feedback, and its privacy page still tells readers that authors won't see employee names unless employees put them in a write-in answer. Named responses change that for any survey where the author turns them on, so employees, HR and works councils need to know the option exists and that the name is shown to the author. Link sharing changes who the audience is: the minimum-recipients rule is applied to the people an author adds, and Microsoft has not said how it applies when there is no predefined list. Surveys with no end date keep collecting answers, and Pulse requests and responses are held in the author's Exchange mailbox for eDiscovery.

If nobody acts, the options are there for authors to use as they choose, and named responses remain available under the tenant default. The one switch an administrator has today is the named-responses policy.

## Risk assessment

**Data exposure**
- Named responses show the responder's name with their answers on the author's report. A Viva feature access policy can withdraw the option for the tenant, groups or users (row 1).
- A survey shared by link has no predefined audience. Microsoft has not said whether the link can be opened by anyone outside the tenant; the roles page says Pulse requests can be received by users in the organisation's Microsoft Entra tenant.

**Security & identity**
- Whether link respondents must sign in, and so whether named responses can be collected from a link survey, is not documented. No admin control for link sharing is documented (row 2).

**Autonomy & actions**
- No change: the options do nothing until an author chooses them, and nothing acts without a person.

**Change & support**
- Employees used to non-identified Pulse surveys may answer differently, or complain, when a survey names them. The customised organisational message (row 6) can state the organisation's rules to both authors and responders.
- Open-ended surveys keep accumulating responses. Microsoft documents no admin control over survey length (row 3); a Viva Pulse admin can delete any past or current survey (row 7).

## Cost and licensing

The new options are part of Viva Pulse survey authoring. The [Viva Pulse licensing page](https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements) says that to send a Pulse request with the full premium experience a user needs a licence to Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or the Viva Pulse Admin-led Trial. The [granular access controls page](https://learn.microsoft.com/viva/pulse/setup-admin-access/granular-access-controls) adds that users with a Microsoft Copilot licence have access to the full functionality of Viva Pulse.

No meter applies to these options, and Microsoft publishes no separate price for them. The indirect cost is admin time: deciding the named-responses policy, setting the organisational message and briefing authors.

## Scope

- **Who gets it:** Viva Pulse feedback authors with a qualifying licence. Recipients, per the roles page, are users in the organisation's Microsoft Entra tenant; who can answer through a link is not documented.
- **Who configures it:** the named-responses policy is a Viva feature access policy. The cmdlet reference requires the Global Administrators role or the role assigned at the feature level, and the feature table lists Viva Pulse admin for the Pulse features it names. The in-app Manage tab settings need the Viva Pulse admin role.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platforms:** Teams and Surface Devices, and the Web.
- **Rollout:** Rolling out, target August CY2025.
- **Exception:** surveys sent to a pre-built audience from the Copilot Dashboard cannot record named responses, and turning on a shareable link removes the pre-built audience.

## Governance guidance

### Before rollout
- Decide with HR and privacy owners whether survey senders may collect named responses, and for whom.
- Create a Viva feature access policy that turns named responses off for the tenant or for chosen groups, in the Microsoft 365 admin center or with Add-VivaModuleFeaturePolicy, after finding the feature's ID with Get-VivaModuleFeature -ModuleId VivaPulse.
- Check the Minimum recipients and Minimum number of responses required to see feedback values on the Viva Pulse Manage > Privacy tab, since these remain the anonymity safeguard for surveys that are not named.

### At rollout
- Set the Customized organizational message on the Manage > Privacy tab to tell authors and responders when named responses and link sharing are acceptable.
- Confirm the named-responses policy has reached users with Get-VivaModuleFeatureEnablement, allowing up to 24 hours for policy changes.
- Tell authors that a survey with named responses shows each responder's name on the report.

### After rollout
- Delete surveys that should no longer collect answers from the Manage > Survey deletion tab, noting that deletion removes the survey and its responses permanently.
- Watch Message center and the granular access controls page for admin controls over link sharing and surveys with no end date.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether survey senders may collect named responses</strong><br><small>Tenant</small><br><small class="controls__note">Can also target groups or users. Default on. The FeatureID for this setting is not printed on the granular access controls page; find it with Get-VivaModuleFeature.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId &lt;FeatureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether authors can share a survey by link instead of a predefined audience</strong><br><small>Tenant</small><br><small class="controls__note">Neither the Viva Pulse Manage tab nor the Viva feature access table lists a setting for link sharing at the time of writing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether authors can send a survey with no end date</strong><br><small>Tenant</small><br><small class="controls__note">Neither the Viva Pulse Manage tab nor the Viva feature access table lists a setting for survey length at the time of writing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Minimum number of recipients required to send a pulse</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin role. Values 3 to 25. Microsoft has not said how it applies to a survey shared by link.</small></td><td data-label="Admin UI"><strong>Viva Pulse app</strong><br>Manage › Privacy › Minimum number of recipients and responses › Minimum recipients <a href="https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Minimum number of responses before authors can view feedback</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin role. Values 1 to the current Minimum recipients value; applies to all pulses.</small></td><td data-label="Admin UI"><strong>Viva Pulse app</strong><br>Manage › Privacy › Minimum number of responses required to see feedback <a href="https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Organisational message shown to Pulse authors and responders</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin role. Shown when an author starts a request or a responder starts a response.</small></td><td data-label="Admin UI"><strong>Viva Pulse app</strong><br>Manage › Privacy › Customized organizational message <a href="https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Deletion of past and current Pulse surveys and their responses</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin role. Hard deletion: no record of the survey or its responses remains.</small></td><td data-label="Admin UI"><strong>Viva Pulse app</strong><br>Manage › Survey deletion › author › survey › Delete selected surveys <a href="https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The granular access controls page describes the named-responses setting but gives no FeatureID for it at the time of writing (December 2026), and the Viva feature access management feature table does not list it. List the Viva Pulse features with Get-VivaModuleFeature -ModuleId VivaPulse to find its ID before scripting the policy.
- Viva feature access policies resolve to the most restrictive policy for each user, and changes take effect within 24 hours.
- The Manage tab settings (rows 4 to 7) are set in the Viva Pulse app by a Viva Pulse admin; Microsoft Learn documents no PowerShell or Graph equivalent for them at the time of writing.
- The Viva Pulse audit events include User created a Pulse survey, User submitted response to a pulse survey and User extended their pulse survey deadline; searching them needs the Audit Logs role in Exchange Online.

## Open questions

- Who can open a Viva Pulse survey link: only signed-in users in the tenant, or anyone with the link? Watch the Viva Pulse Learn pages.
- Does the Minimum recipients threshold apply to a link-shared survey with no predefined audience, and if not, what protects respondents in small groups?
- For a survey with no end date, when can the author see results, and is the minimum-responses threshold applied to each set of answers over time?
- What is the FeatureID for the named-responses setting, and does it appear in the app and feature list in the Microsoft 365 admin center?
- Will Microsoft add admin controls for link sharing and open-ended surveys? Watch Message center.

<!-- rationale
risk: Medium. Named responses attach people's names to their survey answers and are available to authors by default; a Viva feature access policy can withdraw the option, but Microsoft documents no admin control for link sharing or open-ended surveys.
cost: Low. The options sit inside Viva Pulse, which already needs Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or a Microsoft Copilot licence; the cost is admin time on policy and guidance.
impact: Medium. Survey authors such as managers and team leads get the new options, and the people they survey notice when answers are named or a survey stays open.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Cost and licensing / cost: No meter applies to these options. | Found: Searched: Viva Pulse survey customization named responses pricing meter pay as you go separate charge; "Viva Pulse" "meter" "pricing". Read licensing-requirements, granular-access-controls and Microsoft Viva pricing; none states that no meter applies. | Fix: Replace 'No meter applies to these options' with 'Microsoft documents no separate meter for these options at the time of writing (December 2026)'. Keep the separately supported statement that no separate price is published.
- [unsupported, major] Why it matters / behaviour: Pulse requests and responses are held in the author's Exchange mailbox for eDiscovery. | Found: Searched: "Viva Pulse" "stored" "Exchange". Read ediscovery-pulse and data-residency-for-viva-pulse excerpts. The eDiscovery page states discoverability using mailbox locations, not that all requests and responses are stored in that mailbox. | Fix: Replace the clause with 'Pulse requests and responses are discoverable through the author's Exchange mailbox locations in Microsoft Purview', citing https://learn.microsoft.com/viva/pulse/setup-admin-access/ediscovery-pulse.
- [contradicted, blocker] Governance controls notes / behaviour: Viva feature access policies resolve to the most restrictive policy for each user, without distinguishing policy scope. | Found: The most restrictive Policy Scope Level takes precedence first. Then within a single Policy Scope Level, the most restrictive Enablement Policy takes precedence. | Fix: Replace the sentence with 'User and group policies take precedence over tenant policies; within the user/group scope, the most restrictive policy applies. If no user or group policy is assigned, the tenant policy applies, or the feature default if none is set.' | Source: https://learn.microsoft.com/viva/feature-access-management
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts without a person. | Found: Searched: "Viva Pulse" "survey" "automatic" "named responses". Read granular controls, Copilot impact and the authoring support page. They document author choices and scheduled surveys, not the blanket assertion that nothing acts without a person. | Fix: Remove 'and nothing acts without a person'. Keep the narrower, supported statement that authors choose the new survey options.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; Scope: Who gets it; rationale: cost / licensing: Full-premium Pulse authoring requires Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or the Viva Pulse Admin-led Trial. | Found: To send a Pulse request with full premium experience, you must have a license to one of the following: ... Viva Suite ... Viva Workplace Analytics and Employee Feedback ... Viva Glint ... Viva Pulse Admin-led Trial | Fix: Keep the Learn licensing list. Add: 'Microsoft's authoring support page additionally requires a Microsoft Forms licence; the Viva pricing FAQ names a Viva suite licence for creating or editing surveys, unlike Learn's wider list.' Cite https://support.microsoft.com/topic/create-a-pulse-to-get-feedback-from-your-team-817d3eba-3ce7-4079-80cc-ae8ae96fa61e and https://www.microsoft.com/microsoft-viva/pricing. | Source: https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements
- [supported, minor] Scope: Exception / behaviour: Surveys using pre-built audiences from the Copilot Dashboard cannot record named responses. | Found: Pre-built audience groups are available in Public Preview. ... Record named responses is turned off and can't be enabled | Fix: Change the exception to 'For pre-built audience groups from the Copilot Dashboard, which Microsoft documents as Public Preview, named responses cannot be enabled.' Keep the link-removes-audience statement separate. | Source: https://learn.microsoft.com/viva/pulse/viva-integrations/measure-copilot-impact-in-your-organization
- [contradicted, minor] front matter: action / consistency: The act-now rating fits an optional author-chosen capability whose default is user-opt-in. | Found: action: "act-now"; defaultState: "user-opt-in"; 'the options do nothing until an author chooses them'. The standard assigns review to an optional capability that changes nothing until an admin or maker chooses it. | Fix: Set action to 'review': the documented named-response option and the roadmap's author choices do not automatically change existing surveys, and no supplied Message Center deadline requires act-now.
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: Every control the governance checklist tells readers to check has a corresponding controls-table row. | Found: 'Confirm the named-responses policy has reached users with Get-VivaModuleFeatureEnablement'; the table has seven configuration rows, but none for effective feature-enablement inspection. | Fix: Remove the checklist instruction to check enablement with Get-VivaModuleFeatureEnablement; retain the separately supported warning to allow up to 24 hours for policy changes. Do not add a new control row as part of this correction.
-->
