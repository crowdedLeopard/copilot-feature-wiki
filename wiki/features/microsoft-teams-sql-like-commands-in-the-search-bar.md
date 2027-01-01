---
title: "Microsoft Teams: filter search results with from:, with: and in: commands in the search bar"
slug: "microsoft-teams-sql-like-commands-in-the-search-bar"
roadmapId: 496590
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop and Mac users can narrow searches with commands such as from:username, with:username and in:channel. Microsoft documents no admin switch for it; tell users and the help desk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "No licence specific to search filters is published. The Teams service description says all supported subscription plans are eligible for access to the Teams desktop clients, where the filters appear."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["teams","teams-search","user-experience","macos","targeted-release"]
sources:
  - title: "Microsoft 365 Roadmap 496590"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496590"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams"
    url: "https://learn.microsoft.com/officeupdates/teams-admin#august-28-2025"
    kind: "learn"
  - title: "Limit who users can see when searching the directory in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-scoped-directory-search"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsClientConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["microsoft-teams-search-in-quick-sharing-experience","microsoft-teams-ask-copilot-from-search-on-mobile","information-barriers","targeted-release"]
controls:
  - governs: "Whether users can use search filter commands in Teams, for the tenant or per user"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no switch for this feature on either surface at the time of writing (December 2026)."
  - governs: "Whether Teams directory search is scoped by Exchange address book policies"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams settings > Search by name > Scope directory search using an Exchange address book policy"
      docs: "https://learn.microsoft.com/microsoftteams/teams-scoped-directory-search"
    api:
      kind: "powershell"
      call: "Set-CsTeamsClientConfiguration -Identity Global -AllowScopedPeopleSearchandAccess $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    note: "Existing control over people search, not over the filter commands. Microsoft does not say whether names in from: or with: filters are resolved through it."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-08-11T23:00:11"
changes:
  - date: "2026-12-12"
    note: "New briefing: search filter commands in the Teams desktop and Mac search bar, with the existing directory search scoping control."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 34 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: Microsoft Learn release notes of 28 August 2025 now cited, documenting from:, with:, in: and is:; removed the claims that Learn did not describe the feature or its command list."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 56 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 56 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "a8d0eafd46c55fdb388fa1d028242434"
---

## What's changing

The search bar in Microsoft Teams accepts short commands that filter results. The roadmap item gives three examples, `from:username`, `with:username` and `in:channel`, and says users can use them to filter messages, files or conversations.

Microsoft Learn release notes dated 28 August 2025 describe the query language as available, while the roadmap record still lists Rolling out. The Learn release notes document `from:`, `with:`, `in:` and `is:`; `is:` recalls a specific content type (message, file, group chat or channel). The record does not say how a command interacts with the existing search filters in Teams.

The roadmap item lists the change as **Rolling out**, with a target of August CY2025, for General Availability and Targeted Release, on the Desktop and Mac platforms, in the Worldwide (Standard Multi-Tenant) cloud. The record was last modified on 11 August 2025.

## Why it matters

For most tenants this is a convenience for people who search Teams often, and a small support topic. The roadmap describes it as something a user types, and Microsoft documents no admin switch for it, so each user decides whether to use it. Expect some help desk questions as users discover the commands.

The point to check is people lookup. `from:` and `with:` take a person's name. Tenants that hide groups of people from each other in Teams search, through Exchange address book policies or information barriers, should confirm that the commands respect that separation before relying on it.

## Risk assessment

**Data exposure**
- No new data source is described: the roadmap presents the commands as filters on Teams search results for messages, files and conversations.

**Security & identity**
- `from:` and `with:` take a person's name. Microsoft says address book policies and information barriers V1 are respected in all people search entry points in the Teams client, but does not say whether a name in a filter command is resolved through people search. Test this where you rely on those policies (row 2).

**Autonomy & actions**
- No change: the commands filter search results and take no action.

**Change & support**
- Microsoft documents no setting to turn the commands off, so support relies on user guidance rather than configuration (row 1).

## Cost and licensing

