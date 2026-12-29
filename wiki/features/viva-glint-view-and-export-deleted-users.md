---
title: "Viva Glint: Service Admins can view and export a list of deleted users"
slug: "viva-glint-view-and-export-deleted-users"
roadmapId: 583497
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans a read-only list of eligible deleted users, with deletion details, that Viva Glint Service Admins can view and export. It restores no one. Check who holds Service Admin before it arrives; no user-facing change is announced."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Viva Glint requires a Viva Suite or Viva Glint subscription plan, and individual user licence assignment isn't required. Microsoft publishes nothing specific to the deleted users view at the time of writing (December 2026)."
audiences: ["service-owner","compliance"]
tags: ["viva-glint","data-subject-requests","data-export","retention","auditing","offboarding","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 583497"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583497"
    kind: "roadmap"
  - title: "Delete user data from Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/delete-user-data"
    kind: "learn"
  - title: "Manage General Settings in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Viva Glint Activity Audit Log"
    url: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-glint-configure-user-and-survey-data-retention-for-deleted-users-in-vi","microsoft-viva-viva-glint-remove-users-from-closed-survey","data-subject-requests","microsoft-viva-viva-glint-new-permissions","survey-results-access"]
controls:
  - governs: "Who holds Viva Glint Service Admin, the role the roadmap names as able to view and export the list"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Assigned only by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator. The role has access to all administrative functionality and all survey data."
  - governs: "Whether survey responses and identifiable data for deleted users are retained or erased"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > General Settings > User Data > Retain survey responses and identifiable data for deleted users"
      docs: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    api: null
    note: "On by default. Set at platform level and applies to all requests equally. Its effect on the new deleted users list is not yet documented."
  - governs: "Review of Service Admin changes and data export activity in the Activity Audit Log"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > Activity Audit Log"
      docs: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    api: null
    note: "Keeps a rolling year of platform activity. No event specific to the deleted users export is documented yet."
confidence: "medium"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:15:13"
changes:
  - date: "2026-12-29"
    note: "New briefing: planned read-only view and export of deleted Viva Glint users, with the Service Admin, User Data and audit log controls that surround it."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-29"
    note: "Corrected: reinstatement within the 30-day soft-delete window now notes it requires Disregard Employee IDs of previously deleted employees to be Off (On by default); removed unsupported claims about export file retention and Service Admin reach."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "4cfc7ab7e6b80491626edc455f826925"
---

## What's changing

Microsoft plans to give Viva Glint Service Admins a list of eligible deleted users, including deletion details, that they can view and export. The roadmap item gives the purpose as user management, auditing and reconciliation, and states that the view is read-only and does not restore users.

Microsoft Learn does not describe this view yet (December 2026), so what follows about its behaviour is the roadmap's description. Learn does document how deletion works today. A deleted user's employee record is in a soft-deleted state for 30 days; after that, all data related to the employee is permanently deleted in accordance with the User Data controls ([Delete user data from Viva Glint](https://learn.microsoft.com/viva/glint/setup/delete-user-data)). Microsoft has not said which deleted users count as "eligible", whether soft-deleted records are included, or what the deletion details contain.

The roadmap lists the item as In development, targeted for February CY2027, for general availability on the web in Worldwide (Standard Multi-Tenant) and GCC. Microsoft has not stated whether the view appears for every Service Admin on arrival.

## Why it matters

Today Learn's check after a deletion is that the user no longer appears in the People page's All, Active or Inactive lists, and that the deletion shows in the Activity Audit Log. A single list of deleted people gives service owners a place to reconcile Glint against HR leavers and against Data Subject Request (DSR) records, and to spot deletions that should not have happened while the 30-day soft-delete window is still open. Within that window, reinstatement through the employee data upload requires **Disregard Employee IDs of previously deleted employees** to be Off, with uploaded employee IDs and email addresses matching the soft-deleted records; the setting is On by default and excludes those records from uploads ([Manage General Settings in Viva Glint](https://learn.microsoft.com/viva/glint/setup/manage-general-settings#disregard-employee-ids-of-previously-deleted-employees)).

The other side is the export: it produces a file about people who have left or asked to be erased. Expect privacy teams to want a say in where it is stored. Nothing in the roadmap item says employees or managers see anything new; Microsoft has not stated what happens on arrival for admins.

## Risk assessment

**Data exposure**
- The export takes deleted users' details out of Viva Glint into a file. What the file holds is not yet documented; with **Retain survey responses and identifiable data for deleted users** at its default of On, Glint keeps first and last name, email address and employee ID for deleted users, so plan on the file being personal data.

**Security & identity**
- Access follows the Viva Glint Service Admin role, whose holders already have access to all administrative functionality and all survey data. The risk sits in how many people hold the role.

**Autonomy & actions**
- No change: the roadmap item states the view is read-only and does not restore users. Reinstating still means updating the soft-deleted record through the employee data upload within 30 days, which requires **Disregard Employee IDs of previously deleted employees** to be Off (it is On by default) and the uploaded employee IDs and email addresses to match the soft-deleted records, or uploading the person as a new employee afterwards.

**Change & support**
- Admins may read the list as a restore queue. Brief Service Admins that it restores nobody, and that a new record with the same email address created during the soft-delete period can make the upload fail.

## Cost and licensing

Viva Glint licensing states that the purchase of a Viva Suite or Viva Glint subscription plan is required for using Microsoft Viva Glint, and that individual user licence assignment isn't required ([Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams)). The deleted users view is part of Viva Glint, and that page names no licence, add-on or meter specific to it at the time of writing (December 2026).

No meter is documented for the view. The indirect cost is admin time: reconciling the list against HR and DSR records, and handling exported files under your organisation's rules for personal data.

## Scope

- **Who uses it:** Viva Glint Service Admins, per the roadmap item. Users can be added to or removed from that role only by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator, from the Microsoft 365 admin center.
- **Whose records appear:** "eligible deleted users"; eligibility is not yet published.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platform:** Web.
- **Status:** In development, targeted for February CY2027, general availability.
- **Out of scope:** restoring users, which the roadmap item excludes.

## Governance guidance

### Before rollout
- Check who holds Viva Glint Service Admin in the Microsoft 365 admin center, and remove anyone who no longer needs all-data access, since they will also see the deleted users list.
- Confirm the value of **Retain survey responses and identifiable data for deleted users** in General Settings, and record it, because it decides what Glint keeps about deleted users.
- Agree with your privacy or DSR team where exported deleted-user lists may be saved and how long they are kept.

### At rollout
- Open the Activity Audit Log after a first test export and note which event, if any, records it.
- Compare the first export with HR leavers for the last 30 days, so any wrongful deletion can be reversed through the employee data upload while the record is still soft-deleted; that requires **Disregard Employee IDs of previously deleted employees** to be Off (it is On by default) and the uploaded employee IDs and email addresses to match the soft-deleted records.

### After rollout
- Review the Activity Audit Log for Service Admin added events, since each new Service Admin gains the view.
- Delete exported files once reconciliation or the audit they served is complete.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who holds Viva Glint Service Admin, the role the roadmap names as able to view and export the list</strong><br><small>Tenant</small><br><small class="controls__note">Assigned only by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator. The role has access to all administrative functionality and all survey data.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether survey responses and identifiable data for deleted users are retained or erased</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Set at platform level and applies to all requests equally. Its effect on the new deleted users list is not yet documented.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › General Settings › User Data › Retain survey responses and identifiable data for deleted users <a href="https://learn.microsoft.com/viva/glint/setup/manage-general-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Review of Service Admin changes and data export activity in the Activity Audit Log</strong><br><small>Tenant</small><br><small class="controls__note">Keeps a rolling year of platform activity. No event specific to the deleted users export is documented yet.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › Activity Audit Log <a href="https://learn.microsoft.com/viva/glint/setup/activity-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to the deleted users view is documented yet; access is governed through the Service Admin role. Microsoft Learn documents no PowerShell or Microsoft Graph operation for the Service Admin role, the User Data setting or the Activity Audit Log at the time of writing (December 2026); all three are managed in the portals shown. The User Data setting applies at platform level to all delete requests equally, and when raw data export is enabled, deleted users' data is exported in accordance with the User Data controls. How that setting changes which users appear in the new list is not yet documented. The Activity Audit Log keeps a rolling year of activity, and Service Admin users have access to it.

## Open questions

- Which deleted users are "eligible": soft-deleted records within the 30-day window, permanently deleted users, or both? Watch the Delete user data page on Microsoft Learn.
- What do the "deletion details" contain, and does the export include names and email addresses when **Retain survey responses and identifiable data for deleted users** is Off?
- Is an export of the list recorded in the Activity Audit Log, and under which event?
- Can access to the view be limited to some Service Admins, or given to other admin roles?
- Is the view available to every Service Admin on arrival, or switched on by an admin? Watch Message center for a post on this item.

<!-- rationale
risk: Low. The roadmap describes a read-only view for Service Admins, who already have access to all administrative functionality and all survey data; the new exposure is an exported file about deleted people.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription; Microsoft publishes no licence or price specific to this view, so the known cost is admin time for reconciliation.
impact: Low. Only Viva Glint Service Admins are named in the roadmap item; the roadmap announces no employee- or manager-facing change.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The planned export produces a file containing deleted-user details outside Viva Glint. | Found: Searched: "Viva Glint" "deleted users" "view" "export"; Viva Glint view export deleted users eligible deletion details 583497. Read roadmap, Delete user data, General Settings and People page; only other exports have documented file behavior. | Fix: Replace 'it produces a file about people who have left or asked to be erased' with 'the roadmap plans an export of the list of eligible deleted users'. Replace 'The export takes deleted users' details out of Viva Glint into a file' with 'The roadmap plans an export of eligible deleted users and their deletion details'. In the risk rationale, replace 'an exported file about deleted people' with 'the planned export of deleted-user details'. Make file-handling advice conditional: 'If the export creates a file, agree where it may be stored and when it must be deleted.'
-->
