---
kind: "concept"
title: "App consent in Microsoft Entra ID: who can let an application reach organisational data?"
slug: "app-consent"
summary: "Consent is how a user or an administrator grants an application permission to reach data through an API. Administrators use it to decide whether users may consent themselves, which permissions need an administrator, and who reviews requests."
created: "2026-12-07"
updated: "2026-12-07"
version: 1
tags: ["app-consent","entra-id","microsoft-graph","third-party-apps","least-privilege","admin-controls","identity"]
covers: []
sources:
  - title: "Overview of user and admin consent"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/user-admin-consent-overview"
    kind: "learn"
  - title: "Configure how users consent to applications"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent"
    kind: "learn"
  - title: "Configure how users consent to applications (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent?pivots=ms-graph"
    kind: "learn"
  - title: "Configure permission classifications"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-permission-classifications"
    kind: "learn"
  - title: "Add-EntraServicePrincipalDelegatedPermissionClassification"
    url: "https://learn.microsoft.com/powershell/module/microsoft.entra.applications/add-entraserviceprincipaldelegatedpermissionclassification?view=entra-powershell"
    kind: "learn"
  - title: "Grant tenant-wide admin consent to an application"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    kind: "learn"
  - title: "Grant tenant-wide admin consent to an application (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent?pivots=ms-graph"
    kind: "learn"
  - title: "Configure the admin consent workflow"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow"
    kind: "learn"
  - title: "Update-MgPolicyAdminConsentRequestPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.identity.signins/update-mgpolicyadminconsentrequestpolicy?view=graph-powershell-1.0"
    kind: "learn"
  - title: "adminConsentRequestPolicy resource type"
    url: "https://learn.microsoft.com/graph/api/resources/adminconsentrequestpolicy?view=graph-rest-1.0"
    kind: "learn"
  - title: "Review permissions granted to enterprise applications"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions"
    kind: "learn"
  - title: "Delete oAuth2PermissionGrant (a delegated permission grant)"
    url: "https://learn.microsoft.com/graph/api/oauth2permissiongrant-delete?view=graph-rest-1.0"
    kind: "learn"
  - title: "View activity logs of application permissions"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/app-perms-audit-logs"
    kind: "learn"
  - title: "Microsoft Entra licensing"
    url: "https://learn.microsoft.com/entra/fundamentals/licensing"
    kind: "learn"
related: ["work-iq-introducing-sharepoint-tool-in-work-iq","m365-app-graph-api-support-for-working-hours-and-location","work-iq-real-time-transcripts","agent-identity","work-iq","app-management","plugins"]
controls:
  - governs: "Whether users can consent to apps themselves, and under which app consent policy"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Applications > Enterprise apps > Consent and permissions > User consent settings > User consent for applications"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/v1.0/policies/authorizationPolicy"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent?pivots=ms-graph"
    note: "Sets defaultUserRolePermissions.permissionGrantPoliciesAssigned, e.g. managePermissionGrantsForSelf.microsoft-user-default-low. Privileged Role Administrator."
  - governs: "Which delegated permissions count as low impact for user consent"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > Consent and permissions > Permission classifications"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-permission-classifications"
    api:
      kind: "powershell"
      call: "Add-EntraServicePrincipalDelegatedPermissionClassification -ServicePrincipalId <id> -PermissionId <id> -PermissionName <name> -Classification <ClassificationEnum>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.entra.applications/add-entraserviceprincipaldelegatedpermissionclassification?view=entra-powershell"
    note: "Application Administrator or Cloud Application Administrator. Medium and High classifications are in preview."
  - governs: "Whether users can request admin consent for apps they cannot consent to"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > Consent and permissions > Admin consent settings > Users can request admin consent to apps they are unable to consent to"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow"
    api:
      kind: "powershell"
      call: "Update-MgPolicyAdminConsentRequestPolicy -IsEnabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.identity.signins/update-mgpolicyadminconsentrequestpolicy?view=graph-powershell-1.0"
    note: "Global Administrator to turn on in the admin centre. Can take up to an hour to become enabled."
  - governs: "Who reviews admin consent requests and how long requests stay valid"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > Consent and permissions > Admin consent settings > Who can review admin consent requests"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow"
    api:
      kind: "powershell"
      call: "Update-MgPolicyAdminConsentRequestPolicy -Reviewers <reviewers> -RequestDurationInDays <days>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.identity.signins/update-mgpolicyadminconsentrequestpolicy?view=graph-powershell-1.0"
    note: "Expiry is set under Consent request expires after (days). Reviewers need their own role to approve."
  - governs: "Tenant-wide admin consent to an application's permissions"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > All applications > application > Security > Permissions > Grant admin consent"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/v1.0/oauth2PermissionGrants"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent?pivots=ms-graph"
    note: "Delegated permissions, with consentType AllPrincipals. Application permissions are granted through appRoleAssignedTo and need Privileged Role Administrator."
  - governs: "Revoking delegated permissions already granted to an application"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > All applications > application > Permissions > Admin consent > Revoke permission"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions"
    api:
      kind: "graph"
      call: "DELETE /oAuth2PermissionGrants/{id}"
      docs: "https://learn.microsoft.com/graph/api/oauth2permissiongrant-delete?view=graph-rest-1.0"
    note: "The portal revokes admin-consented grants only; user grants need Graph or PowerShell. Existing tokens stay valid for their lifetime."
