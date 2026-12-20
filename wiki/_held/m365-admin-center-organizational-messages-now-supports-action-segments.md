---
title: "Microsoft 365 admin center: target organizational messages with Action Segments"
slug: "m365-admin-center-organizational-messages-now-supports-action-segments"
roadmapId: 503563
topic: "governance"
products: ["Microsoft 365 admin center"]
summary: "Organizational messages can now be aimed at Copilot-licensed users who have been inactive, using two predefined usage segments. Launched; it affects admins and message authors and needs no admin action."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: "December CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Advanced targeting, which includes Usage, needs a tenant with Microsoft 365 E3 or E5, Office 365 E3 or E5, or Windows Enterprise E3 or E5. The segments cover users with a Microsoft Copilot licence. No separate price or meter for Action Segments is documented at the time of writing (November 2026)."
audiences: ["m365-admin","change-adoption"]
tags: ["organizational-messages","m365-admin-center","adoption","m365-copilot","licensing"]
sources:
  - title: "Organizational messages in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365"
    kind: "learn"
  - title: "Organizational messages in Microsoft 365 FAQ"
    url: "https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365-faq"
    kind: "learn"
  - title: "Assign Microsoft Entra roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 503563"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503563"
    kind: "roadmap"
videos: []
related: ["m365-admin-center-organizational-messages-now-supports-email-messages","m365-admin-center-organizational-messages-now-supports-hybrid-joined-devices"]
controls:
  - governs: "Whether a message is targeted by usage segment (Usage audience)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Show all > Reports > Organizational messages > Top actions > Create a message > Objective > Adoption > Location > Windows Spotlight > Template > Create your own > Customize > Recipients > Select message recipients > Target audience > Usage"
      docs: "https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365"
    api: null
    note: "Offered only when the tenant has a qualifying E3 or E5 licence. Usage does not require Adoption Score group-level insights. Segments: Inactive Copilot users; Inactive Copilot users in Teams."
  - governs: "Who can write and schedule organizational messages"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Show all > Users > Active users > user > Roles > Manage roles > Admin center access > Show all by category > Other > Organizational Messages Writer"
      docs: "https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365-faq"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "The Organizational Messages Approver role is assigned the same way. The request body sets principalId, roleDefinitionId and directoryScopeId."
  - governs: "Cancelling or deleting a scheduled or active message"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Show all > Reports > Organizational messages > Manage messages"
      docs: "https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365"
    api: null
    note: "Learn lists cancel, delete, approve and copy as the actions available from Manage messages."
confidence: "medium"
created: "2026-11-23"
updated: "2026-11-23"
roadmapModified: "2026-07-13T23:07:14"
changes:
  - date: "2026-11-23"
    note: "First briefing for roadmap item 503563: Action Segments targeting in organizational messages."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Corrected after the independent check: default state is now a per-message author choice, the Usage audience path includes the wizard steps, and the autonomy statement and two checklist items were narrowed."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-20"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "107d765b32fe5bfefa7b79485a5be1c3"
---

## What's changing

Organizational messages in the Microsoft 365 admin center can now be targeted by user activity as well as by Microsoft Entra group. The roadmap item calls this Action Segments: dynamic, pre-defined usage segments that go beyond static group definitions. On Microsoft Learn the option appears as **Usage** under **Target audience** in the **Recipients** step of the **Create a message** wizard.

Learn says that for general availability there are two predefined segments. **Inactive Copilot users** is all users with a Microsoft Copilot licence who have not used Copilot in the prior 28 days. **Inactive Copilot users in Teams** is all users with a Microsoft Copilot licence who have not used Copilot in Teams in the prior 30 days. Learn lists Usage as available for Windows Spotlight, Taskbar, Notification Center and Microsoft Teams notifications.

The same Learn page also says Teams notification channels only support recipient selection via Microsoft Entra groups, which does not match the previous sentence. Treat Teams delivery of Usage targeting as something to test before relying on it (see open questions).

The roadmap record gives the status as Launched, with a preview target of December CY2025 and a general availability target of May CY2026. It lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform. The record gives no default state, and no Message Center post was supplied with it.

## Why it matters

