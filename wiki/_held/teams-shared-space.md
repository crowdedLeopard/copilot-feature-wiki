---
kind: "concept"
title: "Microsoft Teams Shared Space licence: which shared devices, desks and rooms need one, and what it costs"
slug: "teams-shared-space"
summary: "Microsoft Teams Shared Space is a Teams add-on licence assigned to a space or shared device rather than a person. Administrators use it to decide which common area phones, panels, desks and BYOD rooms work, can be booked and appear in reports."
created: "2026-12-09"
updated: "2026-12-09"
version: 2
tags: ["teams-shared-space","licensing","cost-management","teams-panels","teams-phone","bookable-desks","byod-rooms","microsoft-places","pro-management-portal"]
covers: []
sources:
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "Buy and set up Microsoft Teams Shared Space licenses for desks"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Frequently Asked Questions"
    url: "https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions"
    kind: "learn"
  - title: "Microsoft Teams add-on licenses"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Microsoft Teams panels"
    url: "https://learn.microsoft.com/microsoftteams/devices/teams-panels"
    kind: "learn"
  - title: "Bring Your Own Device Rooms in Teams Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    kind: "learn"
  - title: "Setting up Bookable Desks in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Manage Cloud Voicemail settings - Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-voicemail-settings"
    kind: "learn"
  - title: "How to create and configure resource accounts for Teams Rooms and panels"
    url: "https://learn.microsoft.com/microsoftteams/rooms/create-resource-account"
    kind: "learn"
related: ["bookable-desks","teams-premium","licensing","microsoft-teams-enhanced-bookable-desk-experience-with-teams-panel-based-desk-dock-devices","microsoft-teams-book-future-meetings-directly-from-teams-panels","microsoft-teams-byod-space-peripheral-health-signals-and-reports-in-the-pro-management-por"]
controls:
  - governs: "Which desk, BYOD room or shared device account holds a Shared Space licence"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > desk account > Assign licenses > Microsoft Teams Shared Space"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Select Microsoft Teams Shared Space - Single instead for the free plan. Each licence covers one desk, room or device."
  - governs: "How many paid Teams Shared Space licences the tenant buys"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Purchase services > Purchase from Microsoft > View products > Collaboration and communication > Microsoft Teams Shared Space > Details"
      docs: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    api: null
    note: "The desk purchase guide gives the MCA route through Marketplace instead, and the Volume Licensing Center for Enterprise Agreement customers. On Details, enter the number of licences and billing frequency, then select Buy."
  - governs: "Acquiring the free Single Space licences against paid licences"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Marketplace > Microsoft Teams Shared Space > Details > Build your plan > Select a plan > Microsoft Teams Shared Space - Single"
      docs: "https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks"
    api: null
    note: "MCA billing account; needs billing account administrator or billing profile contributor. Selectable only once a paid licence is in the tenant."
  - governs: "Whether a shared device account has cloud voicemail"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Users > Manage users > user > Voicemail > Voicemail"
      docs: "https://learn.microsoft.com/microsoftteams/manage-voicemail-settings"
    api:
      kind: "powershell"
      call: "Set-CsOnlineVoicemailUserSettings -Identity <user> -VoicemailEnabled $false"
      docs: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    note: "The licensing page also offers deselecting the Exchange Online (Plan 2) licence on the account, without giving an admin centre path."
  - governs: "Whether users' Teams clients send peripheral data for BYOD room and desk reports"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsBYODAndDesksPolicy -Identity <policy name> -DeviceDataCollection Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    note: "Disabling it stops BYOD and desk information flowing to the service. Off by default in government clouds."
  - governs: "Which users, groups or the whole tenant a TeamsBYODAndDesks policy applies to"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CSTeamsBYODAndDesksPolicy -PolicyName <policy name> -Identity <user>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    note: "The same page shows -Group and -Global forms of the cmdlet."
  - governs: "Whether peripheral data is ingested for BYOD room and desk reports and inventory"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > General > BYOD Rooms and Desk management"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    api: null
    note: "Enabled by default. Turning it off stops BYOD room and desk reports and hides devices from Inventory."
  - governs: "Who can view reports and manage inventory in the Pro Management portal"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > role > Assignments > Add assignment"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    api: null
    note: "Assignments are scoped to rooms or room groups. Requires Global Administrator, Teams Administrator, Teams Rooms Pro Manager, or a custom role with role management permissions."
confidence: "medium"
dependents: 5
changes:
  - date: "2026-12-09"
    note: "New page explaining the Microsoft Teams Shared Space licence: its two plans, the one-to-three entitlement, prices, where it can and cannot be assigned, and the controls that decide whether licensed spaces report."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 95 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: cloud voicemail now has its Teams admin center path; portal role row includes custom roles; desk usage reports no longer said to need a licence; Single Space assignment and Teams Premium carry-over qualified."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 110 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 102 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-17"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 102
  confirmed: 99
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "bf1c09e74a9c8025bd6edd718eeebf46"
---