confidence: "high"
dependents: 5
changes:
  - date: "2026-12-07"
    note: "New page: what user and admin consent are in Microsoft Entra ID, who can grant them, and where to restrict, review and revoke them."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 81 statements contradicted, 2 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 73
  unconfirmed: 2
  contradicted: 6
  attempts: 1
  hash: "60c86144e6076bd9eb3ee9321f05399a"
---

## What it is

Consent is the step in Microsoft Entra ID where someone grants an application permission to reach a protected resource, such as a mailbox or Microsoft Graph data. Until that grant exists, the application cannot use the permissions it asks for.

### Two kinds of permission, two kinds of consent

| | Delegated permissions | Application permissions (app roles) |
|---|---|---|
| The app acts | as the signed-in user | as itself, with no signed-in user |
| Who can consent | the user, if the tenant's user consent settings allow it, or an administrator for everyone | an administrator, through admin consent |

**User consent** happens when a user signs in to an application and accepts its consent prompt; the grant covers that user. **Tenant-wide admin consent** grants the permissions on behalf of the whole organisation, so users are not prompted for them again. An administrator can also grant delegated permissions for a single user through Microsoft Graph.

### The settings around it

- **User consent settings** decide whether non-administrators may consent at all, and under which app consent policy. There are three built-in choices: do not allow user consent; allow it only for apps from verified publishers or registered in your tenant, and only for permissions you classify as low impact; or allow it for any app, for any permission that does not require admin consent. Custom app consent policies are also possible.
- **Permission classifications** mark delegated permissions as low impact, which is what the middle option relies on.
- **The admin consent workflow** lets a user who is not allowed to consent ask for approval. The request goes by email to designated reviewers, and the user sees an 'Approval required' window.

Teams resource-specific consent is a separate authorisation system, not the tenant-wide consent this page describes.

## Why it matters

Every agent, connector and third-party app that calls Microsoft Graph reaches data through a consent grant, so this is where an organisation decides how much data an app can read before anyone in IT has looked at it. Microsoft's default allows all users to consent to permissions that do not require administrator consent, so a user can, for example, let an app read their own mailbox. Microsoft recommends allowing user consent only for apps from verified publishers.

Admin consent is the larger exposure. Microsoft calls it a sensitive operation that can give the app's publisher access to significant portions of the organisation's data. Once granted, by default all users can use the app unless it is set to require user assignment. Briefings such as [Work IQ SharePoint Tools](/features/work-iq-introducing-sharepoint-tool-in-work-iq/) and [working hours and location in Graph](/features/m365-app-graph-api-support-for-working-hours-and-location/) depend on these grants. How an agent's own identity uses them is on [Agent identity](/concepts/agent-identity/).

## Cost and licensing

Consent has no meter. The consent articles do not say which Microsoft Entra ID edition user consent settings, permission classifications or the admin consent workflow require: not yet documented. Two neighbouring points are documented: Microsoft Entra audit logs are available with Microsoft Entra ID Free, and a custom directory role used to delegate consent requires a Microsoft Entra ID P1 licence for every user with a custom role assignment. Any charge belongs to the product the app uses, not to consent.

## Risks and limits

