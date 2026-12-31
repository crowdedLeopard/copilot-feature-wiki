---
title: "Microsoft Graph: read and write users' working hours and work location"
slug: "m365-app-graph-api-support-for-working-hours-and-location"
roadmapId: 503315
topic: "modern-work"
products: ["Microsoft 365 app"]
summary: "Microsoft Graph v1.0 now exposes users' work hours and location (Places work plans). Apps can read every user's plan with an admin-consented permission; writes are delegated only. Review app consent and location-detail settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Work plans are a Core Places feature for users with Microsoft 365 Business Basic, Standard or Premium; Microsoft 365 or Office 365 E1, E3 and E5; Microsoft 365 or Office 365 for Education A1, A3 and A5; Microsoft 365 for frontline workers F1 and F3; or Teams Enterprise, Essentials or standalone. No separate licence or meter is published for the Graph endpoints."
audiences: ["m365-admin","security","service-owner"]
tags: ["microsoft-graph","microsoft-places","outlook","teams","exchange","privacy","entra-id","app-consent"]
sources:
  - title: "Microsoft 365 Roadmap 503315"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503315"
    kind: "roadmap"
  - title: "workHoursAndLocationsSetting resource type"
    url: "https://learn.microsoft.com/graph/api/resources/workhoursandlocationssetting?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update workHoursAndLocationsSetting"
    url: "https://learn.microsoft.com/graph/api/workhoursandlocationssetting-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "workHoursAndLocationsSetting: occurrencesView"
    url: "https://learn.microsoft.com/graph/api/workhoursandlocationssetting-occurrencesview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create workPlanOccurrence"
    url: "https://learn.microsoft.com/graph/api/workhoursandlocationssetting-post-occurrences?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Graph permissions reference"
    url: "https://learn.microsoft.com/graph/permissions-reference"
    kind: "learn"
  - title: "Configure how users consent to applications"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "User work location in Teams"
    url: "https://learn.microsoft.com/microsoftteams/user-work-location-in-teams"
    kind: "learn"
  - title: "workPlanRecurrence resource type"
    url: "https://learn.microsoft.com/graph/api/resources/workplanrecurrence?view=graph-rest-1.0"
    kind: "learn"
  - title: "workPlanOccurrence resource type"
    url: "https://learn.microsoft.com/graph/api/resources/workplanoccurrence?view=graph-rest-1.0"
    kind: "learn"
  - title: "List recurrences"
    url: "https://learn.microsoft.com/graph/api/workhoursandlocationssetting-list-recurrences?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create workPlanRecurrence"
    url: "https://learn.microsoft.com/graph/api/workhoursandlocationssetting-post-recurrences?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update workPlanRecurrence"
    url: "https://learn.microsoft.com/graph/api/workplanrecurrence-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update workPlanOccurrence"
    url: "https://learn.microsoft.com/graph/api/workplanoccurrence-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Get workHoursAndLocationsSetting"
    url: "https://learn.microsoft.com/graph/api/workhoursandlocationssetting-get?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether users can consent to apps that request delegated permissions such as Calendars.Read (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent?pivots=ms-graph"
    kind: "learn"
  - title: "Level of work location detail returned to colleagues as part of a user's availability (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-app-microsoft-places-support-to-gcc-high"]
controls:
  - governs: "Whether users can consent to apps that request delegated permissions such as Calendars.Read"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Applications > Enterprise apps > Consent and permissions > User consent settings > User consent for applications"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authorizationPolicy"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent?pivots=ms-graph"
    note: "Request body sets defaultUserRolePermissions permissionGrantPoliciesAssigned. Privileged Role Administrator; Global Administrator in the admin center. Affects future consent only."
  - governs: "Level of work location detail returned to colleagues as part of a user's availability"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxCalendarConfiguration -Identity <MailboxIdParameter> -LocationDetailsInFreeBusy Building"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    note: "Available only in the cloud-based service. Values None, Building, Desk (default Desk). Organization Management or Recipient Management role group."
  - governs: "Maximum work location detail a user shares with colleagues (maxSharedWorkLocationDetails)"
    scope: "user"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /v1.0/me/settings/workHoursAndLocations"
      docs: "https://learn.microsoft.com/graph/api/workhoursandlocationssetting-update?view=graph-rest-1.0"
    note: "Delegated only; request body sets maxSharedWorkLocationDetails (none, approximate, specific). Through /users/{id} the ID must be the signed-in user's."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-12-03"
    note: "New briefing: Graph work hours and locations endpoints, their permissions, the user consent setting and the location-detail controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the eligible-plan list in the licensing notes to match the Places licence page; noted that the Get setting and List recurrences pages list application permissions as not supported; moved the admin-consent advice out of the checklist."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 83 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 78
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "507353022edccc6949a42db52d21034c"
---

