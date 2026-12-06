---
kind: "concept"
title: "Data subject requests (GDPR): how a Microsoft 365 tenant finds, exports and deletes one person's data"
slug: "data-subject-requests"
summary: "A data subject request is a person's request to see, correct, restrict, delete or take away their personal data. In Microsoft 365 the organisation answers it with eDiscovery, the Azure portal log export, account deletion and per-service tools."
created: "2026-12-06"
updated: "2026-12-06"
version: 1
tags: ["data-subject-requests","ediscovery","retention","privacy","viva-engage","data-export","purview","auditing"]
covers: []
sources:
  - title: "Data Subject Requests and the GDPR and CCPA"
    url: "https://learn.microsoft.com/compliance/regulatory/gdpr-data-subject-requests"
    kind: "learn"
  - title: "Office 365 Data Subject Requests for the GDPR and CCPA"
    url: "https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365"
    kind: "learn"
  - title: "Learn about eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc"
    kind: "learn"
  - title: "Create and manage cases in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-cases-manage"
    kind: "learn"
  - title: "Create ediscoveryCase"
    url: "https://learn.microsoft.com/graph/api/security-casesroot-post-ediscoverycases?view=graph-rest-1.0"
    kind: "learn"
  - title: "user: exportPersonalData"
    url: "https://learn.microsoft.com/graph/api/user-exportpersonaldata?view=graph-rest-1.0"
    kind: "learn"
  - title: "Delete a user from your organization"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/delete-a-user"
    kind: "learn"
  - title: "Delete a user"
    url: "https://learn.microsoft.com/graph/api/user-delete?view=graph-rest-1.0"
    kind: "learn"
  - title: "Restore or remove a recently deleted user"
    url: "https://learn.microsoft.com/entra/fundamentals/users-restore"
    kind: "learn"
  - title: "Permanently delete item (directory object)"
    url: "https://learn.microsoft.com/graph/api/directory-deleteditems-delete?view=graph-rest-1.0"
    kind: "learn"
  - title: "Manage GDPR data subject requests for Viva Engage users"
    url: "https://learn.microsoft.com/viva/engage/manage-viva-engage-users/add-block-or-remove-users"
    kind: "learn"
  - title: "Manage GDPR data subject requests in Viva Engage Enterprise"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/gdpr-requests-in-viva-engage-enterprise"
    kind: "learn"
  - title: "/users/[:id].json - Delete"
    url: "https://learn.microsoft.com/rest/api/yammer/users_id_delete"
    kind: "learn"
  - title: "Use the Microsoft Graph subject rights request API"
    url: "https://learn.microsoft.com/graph/api/resources/subjectrightsrequest-subjectrightsrequestapioverview?view=graph-rest-1.0"
    kind: "learn"
related: ["ediscovery","retention","role-groups","auditing","microsoft-viva-manage-gdpr-requests-in-engage-admin-center","m365-introducing-ink-canvas-for-capturing-and-developing-ideas-with-pen-and-touch","microsoft-viva-viva-glint-remove-users-from-closed-survey"]
controls:
  - governs: "Searching for, exporting and deleting a data subject's content in an eDiscovery case"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "eDiscovery > Cases > Create case"
      docs: "https://learn.microsoft.com/purview/edisc-cases-manage"
    api:
      kind: "graph"
      call: "POST /v1.0/security/cases/ediscoveryCases"
      docs: "https://learn.microsoft.com/graph/api/security-casesroot-post-ediscoverycases?view=graph-rest-1.0"
    note: "eDiscovery Manager is the least-privileged role for managing one's own cases. Searches, exports and deletions are then run inside the case."
  - governs: "Exporting a user's system-generated logs"
    scope: "user"
    ui:
      surface: "Azure portal"
      path: "User Privacy > Request to export user data > Add export request"
      docs: "https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id}/exportPersonalData"
      docs: "https://learn.microsoft.com/graph/api/user-exportpersonaldata?view=graph-rest-1.0"
    note: "The request body sets storageLocation, a SAS URL to an Azure Storage account. Permission User.Export.All."
  - governs: "Deleting the data subject's account (restorable for 30 days)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > More actions > Delete user"
      docs: "https://learn.microsoft.com/microsoft-365/admin/add-users/delete-a-user"
    api:
      kind: "graph"
      call: "DELETE /v1.0/users/{user-id}"
      docs: "https://learn.microsoft.com/graph/api/user-delete?view=graph-rest-1.0"
    note: "Soft delete. The account and its resources can be restored within 30 days."
  - governs: "Permanently deleting a deleted account without waiting 30 days"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Users > Deleted users > user > Delete permanently"
      docs: "https://learn.microsoft.com/entra/fundamentals/users-restore"
    api:
      kind: "graph"
      call: "DELETE /v1.0/directory/deletedItems/{id}"
      docs: "https://learn.microsoft.com/graph/api/directory-deleteditems-delete?view=graph-rest-1.0"
    note: "At least User Administrator. Cannot be restored by anyone, including Microsoft customer support."
  - governs: "Removing or erasing a Viva Engage user for a GDPR request"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Governance and compliance > Data management > Manage GDPR data subject requests"
      docs: "https://learn.microsoft.com/viva/engage/manage-viva-engage-users/add-block-or-remove-users"
    api:
      kind: "rest"
      call: "DELETE https://www.yammer.com/api/v1/users/:user_id.json"
      docs: "https://learn.microsoft.com/rest/api/yammer/users_id_delete"
    note: "Choose one of three removal options, then Remove user. Through the API, the gdpr_delete=true query parameter submits the GDPR deletion request; it is irreversible."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-06"
    note: "New page: how a Microsoft 365 tenant answers a GDPR data subject request, with the deletion timelines, hold conflicts and controls for each step."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 65
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "7e075eace2667adc397a078cf5acc896"
---