- **Changing user consent settings is not retroactive.** New settings affect only future consent; existing grants stay and users keep their access. Review and revoke old grants separately.
- **Revoking does not block re-consent.** If user consent still allows it, users can consent again to the app's requested permissions. Tighten the user consent setting or stop the app requesting them.
- **User grants cannot be revoked in the portal.** The User consent tab in the admin centre is view-only for revocation; use Microsoft Graph or PowerShell.
- **Revocation is not instant.** After a delegated grant is deleted, existing access tokens stay valid for their lifetime; only new tokens are refused.
- **Programmatic grants skip review.** Permissions granted through Graph or PowerShell take effect immediately, with no confirmation.
- **Granting tenant-wide consent can replace earlier tenant-wide grants** for the same app; grants users made for themselves are not affected.
- **Reviewer lists lag.** A removed reviewer can still act on requests made while they were a reviewer, and new reviewers do not see older requests. Enabling the workflow can take up to an hour.
- **Classifications are narrow.** Only delegated permissions that do not require admin consent can be classified; Medium and High classifications are in preview.
- **Consent is not the only route to data.** Microsoft names Entra built-in roles, Exchange RBAC and Teams resource-specific consent as other systems that can grant access.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can consent to apps themselves, and under which app consent policy</strong><br><small>Tenant</small><br><small class="controls__note">Sets defaultUserRolePermissions.permissionGrantPoliciesAssigned, e.g. managePermissionGrantsForSelf.microsoft-user-default-low. Privileged Role Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Applications › Enterprise apps › Consent and permissions › User consent settings › User consent for applications <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/v1.0/policies/authorizationPolicy</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent?pivots=ms-graph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which delegated permissions count as low impact for user consent</strong><br><small>Tenant</small><br><small class="controls__note">Application Administrator or Cloud Application Administrator. Medium and High classifications are in preview.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › Consent and permissions › Permission classifications <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/configure-permission-classifications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-EntraServicePrincipalDelegatedPermissionClassification -ServicePrincipalId &lt;id&gt; -PermissionId &lt;id&gt; -PermissionName &lt;name&gt; -Classification &lt;ClassificationEnum&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.entra.applications/add-entraserviceprincipaldelegatedpermissionclassification?view=entra-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can request admin consent for apps they cannot consent to</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator to turn on in the admin centre. Can take up to an hour to become enabled.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › Consent and permissions › Admin consent settings › Users can request admin consent to apps they are unable to consent to <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgPolicyAdminConsentRequestPolicy -IsEnabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.identity.signins/update-mgpolicyadminconsentrequestpolicy?view=graph-powershell-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who reviews admin consent requests and how long requests stay valid</strong><br><small>Tenant</small><br><small class="controls__note">Expiry is set under Consent request expires after (days). Reviewers need their own role to approve.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › Consent and permissions › Admin consent settings › Who can review admin consent requests <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgPolicyAdminConsentRequestPolicy -Reviewers &lt;reviewers&gt; -RequestDurationInDays &lt;days&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.identity.signins/update-mgpolicyadminconsentrequestpolicy?view=graph-powershell-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide admin consent to an application's permissions</strong><br><small>App</small><br><small class="controls__note">Delegated permissions, with consentType AllPrincipals. Application permissions are granted through appRoleAssignedTo and need Privileged Role Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › All applications › application › Security › Permissions › Grant admin consent <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/v1.0/oauth2PermissionGrants</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent?pivots=ms-graph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Revoking delegated permissions already granted to an application</strong><br><small>App</small><br><small class="controls__note">The portal revokes admin-consented grants only; user grants need Graph or PowerShell. Existing tokens stay valid for their lifetime.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › All applications › application › Permissions › Admin consent › Revoke permission <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /oAuth2PermissionGrants/{id}</code> <a href="https://learn.microsoft.com/graph/api/oauth2permissiongrant-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** User consent settings need Privileged Role Administrator; Global Administrator is required only when using the admin centre. Turning on the admin consent workflow needs Global Administrator. Classifying permissions needs Application Administrator or Cloud Application Administrator. Tenant-wide consent for any permission needs Privileged Role Administrator; Cloud Application Administrator, AI Administrator or Application Administrator can consent to anything except Microsoft Graph app roles. Being a reviewer does not grant the right to approve: the reviewer must already hold one of these roles, and only Global Administrators can approve workflow requests for Microsoft Graph app roles.

**Interaction.** The user consent setting decides when a user is stopped; the workflow decides what happens next. Apps that require user assignment always need administrator consent, whatever the user consent setting.

**Watching it.** In Entra ID > Enterprise apps, open the resource application (for example Microsoft Graph) and go to Activity > Audit logs. Activities include 'Consent to application', 'Add delegated permission grant' and 'Add app role assignment to the service principal'. Reports Reader is enough to view them.

