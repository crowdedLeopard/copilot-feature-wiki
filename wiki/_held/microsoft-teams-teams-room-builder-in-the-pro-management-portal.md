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
      path: "Settings > Roles > role > Assignments > Add assignment"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    api: null
    note: "Needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager or a custom role with role management. The wizard's Members page sets users or groups, and its Scope page sets rooms or room groups."
  - governs: "Which portal features a custom role can use, including Inventory management"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > Create role > Permissions > Role permissions"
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
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 46
  unconfirmed: 4
  contradicted: 4
  attempts: 1
  hash: "d60fb53227bec71b849a4b3441b78efc"
---

## What's changing

Microsoft has added a Teams room builder to the Teams Rooms Pro Management portal. It is a visual tool for designing Teams Rooms meeting spaces. The roadmap item says it helps IT managers design and configure traditional, signature and flex meeting spaces. It also offers equipment options and criteria filters for choosing devices and licences, and it is meant to simplify buying them.

At the time of writing (December 2026), Microsoft Learn has no page about a feature called the room builder, so what follows about its behaviour comes from the roadmap's description. The closest documented capability is **Standards and Room planner** in the same portal. There, administrators [build and curate room standards from smart recommendations](https://learn.microsoft.com/microsoftteams/rooms/standards-and-room-planner). They publish a standard to a region, site, building or room. Then they use the **Room planner** wizard to assign standards to rooms, either themselves or through a planning partner on record. A finished plan can be printed to PDF and shared with partners. Microsoft does not say whether the room builder extends this capability or is separate from it.

The roadmap record lists the item as Launched (General Availability), with a June CY2026 target, for Worldwide (Standard Multi-Tenant) only, on the Teams and Surface Devices and Web platforms.

## Why it matters

This is a planning and buying aid for whoever runs your meeting rooms. The roadmap describes no change for meeting users or room devices. The governance question is who can reach it. Pro Management portal access comes from Microsoft Entra roles and from the portal's own role-based access control (RBAC). Anyone with broad portal rights will probably see a tool that leads to device and licence purchases. Microsoft has not stated whether it is visible to every portal role on arrival.

If you plan room standards with an audio-visual partner, expect the room builder to become part of that conversation. Agree who approves a design before it turns into an order.

## Risk assessment

**Data exposure**
- The roadmap describes no new data flow. The documented Room planner can produce a plan that admins print to PDF and share with partners, and that plan contains room names and locations. Microsoft has not described what the room builder exports or shares.

**Security & identity**
- Portal access is limited to holders of the Global Administrator, Teams Administrator, Teams Devices Administrator or Global Reader Entra roles, or of a role assigned in the portal. Microsoft Learn does not say which portal permission governs the room builder. The Room planner wizard depends on the **Inventory management** permission.

**Autonomy & actions**
- No change. The tool acts only when an administrator uses it. How it starts a purchase, and under whose billing authority, is not yet documented.

**Change & support**
- Room standards and designs may now be drafted inside the portal rather than in partner tools. Agree who owns them so that you do not end up with competing standards.

## Cost and licensing

**Licence.** The roadmap item states the room builder is available with Teams Rooms Pro. The [Teams Rooms licences page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) shows that Microsoft Teams Rooms Pro Management is part of Teams Rooms Pro and not of Teams Rooms Basic. The related Standards and Room planner feature is documented as available with a Teams Rooms Pro or Teams Shared Device licence.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect cost.** The tool simplifies device and licence selection and purchase, so its output is new hardware and Teams Rooms licences. According to the [licence purchase guide](https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-license), Teams Rooms licences are bought in the Microsoft 365 admin center under **Billing > Purchase services**, with an account that has licence admin permissions. Microsoft has not documented how purchases started from the room builder are placed or billed.

## Scope

