---
title: "Viva Glint: self-service import of historical survey data"
slug: "microsoft-viva-viva-glint-self-service-for-historical-imports"
roadmapId: 479755
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans a simpler, self-service way for Viva Glint administrators to import past survey results, as an alternative to Advanced Configuration. Only admins use it; check who holds the Service Admin role before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Learn's Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required for using Viva Glint and individual user licence assignment isn't required. Nothing specific to the historical import is published."
audiences: ["service-owner","m365-admin","compliance"]
tags: ["viva-glint","hris-import","glint-advanced-configuration"]
sources:
  - title: "Microsoft 365 Roadmap 479755"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=479755"
    kind: "roadmap"
  - title: "Import historical response data in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/import-historical-response-data"
    kind: "learn"
  - title: "Manage Viva Glint Advanced Configuration settings and tasks"
    url: "https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration"
    kind: "learn"
  - title: "Key roles for Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/start/role-definitions"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
videos: []
related: ["microsoft-viva-import-hris-data-in-viva-glint-from-microsoft-admin-center","microsoft-viva-viva-glint-configure-data-retention-policy-for-viva-glint","microsoft-viva-viva-glint-remove-bulk-users-from-closed-survey"]
controls:
  - governs: "Whether the self-service historical import is available, for the tenant or for particular admins"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap describes the feature as in development; no switch for it is documented at the time of writing (November 2026)."
  - governs: "Who holds the Viva Glint Service Admin role, which today's historical import requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Assigned by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator. Whether the new route needs this role is not yet documented."
  - governs: "Which Viva Glint admins can open Advanced Configuration, where today's External Import sits"
    scope: "user"
    ui:
      surface: "Viva Glint"
      path: "Configuration > Employees > People > user > Service Admin: Advanced Configuration Access"
      docs: "https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration"
    api: null
    note: "Select the pencil symbol and turn on Advanced Configuration access. Viva Glint Admins can update their own access. Governs today's route, not confirmed for the new one."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-05-12T23:00:33"
changes:
  - date: "2026-11-30"
    note: "New briefing: planned self-service historical import for Viva Glint, with today's Advanced Configuration route, roles and licensing."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 83 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 80
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "99b64f0b9729709838a4425b6b2e6bc6"
---

## What's changing

Microsoft plans a simpler, self-service way for a Viva Glint administrator to bring historical survey results into Viva Glint, as an alternative to the existing Advanced Configuration feature. The roadmap item states that the alternative reduces the number of files needed and offers a simplified user experience. Microsoft Learn does not describe the new route yet, so what follows about it is the roadmap's description; at the time of writing (November 2026) Learn documents only the Advanced Configuration route.

Learn describes today's route as an Advanced Configuration capability for highly trained users. It needs three data files: a User File of historical employees loaded to the People page, then a Raw Score File and a Respondent User File loaded through **Advanced Configuration: External Import**. It takes raw, respondent-level data rather than aggregated data, and imports into a Recurring or Ad Hoc survey; external imports aren't available for Always-on or Lifecycle surveys. The person importing must be in the Service Admin User Role and have Advanced Configuration enabled for them. The roadmap does not say which of these steps, roles or limits the new route keeps.

The item is **In development**, targeted for **December CY2026**, for general availability in the Worldwide (Standard Multi-Tenant) cloud on the Web. Microsoft has not stated whether the new route is available to Viva Glint admins on arrival or has to be switched on.

## Why it matters

This changes how past survey results are loaded, not who can see Viva Glint data, so for most tenants it is an HR analytics convenience rather than a new exposure. The data is sensitive, though: respondent-level scores, comments and employee attributes from a previous survey vendor, which end up in Viva Glint dashboards and reports. Learn describes today's route as one for highly trained users; a simpler route makes it more likely that more admins attempt an import, so the useful work before it lands is checking who holds the Service Admin role and Advanced Configuration access, and agreeing with HR who runs imports.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes: the roadmap describes the new route as an alternative to the existing Advanced Configuration feature.

## Risk assessment