## What it is

A data subject request (DSR) is a request from a person to an organisation that holds personal data about them, asking to use a right the General Data Protection Regulation (GDPR) gives them: to get a copy of the data, have it changed, restrict its processing, delete it, or receive it in an electronic format to move elsewhere. For most Microsoft 365 services your organisation is the data controller and Microsoft is the processor, so your organisation is responsible for responding to the person directly, using the tools in your tenant.

### How a request is handled

Microsoft's DSR guides break a response into six steps: discover, access, rectify, restrict, delete and export. The Office 365 guide answers each step with existing features and administrative tools, chosen by where the data lives:

| Data | Tool Microsoft's guide points to |
|---|---|
| Exchange Online mailboxes, SharePoint sites and OneDrive accounts, including those behind Microsoft 365 Groups and Teams | Search in Microsoft Purview eDiscovery, then export or delete |
| Data in apps that eDiscovery search does not reach | The in-app functionality of the app where the data was created |
| System-generated logs (usage and diagnostic data about the person) | The User Privacy export in the Azure portal; deletion by permanently deleting the user account |
| Viva Engage | The Manage GDPR data subject requests module in the Viva Engage admin center |

Microsoft 365 Copilot prompts and responses are stored in the user's mailbox, and Microsoft points administrators to eDiscovery for them. Data on a user's local computer or on on-premises file servers is outside the scope of the Office 365 guide. For eDiscovery itself, see [Microsoft Purview eDiscovery](/concepts/ediscovery/).

## Why it matters

The DSR process decides whether an export is complete and whether a deletion really removes the data. Deletion in Microsoft 365 is staged: deleted items, accounts and sites stay recoverable for set periods, and holds and retention policies stop permanent removal. An administrator who deletes a document or an account and stops there may leave a recoverable copy that a later access request or an auditor will find.

It also decides who can see one person's data across the tenant. Searching every mailbox for a name is an eDiscovery task, and Microsoft limits access to a user's system-generated logs to the tenant admin. Agree the roles, and the order of steps for each service, before the first request arrives, because some steps (permanent deletion, Viva Engage erasure) cannot be undone.

## Cost and licensing

Microsoft's Office 365 DSR guide is written around features and administrative tools that it describes as generally available to all Office 365 customers, and it publishes no per-request charge. Premium eDiscovery features (review sets, analytics and the like) need an Office 365 E5 or Microsoft 365 E5 subscription, or related E5 add-on subscriptions; [Microsoft Purview eDiscovery](/concepts/ediscovery/) sets out what each tier includes. The system-generated log export is written to your organisation's own Azure storage location, which you provide.

## Risks and limits