## What it is

Microsoft Teams Shared Space is a Teams add-on licence that goes on a space or a shared device, not on a person. Microsoft describes it as designating devices such as Teams Phone devices in common areas, Teams panels, desk docks and Android mobile phones as shared devices, and licensing the software on them with a shared use model. Before April 2026 it was called Microsoft Teams Shared Devices, and several Learn pages still use that name or "Teams Shared Device".

### Two plans

| Plan | Price Microsoft lists | Assignable to |
| --- | --- | --- |
| Microsoft Teams Shared Space (MTSS) | $8 per desk per month | Common area phones, Teams panels for BYOD rooms, desk docks, Android shared phones, BYOD rooms, individual desks |
| Microsoft Teams Shared Space – Single Space (MTSS-SS) | $0, three per paid licence | BYOD rooms or individual desks; not common area phones |

The Places licence requirements page permits MTSS-SS for BYOD rooms or individual desks, while the desk purchase guide describes it as assignable only to desks.

### How it works

The licence is assigned to the account that represents the space or device: the resource account of an individual desk, of a BYOD room (a room with no Teams Rooms system or Surface Hub, where people bring their own laptop), or of the device itself. Each licence enables one device. A paid licence used on a BYOD room or desk entitles the tenant to three Single Space licences for three more rooms or desks; a paid licence used on a device does not.

