---
title: "Microsoft Teams on Mac: switch accounts and organisations from the Dock and menu bar"
slug: "microsoft-teams-account-switching-for-native-mac-controls-via-dock-and-menu-bar"
roadmapId: 558340
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams for Mac adds controls in the macOS Dock and menu bar for switching between the accounts and tenants a user is signed into. No admin action is needed; optionally review which tenants managed Macs may sign in to."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Part of the Teams desktop client: Microsoft's Teams service description says all supported subscription plans are eligible for the Teams web, desktop and mobile clients. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","macos","user-experience","cross-tenant","intune"]
sources:
  - title: "Microsoft Teams: Account Switching for Native Mac Controls via Dock and Menu Bar"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558340"
    kind: "roadmap"
  - title: "How different technologies affect Microsoft Teams sign-in"
    url: "https://learn.microsoft.com/microsoftteams/sign-in-teams"
    kind: "learn"
  - title: "Activity in other accounts and orgs (Preview)"
    url: "https://learn.microsoft.com/microsoftteams/activity-in-other-accounts-orgs"
    kind: "learn"
  - title: "Teams for Mac - Overview and prerequisites"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-mac-install-prerequisites"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Add a property list file to macOS devices using Microsoft Intune"
    url: "https://learn.microsoft.com/mem/intune/configuration/preference-file-settings-macos"
    kind: "learn"
  - title: "Bulk deploy the Microsoft Teams client"
    url: "https://learn.microsoft.com/microsoftteams/teams-client-bulk-install"
    kind: "learn"
  - title: "Update macOSCustomAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Apply features and settings on your devices using device profiles in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/overview#handle-custom-and-imported-device-profile-settings"
    kind: "learn"
videos: []
related: ["microsoft-teams-activity-in-other-accounts-and-orgs-improvements","guest-access"]
controls:
  - governs: "Which Microsoft Entra tenants' accounts can sign in to Teams on a managed Mac"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Create > Basics > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/mem/intune/configuration/preference-file-settings-macos"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/deviceConfigurations/{deviceConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta"
    note: "Needs Policy and Profile Manager. Body sets bundleId and configurationXml (domain com.microsoft.teams, key RestrictTeamsSignInToAccountsFromTenantList). Intune beta API; needs an Intune licence. Guest switching not restricted."
  - governs: "Organisation-wide switch for the Dock and menu bar account switching controls"
    scope: "tenant"
    ui: null
    api: null
    note: "No Teams admin center setting or Teams PowerShell parameter for these controls is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-11-30"
    note: "New briefing: Dock and menu bar account switching in Teams for Mac, with the managed-Mac sign-in restriction as the related control."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 34 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: the sign-in restriction's automation is now the Intune Graph beta update call for macOS preference files; removed the claim that the restriction decides which accounts the new controls show; expanded the Intune path and narrowed the impact rationale."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 38 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-19"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "ad187bce48f20ae17e806626baf48bc6"
---

## What's changing

Teams for Mac gains controls in the macOS Dock and menu bar for switching between the accounts and tenants (organisations) a user is signed into. The roadmap item states that users "will now find controls for switching between the accounts and tenants that they are signed into making it easier to navigate on Mac."

Microsoft Learn does not describe this feature yet (November 2026), so what follows about its behaviour is the roadmap's description. For background, Learn describes the existing in-app route: users click their profile picture at the top right of Teams to view all the accounts and organisations they are signed in with. The roadmap item describes the Dock and menu bar controls as a further place to switch, and the wording ("users will now find") indicates they appear without admin action.

The roadmap item's status is Launched, with a target of April CY2026, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud on Mac.

## Why it matters

This is a navigation change for people who use Teams with several work, school or guest identities on a Mac, such as consultants or staff in multitenant organisations. It makes moving between those organisations quicker, but on the roadmap's description it switches only among accounts and tenants the user is already signed into, so it does not by itself widen what a user can reach.