- **Who uses it:** administrators with access to the Teams Rooms Pro Management portal. That means holders of the Global Administrator, Teams Administrator, Teams Devices Administrator or Global Reader Entra roles, or of a role assigned in the portal. A Teams Administrator or Teams Devices Administrator assigned to an administrative unit cannot reach the portal.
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
- Check device and licence orders in the Microsoft 365 admin center against approved room plans.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users or security groups hold a Pro Management portal role, and over which rooms</strong><br><small>Tenant</small><br><small class="controls__note">Needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager or a custom role with role management. The wizard's Members page sets users or groups, and its Scope page sets rooms or room groups.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › role › Assignments › Add assignment <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which portal features a custom role can use, including Inventory management</strong><br><small>Tenant</small><br><small class="controls__note">Inventory management controls the Room planner wizard. Microsoft has not documented whether it also governs the room builder.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › Create role › Permissions › Role permissions <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Teams Rooms Pro Management portal has its own RBAC. To create or assign portal roles you need Global Administrator, Teams Administrator or Teams Rooms Pro Manager. Entra built-in roles are managed in the Microsoft Entra admin center, not in the portal. The Standards and Room planner page says the Room planner wizard is enabled by default for the Managed Service Administrator role. For other built-in roles it is controlled by the **Inventory management** permission. Microsoft has not documented which permission governs the room builder, or whether there is a setting to hide it. Microsoft Learn documents no PowerShell or API for portal roles at the time of writing (December 2026).

## Open questions

- Is the room builder part of Standards and Room planner, or a separate tool with its own permission? Watch the Standards and Room planner page on Learn.
- Which portal permission controls access to the room builder, and can it be hidden from some roles?
- When the room builder simplifies device and licence purchase, does it place orders itself or hand off to the Microsoft 365 admin center or a partner, and who has to approve them?
- Is it visible to every portal role on arrival, including Global Reader holders?