The paid licence includes Microsoft Teams Phone, Microsoft Intune P1, Exchange Online Plan 2 (cloud voicemail only; email and calendar aren't supported), Specialty devices and Managed Space. The Single Space plan includes all of these except Teams Phone. How desks are set up and booked is on [Bookable desks](/concepts/bookable-desks/).

## Why it matters

The licence decides which spaces can be booked and which produce data. Microsoft Places moved individual desk booking, autorelease and occupancy reports to a per-space model from 1 April 2026: an individual desk needs MTSS or MTSS-SS to be bookable by any Teams user, and rooms need a Teams Rooms, MTSS or MTSS-SS licence for autorelease and occupancy reports. Booking rooms and desk pools needs no space licence. In the Teams Rooms Pro Management portal, only rooms with Teams Shared Devices or Pro licences are shown in the BYOD usage report, so an unlicensed BYOD room is missing from it.

It also moves desk cost from people to desks. The Places licensing page says active Teams Premium subscriptions retain premium Places features until renewal; the Places FAQ specifies customers who purchased Teams Premium before 1 April 2026. After that, a desk estate is budgeted per desk (see [Teams Premium](/concepts/teams-premium/)). An organisation that puts paid licences on every desk and never acquires the free Single Space licences pays the $8 list price per desk instead of the effective rate of about $2 that Microsoft's purchase guide gives.

## Cost and licensing

- **Price.** Microsoft's desk purchase guide lists MTSS at $8 per desk per month and MTSS-SS at $0, an effective desk rate of about $2 per desk per month. The costs shown exclude applicable taxes, fees and other charges. The licensing page puts it as a single $8 licence enabling four bookable desks or BYOD rooms.
- **Where it is bought.** The licence is sold worldwide to commercial, public sector, GCC, GCC High and DoD tenants, through EA, EAS, EES, CSP, Web Direct, MCA - Customer led and MCA - Partner led. In the Microsoft 365 admin center Marketplace, the subscription length is 1 month, 1 year or 3 years.
- **Getting the free licences.** The two Microsoft pages differ. The licensing page says the admin will see three additional $0 Single Space licences when a paid licence is provisioned for a desk or BYOD room, and that the Single Space licence is only available for purchase with a Microsoft Customer Agreement (MCA) billing account. The desk purchase guide says the three are not generated or provisioned automatically and must be acquired, and gives a separate route for Enterprise Agreement customers through the Volume Licensing Center, where reserved paid licences are charged at the next true-up.

## Risks and limits

- **A paid licence on a device earns no free licences.** When an MTSS licence is used for a device such as a common area phone, it cannot be used to acquire Single Space licences, so device deployments cost the full $8 each.
- **Single Space licences do not go on Teams devices.** The purchase guide says Teams devices will not accept MTSS-SS and that it should not be assigned to panels or common area phones.
- **Not for Teams Rooms.** Microsoft states that Teams Shared Space licences aren't supported on and won't work with Teams Rooms devices. A Teams panel in a room with a Teams Rooms system or Surface Hub uses a Teams Rooms Pro licence instead.
- **Waiting for free licences.** If the purchase guide is right that Single Space licences are not provisioned automatically, a tenant that waits for them goes on paying for desks it could cover at $0.
- **A licence alone does not produce reports.** Usage is captured only for rooms whose peripherals are associated to them; a BYOD room hidden in the GAL (global address list) is not manageable in the Pro Management portal; and turning off client data collection or portal ingestion stops BYOD and desk reports.
- **Voicemail comes with the licence.** Exchange Online Plan 2 in the licence supports cloud voicemail only. A shared device account gets voicemail unless the service plan is deselected or voicemail is turned off.
- **Report licensing is stated two ways.** The licensing page says the licence enables usage analytics, while the bookable desks page says desk usage reports are in preview and don't require a licence.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which desk, BYOD room or shared device account holds a Shared Space licence</strong><br><small class="controls__note">Select Microsoft Teams Shared Space - Single instead for the free plan. Each licence covers one desk, room or device.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › desk account › Assign licenses › Microsoft Teams Shared Space <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How many paid Teams Shared Space licences the tenant buys</strong><br><small>Tenant</small><br><small class="controls__note">The desk purchase guide gives the MCA route through Marketplace instead, and the Volume Licensing Center for Enterprise Agreement customers. On Details, enter the number of licences and billing frequency, then select Buy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Purchase services › Purchase from Microsoft › View products › Collaboration and communication › Microsoft Teams Shared Space › Details <a href="https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Acquiring the free Single Space licences against paid licences</strong><br><small>Tenant</small><br><small class="controls__note">MCA billing account; needs billing account administrator or billing profile contributor. Selectable only once a paid licence is in the tenant.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Marketplace › Microsoft Teams Shared Space › Details › Build your plan › Select a plan › Microsoft Teams Shared Space - Single <a href="https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a shared device account has cloud voicemail</strong><br><small>User</small><br><small class="controls__note">The licensing page also offers deselecting the Exchange Online (Plan 2) licence on the account, without giving an admin centre path.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Manage users › user › Voicemail › Voicemail <a href="https://learn.microsoft.com/microsoftteams/manage-voicemail-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsOnlineVoicemailUserSettings -Identity &lt;user&gt; -VoicemailEnabled $false</code> <a href="https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users' Teams clients send peripheral data for BYOD room and desk reports</strong><br><small>User</small><br><small class="controls__note">Disabling it stops BYOD and desk information flowing to the service. Off by default in government clouds.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsBYODAndDesksPolicy -Identity &lt;policy name&gt; -DeviceDataCollection Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups or the whole tenant a TeamsBYODAndDesks policy applies to</strong><br><small>User</small><br><small class="controls__note">The same page shows -Group and -Global forms of the cmdlet.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CSTeamsBYODAndDesksPolicy -PolicyName &lt;policy name&gt; -Identity &lt;user&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bookable-desks" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether peripheral data is ingested for BYOD room and desk reports and inventory</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Turning it off stops BYOD room and desk reports and hides devices from Inventory.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › General › BYOD Rooms and Desk management <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can view reports and manage inventory in the Pro Management portal</strong><br><small>Tenant</small><br><small class="controls__note">Assignments are scoped to rooms or room groups. Requires Global Administrator, Teams Administrator, Teams Rooms Pro Manager, or a custom role with role management permissions.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › role › Assignments › Add assignment <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Buying through Marketplace needs billing account administrator or billing profile contributor permissions; without them the Marketplace section does not appear. Assigning licences needs licence assignment rights in the Microsoft 365 admin center. To assign Pro Management portal roles, an administrator must be a Global Administrator, Teams Administrator or Teams Rooms Pro Manager, or hold a custom role with role management permissions. Access to the portal itself needs at least one Pro, Premium or Teams Shared Device licence in the tenant.

BYOD room usage reports require a licensed room account; the bookable desks page says desk usage reports are currently in preview and do not require a licence to access. Both rely on client peripheral-data collection and portal ingestion. For government clouds the policy is off by default. The purchase guide asks administrators to keep assignments within the one-to-three entitlement.

## What to check

- List the accounts holding Microsoft Teams Shared Space and Microsoft Teams Shared Space - Single in Users > Active users, and confirm none is a Teams Rooms device.
- Count paid licences on desks and BYOD rooms and confirm three Single Space licences have been acquired for each.
- Identify paid licences used on common area phones and other devices, which earn no Single Space licences.
- Confirm whether your billing account is MCA or EA before ordering Single Space licences.
- Review whether shared device accounts should keep cloud voicemail.
- Check the DeviceDataCollection setting in your TeamsBYODAndDesks policies and the BYOD Rooms and Desk management setting before relying on reports.
- Review who holds Pro Management portal roles that can view reports.

## Open questions

- Do Single Space licences appear automatically once a paid licence is provisioned, as the licensing page says, or must they be acquired, as the purchase guide says?
- Can tenants buying through CSP or Web Direct obtain Single Space licences, given the licensing page names only MCA billing accounts?
- Will desk usage reports in the Pro Management portal require a Shared Space licence when they leave preview?
- What happens to existing desk bookings and collected analytics when a licence is removed from a desk or room?

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls, second row / absence: Microsoft has not documented purchasing automation for paid Shared Space licences. | Found: To check out an order for a customer, get a reference to the cart using the cart and customer identifier. Finally, call the Create or CreateAsync functions to complete the order. | Fix: Replace controls[1].api and its rendered absence with kind 'rest', call 'POST /v1/customers/{customer-id}/carts/{cart-id}/checkout', docs 'https://learn.microsoft.com/partner-center/developer/checkout-a-cart'. Append to the note: 'Automation is CSP Partner Center purchasing only, not tenant self-service billing: partner credentials and an existing cart containing the paid Shared Space SKU and requested quantity are required.' Cite https://learn.microsoft.com/partner-center/developer/create-a-cart for cart preparation and quantity. The existing Shared Space licensing source explicitly lists CSP as a purchasing channel. | Source: https://learn.microsoft.com/partner-center/developer/checkout-a-cart
- [contradicted, blocker] controls[2].api; Governance controls, third row / absence: Microsoft has not documented purchasing automation for acquiring Single Space licences. | Found: POST | {baseURL}/v1/customers/{customer-id}/carts/{cart-id}/checkout HTTP/1.1 | Fix: Replace controls[2].api and its rendered absence with kind 'rest', call 'POST /v1/customers/{customer-id}/carts/{cart-id}/checkout', docs 'https://learn.microsoft.com/partner-center/developer/checkout-a-cart'. Replace the note with: 'Marketplace UI: MCA billing account; needs billing account administrator or billing profile contributor; selectable only once a paid licence is in the tenant. API: CSP Partner Center only, with partner credentials and an existing cart containing the eligible Single Space SKU and quantity.' Cite https://learn.microsoft.com/partner-center/developer/create-a-cart for cart preparation and https://learn.microsoft.com/partner-center/announcements/2026-february for the CSP Single Space SKUs and $0 price. This is not a tenant self-service Microsoft Graph purchasing API. | Source: https://learn.microsoft.com/partner-center/developer/checkout-a-cart
- [contradicted, blocker] Why it matters, first paragraph, rooms and occupancy reports / licensing: Rooms need a Teams Rooms, MTSS or MTSS-SS licence for occupancy reports. | Found: When a building meets these requirements, occupancy reports work for all rooms, desk pools, and desks in that building. Rooms and desks don't need their own space license for occupancy reports. | Fix: Replace 'rooms need a Teams Rooms, MTSS or MTSS-SS licence for autorelease and occupancy reports' with 'rooms need a Teams Rooms, MTSS or MTSS-SS licence for autorelease. Places occupancy reports instead require building-level eligibility: Teams Premium purchased before 1 April 2026, until renewal, or a Microsoft Teams Shared Space subscription and at least 10 individually licensed desks in the building. When the building qualifies, occupancy reports cover all its rooms, desk pools and desks without a separate space licence on each.' Cite https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements#places-analytics-license-requirements. | Source: https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[7].ui; Governance controls, eighth row / admin-path: Settings > Roles > role > Assignments > Add assignment reaches the Pro Management portal's role-assignment control. | Found: expand Settings > Roles. ... Select the role you want to assign. ... select Assignments > Add assignment. ... On the Members page ... On the Scope page ... On the Finish page ... choose Add assignment. | Fix: Complete controls[7].ui.path and the rendered route as 'Settings > Roles > role > Assignments > Add assignment > General settings > Members > Scope > Finish > Add assignment'. The existing route reaches the correct wizard but stops before its member and room-scope selections; see https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [supported, minor] Cost and licensing, Getting the free licences; Open questions, CSP and Web Direct / licensing: The licensing page states an MCA-only purchase requirement, leaving the concept page asking whether CSP customers can obtain Single Space. | Found: the Single Space license is only available for purchase with an MCA billing account. | Fix: Keep the attribution to the licensing page, but replace the CSP/Web Direct question with 'How does the MCA billing-account requirement apply to Web Direct purchases? Microsoft also identifies Single Space SKUs for CSP direct bill partners and distributors, priced at $0 from 1 April 2026.' Add https://learn.microsoft.com/partner-center/announcements/2026-february to sources. Its SKU Naming Update explicitly names that CSP audience and states that all Shared Space - Single Space products are priced at $0 from that date. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license
-->
