---
title: "Microsoft Copilot (Microsoft 365): find meetings by the categories users added in Outlook"
slug: "m365-copilot-meetings-search-using-categories-added-in-outlook"
roadmapId: 413720
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot users can find meetings using Outlook categories. The item is listed as launched; Microsoft documents no switch specific to this search. Microsoft 365 Copilot licence assignment governs Premium entitlement."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's licence comparison lists grounding in meetings and calendars through Microsoft Graph under the Microsoft 365 Copilot (Premium) licence; Basic tiers cannot use Microsoft Graph. Nothing specific to category search is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","outlook-categories","outlook"]
sources:
  - title: "Microsoft 365 Roadmap 413720"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=413720"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "docs"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Get and set categories"
    url: "https://learn.microsoft.com/office/dev/add-ins/outlook/categories"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which brings meeting and calendar grounding (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which brings meeting and calendar grounding (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-find-meetings-based-on-topics-and-keywords","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910"]
controls:
  - governs: "Tenant switch for finding meetings by Outlook category in Copilot"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this search at the time of writing (December 2026)."
  - governs: "Which users hold a Microsoft 365 Copilot licence, which brings meeting and calendar grounding"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License Administrator or User Administrator. Governs all Premium Copilot grounding, not this search alone."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-06T00:00:43"
changes:
  - date: "2026-12-05"
    note: "First briefing: meeting search by Outlook category, launched; no admin switch documented, gated by the Microsoft 365 Copilot licence."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 34 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the summary: it no longer calls licence assignment the only lever, since Integrated Apps can also block Copilot; added sources for Copilot Chat blocking and Outlook categories."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-10"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 36
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "b8f8419e2bcfeca6687d84f4ef1af425"
---

## What's changing

Copilot can find a user's meetings by the categories the user has added to them in Outlook. The roadmap item states that this "unblocks customers from searching for meetings specifying the categories they have added in Outlook": a user who tags meetings with Outlook colour categories can ask Copilot for meetings in a given category.

Microsoft Learn does not describe this feature at the time of writing (December 2026): neither the current nor the 2025 Microsoft 365 Copilot release notes list it. What is known about its behaviour is the roadmap's one-sentence description. Microsoft has not stated whether it is on for every licensed user on arrival, which Copilot surfaces accept category searches, or which calendars are searched.

The roadmap item is listed as **Launched**, with a target of November CY2025, for the Worldwide (Standard Multi-Tenant) cloud, in the General Availability and Targeted Release phases, on Android, Desktop, iOS, Mac and Web.

## Why it matters

For most tenants this is a small search refinement, not a governance event. Meeting search runs over calendar data, and Microsoft's licence comparison places grounding in meetings and calendars through Microsoft Graph with the Microsoft 365 Copilot (Premium) licence; Copilot Chat (Basic) users do not have access to Microsoft Graph. So the people who can use it are, in practice, the users you have already licensed for Copilot, and what they can find is bounded by the permission rule that governs all Copilot grounding.

Microsoft has not stated what happens on arrival, and no source says existing Copilot behaviour changes for users who do not search by category. The practical value depends on how consistently people use Outlook categories; where teams have agreed category names (projects, clients, meeting types), expect users to start relying on them as a retrieval key, which is worth a line in Copilot adoption material.

## Risk assessment

**Data exposure**
- Category search narrows meeting results; it does not widen what Copilot can reach. Microsoft states that Copilot only surfaces organisational data to which individual users have at least view permissions, so the existing mailbox and calendar permissions remain the boundary.
- Microsoft has not said whether shared or delegated calendars a user can open are included. If your organisation uses delegated calendars widely, treat that as unconfirmed (see Open questions).

**Security & identity**
- No change documented: Microsoft describes no new permission, identity or consent for this search.

**Autonomy & actions**
- No change: the roadmap describes a search. Nothing in the record says Copilot creates, edits or recategorises meetings as part of it.

**Change & support**
- Category names are chosen by each user, so results depend on how people tag meetings. Expect questions from users whose categories are inconsistent, or who try category search in a Copilot surface Microsoft has not said supports it.

## Cost and licensing

**Licence.** Microsoft's licence comparison ([Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview)) lists "grounding responses in organizational data (emails, files, meetings, calendars, teams, or organizational relationships)" under the Microsoft 365 Copilot (Premium) licence, and states that Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) users do not have access to Microsoft Graph. [What you need to use Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options) states that Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 plans.

**Meter.** Microsoft publishes no meter or separate charge for meeting search by category at the time of writing (December 2026).

**Indirect costs.** A short note in Copilot adoption material on using categories as a search key.

**Not yet published.** Microsoft has published nothing on licensing specific to this feature.

## Scope

- **Users:** users who can ground Copilot in their meetings and calendar through Microsoft Graph, which Microsoft lists under the Microsoft 365 Copilot (Premium) licence.
- **Roles:** assigning a Microsoft 365 Copilot licence needs at least the License Administrator or User Administrator role.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Android, Desktop, iOS, Mac and Web, per the roadmap item.
- **Rollout:** General Availability and Targeted Release phases; status Launched, target November CY2025.
- **Surfaces:** Not stated. The roadmap item does not name the Copilot surfaces (for example the Microsoft Copilot app or Outlook) where category search works.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center (Billing > Licenses), since meeting and calendar grounding comes with that licence.
- Agree whether your Copilot adoption guidance should recommend shared Outlook category names for meeting types, clients or projects.

### At rollout
- Add one example prompt for finding meetings by category to your Copilot adoption material, and say which Copilot apps you have tested it in.
- Brief the service desk that results depend on the categories each user has applied, not on a central list.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for documentation of this search, its supported surfaces and whether it covers shared or delegated calendars.
- Revisit this page if Microsoft publishes a setting for it in Copilot > Settings in the Microsoft 365 admin center.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant switch for finding meetings by Outlook category in Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this search at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which brings meeting and calendar grounding</strong><br><small>User</small><br><small class="controls__note">Needs at least License Administrator or User Administrator. Governs all Premium Copilot grounding, not this search alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting specific to meeting search by category at the time of writing (December 2026): it is not among the Copilot settings in the Microsoft 365 admin center, and it is not among the settings the Microsoft Graph copilotPolicySetting API supports. The control that decides who can use Microsoft Graph grounding in Copilot is the Microsoft 365 Copilot licence; removing it removes all Premium Copilot features for that user, not this search alone. Assigning licences needs at least the License Administrator or User Administrator role. What Copilot can return is bounded by existing mailbox and calendar permissions.

## Open questions

- Which Copilot surfaces support finding meetings by Outlook category: the Microsoft Copilot app, Copilot Chat in Outlook, Teams? Watch the Microsoft 365 Copilot release notes.
- Does category search cover only a user's own calendar, or also shared and delegated calendars the user can open?
- Can Copilot Chat (Basic) users find meetings by category when working with open content in Outlook, or is it limited to Microsoft 365 Copilot (Premium) users?
- Will Microsoft add a tenant setting or policy for meeting search in Copilot > Settings, or to the copilotPolicySetting API?

<!-- rationale
risk: Low. The search adds a filter to meeting data Copilot can already reach, and Microsoft states Copilot only surfaces organisational data a user has at least view permission to.
cost: Low. Microsoft publishes no separate charge for this search; meeting and calendar grounding comes with the Microsoft 365 Copilot (Premium) licence, so the known cost is telling users about it.
impact: Low. Only Copilot-licensed users who already sort meetings with Outlook categories notice, and only when they ask Copilot for meetings by category.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls; controls[1].governs and note; Why it matters / applicability: The Microsoft 365 Copilot licence is the control that decides who can use Microsoft Graph grounding, bringing meeting and calendar grounding without a Work IQ qualification. | Found: When Work IQ is off, Copilot responses aren't grounded in Microsoft Graph and Work IQ. Users can still receive responses, but those responses aren't enriched with work-specific context such as emails, files, meetings, calendars, teams, or organizational relationships. | Fix: Replace 'The control that decides who can use Microsoft Graph grounding in Copilot is the Microsoft 365 Copilot licence' with 'Microsoft 365 Copilot licence assignment governs Premium entitlement; grounding also depends on Work IQ being on.' Add to controls[1].note and the grounding explanation in Why it matters: 'Microsoft states that when Work IQ is off, Copilot responses are not grounded in Microsoft Graph or Work IQ, including meeting and calendar context.' Cite https://learn.microsoft.com/copilot/plan/copilot-overview. Keep the existing licence-assignment path and command; do not describe Work IQ as a category-search-specific switch. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: current release notes / absence: The current Microsoft 365 Copilot release notes do not list meeting-category search. | Found: Searched: categor|413720 in the fetched https://learn.microsoft.com/microsoft-365/copilot/release-notes. The 28 matches concern email actions, Glint topics or Employee Self-Service categories, not meeting-category search. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/release-notes to sources with the title 'Microsoft 365 Copilot release notes' to support the statement about the current release notes.
-->
