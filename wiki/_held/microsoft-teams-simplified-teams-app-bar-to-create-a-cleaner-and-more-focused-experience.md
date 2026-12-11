---
title: "Microsoft Teams: simplified app bar in Teams desktop, with a View more apps list and an option to hide the bar"
slug: "microsoft-teams-simplified-teams-app-bar-to-create-a-cleaner-and-more-focused-experience"
roadmapId: 557169
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams desktop app bar has a cleaner View more apps list, a shorter overflow menu and a user option to hide the bar. No admin action is needed; brief the helpdesk and check which apps setup policies pin."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of the Teams desktop client. The Teams service description says all supported subscription plans are eligible for access to the Teams desktop clients; it publishes no separate licence or add-on for this change."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","app-management","app-setup-policies","user-experience","adoption"]
sources:
  - title: "Microsoft 365 Roadmap 557169"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557169"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Use setup policies to manage, install and pin agents and apps for users"
    url: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    kind: "learn"
  - title: "Set-CsTeamsAppSetupPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-app-deployment-in-teams-admin-center","microsoft-teams-unified-agent-and-app-installation-management-across-m365-and-teams-admin"]
controls:
  - governs: "Which apps are pinned to the Teams app bar, and in what order"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > policy > Edit > Pinned apps > Add apps"
      docs: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppSetupPolicy -Identity <policy name> -PinnedAppBarApps <PinnedApp[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    note: "Teams Administrator or higher. Applies through the Global policy or custom policies assigned to users and groups. The cmdlet reference says to make policy changes in the admin center instead."
  - governs: "Whether users can pin, unpin and reorder their own apps on the app bar"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > policy > Edit > User pinning"
      docs: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppSetupPolicy -Identity <policy name> -AllowUserPinning $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    note: "Turning it off removes users' existing pins and leaves only admin-pinned apps. The cmdlet reference says to make policy changes in the admin center instead."
  - governs: "Whether users can hide the Teams desktop app bar"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap describes showing or hiding the app bar as each user's choice."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-12-11"
    note: "New briefing: simplified Teams desktop app bar, with the setup policy controls over pinned apps and the missing admin setting for hiding the bar."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 40 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 36
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "2835f74a2188419c58cbb5f2e063fea8"
---

## What's changing

Microsoft has redesigned the app bar in the Teams desktop client, the vertical bar of apps on the left of the window. The roadmap item states that apps are easier to scan in a cleaner **View more apps** list, that the overflow menu is less cluttered, and that users can choose to show or hide the app bar to make more room for their work.

Microsoft Learn describes the change only in the Teams admin release notes, under May 20, 2026, in the same words as the roadmap. At the time of writing (December 2026) Learn does not document which apps move into the View more apps list, or how apps pinned by an administrator behave when a user hides the app bar. What follows about behaviour is the roadmap's description.

The roadmap record lists the item as **Launched**, for General Availability and Targeted Release, with a target of March CY2026, on Desktop, in Worldwide (Standard Multi-Tenant). It describes the redesign as already made to the app bar, and neither the record nor the release notes describe a setting an administrator has to turn on, so users get it without admin action. Hiding the bar is each user's own choice.

## Why it matters

The app bar is where Teams app setup policies put the apps an organisation pins for its users: the setup policies page says pinned agents and apps show on the left side of the Teams desktop client. A user who hides the bar hides those pins too, so an organisation that relies on pinning to drive adoption of a line-of-business app or agent loses that prompt for anyone who turns the bar off.

The change has already reached users, so the work is communication. Expect helpdesk calls from people who hid the app bar by accident, and expect training material and screenshots that show the old overflow menu to be out of date. Nothing in the redesign changes which apps a user is allowed to run.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a change to layout and navigation, and nothing in it reads or shares new data.

**Security & identity**
- No change to what users can open. The setup policies page states that pinning respects other governance controls and that agents and apps aren't available to users who aren't allowed to use them, so app availability set under Teams apps > Manage apps still decides access.

**Autonomy & actions**
- No change: the redesign adds no automated behaviour.

**Change & support**
- Users can hide the app bar, and with it the apps that setup policies pin there. Microsoft Learn documents no setting that keeps the app bar visible (December 2026), so pinned apps are a prompt, not a guarantee of visibility.
- Help articles, onboarding decks and screenshots that show the old overflow menu or app list will no longer match what users see.

## Cost and licensing

**Licence.** The change is part of the Teams desktop client. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says all supported subscription plans are eligible for access to the Teams web client, desktop clients and mobile apps. It publishes no separate licence, add-on or meter for this change.

**Meter.** None is documented for this change.

**Indirect costs.** Helpdesk time for users who hide the app bar and cannot find their apps, and time to update training material and screenshots.

## Scope

- **Users:** Teams desktop users, per the roadmap record's platform list (Desktop).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability and Targeted Release; status Launched, target March CY2026.
- **Who chooses:** each user decides whether to show or hide the app bar, according to the roadmap description.
- **Admin roles:** the app setup policies that decide which apps are pinned to the app bar can be managed by a Teams Administrator or an admin with a higher role.
- **Not covered by the record:** Teams on the web and Teams mobile are not listed on the roadmap item.

## Governance guidance

### Before rollout
- Brief helpdesk staff that users can now hide the Teams desktop app bar themselves, so a missing app bar is likely to be a user choice rather than a fault or a policy change.
- Check which apps the Global (Org-wide default) and custom app setup policies pin to the app bar (Teams admin center > Teams apps > Setup policies), since those apps sit on the bar users may now hide.
- Decide, for each setup policy, whether User pinning stays on; turning it off removes users' existing pins and leaves only the apps admins pin.

### At rollout
- Update help articles, onboarding material and screenshots that show the old overflow menu, using the View more apps name the roadmap gives.
- Tell owners of line-of-business apps and agents that rely on a pinned position that users can now hide the bar and its pins.
- Allow a few hours after editing or assigning a setup policy before checking the result in a Teams desktop client.

### After rollout
- Track helpdesk tickets about a missing app bar or missing apps to see whether more user guidance is needed.
- Watch the Teams admin release notes and the app setup policies page for an admin setting that governs whether users can hide the app bar.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which apps are pinned to the Teams app bar, and in what order</strong><br><small>User</small><br><small class="controls__note">Teams Administrator or higher. Applies through the Global policy or custom policies assigned to users and groups. The cmdlet reference says to make policy changes in the admin center instead.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › policy › Edit › Pinned apps › Add apps <a href="https://learn.microsoft.com/microsoftteams/teams-app-setup-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppSetupPolicy -Identity &lt;policy name&gt; -PinnedAppBarApps &lt;PinnedApp[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can pin, unpin and reorder their own apps on the app bar</strong><br><small>User</small><br><small class="controls__note">Turning it off removes users' existing pins and leaves only admin-pinned apps. The cmdlet reference says to make policy changes in the admin center instead.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › policy › Edit › User pinning <a href="https://learn.microsoft.com/microsoftteams/teams-app-setup-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppSetupPolicy -Identity &lt;policy name&gt; -AllowUserPinning $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can hide the Teams desktop app bar</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap describes showing or hiding the app bar as each user's choice.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

App setup policies are the documented admin control over what the app bar shows: which apps are pinned, in what order, and whether users can pin their own. They do not decide whether the app bar is visible: at the time of writing (December 2026) neither the setup policies page nor the Set-CsTeamsAppSetupPolicy reference documents a setting for that, and the roadmap describes it as a user choice.

A Teams Administrator or an admin with a higher role manages setup policies. Changes can take a few hours to take effect. Admin pins take precedence over user pins: with User pinning on, users' own pins appear below the admin's; with it off, users lose their existing pins.

The Set-CsTeamsAppSetupPolicy reference lists the parameters below, but tells admins not to use the cmdlet to create or modify app setup policies and to make those changes in the admin center; PowerShell is supported for assigning policies to users.

## Open questions

- When a user hides the Teams desktop app bar, where do apps pinned by an app setup policy remain reachable? Watch the [app setup policies page](https://learn.microsoft.com/microsoftteams/teams-app-setup-policies).
- Which apps move into the View more apps list, and does the pin order set in a setup policy decide which ones stay on the bar?
- Will Microsoft add a tenant or policy setting that keeps the app bar visible for some users, for example frontline staff who rely on pinned apps? Watch the Teams admin release notes and Message center.
- Does the redesign also reach Teams on the web, which the roadmap item does not list?

<!-- rationale
risk: Low. A layout change to the Teams desktop app bar: it reads no new data, and the apps it shows are still governed by app availability and setup policies.
cost: Low. Part of the Teams desktop client, which the Teams service description makes available on all supported plans; the only cost is helpdesk and training time.
impact: High. Every Teams desktop user sees the redesigned app bar, and any of them can hide it, which changes where they find pinned apps.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; What's changing; rationale: impact / default: The redesign is on by default, reaches every Teams desktop user and requires no administrator action. | Found: Searched: "Teams" "simplified" "app bar" "automatically". Read the roadmap, teams-admin and teams-app-setup-policies; none states automatic rollout or no administrator action. | Fix: Set defaultState to "unknown". Replace "No admin action is needed" in the summary with "The rollout default is not stated". Replace the inference beginning "It describes the redesign as already made" in What's changing with "Neither the roadmap nor the release notes states whether the redesign requires administrator action." Replace the impact rationale with "High. The roadmap describes a redesign of Teams desktop navigation, including a user choice to hide the app bar."
- [unsupported, major] Why it matters; Risk assessment: Change & support; Governance guidance / behaviour: Hiding the app bar hides administrator-pinned apps and removes their adoption prompt. | Found: Searched: Teams simplified app bar View more apps pinned apps hide licensing meter; "Teams" "app bar" "View more apps" "pinned". Read teams-admin and teams-app-setup-policies; neither states the effect of hiding on administrator pins. | Fix: Replace "A user who hides the bar hides those pins too" and its asserted consequence with "Confirm how administrator-pinned apps remain visible or reachable when users hide the bar before relying on pinning to drive adoption." In Risk assessment replace the asserted pin-hiding behaviour with "Users can hide the app bar; Microsoft has not documented how this affects administrator-pinned apps." In Governance guidance remove "and its pins" and replace "since those apps sit on the bar users may now hide" with "so their owners can check discoverability in the redesigned client".
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The redesign reads or shares no new data. | Found: Searched: "Teams" "simplified app bar" "data" "automatic". Read the roadmap and teams-admin; they describe navigation, not data access. | Fix: Replace the Data exposure bullet with "The roadmap describes layout and navigation changes; it does not describe new data access." Replace "it reads no new data" in the risk rationale with "the roadmap describes layout and navigation changes".
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The redesign adds no automated behaviour. | Found: Searched: "Teams" "simplified app bar" "data" "automatic"; "Teams" "simplified" "app bar" "automatically". Read roadmap and teams-admin; neither makes a statement excluding automated behaviour. | Fix: Replace the bullet with "The roadmap describes layout and navigation changes, not automated actions."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / admin-path: Teams admin center > Teams apps > Manage apps is where administrators control app availability. | Found: Sign in to the Teams admin center and access **Teams apps** > **Manage apps**. Select the app on the **Manage apps** page and select **Allow** or **Block** option. | Fix: Add https://learn.microsoft.com/microsoftteams/manage-apps to sources as "Overview of agent and app management and governance in Teams admin center"; it documents the Manage apps route and availability control. | Source: https://learn.microsoft.com/microsoftteams/manage-apps
-->