**Data exposure**
- Today's import loads respondent-level scores and comments, plus a User File of historical employees, into Viva Glint. Learn notes that exclusion lists and question targeting configured in your survey don't apply to a historical import, so remove anyone who should not appear from the files before importing. Whether the new route behaves the same way is not yet documented.

**Security & identity**
- The Viva Glint Service Administrator role can access all data, and Learn's best practice is to assign no more than five. Today's import needs that role plus Advanced Configuration access, which a Viva Glint Admin enables on a user's profile and which Viva Glint Admins can update for themselves. Whether the self-service route keeps both requirements is not yet documented.

**Autonomy & actions**
- No autonomous behaviour: the roadmap describes an import an admin performs. On today's route, Learn warns that selecting an exception date three or fewer days before the current date can result in unwanted email invites sent to employees; whether the new route has an exception-date step is not yet documented.

**Change & support**
- Learn cautions that changing certain settings in Advanced Configuration may be irreversible. Today's procedure also has derived attributes (Tenure Groups and Age Groups) disabled before the import and current employee data loaded afterwards to overwrite historical user information, so a mistake affects live reporting.
- Learn asks admins to coordinate with other teams that regularly import employee data so they can pause uploads during a historical import, and to avoid historical imports while surveys are live.

## Cost and licensing

**Licence.** Learn's Viva Glint licensing page says the purchase of a Viva Suite or Viva Glint subscription plan is required for using Microsoft Viva Glint, and that individual user licence assignment isn't required. The historical import is a capability inside Viva Glint, so it comes under that requirement. No licence, price or meter specific to this feature is published at the time of writing (November 2026).

**Licence headroom.** The same page says the total number of active licences in your subscriptions should be greater than or equal to the number of active users in the app; if active users exceed the subscription purchase, you receive an email and have a 45 day grace period. Today's procedure adds historical employees through the People page, so check the status you give them in the User File.

**Indirect costs.** Expect HR analyst and admin time to map historical items to Viva Glint items, prepare and clean the files and validate the results in reports.

## Scope

- **Who uses it:** a Viva Glint administrator, as the roadmap describes it. Today's route needs the Service Admin User Role and Advanced Configuration access; the roles for the new route are not yet documented.
- **Licences:** a Viva Suite or Viva Glint subscription plan for the tenant.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Web.
- **Surveys:** today's route imports into Recurring or Ad Hoc surveys; Always-on and Lifecycle surveys are excluded. Survey types for the new route are not yet documented.
- **Rollout:** In development, general availability targeted for December CY2026.

## Governance guidance

### Before rollout
- Review who holds the Viva Glint Service Admin role in the Microsoft 365 admin center (Settings > Viva > Viva Glint > Assign Glint service admin), since today's import requires that role.
- Check which Service Admins have Advanced Configuration access on their Viva Glint People profile, and turn it off where it is not needed.
- Decide with HR whether historical data from a previous vendor is worth importing, using the Viva People Science questions on Learn's import page: how old the data is, whether the response scale matches and whether items map to Viva Glint items.
- Agree with the teams that upload employee data when imports may run, so uploads pause and no survey is live during an import.

### At rollout
- Read the Learn page for the new route when it is published and compare its roles, files and supported survey types with the Advanced Configuration route.
- Look for a switch for the new import in the Viva feature table and under Settings > Viva > Viva Glint in the Microsoft 365 admin center.
- Run a first import into a test survey before importing into a live programme.

