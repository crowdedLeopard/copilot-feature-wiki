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
videos: []
related: ["microsoft-teams-activity-in-other-accounts-and-orgs-improvements","guest-access"]
controls:
  - governs: "Which Microsoft Entra tenants' accounts can sign in to Teams on a managed Mac"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/mem/intune/configuration/preference-file-settings-macos"
    api:
      kind: "other"
      call: "macOS preference domain com.microsoft.teams, key RestrictTeamsSignInToAccountsFromTenantList (String: comma-separated Microsoft Entra tenant IDs)"
      docs: "https://learn.microsoft.com/microsoftteams/sign-in-teams"
    note: "Device policy via MDM; needs Policy and Profile Manager in Intune. Does not restrict switching to tenants where users are guests."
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
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 31
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "a7c5f8ebed6c06f2ad2d404c66e9b46f"
---

## What's changing

Teams for Mac gains controls in the macOS Dock and menu bar for switching between the accounts and tenants (organisations) a user is signed into. The roadmap item states that users "will now find controls for switching between the accounts and tenants that they are signed into making it easier to navigate on Mac."

Microsoft Learn does not describe this feature yet (November 2026), so what follows about its behaviour is the roadmap's description. For background, Learn describes the existing in-app route: users click their profile picture at the top right of Teams to view all the accounts and organisations they are signed in with. The roadmap item describes the Dock and menu bar controls as a further place to switch, and the wording ("users will now find") indicates they appear without admin action.

The roadmap item's status is Launched, with a target of April CY2026, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud on Mac.

## Why it matters

This is a navigation change for people who use Teams with several work, school or guest identities on a Mac, such as consultants or staff in multitenant organisations. It makes moving between those organisations quicker, but on the roadmap's description it switches only among accounts and tenants the user is already signed into, so it does not by itself widen what a user can reach.

If nobody acts, Mac users simply find the new controls. Where your organisation already limits which tenants' accounts can sign in to Teams on managed Macs, that restriction is what decides which accounts appear to switch between, not this feature.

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
<tr><td data-label="Control"><strong>Which Microsoft Entra tenants' accounts can sign in to Teams on a managed Mac</strong><br><small class="controls__note">Device policy via MDM; needs Policy and Profile Manager in Intune. Does not restrict switching to tenants where users are guests.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Configuration settings › Property list file <a href="https://learn.microsoft.com/mem/intune/configuration/preference-file-settings-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>macOS preference domain com.microsoft.teams, key RestrictTeamsSignInToAccountsFromTenantList (String: comma-separated Microsoft Entra tenant IDs)</code> <a href="https://learn.microsoft.com/microsoftteams/sign-in-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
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
impact: Low. Only Mac users signed into more than one account or organisation in Teams will notice the new switching controls.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].api; Governance controls: table / command: The printed macOS preference domain and key constitute an API or automation call that sets the sign-in restriction. | Found: Searched: RestrictTeamsSignInToAccountsFromTenantList macOS com.microsoft.teams2 defaults write command; Intune Graph macOS custom preference file create macOSCustomAppConfiguration payload preference domain. Opened sign-in guidance and Graph macOSCustomAppConfiguration update; the printed text is n | Fix: Replace controls[0].api with kind 'graph', call 'PATCH /beta/deviceManagement/deviceConfigurations/{deviceConfigurationId}', and docs 'https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-update?view=graph-rest-beta'. Append to its note: 'For an existing macOSCustomAppConfiguration preference-file profile, the request body sets bundleId and configurationXml; configurationXml contains the UTF8-encoded XML preference content for RestrictTeamsSignInToAccountsFromTenantList. This is an Intune beta API and requires an active Intune licence.' Keep the documented com.microsoft.teams domain and comma-separated tenant-ID string in the note rather than printing them as a call. Cite https://learn.microsoft.com/intune/device-configuration/overview#handle-custom-and-imported-device-profile-settings, which identifies macOS preference files as macOSCustomAppConfiguration.
- [unsupported, blocker] Why it matters: second paragraph / applicability: The managed-Mac sign-in restriction determines which accounts appear in the new switching controls. | Found: Searched: Teams Mac Dock menu bar account switching disable admin policy; RestrictTeamsSignInToAccountsFromTenantList macOS com.microsoft.teams2 defaults write command. Opened Teams sign-in guidance and Mac overview; neither documents filtering the new controls or removing already signed-in accounts | Fix: Replace the second sentence of that paragraph with: 'The documented desktop sign-in restriction limits sign-ins to accounts homed in allowed Microsoft Entra tenants; it does not restrict switching to tenants where users have been invited as guests.' Cite https://learn.microsoft.com/microsoftteams/sign-in-teams. Do not claim that it determines what the Dock and menu bar display.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: table / admin-path: The printed Intune route reaches the macOS Preference file profile's Property list file control. | Found: Platform: Select macOS Profile type: Select Templates > Preference file. 4. Select Create. 5. In Basics, enter the following properties: 6. Select Next. 7. In Configuration settings, configure your settings: | Fix: Expand the route to 'Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Create > Basics > Configuration settings > Property list file', following https://learn.microsoft.com/mem/intune/configuration/preference-file-settings-macos. The omitted Basics page only collects names and fields; it is not a missing policy-type choice. | Source: https://learn.microsoft.com/mem/intune/configuration/preference-file-settings-macos
- [unsupported, minor] rationale: impact / behaviour: Only Mac users signed into more than one account or organisation will notice the new controls. | Found: Searched: "Teams" "Dock" "menu bar" account switching version; "Teams" "Dock" "account" "switching". Opened Mac overview and Activity in other accounts and orgs; neither states visibility of the Dock/menu bar controls for single-account users. The roadmap does not specify this. | Fix: Replace the impact rationale with: 'Low. The switching capability is aimed at Mac users working across accounts or organisations.' This preserves the judgement without asserting that other Mac users cannot notice the controls.
-->