<!-- rationale
risk: Low. The roadmap describes an admin design tool inside the Pro Management portal, with no change to meetings or user data. The open point is who can start device and licence purchases from it.
cost: Low. The roadmap says it is available with Teams Rooms Pro, the licence that includes Pro Management. Any cost comes from the devices and Teams Rooms licences bought from the plans it produces.
impact: Low. Only administrators who use the Teams Rooms Pro Management portal notice it. The roadmap describes no change to meetings or room devices.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn has no page about a feature called the room builder. | Found: **Microsoft Teams: Teams room builder in the Pro Management portal:** The Teams room builder is a user-friendly, visually engaging tool to help IT managers design and configure Teams Rooms traditional, signature, and flex meeting spaces. | Fix: Replace the opening sentence with 'Microsoft Learn's June 17, 2026 Teams admin release notes describe the room builder in the same terms as the roadmap; they do not give its configuration steps.' Cite https://learn.microsoft.com/officeupdates/teams-admin#june-17,-2026. | Source: https://learn.microsoft.com/officeupdates/teams-admin#june-17,-2026
- [contradicted, blocker] Scope: Who uses it / role: A Teams Administrator or Teams Devices Administrator assigned to an administrative unit cannot reach the portal. | Found: In such cases, consider assigning the users to the Teams Rooms Pro Management built-in roles (**Teams Rooms Pro Manager**, **Site Lead**, and **Site Technician**) or create a custom role. | Fix: Replace the sentence with 'Administrative-unit-scoped Teams Administrator and Teams Devices Administrator assignments do not grant portal access; those users can instead be assigned a Teams Rooms Pro Management built-in role or a custom role.' | Source: https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service
- [contradicted, blocker] Governance controls: role assignment; controls[0].note / consistency: The prose requires one of three named roles to assign portal roles, whereas the control note also permits a custom role with role management. | Found: To create or assign portal roles you need Global Administrator, Teams Administrator or Teams Rooms Pro Manager. / Needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager or a custom role with role management. | Fix: Replace the prose sentence with 'To create portal roles you need Global Administrator, Teams Administrator or Teams Rooms Pro Manager; to assign roles, a custom role with role management permissions also qualifies.' This matches https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac.
- [unsupported, blocker] Risk assessment: Autonomy & actions / default: The room builder acts only when an administrator uses it. | Found: Searched: '"Teams room builder" automatic administrator actions PDF room names locations' and 'Teams room builder default enabled Inventory management permission hide access roles'; read roadmap and Teams admin June 17 excerpt. Neither specifies when it acts or excludes automatic actions. | Fix: Replace 'No change. The tool acts only when an administrator uses it.' with 'Microsoft has not stated what the room builder does on arrival without administrator action.' Retain the separate purchase-authority documentation gap.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The Room planner PDF contains room names and locations. | Found: Searched: 'Teams Rooms Room planner PDF exported plan room names locations'; read standards-and-room-planner and returned rooms-plan excerpts. The Room planner text identifies room selections and PDF export but does not specify the exported PDF's fields. | Fix: Remove ', and that plan contains room names and locations'. The cited page supports printing the plan to PDF and sharing it, but does not enumerate its contents.
- [unsupported, major] Cost and licensing: Indirect cost / behaviour: The room builder's output is new hardware and Teams Rooms licences. | Found: Searched: 'Teams room builder licensing pricing meter purchase orders billing export PDF'; read roadmap and Teams admin June 17 excerpt. They say selection and purchase are simplified, not that using the tool necessarily produces hardware or licences. | Fix: Replace 'The tool simplifies device and licence selection and purchase, so its output is new hardware and Teams Rooms licences.' with 'The roadmap says the tool simplifies device and licence selection and purchase; budget separately for any purchases made from its recommendations.'
- [unsupported, blocker] rationale: cost / cost: Any cost comes from devices and Teams Rooms licences bought from the room builder's plans. | Found: Searched: '"Teams room builder" licensing meter price'; read rooms-licensing and Teams admin June 17 excerpt. Inclusion with Teams Rooms Pro is supported, but no passage says purchases are the only possible cost or excludes administrator time. | Fix: Replace the rationale's second sentence with 'Allow for administrator planning time and any devices or Teams Rooms licences purchased from the resulting plans.' Keep the supported Teams Rooms Pro entitlement sentence and the low rating.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance: Before rollout; rendered controls table / admin-path: Portal role assignment is reached through Settings > Roles > role > Assignments > Add assignment. | Found: expand **Settings** > **Roles**. 2. Select the role you want to assign. 3. In the role pane, select **Assignments** > **Add assignment**. | Fix: Extend controls[0].ui.path to 'Settings > Roles > role > Assignments > Add assignment > General settings > Members > Scope' so it reaches the pages that select members and rooms. The existing note correctly explains what those pages set. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [supported, minor] controls[1].ui; rendered controls table / admin-path: Custom-role permissions are configured through Settings > Roles > Create role > Permissions > Role permissions. | Found: go to **Settings** > **Roles**. 2. Select **Create role**. 4. On the **Permissions** page, under **Role permissions**, choose the permissions for this role | Fix: Set controls[1].ui.path to 'Settings > Roles > Create role > General settings > Permissions > Role permissions'. General settings contains the role-name and description fields before the Permissions page. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [supported, minor] Cost and licensing: Indirect cost / admin-path: Teams Rooms licences can be purchased through Microsoft 365 admin center > Billing > Purchase services. | Found: In the admin center, go to the **Billing** > Purchase services page. On the **Purchase services** page, type in **Teams Rooms** in the search box and press enter. Select **Details** under either **Teams Rooms Basic** or **Teams Rooms Pro**. | Fix: Extend the wording to 'Teams Rooms licences can be bought in the Microsoft 365 admin center under Billing > Purchase services; search for Teams Rooms and select Details under Teams Rooms Basic or Teams Rooms Pro.' This supplies the rest of the route documented by the cited guide. | Source: https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-license
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist tells administrators to check orders in the Microsoft 365 admin center, but no controls-table row covers that check. | Found: Check device and licence orders in the Microsoft 365 admin center against approved room plans. / The controls table contains only portal role assignments and custom-role permissions. | Fix: Replace the checklist bullet with 'Reconcile device and licence purchases with approved room plans through your procurement process.' This removes the unsupported implication of an admin-center control covering both types of orders without adding a control row.
- [supported, minor] Cost and licensing: Licence / licensing: Standards and Room planner is documented as available with Teams Rooms Pro or Teams Shared Device. | Found: This feature is available with a Teams Rooms Pro or Teams Shared Device license. | Fix: Replace the sentence with 'The Standards and Room planner page lists Teams Rooms Pro or Teams Shared Device; the latter is now named Microsoft Teams Shared Space.' Add https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license, whose text says the previous name applied before April 2026. | Source: https://learn.microsoft.com/microsoftteams/rooms/standards-and-room-planner
-->