### After rollout
- Confirm in Dashboard and Reports that hierarchies, question scores, respondent counts and trends display as expected, as Learn's import page asks.
- Reload current employee data after the import to overwrite historical user information, and add Tenure Groups and Age Groups back if they were disabled.
- Compare the active user count with your Viva Glint licences after historical employees are added.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the self-service historical import is available, for the tenant or for particular admins</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap describes the feature as in development; no switch for it is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Admin role, which today's historical import requires</strong><br><small>User</small><br><small class="controls__note">Assigned by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator. Whether the new route needs this role is not yet documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Viva Glint admins can open Advanced Configuration, where today's External Import sits</strong><br><small>User</small><br><small class="controls__note">Select the pencil symbol and turn on Advanced Configuration access. Viva Glint Admins can update their own access. Governs today's route, not confirmed for the new one.</small></td><td data-label="Admin UI"><strong>Viva Glint</strong><br>Configuration › Employees › People › user › Service Admin: Advanced Configuration Access <a href="https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Viva Glint has two layers of administration. In the Microsoft 365 admin center, a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator decides who is a Viva Glint Service Admin. Inside the Viva Glint app, a Viva Glint Admin decides who has Advanced Configuration access, and admins can update their own access. Today's External Import needs both.

Viva Feature Access Management (VFAM, the Microsoft 365 policy model for switching Viva features on or off) lists Copilot in Viva Glint as its Glint feature at the time of writing (November 2026); historical import is not in its feature table. Microsoft Learn documents no API or PowerShell for assigning the Service Admin role or Advanced Configuration access; the role page says Service Admins are added and removed from the Microsoft 365 admin center.

## Open questions

- Does the self-service import still require the Service Admin role and Advanced Configuration access, or can other Viva Glint roles use it? Watch Learn's Import historical response data page.
- Is it available to every Viva Glint admin at general availability, or does a tenant or VFAM setting switch it on? Watch Message center.
- Does it lift the restriction on Always-on and Lifecycle surveys, and does it still need a separate User File import to the People page?
- How are historical employees added by the new route counted against active Viva Glint licences?
- Does the new route keep an exception date, and with it the risk of unwanted email invites to employees?

<!-- rationale
risk: Low. The roadmap describes an import that an administrator performs, so nothing reaches employees or reports until a Viva Glint admin runs one; the data is sensitive, so who holds the Service Admin role matters.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription and no price or meter specific to this feature is published; the known costs are HR and admin time and licence headroom for imported employees.
impact: Low. Only Viva Glint administrators use the import; managers and leaders notice only when historical trend data appears in their reports.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; rationale: impact / role: Only Viva Glint administrators use the new self-service historical import. | Found: Searched: "Viva Glint" "self service" "historical" admin roles permissions. Read roadmap, import-historical-response-data and role-definitions; none states an exclusive role restriction for the new route. | Fix: In the summary, replace 'Only admins use it;' with 'The roadmap describes an admin performing the import;'. In the impact rationale, replace 'Only Viva Glint administrators use the import' with 'The roadmap describes an admin performing the import'.
- [unsupported, major] Why it matters: first sentence / behaviour: The new route changes how historical results are loaded, not who can see Viva Glint data. | Found: Searched: Viva Glint self service historical imports changes reporting data access permissions visibility. Read roadmap, import-historical-response-data, role-definitions and reporting-setup search excerpt; no assurance that the new route leaves data visibility unchanged. | Fix: Replace the first sentence with: 'The roadmap describes a simpler way to load past survey results; for most tenants, the main benefit is likely to be HR analytics convenience.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; rendered controls table; Governance guidance: Before rollout / admin-path: Advanced Configuration access is under Viva Glint > Configuration > Employees > People > user > Service Admin: Advanced Configuration Access. | Found: On the user's detail page, in Service Admin: Advanced Configuration Access, select the pencil symbol to edit. In the dialog, turn on Advanced Configuration access and select Save. | Fix: Set controls[2].ui.path and its rendered path to 'Configuration > Employees > People > user > Service Admin: Advanced Configuration Access > Advanced Configuration access'. The existing note already explains the pencil symbol. | Source: https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist tells administrators to restore Tenure Groups and Age Groups, but the controls table has no derived-attributes row. | Found: After rollout: 'add Tenure Groups and Age Groups back if they were disabled.' The controls table covers only new-route availability, Service Admin assignment and Advanced Configuration access. | Fix: Remove 'and add Tenure Groups and Age Groups back if they were disabled' from the After rollout checklist bullet. Keep the description of today's derived-attribute prerequisite in Risk assessment; do not add a control row.
-->
