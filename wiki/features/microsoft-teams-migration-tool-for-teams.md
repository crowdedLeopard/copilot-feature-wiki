---
title: "Microsoft Teams: Slack to Teams Migration Tool in the Microsoft 365 admin center"
slug: "microsoft-teams-migration-tool-for-teams"
roadmapId: 485709
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Admins can move Slack public and private channel content into Teams from the Microsoft 365 admin center. Nothing moves until an admin runs it, but it needs Global Administrator consent to broad Graph permissions and an Azure storage account."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The tool's Learn page lists admin roles, Global Administrator consent and an Azure Blob Storage account as prerequisites and names no licence. Azure Storage charges for the export fall on your Azure subscription."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["teams","migration","channels","m365-admin-center","app-consent","azure-storage","slack"]
sources:
  - title: "Microsoft 365 Roadmap 485709"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485709"
    kind: "roadmap"
  - title: "Introduction to the Slack to Teams Migration Tool"
    url: "https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool"
    kind: "learn"
  - title: "Migrate from Slack to Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/migrate-slack-to-teams"
    kind: "learn"
  - title: "About administrator roles in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/about-admin-roles"
    kind: "learn"
  - title: "Review permissions granted to enterprise applications"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions"
    kind: "learn"
  - title: "Import third-party platform messages to Teams using Microsoft Graph"
    url: "https://learn.microsoft.com/microsoftteams/platform/graph-api/import-messages/import-external-messages-to-teams"
    kind: "learn"
  - title: "Plan and manage costs for Azure Blob Storage"
    url: "https://learn.microsoft.com/azure/storage/common/storage-plan-manage-costs"
    kind: "learn"
  - title: "Overview of teams and channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-channels-overview"
    kind: "learn"
  - title: "Which administrators can run Slack to Teams migrations (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/assign-admin-roles"
    kind: "learn"
  - title: "Which administrators can run Slack to Teams migrations (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments"
    kind: "learn"
  - title: "Whether the migration service can read the Slack export in Azure Blob Storage (Azure CLI)"
    url: "https://learn.microsoft.com/azure/storage/blobs/assign-azure-role-data-access"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Which administrators can run Slack to Teams migrations"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Roles > Role assignments > Microsoft Entra ID > role > Assigned > Add users"
      docs: "https://learn.microsoft.com/microsoft-365/admin/add-users/assign-admin-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments"
    note: "Assign Microsoft 365 Migration Administrator, which the tool page recommends."
  - governs: "Whether the M365 Teams Migration app keeps its Microsoft Graph application permissions"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > All applications > application > Permissions > Admin consent > permission > Revoke permission"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions"
    api:
      kind: "graph"
      call: "DELETE /v1.0/servicePrincipals/{resource-servicePrincipal-id}/appRoleAssignedTo/{appRoleAssignment-id}"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions"
    note: "Select the M365 Teams Migration app. Requires at least Cloud Application Administrator. Consent is granted only by a Global Administrator."
  - governs: "Whether the migration service can read the Slack export in Azure Blob Storage"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Storage accounts > storage account > Access Control (IAM) > Add > Add role assignment > Storage Blob Data Reader"
      docs: "https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool"
    api:
      kind: "azure-cli"
      call: "az role assignment create --role \"Storage Blob Data Reader\" --assignee-object-id <object-id> --scope \"/subscriptions/<subscription-id>/resourceGroups/<resource-group-name>/providers/Microsoft.Storage/storageAccounts/<storage-account-name>\""
      docs: "https://learn.microsoft.com/azure/storage/blobs/assign-azure-role-data-access"
    note: "The tool page assigns this role to the Office 365 Mover application. Granting it requires the User Access Administrator Azure role."
  - governs: "Which Slack channels migrate, and to which team and channel type"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Setup > Migration and imports > Slack to Teams > Migrations > Map destinations"
      docs: "https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool"
    api: null
  - governs: "Deleting the tool's import project (export file reference, identity mappings, migration jobs)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Setup > Migration and imports > Slack to Teams > Complete disconnect from Slack Import"
      docs: "https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool"
    api: null
    note: "Does not delete the export file in Azure Blob Storage."
  - governs: "Tenant-wide switch to turn the Slack to Teams Migration Tool off"
    scope: "tenant"
    ui: null
    api: null
    note: "Access is set by admin role and by the Global Administrator consent to the M365 Teams Migration app."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-01-28T00:00:53"