For an administrator running a Copilot adoption campaign, the segments replace a manual step: instead of building and maintaining an Entra group of inactive users, an author can pick a Usage audience when scheduling the message. That makes the message list reflect Copilot usage that you did not curate, so expect recipients to change as people start or stop using Copilot.

Qualifying message authors can select Usage in the message wizard without enabling advanced targeting of organizational messages. Authors with the Organizational Messages Writer role will see a new audience choice if the tenant meets the licence condition. The practical decisions are who holds that role, whether approvers review messages, and whether your Windows and Teams surfaces are set up to receive them.

## Risk assessment

**Data exposure**

- Segment membership comes from Copilot usage: a user is in a segment when they hold a Microsoft Copilot licence and have not used Copilot in the stated window. Learn does not describe which per-user usage details an author can see when choosing a segment. The **Manage messages** table shows aggregate figures per message (Total messages seen, clicks, dismisses, clickthrough rate).

**Security & identity**

- Creating a message needs the Organizational Messages Writer role, and approving customised messages needs the Organizational Messages Approver role. Keep both role holders to the people who run adoption communications, because a message reaches Windows surfaces and Teams under your organisation's name.
- For Windows surfaces, recipients must be on Microsoft Entra ID-joined or Microsoft Entra hybrid joined devices.

**Autonomy & actions**

- Usage is an audience choice in a message that an author creates and schedules. Authors can cancel or delete a message from **Manage messages**.

**Change & support**

- Windows delivers messages on a pull model, so a message can take 24 or more hours to reach a device. Expect support questions about messages that arrive late or not at all.
- Segment targeting excludes users without a Copilot licence by definition, so unlicensed users never receive a message aimed at these segments.
- Learn says government environments such as GCC or GCC-H are not supported for organizational messages at this time, and the roadmap record lists only the Worldwide cloud.

## Cost and licensing

Learn lists "Advanced targeting by group level aggregates, including Department, Location, Company, and Usage" among the advanced features of organizational messages. Those features are available when the tenant has at least one of: Microsoft 365 E3 or E5, Office 365 E3 or E5, or Windows Enterprise E3 or E5. Source: [Organizational messages in the Microsoft 365 admin center](https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365).

The two predefined segments only include users who hold a Microsoft Copilot licence, so the segments are empty for anyone without one. The Learn page documents no separate price or meter for Action Segments at the time of writing (November 2026). The indirect cost is the time of message authors and approvers, plus any Intune policy work needed for Windows surfaces.

## Scope

**Users:** the segments cover users with a Microsoft Copilot licence who have not used Copilot in the prior 28 days (30 days for Teams). Message recipients need access to the Microsoft products the message is delivered to, and need no Entra role.

**Roles:** Organizational Messages Writer to author, Organizational Messages Approver to approve customised messages.

**Platforms and surfaces:** the admin centre experience is on the web. Learn lists Usage as available for Windows Spotlight, Taskbar, Notification Center and Microsoft Teams notifications. Windows channels require Windows 11, version 25H2 or 24H2 Enterprise, and Learn says Taskbar delivery needs KB5094126.

**Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Learn says GCC and GCC-H are not supported at this time.

**Prerequisites:** the licence condition above. Learn says Usage targeting does not require the Adoption Score group-level insights that the Companies, Departments and Locations options depend on.

## Governance guidance

### Before rollout

- Confirm the tenant holds one of the licences that unlock advanced targeting; if it does not, the Usage option is part of the advanced features that Learn says are restricted to those tenants.
- Decide which people hold the Organizational Messages Writer and Organizational Messages Approver roles, and assign them in the Microsoft 365 admin center.

### At rollout

- Create a test message with Target audience set to Usage and the Inactive Copilot users segment, and confirm who receives it before scheduling a wider campaign.
- Test Teams delivery of a Usage-targeted message separately, because Learn gives two different statements about Teams channels.
- Route customised messages through a holder of the Organizational Messages Approver role before they are scheduled.

### After rollout