## What to check

- Open User consent settings and confirm which of the three options, or which custom policy, applies to all users.
- List which delegated permissions are classified as low impact if users may consent to verified-publisher apps.
- Check whether the admin consent workflow is on, who the reviewers are, and that each reviewer holds a role that can actually approve.
- Review the Admin consent and User consent tabs for apps that hold broad Microsoft Graph permissions, and revoke what is not needed.
- Search the audit log for 'Consent to application' and 'Add app role assignment to the service principal' events since the last review.

## Open questions

- Which Microsoft Entra ID edition, if any, do user consent settings, permission classifications and the admin consent workflow require?
- When will the Medium and High permission classifications leave preview, and what will consent policies do with them?
- Is there a way to see, before granting, which agents built on Work IQ or Copilot Studio will ask for which Graph permissions?

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].note / role: Application permissions, without qualification by resource API, need Privileged Role Administrator. | Found: Cloud Application Administrator, AI Administrator, or Application Administrator, for granting consent for apps requesting any permission for any API, except Microsoft Graph app roles (application permissions). | Fix: Replace the note's second sentence with 'Application permissions are granted through appRoleAssignedTo; Microsoft Graph application permissions need Privileged Role Administrator.' Apply it in the front matter and rendered table. The existing Roles paragraph already distinguishes other APIs correctly. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent
- [contradicted, blocker] Why it matters: opening sentence / applicability: Every agent, connector and third-party app calling Microsoft Graph reaches data through a consent grant. | Found: One way to grant an app the privileges it needs to access and work with your data through Microsoft Graph is by assigning it Microsoft Graph permissions. Another way is through role-based access control (RBAC) systems, like Microsoft Entra RBAC. | Fix: Replace the opening sentence with 'App consent is one way to authorise an application to reach organisational data through Microsoft Graph.' Cite https://learn.microsoft.com/graph/permissions-overview. The current universal statement also conflicts with the page's later warning about other authorisation routes. | Source: https://learn.microsoft.com/graph/permissions-overview
- [unsupported, blocker] Cost and licensing: opening sentence / cost: Consent has no meter. | Found: Searched: Microsoft Entra application consent pricing meter charge consent permissions; Microsoft Entra consent "no charge" "consent". Opened consent configuration, workflow, grant and https://learn.microsoft.com/entra/fundamentals/licensing; no passage states this blanket no-meter claim. | Fix: Remove 'Consent has no meter.' The sources checked do not establish this categorical statement.
- [contradicted, blocker] Cost and licensing; Open questions: Entra edition / absence: Licensing for user consent settings is not yet documented. | Found: | Check | Minimum required license | | User consent settings are restricted | None (included with Microsoft Entra ID) | | Fix: Remove user consent settings from the undocumented-licensing sentence and the edition question. State 'Microsoft lists restricted user consent settings as requiring no additional licence (included with Microsoft Entra ID).' Cite https://learn.microsoft.com/entra/fundamentals/configure-security#protect-identities-and-secrets. | Source: https://learn.microsoft.com/entra/fundamentals/configure-security
- [contradicted, blocker] Cost and licensing; Open questions: Entra edition / absence: Licensing for the admin consent workflow is not yet documented. | Found: | Check | Minimum required license | | Admin consent workflow is enabled | None (included with Microsoft Entra ID) | | Fix: Remove the admin consent workflow from the undocumented-licensing sentence and edition question. State 'Microsoft lists the admin consent workflow as requiring no additional licence (included with Microsoft Entra ID).' Cite https://learn.microsoft.com/entra/fundamentals/configure-security#protect-identities-and-secrets. Leave the edition question only about permission classifications. | Source: https://learn.microsoft.com/entra/fundamentals/configure-security
- [unsupported, blocker] Cost and licensing: closing sentence / cost: Any charge belongs to the product the app uses, not to consent. | Found: Searched: Microsoft Entra application consent pricing meter charge consent permissions; Microsoft Entra consent "no charge" "consent". Opened https://learn.microsoft.com/entra/fundamentals/licensing and cited consent articles; none states this exclusive allocation of charges. | Fix: Remove 'Any charge belongs to the product the app uses, not to consent.' Retain the specific documented licensing statements rather than replacing them with a blanket cost assurance.
- [contradicted, blocker] Governance controls: Roles / role: A workflow reviewer must already hold one of the listed built-in administrator roles to approve a request. | Found: A custom directory role that includes the permission to grant permissions to applications, for the permissions required by the application. | Fix: Replace 'the reviewer must already hold one of these roles' with 'the reviewer must already have permission to grant admin consent for the requested application'. The workflow documentation requires the applicable consent permissions, and the linked grant-admin-consent prerequisites also allow a suitable custom directory role. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: Permission classifications are configured at Entra ID > Enterprise apps > Consent and permissions > Permission classifications in Microsoft Entra admin center. | Found: Browse to Entra ID > Enterprise apps > Consent and permissions > Permission classifications. 3. Choose the tab for the permission classification you'd like to update. 4. Choose Add permissions to classify another permission. | Fix: The path stops on the correct page. Complete it as 'Entra ID > Enterprise apps > Consent and permissions > Permission classifications > classification tab > Add permissions' in the front matter and rendered table. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-permission-classifications
- [supported, minor] controls[2].ui / admin-path: The admin consent request switch is at Entra ID > Enterprise apps > Consent and permissions > Admin consent settings > Users can request admin consent to apps they are unable to consent to. | Found: Browse to Entra ID > Enterprise apps > Consent and permissions > Admin consent settings. 3. Under Admin consent requests, select Yes for Users can request admin consent to apps they are unable to consent to | Fix: Include the omitted section heading: 'Entra ID > Enterprise apps > Consent and permissions > Admin consent settings > Admin consent requests > Users can request admin consent to apps they are unable to consent to'. Update both copies. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow
- [supported, minor] controls[3].ui / admin-path: Reviewers are selected at Entra ID > Enterprise apps > Consent and permissions > Admin consent settings > Who can review admin consent requests. | Found: Under Admin consent requests, select Yes for Users can request admin consent to apps they are unable to consent to . 4. Configure the following settings: - Who can review admin consent requests | Fix: Include the section heading: 'Entra ID > Enterprise apps > Consent and permissions > Admin consent settings > Admin consent requests > Who can review admin consent requests'. Keep the existing expiry-setting note. Update both copies. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow
- [supported, minor] controls[5].ui / admin-path: Admin-consented permissions can be revoked at Entra ID > Enterprise apps > All applications > application > Permissions > Admin consent > Revoke permission. | Found: To revoke permissions in the Admin consent tab: 1. View the list of permissions in the Admin consent tab. 2. Choose the permission you would like to revoke, then select the ... control for that permission. 3. Select Revoke permission. | Fix: Complete the route with the target permission and menu: 'Entra ID > Enterprise apps > All applications > application > Permissions > Admin consent > permission > ... > Revoke permission'. Update both copies. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/manage-application-permissions
- [supported, minor] controls[5].api / command: DELETE /oAuth2PermissionGrants/{id} deletes a delegated permission grant. | Found: Delete a delegated permission grant, represented by an oAuth2PermissionGrant object. ## HTTP request ```http DELETE /oAuth2PermissionGrants/{id} ``` | Fix: The operation matches the v1.0 reference, but make its version explicit as required by the controls standard: 'DELETE https://graph.microsoft.com/v1.0/oAuth2PermissionGrants/{id}'. Update the front matter and rendered table; the existing docs link remains correct. | Source: https://learn.microsoft.com/graph/api/oauth2permissiongrant-delete?view=graph-rest-1.0
- [contradicted, minor] What to check: audit-log step / consistency: Every control that What to check asks the reader to review has a controls-table row. | Found: What to check: 'Search the audit log for ... events since the last review.' The controls table has user consent, classifications, workflow, reviewers, granting and revoking, but no audit-log row. | Fix: Remove the final audit-log bullet from What to check; it has no corresponding control row. Keep the documented audit guidance under Governance controls: Watching it. Do not add a control row as part of this correction.
- [supported, minor] What it is: permission comparison; Why it matters: linked examples; sources / behaviour: Microsoft documentation supports the permission-type comparison and the two linked feature examples, but the supporting pages are missing from sources. | Found: Application permissions, also called app roles, work in the app-only access scenario, without a signed-in user present. | Fix: Add these supporting Microsoft pages to sources: https://learn.microsoft.com/graph/permissions-overview ; https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/sharepoint-iq ; https://learn.microsoft.com/graph/api/workhoursandlocationssetting-get?view=graph-rest-1.0 . | Source: https://learn.microsoft.com/graph/permissions-overview
-->
