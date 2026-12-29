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
version: 1
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 50
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "337ec836721df8066af1fc094ae3b918"
---

## What's changing

Microsoft plans to give Viva Glint Service Admins a list of eligible deleted users, including deletion details, that they can view and export. The roadmap item gives the purpose as user management, auditing and reconciliation, and states that the view is read-only and does not restore users.

Microsoft Learn does not describe this view yet (December 2026), so what follows about its behaviour is the roadmap's description. Learn does document how deletion works today. A deleted user's employee record is in a soft-deleted state for 30 days; after that, all data related to the employee is permanently deleted in accordance with the User Data controls ([Delete user data from Viva Glint](https://learn.microsoft.com/viva/glint/setup/delete-user-data)). Microsoft has not said which deleted users count as "eligible", whether soft-deleted records are included, or what the deletion details contain.

The roadmap lists the item as In development, targeted for February CY2027, for general availability on the web in Worldwide (Standard Multi-Tenant) and GCC. Microsoft has not stated whether the view appears for every Service Admin on arrival.

## Why it matters

Today Learn's check after a deletion is that the user no longer appears in the People page's All, Active or Inactive lists, and that the deletion shows in the Activity Audit Log. A single list of deleted people gives service owners a place to reconcile Glint against HR leavers and against Data Subject Request (DSR) records, and to spot deletions that should not have happened while the 30-day soft-delete window is still open, when the record can still be returned to active through the employee data upload.

The other side is the export: it produces a file about people who have left or asked to be erased, and once downloaded that file is outside Glint's own retention settings. Expect privacy teams to want a say in where it is stored. Nothing in the roadmap item says employees or managers see anything new; Microsoft has not stated what happens on arrival for admins.

## Risk assessment

**Data exposure**
- The export takes deleted users' details out of Viva Glint into a file. What the file holds is not yet documented; with **Retain survey responses and identifiable data for deleted users** at its default of On, Glint keeps first and last name, email address and employee ID for deleted users, so plan on the file being personal data.

**Security & identity**
- Access follows the Viva Glint Service Admin role, whose holders already have access to all administrative functionality and all survey data. The view adds nothing to what that role can reach in Glint; the risk sits in how many people hold the role.

**Autonomy & actions**
- No change: the roadmap item states the view is read-only and does not restore users. Reinstating still means updating the soft-deleted record through the employee data upload within 30 days, or uploading the person as a new employee afterwards.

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
- Compare the first export with HR leavers for the last 30 days, so any wrongful deletion can be reversed through the employee data upload while the record is still soft-deleted.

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
risk: Low. The view is read-only and limited to Service Admins, who already have access to all administrative functionality and all survey data; the new exposure is an exported file about deleted people.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription; Microsoft publishes no licence or price specific to this view, so the known cost is admin time for reconciliation.
impact: Low. Only Viva Glint Service Admins are named in the roadmap item; employees and managers see nothing new.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Autonomy & actions; Governance guidance: At rollout / behaviour: A wrongful deletion can be reversed within 30 days by updating the soft-deleted record through employee data upload, without mentioning the employee-ID reuse setting. | Found: On (default) | Exclude data associated with employee IDs of previously removed employees from uploads. ... Off | Update the already soft deleted records with the status provided in the HRIS file. Note: The uploaded employee IDs and email addresses must match the soft deleted user records. | Fix: Qualify each reinstatement statement: 'Within the 30-day soft-delete period, reinstatement through employee data upload requires Disregard Employee IDs of previously deleted employees to be Off, with uploaded employee IDs and email addresses matching the soft-deleted records; the setting is On by default and excludes those records from uploads.' Cite https://learn.microsoft.com/viva/glint/setup/manage-general-settings#disregard-employee-ids-of-previously-deleted-employees. Alternatively remove the reinstatement instructions from these passages. | Source: https://learn.microsoft.com/viva/glint/setup/manage-general-settings
- [unsupported, blocker] Why it matters / applicability: Once downloaded, the new export file is outside Glint's own retention settings. | Found: Searched: '"Viva Glint" "deleted users" "export" "file" retention'. Read General Settings and Delete user data; reviewed Data residency search text. These describe retention inside Glint, not which controls can or cannot govern downloaded copies of this new export. | Fix: Remove 'and once downloaded that file is outside Glint's own retention settings'. Keep the advice to agree where exported lists are stored and how long they are kept, without asserting an undocumented retention-control boundary.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The view adds nothing to what the Service Admin role can reach in Glint. | Found: Searched: '"Viva Glint" "deleted users" "Service Admin" access permissions'. Read the roadmap, role assignment and Key roles pages. General all-data permissions are documented, but no source compares access to the new deletion details with what admins could previously retrieve. | Fix: Remove 'The view adds nothing to what that role can reach in Glint'. Retain the sourced statement that Service Admins already have access to all administrative functionality and all survey data, and the advice to review role membership.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / role: The new view is limited to Service Admins. | Found: Searched: '"Viva Glint" "deleted users" "Service Admin" access permissions'. Read the roadmap, Assign Viva Glint Service and Tenant Administrators and Key roles. The roadmap names Service Admins as users but does not state exclusive access; the role pages do not describe this view. | Fix: Replace 'The view is read-only and limited to Service Admins' in the risk rationale with 'The roadmap describes a read-only view for Service Admins'. This preserves the documented audience without claiming Microsoft has excluded every other role.
- [unsupported, minor] rationale: impact / behaviour: Employees and managers see nothing new. | Found: Searched: 'Viva Glint view export deleted users eligible deletion details default Service Admin'; '"Viva Glint" "deleted users" "Service Admin" access permissions'. Read the roadmap and role pages. None states there will be no employee- or manager-facing change. | Fix: Replace 'employees and managers see nothing new' with 'the roadmap announces no employee- or manager-facing change', matching the narrower statement already used in the summary.
-->