## What's changing

Microsoft Graph now has a **work hours and locations** resource for each user: the working hours and work location plan (work plan) that users set up in Outlook and that also appears in Teams. The roadmap item states that Microsoft is adding support in Microsoft Graph to read and write users' Working Hours and Location.

The v1.0 reference documents a settings object (`workHoursAndLocationsSetting`) with one property, **maxSharedWorkLocationDetails**, which controls the level of work location detail a user shares with colleagues (`none`, `approximate` or `specific`). Beneath it sit **recurrences** (the recurring weekly plan) and **occurrences** (individual days), which apps can list, create and update. Only time-off occurrences can be created directly; other occurrences are generated from recurrences.

Reading and writing differ. Every write operation (update the setting, create or update a recurrence or occurrence) supports delegated permissions only, and when called through `/users/{id}` the ID must be the signed-in user's own. Reading occurrences in a date range (`occurrencesView`) also supports the application permissions **Calendars.Read.All** and **Calendars.ReadWrite.All** through `/users/{id}`, so a background service can read anyone's plan. The permissions reference describes Calendars.ReadWrite.All as allowing an app to read, create, update and delete work hours and locations for all users, while the individual write pages list application permissions as not supported. The two disagree; treat app-only writes as unavailable until they match.

The roadmap record lists the item as **Launched**, General Availability, targeted for December CY2025, for the Worldwide cloud and the Web platform. The Graph reference pages show the APIs in the global service, US Government L4 and US Government L5 (DOD), and not in China operated by 21Vianet.

## Why it matters

Work location says which building, and with Places configured which desk, a person plans to be at on a given day. An app granted Calendars.Read.All can pull the forward schedule of every user, which is useful for desk planning and facilities tools and sensitive if it lands in the wrong system. The grant needs admin consent, so the decision sits with whoever approves application permissions in Microsoft Entra. Grant admin consent for Calendars.Read.All only to named facilities or planning apps, and record the business owner of each.

Delegated reads are easier to obtain. Calendars.Read and Calendars.ReadWrite do not require admin consent, and by default Microsoft Entra lets every user consent to permissions that do not need an administrator. Under the default consent setting, a user can grant a third-party app delegated access to read and change their own work plan.

## Risk assessment

**Data exposure**
- Application permission Calendars.Read.All lets an app read work hours and locations settings, recurrences and occurrences for all users without a signed-in user. However, the Get workHoursAndLocationsSetting and List recurrences operation references list application permissions as not supported; occurrencesView explicitly supports app-only reads. Admin consent is required. Review which apps hold it before approving facilities or analytics tools.
- The Exchange setting LocationDetailsInFreeBusy (default `Desk`) controls how much work location detail is returned as part of a user's availability. Microsoft does not say whether it also limits what these endpoints return to an app.

**Security & identity**
- Delegated Calendars.Read and Calendars.ReadWrite need no admin consent, so the tenant's user consent setting decides whether users can grant them to unvetted apps (controls table, first row).

**Autonomy & actions**
- An app acting for a signed-in user can create recurrences and time-off occurrences and change that user's sharing level. The write reference pages list application permissions as not supported, although the permissions reference describes Calendars.ReadWrite.All as covering create, update and delete for all users.

**Change & support**
- Users with an on-premises mailbox in Exchange hybrid cannot use work plans, so apps will find no useful plan for them. Expect helpdesk questions if a tool shows blanks for those users.

## Cost and licensing

Work plans and workplace presence are **Core** Microsoft Places features. The Places licence requirements page lists the plans whose users can access Places: Microsoft 365 Business Basic, Standard and Premium; Microsoft 365 or Office 365 E1, E3 and E5; the Education A1, A3 and A5 plans; Microsoft 365 for frontline workers F1 and F3; and Microsoft Teams Enterprise, Essentials and standalone.

The Graph reference pages for the work hours and locations endpoints publish no separate licence or meter at the time of writing (December 2026). The indirect cost is admin time: reviewing consent settings and which apps hold calendar permissions.