- **Holds beat deletion.** An item hard-deleted from a mailbox or site on hold is not permanently removed and an IT admin could recover it, and a site on an eDiscovery hold or assigned to a retention policy cannot be deleted. Your process has to decide whether the hold or the deletion request takes precedence; see [retention](/concepts/retention/).
- **Account deletion is not immediate erasure.** A deleted account stays restorable for 30 days. After the account is hard-deleted, the mailbox takes up to 60 days to be permanently removed; Microsoft Support can be asked to start that removal sooner. A deleted user's OneDrive is restorable for 30 days, then sits in the SharePoint Recycle Bin and is permanently deleted after 93 days.
- **Permanent deletion is final.** A permanently deleted user cannot be restored by anyone, including Microsoft customer support, and the Office 365 admin portal cannot hard-delete a user. For a user synced from on-premises, the sync engine may restore the account if it still exists there.
- **Logs go with the account.** Permanently deleting the account removes the user's data from system-generated logs for nearly all Office 365 services within 30 days, except data that might compromise the security or stability of the service. Export the logs first if the person asked for them. System-generated logs cannot be restricted or rectified.
- **Exports expire.** The log export can take up to 30 days, and Microsoft keeps the package for up to 30 days before removing it.
- **Viva Engage is separate.** Closing the Microsoft Entra ID account does not delete the user's Viva Engage information or its system-generated logs. Order matters: after you erase a user you cannot find their data to delete it.
- **SharePoint Embedded.** eDiscovery support for SharePoint Embedded containers is in preview, and group-owned and app-owned containers are not supported, so apps that store data there may need their own route.
- **The person loses a channel.** Once the account is deleted, the person cannot raise DSRs with Microsoft directly for services where Microsoft is the controller.
- **21Vianet.** Search in eDiscovery is not available in Office 365 operated by 21Vianet (China).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Searching for, exporting and deleting a data subject's content in an eDiscovery case</strong><br><small>Tenant</small><br><small class="controls__note">eDiscovery Manager is the least-privileged role for managing one's own cases. Searches, exports and deletions are then run inside the case.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>eDiscovery › Cases › Create case <a href="https://learn.microsoft.com/purview/edisc-cases-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/cases/ediscoveryCases</code> <a href="https://learn.microsoft.com/graph/api/security-casesroot-post-ediscoverycases?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Exporting a user's system-generated logs</strong><br><small>User</small><br><small class="controls__note">The request body sets storageLocation, a SAS URL to an Azure Storage account. Permission User.Export.All.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>User Privacy › Request to export user data › Add export request <a href="https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id}/exportPersonalData</code> <a href="https://learn.microsoft.com/graph/api/user-exportpersonaldata?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Deleting the data subject's account (restorable for 30 days)</strong><br><small>User</small><br><small class="controls__note">Soft delete. The account and its resources can be restored within 30 days.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › More actions › Delete user <a href="https://learn.microsoft.com/microsoft-365/admin/add-users/delete-a-user" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/users/{user-id}</code> <a href="https://learn.microsoft.com/graph/api/user-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Permanently deleting a deleted account without waiting 30 days</strong><br><small>User</small><br><small class="controls__note">At least User Administrator. Cannot be restored by anyone, including Microsoft customer support.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Users › Deleted users › user › Delete permanently <a href="https://learn.microsoft.com/entra/fundamentals/users-restore" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/directory/deletedItems/{id}</code> <a href="https://learn.microsoft.com/graph/api/directory-deleteditems-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing or erasing a Viva Engage user for a GDPR request</strong><br><small>User</small><br><small class="controls__note">Choose one of three removal options, then Remove user. Through the API, the gdpr_delete=true query parameter submits the GDPR deletion request; it is irreversible.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Governance and compliance › Data management › Manage GDPR data subject requests <a href="https://learn.microsoft.com/viva/engage/manage-viva-engage-users/add-block-or-remove-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>DELETE https://www.yammer.com/api/v1/users/:user_id.json</code> <a href="https://learn.microsoft.com/rest/api/yammer/users_id_delete" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** eDiscovery Manager is the least-privileged option for creating and managing one's own eDiscovery cases; eDiscovery Administrator can manage every case (see [role groups](/concepts/role-groups/)). Permanently deleting a user in the Microsoft Entra admin center needs at least User Administrator. Only the tenant admin can access a user's system-generated logs, and through Microsoft Graph a delegated export can only be performed by a company administrator. Network admins, Verified admins and Engage admins can use the Viva Engage GDPR module; the REST call needs an admin or a verified admin.

**Order.** Export before you delete: system-generated logs before permanent account deletion, and Viva Engage messages and files before erasing the user. None of these controls lifts a hold or retention policy.

**Restriction.** The guide restricts processing by removing an app licence or preventing sign-in; it gives those procedures on the linked admin pages.

