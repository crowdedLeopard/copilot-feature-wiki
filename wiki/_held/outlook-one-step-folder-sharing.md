---
title: "Outlook: share a mail folder in one step, with permissions applied to its parent folders"
slug: "outlook-one-step-folder-sharing"
roadmapId: 557680
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook lets users share a mail folder in one step and applies the permissions its parent folders need. Users who share folders are affected; admins should brief them and check folder-permission policies."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "April CY2026"
previewDate: "May CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item names no licence, and Microsoft Learn names none for this feature at the time of writing (December 2026)."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["outlook","exchange","sharing","oversharing","cloud-policy","auditing","powershell","admin-controls","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 557680"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557680"
    kind: "roadmap"
  - title: "Unable to open default folders-you do not have permissions to logon error when accessing another user's mailbox folder"
    url: "https://learn.microsoft.com/troubleshoot/exchange/outlook-issues/cannot-access-another-mailbox-folder"
    kind: "learn"
  - title: "Restrict users from changing folder permissions in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/restrict-users-from-modifying-folder-permissions"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Manage mailbox auditing"
    url: "https://learn.microsoft.com/purview/audit-mailboxes"
    kind: "learn"
  - title: "Removing a user's access to one mailbox folder, including a parent folder opened by a share (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/remove-mailboxfolderpermission?view=exchange-ps"
    kind: "learn"
  - title: "Removing a user's access to a mailbox folder through REST (REST API)"
    url: "https://learn.microsoft.com/exchange/reference/admin-api-endpoints-mailbox-folder-permission"
    kind: "learn"
videos: []
related: ["outlook-keep-folder-sharing-within-your-organization-s-policies","outlook-grant-mail-delegate-sharing-permissions-from-the-new-outlook","oversharing"]
controls:
  - governs: "Whether users can change folder permissions in classic Outlook, new Outlook and Outlook on the web"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/restrict-users-from-modifying-folder-permissions"
    api: null
    note: "Create a policy configuration scoped to the users, enable Do not allow users to change permissions on folders, Turn off sharing recommendation and Control Calendar Sharing. Not documented as covering the one-step flow."
  - governs: "Removing a user's access to one mailbox folder, including a parent folder opened by a share"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Remove-MailboxFolderPermission -Identity <mailbox>:\\<folder> -User <user>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/remove-mailboxfolderpermission?view=exchange-ps"
    note: "Removes all permissions the user holds on the specified folder; run once per folder."
  - governs: "Removing a user's access to a mailbox folder through REST"
    scope: "user"
    ui: null
    api:
      kind: "rest"
      call: "POST https://outlook.office365.com/adminapi/v2.0/<TenantID>/MailboxFolderPermission"
      docs: "https://learn.microsoft.com/exchange/reference/admin-api-endpoints-mailbox-folder-permission"
    note: "Preview. The endpoint runs Remove-MailboxFolderPermission with the Identity and User parameters."
  - governs: "Tenant-wide switch for one-step sharing or for the automatic parent-folder permissions"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch specific to this feature at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-14T23:00:25"
changes:
  - date: "2026-12-01"
    note: "First briefing for this roadmap item; Learn covers the manual parent-folder requirement and existing controls, not the one-step flow itself."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 52
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "95cee6970d085a2a96f4a4cfc0a0a4c0"
---

## What's changing

Outlook is to let users share a mail folder in a single step. The roadmap item states that Outlook will automatically apply the required permissions to the folder's parent folders, and that before sharing, users will see which folders, including parent folders, will be shared.

Microsoft's troubleshooting article on the "Unable to open default folders" error describes the requirement this removes. A user who gives someone access to one of their mailbox folders has to grant access to that folder and to all other parent folders in the folder hierarchy; granting only the folder itself is not enough. The article's example is an Invoices subfolder of the Inbox, which needs permissions on Invoices, the Inbox and the parent Mailbox folder, and it notes that the root Mailbox folder must be assigned at least **Folder visible** permissions for the default role.

Microsoft Learn does not describe the one-step flow yet, so what is said here about its behaviour is the roadmap's description. Microsoft has not stated which permission level Outlook applies to the parent folders, whether stopping a share removes those permissions, or what happens on arrival.

The roadmap lists the item as Launched, with a target date of April CY2026 and a preview date of May CY2026, for General Availability and Preview, on Desktop and Web.

## Why it matters

Folder sharing gets easier, so expect more of it, and each share now changes permissions on folders the user did not pick. The parent-folder grants are what the manual process already needed, but they now come as part of one action rather than as separate, deliberate steps. Whether a parent grant lets the recipient see only the folder structure, or also the items in a parent such as the whole Inbox, depends on the permission level Outlook applies, which Microsoft has not stated. Settle that with a test before users rely on the feature for sensitive mailboxes.

Microsoft has not stated whether the change reaches users without admin action. The roadmap status is Launched, so check now whether users in your tenant already see the new flow, and whether the folder-permission restrictions you rely on are in place for the people who should not share.

## Risk assessment

**Data exposure**

- Sharing one folder adds permissions on each parent folder, according to the roadmap item. If the level applied is more than visibility of the folder, a recipient could read items in a parent such as the Inbox. Microsoft has not stated the level, so test it on a pilot mailbox.
- The roadmap says users see which folders will be shared before they confirm. That screen is the main safeguard, and it depends on the user reading it.

**Security & identity**

- No new identity or sign-in path is described. Access goes to the people the folder owner chooses.
- Taking access back is done folder by folder: Remove-MailboxFolderPermission removes all permissions assigned to the user on the specified folder, so expect to run it for the shared folder and for each parent folder.

**Autonomy & actions**

- No change: the roadmap describes permissions applied only as part of a share the user starts.

**Change & support**

- The troubleshooting article attributes the "Unable to open default folders" error to missing permissions, so expect fewer of those tickets for new shares.
- Users who stop sharing a folder may assume the parent-folder access goes with it. Microsoft has not said whether it does.

## Cost and licensing

Licensing for this feature is not yet published. The roadmap item names no licence, and Microsoft Learn names none for one-step folder sharing at the time of writing (December 2026).

The existing Cloud Policy restriction in the controls table has its own requirement. The Cloud Policy overview says Cloud Policy supports most Microsoft 365 subscription plans that include Microsoft 365 Apps, and that for Microsoft 365 Apps for business only policy settings related to privacy controls are supported, so do not count on the folder-permission policies under that subscription.

The cost the sources support is admin time: testing the parent-folder permissions, briefing users and the service desk, and reviewing audit records.

## Scope

- **Product and platforms:** Outlook, on Desktop and Web, as the roadmap record lists them. Which Outlook clients are included (classic Outlook for Windows, new Outlook for Windows, Outlook on the web) is not stated.
- **Clouds:** the record lists GCC, GCC High and DoD.
- **Release phase:** General Availability and Preview, status Launched.
- **Who can share:** the folder-permissions page says users who have owner permissions on a mailbox folder can change those permissions to grant access to other users.
- **Admin roles:** the Cloud Policy overview lists Office Apps Administrator (recommended), Security Administrator and Global Administrator for managing Cloud Policy.

## Governance guidance

### Before rollout

- Decide which users may share mailbox folders at all; for those who must not, create a Cloud Policy configuration in the Microsoft 365 Apps admin center that enables **Do not allow users to change permissions on folders**, **Turn off sharing recommendation** and **Control Calendar Sharing**.
- Confirm your subscription supports those Cloud Policy settings; Microsoft 365 Apps for business supports only privacy-control policy settings.
- Test the one-step flow on a pilot mailbox: share a subfolder of the Inbox, then open the Permissions tab of the Inbox and of the mailbox root to see what Outlook granted there.

### At rollout

- Brief users who share folders that sharing a subfolder also gives access to its parent folders, and ask them to read the list of folders Outlook shows before confirming.
- Allow up to 90 minutes for a Cloud Policy configuration change to reach Outlook clients before testing it.
- Tell the service desk how to remove a share completely: Remove-MailboxFolderPermission on the shared folder and on each parent folder.

### After rollout

- Review audit records for **Added permissions to folder** (AddFolderPermissions) and **Modified folder permission** (ModifyFolderPermissions) on sensitive mailboxes.
- Remove access that should not exist with Remove-MailboxFolderPermission, folder by folder.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can change folder permissions in classic Outlook, new Outlook and Outlook on the web</strong><br><small>User</small><br><small class="controls__note">Create a policy configuration scoped to the users, enable Do not allow users to change permissions on folders, Turn off sharing recommendation and Control Calendar Sharing. Not documented as covering the one-step flow.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/restrict-users-from-modifying-folder-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Removing a user's access to one mailbox folder, including a parent folder opened by a share</strong><br><small>User</small><br><small class="controls__note">Removes all permissions the user holds on the specified folder; run once per folder.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-MailboxFolderPermission -Identity &lt;mailbox&gt;:\&lt;folder&gt; -User &lt;user&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/remove-mailboxfolderpermission?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing a user's access to a mailbox folder through REST</strong><br><small>User</small><br><small class="controls__note">Preview. The endpoint runs Remove-MailboxFolderPermission with the Identity and User parameters.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST https://outlook.office365.com/adminapi/v2.0/&lt;TenantID&gt;/MailboxFolderPermission</code> <a href="https://learn.microsoft.com/exchange/reference/admin-api-endpoints-mailbox-folder-permission" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for one-step sharing or for the automatic parent-folder permissions</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch specific to this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy configuration removes the Permissions tab from the folder context menu for the users in its scope, in classic Outlook, new Outlook and Outlook on the web. Microsoft has not documented whether it also hides the one-step share flow, so test it on a pilot user. Managing Cloud Policy needs Office Apps Administrator (recommended), Security Administrator or Global Administrator.

For classic Outlook only, the same page documents the registry values DisableEditPermissions and DisableEditDefaultUserPermissions, set directly or through Group Policy, which leave the Permissions tab visible but grey out the options.

Remove-MailboxFolderPermission removes all of a user's permissions on one folder; it does not remove them selectively. The Exchange Online Admin API endpoint for the same task is in preview and not available in all organisations. Mailbox auditing lists **UpdateFolderPermissions** as an action for admin, delegate and owner sign-ins.

## Open questions

- What permission level does Outlook apply to the parent folders: Folder visible only, or a role that exposes their items? Watch the roadmap item and Outlook documentation.
- When a user stops sharing a folder, does Outlook also remove the permissions it added to the parent folders?
- Does the Cloud Policy setting **Do not allow users to change permissions on folders** also block the one-step flow in new Outlook for Windows and Outlook on the web?
- Which Outlook clients get the feature, and does it reach Worldwide tenants, given that the record lists only GCC, GCC High and DoD?
- Is the flow on for all users on arrival, or can an administrator turn it off separately? Watch Message center.

<!-- rationale
risk: Medium. Sharing one folder now also grants permissions on its parent folders automatically, and Microsoft has not stated what permission level those parent folders receive.
cost: Low. The only cost the sources show is admin time to brief users and review folder-permission policies; licensing for this feature is not yet published.
impact: Medium. Users who share mail folders with colleagues, and the colleagues they share with, meet a changed sharing flow.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; Governance controls: third row / command: POST https://outlook.office365.com/adminapi/v2.0/<TenantID>/MailboxFolderPermission is the REST removal URL for the briefing's cloud scope without qualification. | Found: Each environment uses a different base URL for requests Microsoft 365 or Microsoft 365 GCC | https://outlook.office365.com Microsoft 365 GCC High | https://outlook.office365.us Microsoft 365 DoD | https://outlook-dod.office365.us | Fix: Keep the printed call but add to controls[2].note: 'The URL shown is for GCC. For GCC High use POST https://outlook.office365.us/adminapi/v2.0/<TenantID>/MailboxFolderPermission; for DoD use POST https://outlook-dod.office365.us/adminapi/v2.0/<TenantID>/MailboxFolderPermission.' Cite https://learn.microsoft.com/exchange/reference/admin-api-get-started#supported-environments-and-base-urls. Apply the same qualification to the rendered row. | Source: https://learn.microsoft.com/exchange/reference/admin-api-get-started#supported-environments-and-base-urls
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Whether a recipient can read items in a parent folder depends on the access rights granted there. | Found: The AccessRights parameter specifies the permissions that you want to add for the user on the mailbox folder. ReadItems: The user can read items within the specified folder. | Fix: Add https://learn.microsoft.com/powershell/module/exchangepowershell/add-mailboxfolderpermission?view=exchange-ps to sources for the distinction between folder visibility and reading items. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/add-mailboxfolderpermission?view=exchange-ps
- [supported, minor] front matter: licensing; Cost and licensing; rationale: cost / licensing: The licensing model is unknown rather than the entitlement of the existing product. | Found: Each user who accesses the Exchange Online service must be assigned to a subscription plan, and each user subscription has its own mailbox. | Fix: Set licensing.model to included. Replace the licensing notes and opening licensing paragraph with: 'Each user accessing Exchange Online must be assigned an Exchange Online subscription plan. Microsoft has not published a licensing requirement specific to one-step folder sharing as of December 2026.' Cite https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description. In the cost rationale, replace 'licensing for this feature is not yet published' with 'no licensing requirement specific to this feature is published'. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
- [supported, minor] controls[0].ui; Governance controls: first row / admin-path: Microsoft 365 Apps admin center > Customization > Policy Management reaches the folder-permission policy configurations. | Found: To view a list of policy configurations, select Customization > Policy Management. Create a new policy configuration, and select the applicable scope. | Fix: Expand the path to 'Customization > Policy Management > Create > Choose the scope > Configure Settings > Do not allow users to change permissions on folders'. Retain the note that Turn off sharing recommendation and Control Calendar Sharing must also be enabled. The wizard labels are documented at the already cited https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/restrict-users-from-modifying-folder-permissions
- [supported, minor] Governance guidance: At rollout / behaviour: A Cloud Policy configuration change can take up to 90 minutes to reach Outlook clients. | Found: After a policy configuration is created or changed, it can take up to 90 minutes for the change to be applied to the Outlook clients. | Fix: Add to the timing bullet: 'The Cloud Policy overview also says policies apply only when the Office app is restarted; restart Outlook before testing.' The qualification is at the already cited https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy#how-the-policy-configuration-is-applied. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/restrict-users-from-modifying-folder-permissions
- [supported, minor] controls[2].note; Governance controls: third row / command: The REST endpoint can execute Remove-MailboxFolderPermission with Identity and User. | Found: "CmdletInput": { "CmdletName": "Remove-MailboxFolderPermission", "Parameters": { "Identity": "alex@contoso.com:\\Calendar", "User": "delegate1@contoso.com", | Fix: Make the deciding body properties explicit in controls[2].note: 'The request body sets CmdletInput.CmdletName to Remove-MailboxFolderPermission and supplies CmdletInput.Parameters.Identity and CmdletInput.Parameters.User.' Retain the preview and cloud-host qualifications. | Source: https://learn.microsoft.com/exchange/reference/admin-api-endpoints-mailbox-folder-permission
- [supported, minor] Governance guidance: After rollout / behaviour: Added permissions to folder has the audit operation name AddFolderPermissions. | Found: Added permissions to folder | AddFolderPermissions | A folder permission was added. | Fix: Replace the audit-review bullet with: 'Review folder-permission audit records on sensitive mailboxes. The audit activity catalog lists Added permissions to folder (AddFolderPermissions) and Modified folder permission (ModifyFolderPermissions), while Manage mailbox auditing says these actions are included in UpdateFolderPermissions and are not audited separately.' Both https://learn.microsoft.com/purview/audit-log-activities and https://learn.microsoft.com/purview/audit-mailboxes are already cited. | Source: https://learn.microsoft.com/purview/audit-log-activities#exchange-mailbox-activities
- [supported, minor] Governance guidance: After rollout / behaviour: Modified folder permission has the audit operation name ModifyFolderPermissions. | Found: Modified folder permission | ModifyFolderPermissions | A folder permission was changed. | Fix: Use the replacement audit-review bullet given for Added permissions to folder, reporting that https://learn.microsoft.com/purview/audit-mailboxes says ModifyFolderPermissions is included in UpdateFolderPermissions and is not audited separately. | Source: https://learn.microsoft.com/purview/audit-log-activities#exchange-mailbox-activities
- [supported, minor] Governance guidance: Before rollout, pilot mailbox / admin-path: The Inbox and mailbox root have permission UI that can be inspected during a pilot. | Found: Right-click the top-level folder, and then select Folder Permissions. Right-click the folder that you want to move, and then select Properties. On the Permissions tab | Fix: Replace the pilot instruction after the colon with: 'share a subfolder of the Inbox; in classic Outlook, right-click Inbox > Properties > Permissions, and right-click the mailbox root > Folder Permissions, to inspect the grants.' Cite https://learn.microsoft.com/troubleshoot/outlook/user-interface/cannot-copy-this-folder-because-it-may-contain-private-items#workaround for these existing inspection paths, without implying that it documents the one-step flow. | Source: https://learn.microsoft.com/troubleshoot/outlook/user-interface/cannot-copy-this-folder-because-it-may-contain-private-items#workaround
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist instructs readers to review audit records, but the controls table has no corresponding audit control. | Found: Review audit records for Added permissions to folder (AddFolderPermissions) and Modified folder permission (ModifyFolderPermissions) on sensitive mailboxes. The four control rows cover sharing restrictions, PowerShell removal, REST removal and a tenant switch, not audit review. | Fix: Remove the audit-review bullet from the governance checklist rather than adding an unverified control row. This also resolves the two audit-catalog findings on that bullet; retain the existing UpdateFolderPermissions statement in Governance controls.
-->
