---
title: "Outlook mobile: reachability, hybrid location and pronouns on the profile card, with calendar replacing the Events panel"
slug: "outlook-additional-features-on-the-profile-card-in-outlook-mobile"
roadmapId: 464205
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android profile cards gain a reachability panel, hybrid location and read-only pronouns, and the Events panel gives way to the calendar. Admins should check the pronouns switch and work location detail level."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "June CY2025"
previewDate: "January CY2025"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Commercial users generally need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications; on devices with integrated screens 10.1 inches diagonally or less, Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online-only licence also permits use. No licence specific to these panels is published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["outlook","mobile","ios","android","user-profiles","work-location","privacy","microsoft-graph","gcc","gcc-high","dod"]
sources:
  - title: "Turn pronouns on or off for your organization in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/turn-pronouns-on-or-off"
    kind: "learn"
  - title: "Manage pronouns settings for an organization using the Microsoft Graph API"
    url: "https://learn.microsoft.com/graph/pronouns-configure-pronouns-availability"
    kind: "learn"
  - title: "User work location in Teams"
    url: "https://learn.microsoft.com/microsoftteams/user-work-location-in-teams"
    kind: "learn"
  - title: "Set-MailboxCalendarConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Profile cards in Microsoft 365"
    url: "https://support.microsoft.com/office/profile-cards-in-microsoft-365-e80f931f-5fc4-4a59-ba6e-c1e35a85b501"
    kind: "docs"
  - title: "Microsoft 365 Roadmap: Outlook: Additional features on the profile card in Outlook Mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=464205"
    kind: "roadmap"
videos: []
related: ["user-profiles","outlook-contact-improvements-on-outlook-mobile","outlook-enriching-profile-cards-with-custom-organization-specific-properties","outlook-book-a-workspace-when-creating-an-event"]
controls:
  - governs: "Whether pronouns are shown on profile cards across the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Security & privacy > Pronouns > Turn on and allow pronouns"
      docs: "https://learn.microsoft.com/microsoft-365/admin/add-users/turn-pronouns-on-or-off"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/people/pronouns"
      docs: "https://learn.microsoft.com/graph/pronouns-configure-pronouns-availability"
    note: "Off by default. The request body sets isEnabledInOrganization. Admin centre page: Global Administrator; Graph page: Global Administrators or People Administrators."
  - governs: "How much work location detail other users see (None, Building or Desk)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxCalendarConfiguration -Identity <MailboxIdParameter> -LocationDetailsInFreeBusy None"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    note: "Exchange Online only; per mailbox; default Desk. Covers work location across Microsoft 365 experiences; the roadmap does not name the signal behind 'hybrid location'."
  - governs: "Switch for the reachability panel and the calendar replacing the Events panel on the Outlook mobile profile card"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or Outlook for iOS and Android app configuration key is documented for these panels at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-05-06T23:15:04"
changes:
  - date: "2026-12-12"
    note: "First briefing for this item: the mobile profile card additions, the pronouns switch and the work location detail setting that govern what the card shows."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected the licensing statement: Outlook mobile generally needs a plan with the Office desktop apps, but E1, F1, A1, Business Basic and Exchange Online-only licences also permit use on screens of 10.1 inches or less."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 80
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1bc923cc50010d38bfbde95215d7b4a0"
---

## What's changing

The profile card in Outlook for iOS and Android is getting three additions: a reachability panel, the person's hybrid location and their pronouns, shown read only. The roadmap item also states that the Events panel on the card will be replaced with the calendar in Outlook mobile.

Microsoft Learn does not describe the mobile profile card or the reachability panel yet, so what this page says about their behaviour is the roadmap's description. Learn does document the data behind two of the additions. Pronouns are set by users on their profile card in Outlook on the web and Teams once an administrator turns the feature on, and "Pronouns appear by the user's name on the profile card in Outlook and Teams." Work location (working remotely, working from office, or office with building details) is part of a user's profile in Teams and throughout Microsoft 365, and profile cards show it.

The roadmap record lists the item as **Rolling out**, with a preview date of January CY2025 and a target date of June CY2025, for General Availability and Preview. The target date has passed while the record still says Rolling out; the record was last modified in May 2025.

## Why it matters