**Watching.** Usage data for Exchange Online, SharePoint, Viva Engage and some other services can also be retrieved from the audit log in the Microsoft Purview portal; see [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- Confirm who holds eDiscovery Manager and eDiscovery Administrator, and that the people handling DSRs can create an eDiscovery case.
- Run a test User Privacy export in the Azure portal to a storage container you control, and name who downloads it within 30 days.
- Check who holds User Administrator in Microsoft Entra ID, and whether the users you may delete are synced from on-premises.
- Agree in writing whether a legal hold or a DSR deletion takes precedence, before the first deletion request.
- Review who can use Manage GDPR data subject requests in the Viva Engage admin center, and write the export-then-erase order into the runbook.
- List the apps your organisation uses that eDiscovery search does not reach, and note each one's in-app route.

## Open questions

- Microsoft Graph describes its subject rights request API as part of Microsoft Priva. Which licence and portal does that API need today, and which of the manual steps above can it replace?
- Which applications does the Azure portal log export leave out at the time of a request? The guide says it omits a few and lists them on a separate page.
- For apps that keep data in app-owned SharePoint Embedded containers, does each app document its own DSR route?

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: final sentence / behaviour: Viva Engage erasure cannot be undone, without distinguishing its initial 14-day window. | Found: Erase this user. Wipe their name and personal information, but leave their messages (Can't be undone after 14 days) - Deactivates the user for 14 days to give the admin time to evaluate files and messages before permanently deleting the user. | Fix: Replace the parenthetical with '(permanent account deletion, and Viva Engage erasure after its 14-day window)'. Keep the separately documented API irreversibility unchanged. | Source: https://learn.microsoft.com/viva/engage/manage-viva-engage-users/add-block-or-remove-users
- [contradicted, blocker] Risks and limits: Viva Engage is separate / behaviour: After selecting erasure, an administrator cannot find the user's data to delete it. | Found: When you erase a user, a 14-day window opens to decide which files and messages to save or delete in the home tenant. Be sure to export all necessary user data. | Fix: Replace 'after you erase a user you cannot find their data to delete it' with 'after the 14-day erasure window, you cannot associate the remaining messages and files with that user to export and review them'. The cited page instructs administrators to delete necessary messages and files within that window. | Source: https://learn.microsoft.com/viva/engage/manage-security-and-compliance/gdpr-requests-in-viva-engage-enterprise
- [contradicted, blocker] controls[0].api / command: POST /v1.0/security/cases/ediscoveryCases is the automation for searching, exporting and deleting the data subject's content. | Found: Create a new ediscoveryCase object. POST https://graph.microsoft.com/v1.0/security/cases/ediscoveryCases | Fix: Keep the documented call but change controls[0].governs and its rendered table label to 'Creating an eDiscovery case for a data subject request'. This operation creates the case only; it does not perform a search, export or content deletion. | Source: https://learn.microsoft.com/graph/api/security-casesroot-post-ediscoverycases?view=graph-rest-1.0
- [unsupported, blocker] controls[1].api / applicability: POST /v1.0/users/{id}/exportPersonalData performs the same system-generated log export as Azure User Privacy. | Found: Searched: exportPersonalData system-generated logs Azure User Privacy Graph; "exportPersonalData" "logs"; "exportPersonalData" "activity reports". Opened user: exportPersonalData, Office 365 DSR Part 3 and Additional steps to export system-generated log data; no equivalence stated. | Fix: Retain the valid endpoint, change controls[1].governs to "Exporting a user's data", and prepend this qualification to its note and rendered note: 'The UI exports system-generated logs. The Graph reference documents export of OneDrive data and activity reports, not an equivalent export of all system-generated logs.' Keep the documented storageLocation and permission details.
- [contradicted, blocker] controls[4].api / command: DELETE https://www.yammer.com/api/v1/users/:user_id.json removes or erases the user for a GDPR request. | Found: No parameter — suspends the user. The user may reactivate through the website if they retain access to a company email address. | Fix: Change the call in front matter and the rendered table to 'DELETE https://www.yammer.com/api/v1/users/:user_id.json?gdpr_delete=true'. This submits the GDPR erasure workflow described by the note, rather than the default suspension. | Source: https://learn.microsoft.com/rest/api/yammer/users_id_delete
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: Account deletion is not immediate erasure / behaviour: A deleted user's OneDrive is retained and restorable for 30 days. | Found: If you delete the user's Microsoft 365 account, their OneDrive site is retained and restorable for 30 days. | Fix: Change this to 'By default, a deleted user's OneDrive is retained for 30 days; the configured retention period can be longer.' The also-cited https://learn.microsoft.com/microsoft-365/admin/add-users/delete-a-user specifies 'By default, the retention period is 30 days' and instructs readers to use the retention period set for OneDrive files. | Source: https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365
- [supported, minor] Governance controls: Roles / role: eDiscovery Administrator can manage every case. | Found: the ability to access and manage all eDiscovery cases in the organization, configure eDiscovery settings, and manage any case after adding themselves as a member. | Fix: Change this clause to 'eDiscovery Administrator can manage every case after adding themselves as a member'. | Source: https://learn.microsoft.com/graph/api/security-casesroot-post-ediscoverycases?view=graph-rest-1.0
- [supported, minor] controls[4].ui / admin-path: Viva Engage admin center > Governance and compliance > Data management > Manage GDPR data subject requests reaches the removal and erasure controls. | Found: Select Governance and compliance > Data management. 3. Check the options for Manage GDPR data subject requests. 4. When finished, select Remove user. | Fix: Complete the path as 'Governance and compliance > Data management > Manage GDPR data subject requests > removal option > Remove user' in front matter and the rendered table. 'removal option' denotes the administrator's choice among the three documented options. | Source: https://learn.microsoft.com/viva/engage/manage-viva-engage-users/add-block-or-remove-users
-->
