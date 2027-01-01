---
title: "Microsoft Teams Rooms: room builder for designing meeting spaces in the Pro Management portal"
slug: "microsoft-teams-teams-room-builder-in-the-pro-management-portal"
roadmapId: 561549
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A design tool in the Teams Rooms Pro Management portal helps room administrators plan traditional, signature and flex rooms and pick devices and licences. The roadmap describes no change for meeting users. Check who holds portal roles."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The roadmap item states the room builder is available with Teams Rooms Pro, the licence that includes Teams Rooms Pro Management. Microsoft has not published anything more specific about licensing for this feature."
audiences: ["m365-admin","service-owner","finops"]
tags: ["teams-rooms","pro-management-portal","teams","licensing"]
sources:
  - title: "Microsoft 365 Roadmap: Teams room builder in the Pro Management portal"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561549"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin#june-17,-2026"
    kind: "learn"
  - title: "Standards and Room planner"
    url: "https://learn.microsoft.com/microsoftteams/rooms/standards-and-room-planner"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Accessing the Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "Step 1 - Purchase a license for the Teams Rooms console"
    url: "https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-license"
    kind: "learn"
videos: []
related: ["microsoft-teams-ai-assistant-for-admins-in-the-pro-management-portal","microsoft-teams-pro-management-portal-analytics-and-reports-design-refresh","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p","licensing"]
controls:
  - governs: "Which users or security groups hold a Pro Management portal role, and over which rooms"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > role > Assignments > Add assignment > General settings > Members > Scope"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    api: null
    note: "Needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager or a custom role with role management. The wizard's Members page sets users or groups, and its Scope page sets rooms or room groups."
  - governs: "Which portal features a custom role can use, including Inventory management"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > Create role > General settings > Permissions > Role permissions"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    api: null
    note: "Inventory management controls the Room planner wizard. Microsoft has not documented whether it also governs the room builder."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-23T23:15:39"
changes:
  - date: "2026-12-06"
    note: "New briefing on the Teams room builder in the Teams Rooms Pro Management portal, launched according to the roadmap."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 54 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected held statements: cited the June 2026 Teams admin release notes, fixed the administrative-unit and role-assignment wording, narrowed claims on default behaviour, plan contents and purchase costs, and completed two portal paths."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 74 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 70 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 69
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c79f7190829d0d47d36a1b196ad2707d"
---

## What's changing

Microsoft has added a Teams room builder to the Teams Rooms Pro Management portal. It is a visual tool for designing Teams Rooms meeting spaces. The roadmap item says it helps IT managers design and configure traditional, signature and flex meeting spaces. It also offers equipment options and criteria filters for choosing devices and licences, and it is meant to simplify buying them.