- Cancel any message that is no longer needed from **Manage messages**.
- Re-check the Learn page for new predefined segments beyond the two listed for general availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a message is targeted by usage segment (Usage audience)</strong><br><small>Tenant</small><br><small class="controls__note">Offered only when the tenant has a qualifying E3 or E5 licence. Usage does not require Adoption Score group-level insights. Segments: Inactive Copilot users; Inactive Copilot users in Teams.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Show all › Reports › Organizational messages › Top actions › Create a message › Objective › Adoption › Location › Windows Spotlight › Template › Create your own › Customize › Recipients › Select message recipients › Target audience › Usage <a href="https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can write and schedule organizational messages</strong><br><small>User</small><br><small class="controls__note">The Organizational Messages Approver role is assigned the same way. The request body sets principalId, roleDefinitionId and directoryScopeId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Show all › Users › Active users › user › Roles › Manage roles › Admin center access › Show all by category › Other › Organizational Messages Writer <a href="https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365-faq" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Cancelling or deleting a scheduled or active message</strong><br><small>Tenant</small><br><small class="controls__note">Learn lists cancel, delete, approve and copy as the actions available from Manage messages.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Show all › Reports › Organizational messages › Manage messages <a href="https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Role assignment is the practical gate: Learn says authors need the Organizational Messages Writer role and approvers the Organizational Messages Approver role, and the Microsoft 365 admin center steps assign either. The licence condition for advanced features decides whether the Usage option is offered.

Microsoft Learn documents no API for authoring, targeting or cancelling organizational messages at the time of writing (November 2026), so the first and third rows have no automation side. The Microsoft Graph call in the second row is the general call for assigning a Microsoft Entra role; Learn's example on that page uses the Billing Administrator role.

## Open questions

- Does Usage targeting work on Teams notifications? The Learn page lists Usage as available for Microsoft Teams notifications and also says Teams notification channels only support Microsoft Entra group selection. Watch the Learn page for a correction.
- Which Action Segments beyond Inactive Copilot users and Inactive Copilot users in Teams will be added after general availability?
- How often is segment membership recalculated, and can an author see which users are in a segment before scheduling?

<!-- rationale
risk: Low. It adds a way for message authors to choose recipients by Copilot usage; the two segments hold only users with a Microsoft Copilot licence, and authoring is gated by the Organizational Messages Writer role.
cost: Low. The Learn page ties advanced targeting, including Usage, to Microsoft 365, Office 365 or Windows Enterprise E3 or E5 licences and documents no separate meter; the cost is author and approver time.
impact: Low. Admins and message authors choose it; end users notice only a message an author aims at them, which for these segments means Copilot-licensed users who have not used Copilot recently.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; Scope; controls[0].note; Before rollout; rationale: cost / licensing: Usage advanced targeting requires a tenant with Microsoft 365 E3/E5, Office 365 E3/E5 or Windows Enterprise E3/E5, and is offered only to tenants with a qualifying E3 or E5 licence. | Found: Microsoft 365 E3, E5, or E7 license Office 365 E3, Office 365 E5, or Office 365 E7 license Windows Enterprise E3, E5, or E7 license | Fix: Replace the qualifying-licence requirement wherever repeated with: 'Usage is an advanced feature available when the tenant has at least one Microsoft 365 E3, E5, or E7 licence, Office 365 E3, E5, or E7 licence, or Windows Enterprise E3, E5, or E7 licence.' Replace 'qualifying E3 or E5 licence' in controls[0].note and the rendered table with 'qualifying E3, E5, or E7 licence'; include E7 in the before-rollout requirement and cost rationale. | Source: https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; Cost and licensing; controls[0].note / licensing: The included licensing model reflects access to Usage as an advanced feature under a qualifying existing product licence. | Found: Admins and users can access these advanced features for organizational messages when the tenant has at least one of the following licenses: | Fix: Keep licensing.model as 'included'. Append to controls[0].note and its rendered note: 'The main Learn page includes Office 365 in its general advanced-features requirement, but the FAQ says Windows custom messages require Windows Enterprise E3, E5, or E7, or Microsoft 365 E3, E5, or E7; check this distinction for the Windows Spotlight > Create your own route.' Cite https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365-faq. | Source: https://learn.microsoft.com/microsoft-365/admin/misc/organizational-messages-microsoft-365
-->