changes:
  - date: "2026-12-07"
    note: "New briefing: the Slack to Teams Migration Tool, its Global Administrator consent and Graph permissions, Azure storage prerequisite, and where to revoke access afterwards."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 100 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Cost rating corrected from low to variable: Azure Blob Storage for the Slack export is metered on your Azure subscription. Added the Azure Blob Storage cost page and the Teams channels overview as sources."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 103 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 113 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 109 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 109
  confirmed: 108
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "4a0fe128ec0c182ef60d38d5b9f05585"
---

## What's changing

Microsoft has built a Slack to Teams Migration Tool that copies Slack channel content into Microsoft Teams. Microsoft Learn describes it as "a service that runs in the Microsoft 365 admin center", under **Setup > Migration and imports > Slack to Teams**. It migrates Slack public and private channels, their messages (with threads and standard reactions), file attachments, canvas and list content (as HTML and JSON file attachments) and channel owners and members.

The tool works from a Slack export package. An administrator exports the Slack workspace, uploads the ZIP file to an Azure Blob Storage container in their own Azure subscription, gives the **Office 365 Mover** application read access to it, and points the tool at the file. The administrator then scans channels, chooses which to migrate and over what date range, maps every Slack user to a Microsoft 365 user, and maps each Slack channel to a team and a channel. The tool can create new teams, but it migrates only into Teams channels it creates itself. Learn states that no data is deleted from Slack.

The roadmap item says content goes to Teams shared, public and private channels; the Learn page offers shared, standard or private destination channels and recommends shared. The roadmap lists the item as Rolling out, with a target of January CY2026, for Worldwide (Standard Multi-Tenant) on the Web, in General Availability and Targeted Release. The Learn page documents the tool with full migration steps and no preview label.

## Why it matters

This gives organisations leaving Slack a Microsoft tool for moving channel history. Nothing happens until an administrator uses the tool: a Global Administrator must consent to the **M365 Teams Migration** app before it can import anything.

That consent is the main governance decision. It grants the app Microsoft Graph application permissions, including Teamwork.Migrate.All, Chat.ReadWrite.All, Sites.ReadWrite.All and Application.ReadWrite.All. The consent is remembered for every later migration. Microsoft's own page recommends revoking it after the work is finished, because otherwise a compromised admin account could abuse the tool. Plan the migration as a project with an end date. Revoke the app's permissions and delete the Azure copy of the export at the end.

## Risk assessment