Pronouns and work location are personal information, and this change puts them on a phone screen that colleagues reach from any email. Neither is new data: both are already shown on profile cards in Outlook and Teams, and both have documented tenant or mailbox controls. What changes is the reach. A tenant that turned pronouns on, or left work location detail at its default, should expect the same information to appear in Outlook mobile.

Microsoft has not stated whether the new panels arrive without admin action. The roadmap describes the Events panel as being replaced, so plan for users who relied on it to find the calendar in its place, and brief the service desk accordingly.

## Risk assessment

**Data exposure**
- Pronouns: once the tenant switch is on, anyone with an account in the organisation, guest accounts included, can see pronouns on profile cards; Learn says users cannot control who sees them, and they are not visible outside the organisation. Covered by the pronouns switch (first row of the table).
- Work location: by default anyone in the organisation using Teams can see shared locations in nearly real time, down to desk where provided. The LocationDetailsInFreeBusy setting reduces that to office or remote, or to nothing (second row).

**Security & identity**
- No change: the roadmap describes display of existing profile data, and no new sign-in or permission is described.

**Autonomy & actions**
- No change: the panels display information; pronouns are read only on mobile according to the roadmap item.

**Change & support**
- The Events panel is replaced with the calendar, according to the roadmap item. Users who used the panel to see shared events with a colleague may raise tickets.
- Turning pronouns off deletes the pronouns data users created, over up to 30 days, and turning it back on within that period makes undeleted pronouns visible again. Decide before changing the switch, not as a reaction to the mobile card.

## Cost and licensing

Commercial users of Outlook for iOS and Android generally need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications. The Outlook for iOS and Android FAQ lists Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, and the corresponding Government and Education plans. On devices with integrated screens 10.1 inches diagonally or less, Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or an Exchange Online-only licence also permits use of Outlook mobile. The profile card additions sit inside that app; Microsoft has published no licence, add-on or meter specific to them.

Indirect costs are admin time to confirm the pronouns and work location settings, and a short note to mobile users about the calendar replacing the Events panel.

## Scope

- **Users:** Outlook for iOS and Android users with a work or school account; the roadmap item names Android and iOS as the platforms.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Roles:** the pronouns admin centre page says Global Administrator; the Microsoft Graph pronouns page says Global Administrators or People Administrators. LocationDetailsInFreeBusy is a parameter of Exchange Online PowerShell.
- **Prerequisites:** pronouns appear only after the tenant switch is turned on. Building details in a work location need buildings added to Microsoft Places. In Exchange hybrid environments, users with an on-premises mailbox cannot use work plans or many other Places features.
- **Rollout:** status Rolling out, target June CY2025; no Message center post is supplied for this item.

## Governance guidance

### Before rollout
- Check whether pronouns are turned on in the Microsoft 365 admin center (Settings > Org settings > Security & privacy > Pronouns), and confirm the decision with HR and legal, since guests in the tenant can also see pronouns.
- Decide the level of work location detail colleagues may see (None, Building or Desk) and set LocationDetailsInFreeBusy for mailboxes that need less than the Desk default.
- Prepare a short note for Outlook mobile users that the profile card's Events panel is replaced with the calendar.

### At rollout
- Open a colleague's profile card in Outlook for iOS and in Outlook for Android on a test account and confirm which panels appear and whether pronouns and location match the tenant settings.
- Brief the service desk on the reachability panel and the removal of the Events panel.

### After rollout
- Re-check the pronouns setting after any change, allowing up to seven hours for it to show on profile cards.
- Review LocationDetailsInFreeBusy on new mailboxes for roles whose location should not be shown at desk level.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether pronouns are shown on profile cards across the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. The request body sets isEnabledInOrganization. Admin centre page: Global Administrator; Graph page: Global Administrators or People Administrators.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Security &amp; privacy › Pronouns › Turn on and allow pronouns <a href="https://learn.microsoft.com/microsoft-365/admin/add-users/turn-pronouns-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/people/pronouns</code> <a href="https://learn.microsoft.com/graph/pronouns-configure-pronouns-availability" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How much work location detail other users see (None, Building or Desk)</strong><br><small>User</small><br><small class="controls__note">Exchange Online only; per mailbox; default Desk. Covers work location across Microsoft 365 experiences; the roadmap does not name the signal behind 'hybrid location'.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxCalendarConfiguration -Identity &lt;MailboxIdParameter&gt; -LocationDetailsInFreeBusy None</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the reachability panel and the calendar replacing the Events panel on the Outlook mobile profile card</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or Outlook for iOS and Android app configuration key is documented for these panels at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Neither documented control is specific to the mobile card. The pronouns switch decides whether pronouns appear on profile cards in Outlook and Teams for the whole organisation; changes take up to seven hours, and turning it off deletes users' pronouns data over up to 30 days. The Graph PATCH sets the isEnabledInOrganization property; the Microsoft Graph PowerShell equivalent, Update-MgBetaAdminPeoplePronoun -IsEnabledInOrganization:$false, is available only in beta.