## Scope

- **Who:** users with a Places-eligible plan and a mailbox in Exchange Online. In Exchange hybrid environments, users with an on-premises mailbox cannot use work plans.
- **Permissions:** delegated Calendars.Read (least privileged for reading occurrences and recurrences), MailboxSettings.Read (least privileged for reading the setting) and Calendars.ReadWrite (writes). Application Calendars.Read.All or Calendars.ReadWrite.All for app-only reads through `/users/{id}`.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Graph reference pages also mark US Government L4 and L5 (DOD) as available and China operated by 21Vianet as not available.
- **Platforms:** the record lists Web.
- **Roles:** changing user consent settings needs Privileged Role Administrator, plus Global Administrator when done in the Microsoft Entra admin center. Setting LocationDetailsInFreeBusy for users needs membership of the Organization Management or Recipient Management role group.

## Governance guidance

### Before rollout
- Check the **User consent for applications** setting in the Microsoft Entra admin center and decide whether users may grant Calendars.Read and Calendars.ReadWrite to apps on their own.
- Decide the organisation's level of work location detail shared with colleagues and set LocationDetailsInFreeBusy with Set-MailboxCalendarConfiguration for mailboxes that need less than the `Desk` default.
- Agree with the Places owner and privacy lead who may approve an app requesting Calendars.Read.All or Calendars.ReadWrite.All.

### At rollout
- Tell developers that the write reference pages list delegated permissions only, acting on the signed-in user's own plan, and application permissions as not supported.

### After rollout
- Revisit the user consent setting after any change, remembering that it affects future consent only and leaves existing grants in place.
- Recheck the Graph reference pages for application-permission support on the write operations, where the pages and the permissions reference currently disagree.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can consent to apps that request delegated permissions such as Calendars.Read</strong><br><small>Tenant</small><br><small class="controls__note">Request body sets defaultUserRolePermissions permissionGrantPoliciesAssigned. Privileged Role Administrator; Global Administrator in the admin center. Affects future consent only.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Applications › Enterprise apps › Consent and permissions › User consent settings › User consent for applications <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authorizationPolicy</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent?pivots=ms-graph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Level of work location detail returned to colleagues as part of a user's availability</strong><br><small>User</small><br><small class="controls__note">Available only in the cloud-based service. Values None, Building, Desk (default Desk). Organization Management or Recipient Management role group.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxCalendarConfiguration -Identity &lt;MailboxIdParameter&gt; -LocationDetailsInFreeBusy Building</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Maximum work location detail a user shares with colleagues (maxSharedWorkLocationDetails)</strong><br><small>User</small><br><small class="controls__note">Delegated only; request body sets maxSharedWorkLocationDetails (none, approximate, specific). Through /users/{id} the ID must be the signed-in user's.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/me/settings/workHoursAndLocations</code> <a href="https://learn.microsoft.com/graph/api/workhoursandlocationssetting-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The user consent setting is tenant-wide and governs delegated permissions only; the permissions reference marks the Calendars.Read.All application permission as requiring admin consent. Changing it does not revoke grants already made. LocationDetailsInFreeBusy is set per mailbox by an administrator, while the Graph update for maxSharedWorkLocationDetails is delegated and acts on the signed-in user's own setting. Microsoft does not document how the two interact. Microsoft Learn documents no admin centre page for either location-detail setting at the time of writing (December 2026).

## Open questions

- Does LocationDetailsInFreeBusy, or a user's maxSharedWorkLocationDetails, limit what an app with Calendars.Read.All receives from occurrencesView? Watch the workHoursAndLocationsSetting reference.
- Will application permissions be supported for writing work plans, as the permissions reference description of Calendars.ReadWrite.All suggests? Watch the update and create pages.
- Can Exchange application access policies or RBAC for Applications scope Calendars.Read.All to a subset of mailboxes for these endpoints? Watch the permissions reference.
- Are reads and writes through these endpoints recorded in the unified audit log, and under which operation names?

<!-- rationale
risk: Medium. An app granted the Calendars.Read.All application permission can read work hours and locations for all users in the organisation without a signed-in user; admin consent is required for that grant.
cost: Low. The only cost the sources show is admin time to review consent and location settings; the Graph reference pages publish no licence or meter for these endpoints.
impact: Low. Administrators and developers notice; users see nothing different unless the organisation adopts an app that uses the endpoints.
-->