**Data exposure**
- The Slack export, including private channel content, sits in an Azure Blob Storage container you create. Learn treats deleting it as an optional post-migration step, so it stays until someone removes it.
- Who can read migrated private Slack history depends on the destination team and channel type that the migration administrator picks ([channel types](https://learn.microsoft.com/microsoftteams/teams-channels-overview)). A wrong mapping exposes private conversations to a wider team. Check the mapping CSV before you select **Migrate**.
- For a shared destination channel, the tool may add users to the destination team and share the channel with the parent team.

**Security & identity**
- The consent grants the M365 Teams Migration app application permissions, including Teamwork.Migrate.All ("Create chat and channel messages with anyone's identity and with any timestamp") and Application.ReadWrite.All. Revoke them in the Microsoft Entra admin center when you finish (controls table, row 2).
- Messages appear in Teams under the Microsoft 365 user each Slack user was mapped to. Auto-map also matches on display name, so two people with the same name can be mixed up. Check the **Mapping status** column before migrating.
- Migration needs Microsoft 365 Migration Administrator, SharePoint Administrator or Global Administrator. Azure work needs Storage Account Contributor or higher, plus User Access Administrator to grant the app access to the storage account.

**Autonomy & actions**
- Once started, the tool creates teams and channels, adds members and posts messages without further approval. It runs up to 20 channels in parallel at typically 2 to 3 messages per second per channel.

**Change & support**
- Direct messages, group chats, workflows, custom app integrations, Slack Connect channels and archived channels are not migrated. Users will ask where they went.
- Incremental passes migrate only new root messages and their replies. They do not carry over edits, deletions or new replies to messages already migrated.

## Cost and licensing

- **Licence:** Not yet published. The [Slack to Teams Migration Tool page](https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool) lists admin roles, Global Administrator consent and an Azure Blob Storage account as prerequisites and names no licence. Microsoft's [Slack migration planning page](https://learn.microsoft.com/microsoftteams/migrate-slack-to-teams) tells you to list which Teams licence each mapped user has.
- **Azure Storage:** You need an Azure Blob Storage account to hold the Slack export, under your own Azure subscription. For countries outside Europe, Microsoft recommends a US region such as East US or West US 2 "for optimal migration performance and minimum Azure bandwidth pricing cost", and a European region for countries in Europe. The storage account is created in your Azure subscription, so its storage and bandwidth charges appear there ([Plan and manage costs for Azure Blob Storage](https://learn.microsoft.com/azure/storage/common/storage-plan-manage-costs)).
- **Indirect costs:** Admin time for exporting from Slack, mapping identities and channels, and checking scan and migration reports. Large channels take time at 2 to 3 messages per second.
- No price or meter specific to the tool is published at the time of writing (December 2026).

## Scope

- **Who runs it:** Administrators holding Microsoft 365 Migration Administrator (recommended), SharePoint Administrator or Global Administrator. A Global Administrator gives the one-time consent.
- **Slack side:** Someone who can export the workspace (Workspace Owners, Workspace Admins, Org Owners, Org Admins, or members with the Export Admin system role). The tool handles up to 50,000 channels at a time.
- **Content:** Public and private Slack channels only. One Slack tenant can be connected at a time.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), Web, as the roadmap item lists them.
- **Rollout:** The roadmap lists General Availability and Targeted Release, status Rolling out, target January CY2026.

## Governance guidance

### Before rollout
- Assign the Microsoft 365 Migration Administrator role to the people who will run the migration, rather than SharePoint Administrator or Global Administrator (Microsoft 365 admin center > Roles > Role assignments).
- Decide with your security team when the Global Administrator consent for the M365 Teams Migration app will be granted and when it will be revoked, and record both dates in the change plan.
- Create the Azure storage account with the settings the Learn page lists, and grant **Storage Blob Data Reader** to the Office 365 Mover application only.
- Inventory Slack channels and flag private ones, Slack Connect and archived channels; unarchive any you need before exporting.
- Tell users that direct messages, group chats, workflows and apps will not move.

### At rollout
- Check every identity that **Auto-map** matched on display name alone, and correct it before migrating.
- Map each private Slack channel to a private or shared Teams channel with the intended team, and review the destination CSV before selecting **Migrate**.
- Run each channel in a single pass where possible, as Microsoft recommends, and agree a cut-over time after which users stop posting in the Slack channel.

### After rollout
- Generate the scan and migration reports and check **Error Code** and **Total Migrated Messages** for each channel.
- Revoke the M365 Teams Migration app's admin consent permissions in the Microsoft Entra admin center.
- Delete the Slack export file and its container from Azure Blob Storage, then select **Complete disconnect from Slack Import** in the tool.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which administrators can run Slack to Teams migrations</strong><br><small>User</small><br><small class="controls__note">Assign Microsoft 365 Migration Administrator, which the tool page recommends.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Roles › Role assignments › Microsoft Entra ID › role › Assigned › Add users <a href="https://learn.microsoft.com/microsoft-365/admin/add-users/assign-admin-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the M365 Teams Migration app keeps its Microsoft Graph application permissions</strong><br><small>Tenant</small><br><small class="controls__note">Select the M365 Teams Migration app. Requires at least Cloud Application Administrator. Consent is granted only by a Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › All applications › application › Permissions › Admin consent › permission › Revoke permission <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/servicePrincipals/{resource-servicePrincipal-id}/appRoleAssignedTo/{appRoleAssignment-id}</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the migration service can read the Slack export in Azure Blob Storage</strong><br><small class="controls__note">The tool page assigns this role to the Office 365 Mover application. Granting it requires the User Access Administrator Azure role.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Storage accounts › storage account › Access Control (IAM) › Add › Add role assignment › Storage Blob Data Reader <a href="https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Azure CLI</strong><br><code>az role assignment create --role &quot;Storage Blob Data Reader&quot; --assignee-object-id &lt;object-id&gt; --scope &quot;/subscriptions/&lt;subscription-id&gt;/resourceGroups/&lt;resource-group-name&gt;/providers/Microsoft.Storage/storageAccounts/&lt;storage-account-name&gt;&quot;</code> <a href="https://learn.microsoft.com/azure/storage/blobs/assign-azure-role-data-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Slack channels migrate, and to which team and channel type</strong></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Setup › Migration and imports › Slack to Teams › Migrations › Map destinations <a href="https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Deleting the tool's import project (export file reference, identity mappings, migration jobs)</strong><br><small>Tenant</small><br><small class="controls__note">Does not delete the export file in Azure Blob Storage.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Setup › Migration and imports › Slack to Teams › Complete disconnect from Slack Import <a href="https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn the Slack to Teams Migration Tool off</strong><br><small>Tenant</small><br><small class="controls__note">Access is set by admin role and by the Global Administrator consent to the M365 Teams Migration app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Access to the tool is set by admin role, and importing depends on the Global Administrator consent; the Learn page describes no separate tenant setting that hides or disables the tool (row 6).
- Revoking the app's permissions in the Microsoft Entra admin center needs at least Cloud Application Administrator, according to the Entra page; the tool's own page says to do it as a Global Administrator. Revoked permissions have to be granted again before the tool can be used.
- The tool's channel selection, identity mapping and destination mapping are done in its web UI or by CSV upload. Microsoft Graph also documents a separate API for importing third-party messages into Teams, which a developer can use; the Slack tool's page does not refer to it.
- Disconnecting the import project deletes the tool's record of the export file, identity mappings and migration jobs. It does not delete the export file from Azure Blob Storage, which is a separate step.

## Open questions

- Which Microsoft 365 licence, if any, does the organisation need to use the Slack to Teams Migration Tool? Watch the tool's Learn page and Message center.
- Will Microsoft add migration of Slack direct messages, group chats or Slack Connect channels to the tool? Watch the roadmap and the tool's "Known Limitations" section.
- Will the tool get a PowerShell or Microsoft Graph interface for scripting channel and identity mapping in large migrations? Watch the tool's Learn page.
- Do the tool's actions (scans, mappings, migrations, disconnects) appear in the Microsoft Purview audit log, and under which activity names? Watch the tool's Learn page.

<!-- rationale
risk: Medium. Using the tool means consenting to broad Microsoft Graph application permissions, including creating messages under anyone's identity, which stay granted until an administrator revokes them.
cost: Variable. Azure Blob Storage for the Slack export is metered on your Azure subscription, alongside administrator time. Tool-specific licensing and pricing are not yet published.
impact: Medium. Members of migrated Slack channels find their history, files and membership in Teams channels; nobody else notices until an administrator migrates a channel.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Security & identity; rationale: risk / applicability: The named Teamwork.Migrate.All, Chat.ReadWrite.All, Sites.ReadWrite.All and Application.ReadWrite.All grants are Microsoft Graph application permissions. | Found: | Category | Application | Delegated | ... Allows the app to create chat and channel messages, without a signed in user. ... Allows an app to read and write all chat messages in Microsoft Teams, without a signed-in user. | Fix: Add https://learn.microsoft.com/graph/permissions-reference to sources for the application-permission classification of the four named grants. | Source: https://learn.microsoft.com/graph/permissions-reference
- [supported, minor] controls[0].api; Governance controls table / command: POST /v1.0/roleManagement/directory/roleAssignments assigns a directory administrator role. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments ... "roleDefinitionId": "c2cf284d-6c41-4e6b-afac-4b80928c9034", ... "principalId": "f8ca5a85-489a-49a0-b555-0a6d81e56f0d", ... "directoryScopeId": "/" | Fix: Keep the call unchanged. Append to controls[0].note: 'The request body uses roleDefinitionId for the Microsoft 365 Migration Administrator role, principalId for the user and directoryScopeId for the assignment scope.' | Source: https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments
- [supported, minor] Why it matters: Microsoft attribution / behaviour: Microsoft's tool page recommends revoking consent after migration. | Found: there are optional post-migration actions you may wish to perform. ... Once you complete all migrations from Slack to Teams, you can revoke the Microsoft Graph permissions | Fix: Replace 'Microsoft's own page recommends revoking it after the work is finished' with 'Microsoft's own page describes revoking it after the work is finished as an optional post-migration action'. Keep the wiki's recommendation to revoke it as the wiki's advice. | Source: https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool
- [supported, minor] controls[3].ui; Governance controls table / admin-path: Setup > Migration and imports > Slack to Teams > Migrations > Map destinations reaches destination mapping. | Found: Select the Migrations tab. ... Select the checkbox of the Slack channel to be mapped. ... Select Map destinations in the toolbar. ... Select Manually map to destination. | Fix: Replace the path with 'Setup > Migration and imports > Slack to Teams > Migrations > channel > Map destinations > Manually map to destination'. Add to the row note: 'Choose the team in Microsoft Teams name and the channel in Channel name; when creating a channel, select shared, standard or private.' | Source: https://learn.microsoft.com/microsoftteams/slack-to-teams-migration-tool
- [supported, minor] front matter: licensing.model; Cost and licensing; Open questions; rationale: cost / licensing: The licensing model is unknown, with no licence specific to the tool published. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Set licensing.model to included under the standard's product-level licensing rule. Replace the opening licence statement and matching open question with 'Users need a Microsoft Teams product license to use Teams; Microsoft has not published a licence specific to the migration tool.' Cite https://learn.microsoft.com/microsoftteams/user-access. Retain the Azure Storage qualification and the narrower tool-specific licensing gap. | Source: https://learn.microsoft.com/microsoftteams/user-access
- [supported, minor] Governance guidance: Before rollout, role-assignment parenthetical / admin-path: Microsoft 365 admin center > Roles > Role assignments reaches the role-assignment list. | Found: go to Roles > Role assignments. ... choose the Microsoft Entra ID ... tab. ... Select the administrator role ... On the Assigned tab, select Add users or Add groups. | Fix: Replace the abbreviated parenthetical with 'Microsoft 365 admin center > Roles > Role assignments > Microsoft Entra ID > Microsoft 365 Migration Administrator > Assigned > Add users', matching controls[0].ui. | Source: https://learn.microsoft.com/microsoft-365/admin/add-users/assign-admin-roles
- [contradicted, minor] Governance guidance; Governance controls table / consistency: The governance checklist and controls table satisfy the requirement that each checklist control has a row. | Found: Checklist: 'Check every identity that Auto-map matched'; 'Generate the scan and migration reports'; 'Delete the Slack export file and its container'. Table: roles, consent revocation, storage read access, destination mapping, project disconnect and absent tenant switch. | Fix: Record checklist/table coverage gaps for identity-mapping review, scan and migration report review, Azure export-file/container deletion, and the storage-account setup settings. Destination mapping and project disconnection do not cover those controls. Do not add rows as part of this correction.
-->