LocationDetailsInFreeBusy is set per mailbox and is available only in Exchange Online. Separately, users choose whether to share a work location at all: Learn says users must opt in by setting up their work locations.

Microsoft documents no admin setting or Outlook for iOS and Android app configuration key for the reachability panel or the calendar replacing the Events panel at the time of writing (December 2026).

## Open questions

- Do the reachability panel and the calendar replacement reach users automatically, or does any admin or user setting gate them? Watch Message center and the Outlook for iOS and Android documentation.
- What information does the reachability panel show, and from which source (presence, working hours, calendar)?
- Is the roadmap's "hybrid location" the same work location signal that LocationDetailsInFreeBusy governs, or a separate one?
- Has the rollout completed, given that the June CY2025 target has passed and the record still says Rolling out?

<!-- rationale
risk: Low. The card shows profile data that Outlook and Teams profile cards already show elsewhere in the organisation, and pronouns appear only if the tenant switch, off by default, has been turned on.
cost: Low. The card is part of Outlook for iOS and Android, which commercial users generally get through a Microsoft 365 or Office 365 subscription with the Office desktop apps, or on devices with screens of 10.1 inches or less through plans such as Office 365 Enterprise E1 or an Exchange Online-only licence; the only cost shown is admin and communication time.
impact: Medium. Outlook for iOS and Android users who open a colleague's profile card notice the new panels and the loss of the Events panel; desktop and web clients are not named in the roadmap item.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Governance guidance; rationale: impact / record: The roadmap states that the Events panel will be replaced with the calendar in Outlook mobile. | Found: Events panel will be replaced with the calendar in Outlook mobile. | Fix: Add to What's changing: 'The roadmap plans this replacement, while Microsoft's Profile cards in Microsoft 365 support page still describes an Events section in Outlook mobile showing upcoming calendar events users have in common.' The support page is already cited: https://support.microsoft.com/office/profile-cards-in-microsoft-365-e80f931f-5fc4-4a59-ba6e-c1e35a85b501.
- [supported, minor] Governance controls: LocationDetailsInFreeBusy paragraph / behaviour: The cited Teams article says users must opt in to work-location sharing by setting up their work locations. | Found: Users must opt in to location sharing by manually setting up their work locations. By opting in, users enable anyone in their organization to view this information. | Fix: Replace 'Separately, users choose whether to share a work location at all: Learn says users must opt in by setting up their work locations.' with 'Separately, users choose whether to share their work location. The Teams work-location article describes manual opt-in, while the workplace check-in article also documents administrator-enabled Inform mode, in which location is shared unless users opt out, subject to operating-system location permission.' Add https://learn.microsoft.com/microsoft-365/places/configure-auto-detect-work-location to sources. | Source: https://learn.microsoft.com/microsoftteams/user-work-location-in-teams
- [supported, minor] Governance controls: first prose paragraph / availability: The cited Graph overview describes pronouns PowerShell commands as available only in beta. | Found: The PowerShell commands for pronouns settings are only available in beta. Switch to the beta experience before you run the following commands. | Fix: Replace 'the Microsoft Graph PowerShell equivalent, Update-MgBetaAdminPeoplePronoun -IsEnabledInOrganization:$false, is available only in beta' with 'the cited Graph overview shows Update-MgBetaAdminPeoplePronoun -IsEnabledInOrganization:$false, but the stable PowerShell reference also documents Update-MgAdminPeoplePronoun with the IsEnabledInOrganization parameter'. Add https://learn.microsoft.com/powershell/module/microsoft.graph.identity.directorymanagement/update-mgadminpeoplepronoun?view=graph-powershell-1.0 to sources; it states 'Update the properties of a pronounsSettings object in an organization' and lists that parameter. | Source: https://learn.microsoft.com/graph/pronouns-configure-pronouns-availability
-->