If nobody acts, Mac users simply find the new controls. The documented [desktop sign-in restriction](https://learn.microsoft.com/microsoftteams/sign-in-teams) limits sign-ins to accounts homed in allowed Microsoft Entra tenants; it does not restrict switching to tenants where users have been invited as guests.

## Risk assessment

**Data exposure**
- No change: the roadmap describes switching between accounts and tenants already signed in, not access to new data.

**Security & identity**
- Easier switching makes it easier to post in the wrong organisation by mistake. The sign-in restriction for desktop Teams limits which tenants' accounts can be added on managed Macs, but Microsoft's page says it does not stop users switching to tenants where they are guests.

**Autonomy & actions**
- No change: the feature is a user-driven navigation control.

**Change & support**
- Expect occasional helpdesk questions from Mac users about the new Dock and menu bar entries; the roadmap item lists Mac as the only platform.

## Cost and licensing

**Licence.** Microsoft's Teams service description states that "all supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps". This feature is part of the Teams desktop client on Mac, so it comes with the Teams licence users already hold.

**Meter.** The Teams service description publishes no separate licence, meter or charge for this feature.

**Indirect costs.** A short note to Mac users and the helpdesk. If you choose to deploy the sign-in restriction to Macs, allow time to build and test an Intune preference file profile.

## Scope

- **Users:** Teams users on Mac who are signed into more than one account or organisation.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Mac only, per the roadmap item.
- **Rollout:** General Availability and Targeted Release; status Launched, target April CY2026.
- **Prerequisites:** Not stated beyond the Teams for Mac client; Microsoft has not published a minimum client version for this feature.

## Governance guidance

### Before rollout
- Decide whether managed Macs should allow Teams sign-in with accounts from tenants other than your own.
- Build an Intune preference file profile with the RestrictTeamsSignInToAccountsFromTenantList key if you need to limit sign-in to your tenant IDs, and test it first on a pilot Mac, because the Teams sign-in page documents it under the com.microsoft.teams domain while the Teams bulk-deployment page uses com.microsoft.teams2 for Mac settings.

### At rollout
- Tell Mac users that they can switch accounts and organisations from the Dock and menu bar, and remind them to check which organisation is active before posting.
- Brief the helpdesk that the existing profile-picture route in Teams still lists all signed-in accounts and organisations.

### After rollout
- Check on a pilot Mac that blocked tenants' accounts cannot be added, if you deployed the sign-in restriction.
- Watch Message center and the Teams for Mac documentation for an admin setting for the new controls.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Microsoft Entra tenants' accounts can sign in to Teams on a managed Mac</strong><br><small class="controls__note">Needs Policy and Profile Manager. Body sets bundleId and configurationXml (domain com.microsoft.teams, key RestrictTeamsSignInToAccountsFromTenantList). Intune beta API; needs an Intune licence. Guest switching not restricted.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Create › Basics › Configuration settings › Property list file <a href="https://learn.microsoft.com/mem/intune/configuration/preference-file-settings-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/deviceConfigurations/{deviceConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Organisation-wide switch for the Dock and menu bar account switching controls</strong><br><small>Tenant</small><br><small class="controls__note">No Teams admin center setting or Teams PowerShell parameter for these controls is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The sign-in restriction is a device setting, not a Teams policy: Microsoft's page describes it as set through device management (MDM or GPO) and taking effect when configured on a device, so plan to deliver it to every Mac you manage.
- Microsoft's page says the restriction applies to all sign-ins, including first and additional accounts, and that links to add another account might stay visible but won't be operable. It does not restrict being invited as a guest in other tenants or switching to those tenants.
- Creating the Intune profile needs the Policy and Profile Manager built-in role, and the Mac must be enrolled and managed by Intune.
- Microsoft Learn documents no Teams admin center setting or Set-CsTeamsClientConfiguration parameter that turns the Dock and menu bar switching controls on or off at the time of writing (November 2026).

## Open questions

- Does the RestrictTeamsSignInToAccountsFromTenantList key, documented under the com.microsoft.teams domain, apply to the current Teams for Mac client that uses com.microsoft.teams2? Watch the Teams sign-in page on Microsoft Learn.
- Will Microsoft add an admin setting to hide the Dock and menu bar switching controls? Watch Message center.
- Do the Dock and menu bar controls list organisations where the user is a guest, or only accounts the user has signed in with?
- Which Teams for Mac version first includes the controls?

<!-- rationale
risk: Low. The roadmap describes switching between accounts and tenants users are already signed into, so this is a new route to existing access rather than new access.
cost: None. The Teams service description says all supported subscription plans are eligible for the Teams desktop clients, and no separate licence or meter is published for this feature.
impact: Low. The switching capability is aimed at Mac users working across accounts or organisations.
-->

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; What's changing; Why it matters / default: The controls are on by default and appear without any administrator action. | Found: Searched: Microsoft Teams Account Switching Native Mac Controls enabled default admin action; Teams Dock account default. Read roadmap, Teams for Mac prerequisites, sign-in-teams and Set-CsTeamsClientConfiguration; no passage states this feature's default or automatic enablement. | Fix: Set defaultState to "unknown". Replace the summary's second sentence with "Optionally review which tenants managed Macs may sign in to." Replace the last sentence of the second paragraph of What's changing with "The roadmap describes another place to switch accounts, but does not state whether the controls appear automatically." Replace "If nobody acts, Mac users simply find the new controls." with "Microsoft has not stated what happens on arrival if administrators take no action."
-->