- **Licence:** Microsoft publishes no licence specific to search filters. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and that all supported subscription plans are eligible for access to the Teams web client, desktop clients and mobile apps. The roadmap places the filters in the search bar on Desktop and Mac.
- **Meter:** no meter is documented for this feature at the time of writing (December 2026).
- **Indirect costs:** time to update user guidance on Teams search and brief the help desk.

## Scope

- **Users:** Teams users on the Desktop and Mac platforms, as the roadmap record lists them. The record does not list web or mobile.
- **Rollout:** the record lists General Availability and Targeted Release; see [/concepts/targeted-release/](/concepts/targeted-release/).
- **Clouds:** Worldwide (Standard Multi-Tenant). GCC, GCC High and DoD are not listed on the roadmap item.
- **Configuration:** Microsoft documents no admin setting or prerequisite for the commands at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Brief the help desk that the Teams desktop and Mac search bar accepts commands such as `from:`, `with:` and `in:`, so they recognise filtered searches when users report missing results.
- Check whether **Scope directory search using an Exchange address book policy** is on in the Teams admin center if your organisation separates groups of users with address book policies (row 2).

### At rollout
- Confirm with a Targeted Release account that the commands work in the Teams desktop or Mac client before announcing them.
- Add the roadmap's three examples (`from:username`, `with:username`, `in:channel`) to your user guidance for Teams search.

### After rollout
- Test with two accounts separated by an address book policy whether one can name the other in a `from:` or `with:` filter, and raise a support case if the separation does not hold.
- Watch Message center for any change to this item's platforms or status, which the record still shows as Rolling out.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use search filter commands in Teams, for the tenant or per user</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no switch for this feature on either surface at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Teams directory search is scoped by Exchange address book policies</strong><br><small>Tenant</small><br><small class="controls__note">Existing control over people search, not over the filter commands. Microsoft does not say whether names in from: or with: filters are resolved through it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams settings › Search by name › Scope directory search using an Exchange address book policy <a href="https://learn.microsoft.com/microsoftteams/teams-scoped-directory-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsClientConfiguration -Identity Global -AllowScopedPeopleSearchandAccess $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The Teams settings and policies reference, which also covers PowerShell-only policies, documents no tenant or per-user switch for the search commands at the time of writing (December 2026), and `Set-CsTeamsClientConfiguration` has no parameter for them.
- Row 2 is an existing control over directory search, not a control over the commands. Microsoft says address book policies and information barriers V1 are respected in all people search entry points in the Teams client when configured, without this setting being on. Turning the setting on also hides the **Search teams** box and public teams listing in **Join or create a team**, and disables joining a team by typing `/join`. `-Identity` accepts only Global, so the PowerShell setting is tenant-wide. See [/concepts/information-barriers/](/concepts/information-barriers/) for the other option Microsoft names.

## Open questions

- Are any commands supported beyond the four documented in the Learn release notes?
- Are names in `from:` and `with:` resolved through Teams people search, so that address book policies and information barriers apply to them?
- Will the commands reach Teams on the web and mobile, which the roadmap record does not list?
- Has the rollout finished? The record still shows Rolling out against an August CY2025 target; watch the roadmap item and Message center.

<!-- rationale
risk: Low. The roadmap describes commands that narrow search results; nothing in the record says they let a user search content beyond what Teams search already covers.
cost: Low. No licence or meter specific to search filters is published; the filters sit in the Teams desktop client, and the only cost the sources show is time to brief users and the help desk.
impact: Low. Only users who type a filter command see different results; the roadmap describes an addition to the search bar, not a change to ordinary searches.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The commands take no action. | Found: Searched: 'Teams rich query language search commands ordinary search filters interaction actions'; '"Teams" "rich query language" "actions" "filters"'. Read roadmap and August 28 release notes. They describe filtering, not an assurance of no actions; extension results are unrelated. | Fix: Replace 'No change: the commands filter search results and take no action.' with 'The roadmap describes commands that filter search results.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Only users who type a filter command see different results, with no change to ordinary searches. | Found: Searched: 'Teams rich query language search commands ordinary search filters interaction actions'; '"Teams" "rich query language" "actions" "filters"'. Read roadmap and August 28 release notes. Neither guarantees unchanged ordinary search results or limits all effects to command users. | Fix: Replace the impact rationale with 'Low. The roadmap describes user-entered filter commands in the search bar.'
-->