[Microsoft Learn's June 17, 2026 Teams admin release notes](https://learn.microsoft.com/officeupdates/teams-admin#june-17,-2026) describe the room builder in the same terms as the roadmap; they do not give its configuration steps. The closest documented capability is **Standards and Room planner** in the same portal. There, administrators [build and curate room standards from smart recommendations](https://learn.microsoft.com/microsoftteams/rooms/standards-and-room-planner). They publish a standard to a region, site, building or room. Then they use the **Room planner** wizard to assign standards to rooms, either themselves or through a planning partner on record. A finished plan can be printed to PDF and shared with partners. Microsoft does not say whether the room builder extends this capability or is separate from it.

The roadmap record lists the item as Launched (General Availability), with a June CY2026 target, for Worldwide (Standard Multi-Tenant) only, on the Teams and Surface Devices and Web platforms.

## Why it matters

This is a planning and buying aid for whoever runs your meeting rooms. The roadmap describes no change for meeting users or room devices. The governance question is who can reach it. Pro Management portal access comes from Microsoft Entra roles and from the portal's own role-based access control (RBAC). Anyone with broad portal rights will probably see a tool that leads to device and licence purchases. Microsoft has not stated whether it is visible to every portal role on arrival.

If you plan room standards with an audio-visual partner, expect the room builder to become part of that conversation. Agree who approves a design before it turns into an order.

## Risk assessment

**Data exposure**
- The roadmap describes no new data flow. The documented Room planner can produce a plan that admins print to PDF and share with partners. Microsoft has not described what the room builder exports or shares.

**Security & identity**
- Portal access is limited to holders of the Global Administrator, Teams Administrator, Teams Devices Administrator or Global Reader Entra roles, or of a role assigned in the portal. Microsoft Learn does not say which portal permission governs the room builder. The Room planner wizard depends on the **Inventory management** permission.

**Autonomy & actions**
- Microsoft has not stated what the room builder does on arrival without administrator action. How it starts a purchase, and under whose billing authority, is not yet documented.

**Change & support**
- Room standards and designs may now be drafted inside the portal rather than in partner tools. Agree who owns them so that you do not end up with competing standards.

## Cost and licensing

**Licence.** The roadmap item states the room builder is available with Teams Rooms Pro. The [Teams Rooms licences page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) shows that Microsoft Teams Rooms Pro Management is part of Teams Rooms Pro and not of Teams Rooms Basic. The Standards and Room planner page lists Teams Rooms Pro or Teams Shared Device; the latter is now named [Microsoft Teams Shared Space](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license).

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect cost.** The roadmap says the tool simplifies device and licence selection and purchase; budget separately for any purchases made from its recommendations. According to the [licence purchase guide](https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-license), Teams Rooms licences can be bought in the Microsoft 365 admin center under **Billing > Purchase services**, with an account that has licence admin permissions; search for Teams Rooms and select **Details** under Teams Rooms Basic or Teams Rooms Pro. Microsoft has not documented how purchases started from the room builder are placed or billed.

## Scope

- **Who uses it:** administrators with access to the Teams Rooms Pro Management portal. That means holders of the Global Administrator, Teams Administrator, Teams Devices Administrator or Global Reader Entra roles, or of a role assigned in the portal. Administrative-unit-scoped Teams Administrator and Teams Devices Administrator assignments do not grant portal access; those users can instead be assigned a Teams Rooms Pro Management built-in role or a custom role.
- **Licence:** Teams Rooms Pro, according to the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Teams and Surface Devices, and Web.
- **Room types:** traditional, signature and flex meeting spaces, according to the roadmap item.

## Governance guidance

### Before rollout
- List who holds portal roles under Settings > Roles in the Teams Rooms Pro Management portal, including Microsoft Entra Global Reader holders, who have read-only access.
- Decide who in facilities, IT or procurement may approve a room design before it becomes a device or licence order.

### At rollout
- Open the portal as a Teams Rooms Pro Manager to see where the room builder appears and which permission it relies on.
- Restrict Inventory management to the custom roles of the people who plan rooms, if the room builder uses that permission as the Room planner does.

### After rollout
- Compare designs made in the room builder with your published room standards, so that devices outside your standards are noticed before purchase.
- Reconcile device and licence purchases with approved room plans through your procurement process.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users or security groups hold a Pro Management portal role, and over which rooms</strong><br><small>Tenant</small><br><small class="controls__note">Needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager or a custom role with role management. The wizard's Members page sets users or groups, and its Scope page sets rooms or room groups.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › role › Assignments › Add assignment › General settings › Members › Scope <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which portal features a custom role can use, including Inventory management</strong><br><small>Tenant</small><br><small class="controls__note">Inventory management controls the Room planner wizard. Microsoft has not documented whether it also governs the room builder.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › Create role › General settings › Permissions › Role permissions <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Teams Rooms Pro Management portal has its own RBAC. To create portal roles you need Global Administrator, Teams Administrator or Teams Rooms Pro Manager; to assign roles, a custom role with role management permissions also qualifies. Entra built-in roles are managed in the Microsoft Entra admin center, not in the portal. The Standards and Room planner page says the Room planner wizard is enabled by default for the Managed Service Administrator role. For other built-in roles it is controlled by the **Inventory management** permission. Microsoft has not documented which permission governs the room builder, or whether there is a setting to hide it. Microsoft Learn documents no PowerShell or API for portal roles at the time of writing (December 2026).

## Open questions

- Is the room builder part of Standards and Room planner, or a separate tool with its own permission? Watch the Standards and Room planner page on Learn.
- Which portal permission controls access to the room builder, and can it be hidden from some roles?
- When the room builder simplifies device and licence purchase, does it place orders itself or hand off to the Microsoft 365 admin center or a partner, and who has to approve them?
- Is it visible to every portal role on arrival, including Global Reader holders?

<!-- rationale
risk: Low. The roadmap describes an admin design tool inside the Pro Management portal, with no change to meetings or user data. The open point is who can start device and licence purchases from it.
cost: Low. The roadmap says it is available with Teams Rooms Pro, the licence that includes Pro Management. Allow for administrator planning time and any devices or Teams Rooms licences purchased from the resulting plans.
impact: Low. Only administrators who use the Teams Rooms Pro Management portal notice it. The roadmap describes no change to meetings or room devices.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Portal role assignment follows Settings > Roles > role > Assignments > Add assignment > General settings > Members > Scope. | Found: expand Settings > Roles. ... Select the role you want to assign. ... select Assignments > Add assignment. ... On the General settings page ... On the Members page ... On the Scope page, in the Search for room or room group box | Fix: Extend controls[0].ui.path and its rendered table path to 'Settings > Roles > role > Assignments > Add assignment > General settings > Members > Scope > Search for room or room group', as documented at https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [unsupported, minor] rationale: risk / behaviour: The room builder makes no change to meetings or user data. | Found: Searched: "room builder" "Teams"; "room builder" "Teams" "data" "meetings". Read roadmap, June 17 release entry and Standards and Room planner; they describe an admin design tool but do not guarantee no change to meetings or user data. | Fix: Replace the first risk-rationale sentence with 'Low. The roadmap describes an admin design tool inside the Pro Management portal.' Keep the following sentence about the open purchase-authority question.
-->
