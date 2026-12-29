---
kind: "concept"
title: "Hybrid identity: how on-premises Active Directory accounts reach Microsoft Entra ID and sign in"
slug: "hybrid-identity"
summary: "Hybrid identity gives each person one identity across on-premises Active Directory and Microsoft Entra ID, through a sync engine and a sign-in method. Administrators use it to decide which objects sync, where passwords are checked and how mass deletions are stopped."
created: "2026-12-05"
updated: "2026-12-05"
version: 2
tags: ["hybrid-identity","entra-id","identity","authentication","identity-providers","entra-domain-services","monitoring"]
covers: []
sources:
  - title: "What is hybrid identity with Microsoft Entra ID?"
    url: "https://learn.microsoft.com/entra/identity/hybrid/whatis-hybrid-identity"
    kind: "learn"
  - title: "Choose the right authentication method for your Microsoft Entra hybrid identity solution"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/choose-ad-authn"
    kind: "learn"
  - title: "Microsoft Entra Connect user sign-in options"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/plan-connect-user-signin"
    kind: "learn"
  - title: "Microsoft Entra licensing"
    url: "https://learn.microsoft.com/entra/fundamentals/licensing"
    kind: "learn"
  - title: "Microsoft Entra Connect Health frequently asked questions"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/reference-connect-health-faq"
    kind: "learn"
  - title: "What is Microsoft Entra Connect?"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/whatis-azure-ad-connect"
    kind: "learn"
  - title: "Microsoft Entra pass-through authentication: Frequently asked questions"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-pta-faq"
    kind: "learn"
  - title: "What is Microsoft Entra Cloud Sync?"
    url: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/what-is-cloud-sync"
    kind: "learn"
  - title: "Provision Active Directory to Microsoft Entra ID - Configuration"
    url: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-configure"
    kind: "learn"
  - title: "How to programmatically configure cloud sync using MS Graph API"
    url: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Migrate to cloud authentication using Staged Rollout"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout"
    kind: "learn"
  - title: "Migrate from federation to cloud authentication"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/migrate-from-federation-to-cloud-authentication"
    kind: "learn"
  - title: "Assign appliesTo on a featureRolloutPolicy"
    url: "https://learn.microsoft.com/graph/api/featurerolloutpolicy-post-appliesto?view=graph-rest-1.0"
    kind: "learn"
  - title: "featureRolloutPolicy resource type"
    url: "https://learn.microsoft.com/graph/api/resources/featurerolloutpolicy?view=graph-rest-1.0"
    kind: "learn"
  - title: "How to prevent accidental deletions"
    url: "https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes"
    kind: "learn"
  - title: "Microsoft Entra Connect Sync: Prevent accidental deletes"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-feature-prevent-accidental-deletes"
    kind: "learn"
  - title: "Microsoft Entra Connect Sync: Configure filtering"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-configure-filtering"
    kind: "learn"
  - title: "Microsoft Entra Connect and Microsoft Entra Connect Health installation roadmap"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-install-roadmap"
    kind: "learn"
  - title: "Configure Microsoft Entra Connect for an existing tenant"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-install-existing-tenant"
    kind: "learn"
  - title: "Microsoft Entra Connect Sync service features"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-syncservice-features"
    kind: "learn"
  - title: "Update onPremisesDirectorySynchronization"
    url: "https://learn.microsoft.com/graph/api/onpremisesdirectorysynchronization-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Strengthen federated sign-in security in Microsoft Entra ID"
    url: "https://learn.microsoft.com/entra/identity/users/strengthen-federated-sign-in-security"
    kind: "learn"
  - title: "Next steps and how to manage Microsoft Entra Connect"
    url: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-post-installation"
    kind: "learn"
  - title: "Update-MgDirectoryOnPremiseSynchronization"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.identity.directorymanagement/update-mgdirectoryonpremisesynchronization?view=graph-powershell-1.0"
    kind: "learn"
related: ["microsoft-entra-upcoming-changes-to-federatedtokenvalidationpolicy-default-settings","microsoft-entra-enhanced-security-accounts-manager-sam-account-name-support-for-microsoft","m365-admin-center-organizational-messages-now-supports-hybrid-joined-devices","authentication","conditional-access"]
controls:
  - governs: "Creation of Cloud Sync configurations and their provisioning/password-hash jobs"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Entra Connect > Cloud sync > New configuration > AD to Microsoft Entra ID sync"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-configure"
    api:
      kind: "graph"
      call: "POST /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/jobs"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph"
    note: "At least Hybrid Identity Administrator for the UI. The API creates jobs using templateId AD2AADProvisioning or AD2AADPasswordHash; it does not set the target domain or enable configuration-level password hash sync."
  - governs: "Which groups are moved to cloud authentication (PHS, PTA or seamless SSO) before a domain is converted"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Entra Connect > Connect sync > Staged rollout of cloud authentication > Enable staged rollout for managed user sign-in"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout"
    api:
      kind: "graph"
      call: "POST /v1.0/policies/featureRolloutPolicies/{id}/appliesTo/$ref"
      docs: "https://learn.microsoft.com/graph/api/featurerolloutpolicy-post-appliesto?view=graph-rest-1.0"
    note: "At least Hybrid Identity Administrator. Enable the chosen option, then add groups to it. For an existing enabled feature rollout policy, the request body sets @odata.id to the group directoryObject URL."
  - governs: "Accidental-deletion threshold for a Cloud Sync configuration"
    scope: "other"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Entra Connect > Cloud sync > configuration > View default properties > Basics > Accidental deletion threshold"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes"
    api:
      kind: "graph"
      call: "PUT /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/secrets"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph"
    note: "The request body sets SyncNotificationSettings with DeleteThresholdEnabled and DeleteThresholdValue. PATCH is not supported for secrets."
  - governs: "Accidental-deletion threshold for a Microsoft Entra Connect Sync server"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Enable-ADSyncExportDeletionThreshold -DeletionThreshold <number> -AADUserName <UserPrincipalName>"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-feature-prevent-accidental-deletes"
    note: "ADSync module on the Connect Sync server; default 500. Disable-ADSyncExportDeletionThreshold turns the protection off."
  - governs: "Whether on-premises objects can take over existing cloud accounts by soft or hard match"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Update-MgDirectoryOnPremiseSynchronization -OnPremisesDirectorySynchronizationId <id> -Features <features>"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-install-existing-tenant"
    note: "The features object sets BlockSoftMatchEnabled and BlockCloudObjectTakeoverThroughHardMatchEnabled to $true."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-05"
    note: "New page: explains hybrid identity's two sync engines and three sign-in methods, what they cost, and the Cloud Sync, staged rollout, deletion-threshold and account-matching controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 92 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: filtering and OU-rename deletions follow a full sync or import; Cloud Sync job API and staged-rollout group API narrowed; threshold path fixed; PHS licensing inference removed; BlockSoftMatch hybrid-join caveat added."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 113 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 112 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 116 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 116
  confirmed: 114
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "ec933a88a5ea29d15d4b24555c4deb58"
---

## What it is

Hybrid identity is Microsoft's name for a common user identity that works for both on-premises resources and cloud services that rely on Microsoft Entra ID, such as Microsoft 365. Active Directory stays the source of the account: a synchronisation service copies users and groups into Microsoft Entra ID and keeps them matching, and a sign-in method decides where the password is checked.

### Two parts

**Synchronisation.** Microsoft documents two engines. Microsoft Entra Connect Sync is installed on-premises and managed partly through its own ADSync PowerShell module. Microsoft Entra Cloud Sync uses provisioning agents and keeps all of its configuration in Microsoft Entra ID, managed through the Microsoft Entra admin center; it supports several active agents for failover, and can synchronise Active Directory computer objects so that devices can become Microsoft Entra hybrid joined.

**Sign-in method.** Microsoft Entra ID supports three:

| Method | Where the password is checked |
|---|---|
| Password hash synchronisation (PHS) | In Microsoft Entra ID, against password hashes synchronised from Active Directory |
| Pass-through authentication (PTA) | By agents on on-premises servers, directly against Active Directory |
| Federation (for example AD FS) | By a separate trusted identity provider |

The method is configured in Microsoft Entra Connect. Microsoft recommends password hash synchronisation for most organisations, and recommends enabling it alongside whichever method is chosen. Microsoft states that passwords are never sent to or stored in Microsoft Entra ID in clear text.

## Why it matters

Hybrid identity decides which system can stop a sign-in. With PTA and federation, sign-in relies on on-premises infrastructure. Microsoft's guidance describes organisations that already had password hash synchronisation switching to it after an on-premises attack and being back online in hours, while those without it took weeks before users could sign in to cloud apps again. PTA does not fail over to password hash synchronisation by itself, so that switch is a decision to plan, not a safety net.

It also sets how far an Active Directory change travels. In Connect Sync, filtering changes can delete cloud objects after a full sync cycle, with everything that hangs off them: group membership, licence assignment and access to Microsoft 365 and Copilot. Renaming a selected OU (organisational unit) can put its child objects out of scope when a full import reevaluates scope. Microsoft's stricter federated token validation default blocks a federated sign-in when the federation realm root domain and the user's UPN root domain do not match (see [/features/microsoft-entra-upcoming-changes-to-federatedtokenvalidationpolicy-default-settings/](/features/microsoft-entra-upcoming-changes-to-federatedtokenvalidationpolicy-default-settings/)).

## Cost and licensing

- **Microsoft Entra Connect**: Microsoft's licensing page says "Using this feature is free and included in your Azure subscription."
- **Pass-through authentication**: Microsoft's FAQ calls it a free feature that needs no paid edition of Microsoft Entra ID.
- **Microsoft Entra Connect Health** (monitoring agents for sync, AD FS and domain controllers) requires Microsoft Entra ID P1. The first registered agent needs at least one P1 or P2 licence and each additional agent 25 more; the licences do not have to be assigned to particular users.
- **Indirect costs** are servers beyond Microsoft Entra Connect: PTA needs one server for each additional authentication agent, and federation with AD FS two or more AD FS servers and two or more Web Application Proxy servers in the perimeter network.
- Some premium features, such as Microsoft Entra ID Protection and Microsoft Entra Domain Services, need password hash synchronisation whatever sign-in method is chosen.

## Risks and limits

- **Mass deletion.** Connect Sync and Cloud Sync install with accidental-deletion prevention on, using a default deletion threshold of 500. The general prevention page says exports with more than 500 deletes are blocked; the Cloud Sync Graph configuration page says a threshold of 500 permits at most 499 deletes per job execution. Disabling it to clear one blocked export, and forgetting to turn it back on, leaves the next mistaken filter or OU rename free to delete cloud accounts.
- **Filtering deletes.** In Connect Sync, objects that were synchronised and are then filtered out are deleted in Microsoft Entra ID. By default Connect Sync synchronises all users, contacts, groups and Windows 10 computers.
- **Account state lag.** With PHS a disabled account is reflected after up to 30 minutes; locked-out, expired and sign-in-hours states are enforced only by PTA and federation. Microsoft points organisations that must enforce on-premises account states, password policies and sign-in hours immediately to PTA.
- **No automatic fallback.** PTA does not fail over to password hash synchronisation; Microsoft advises configuring PTA for high availability to avoid sign-in failures.
- **Hashes stay.** Switching from PHS to PTA leaves previously synchronised password hashes stored in Microsoft Entra ID.
- **Account takeover by matching.** Soft and hard matching let an on-premises object take over an existing cloud-only account. Microsoft advises disabling both unless that takeover is needed. Microsoft's sync-service feature reference also says new hybrid-joined devices can encounter InvalidSoftMatch while BlockSoftMatch is enabled, and advises temporarily disabling it to allow hybrid join.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creation of Cloud Sync configurations and their provisioning/password-hash jobs</strong><br><small>Tenant</small><br><small class="controls__note">At least Hybrid Identity Administrator for the UI. The API creates jobs using templateId AD2AADProvisioning or AD2AADPasswordHash; it does not set the target domain or enable configuration-level password hash sync.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Entra Connect › Cloud sync › New configuration › AD to Microsoft Entra ID sync <a href="https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/jobs</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups are moved to cloud authentication (PHS, PTA or seamless SSO) before a domain is converted</strong><br><small>Group</small><br><small class="controls__note">At least Hybrid Identity Administrator. Enable the chosen option, then add groups to it. For an existing enabled feature rollout policy, the request body sets @odata.id to the group directoryObject URL.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Entra Connect › Connect sync › Staged rollout of cloud authentication › Enable staged rollout for managed user sign-in <a href="https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/policies/featureRolloutPolicies/{id}/appliesTo/$ref</code> <a href="https://learn.microsoft.com/graph/api/featurerolloutpolicy-post-appliesto?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Accidental-deletion threshold for a Cloud Sync configuration</strong><br><small class="controls__note">The request body sets SyncNotificationSettings with DeleteThresholdEnabled and DeleteThresholdValue. PATCH is not supported for secrets.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Entra Connect › Cloud sync › configuration › View default properties › Basics › Accidental deletion threshold <a href="https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PUT /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/secrets</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Accidental-deletion threshold for a Microsoft Entra Connect Sync server</strong><br><small class="controls__note">ADSync module on the Connect Sync server; default 500. Disable-ADSyncExportDeletionThreshold turns the protection off.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-ADSyncExportDeletionThreshold -DeletionThreshold &lt;number&gt; -AADUserName &lt;UserPrincipalName&gt;</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-feature-prevent-accidental-deletes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether on-premises objects can take over existing cloud accounts by soft or hard match</strong><br><small>Tenant</small><br><small class="controls__note">The features object sets BlockSoftMatchEnabled and BlockCloudObjectTakeoverThroughHardMatchEnabled to $true.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgDirectoryOnPremiseSynchronization -OnPremisesDirectorySynchronizationId &lt;id&gt; -Features &lt;features&gt;</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-install-existing-tenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's role reference lists **Hybrid Identity Administrator** as a privileged role that manages Microsoft Entra Connect, Cloud Sync provisioning, PTA, PHS, seamless SSO and federation settings, but not Microsoft Entra Connect Health. The admin-centre procedures in the table ask for at least this role. On the Cloud Sync configuration screen the administrator selects the domain and whether to enable password hash sync. The soft- and hard-match switches sit on the tenant's onPremisesDirectorySynchronization object, and the Microsoft Graph update operation for that object supports Global Administrator only.

The Connect Sync deletion threshold is set with PowerShell on the sync server, and counts deletes within one 30-minute scheduler cycle; Cloud Sync's threshold is set on each configuration. Staged rollout moves selected groups to cloud authentication so they can be tested before a federated domain is converted; enabling it and adding groups to it write audit events. Connect Health raises an alert when an export is stopped by the accidental delete threshold.

## What to check

- Open Cloud sync to list any Cloud Sync configurations, so you know which engine serves each forest.
- Confirm password hash synchronisation is enabled even where PTA or federation is the primary sign-in method.
- Run Get-ADSyncExportDeletionThreshold on each Connect Sync server and check that protection is on at a value sized for your organisation.
- Check that BlockSoftMatchEnabled and BlockCloudObjectTakeoverThroughHardMatchEnabled are set to true unless a migration needs matching; new hybrid-joined devices can encounter InvalidSoftMatch while BlockSoftMatch is enabled, and Microsoft advises temporarily disabling it to allow hybrid join.
- Look for staged rollout groups left in place after a migration finished.

## Open questions

- Will Microsoft add an admin-centre setting for blocking soft and hard matching, which today is set through Microsoft Graph PowerShell?
- Does the accidentalDeletionPrevention setting on the Microsoft Graph onPremisesDirectorySynchronization object govern Connect Sync, Cloud Sync, or both?
- Does Microsoft publish a licensing statement specific to Microsoft Entra Cloud Sync agents?

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: filtering consequences, group membership / behaviour: Filtering-related cloud object deletion removes the group membership attached to those objects. | Found: Searched: Entra deleting user group memberships; "Entra" "deleted user" "group memberships"; site:learn.microsoft.com/entra "deleted" "group memberships" "removed". Read filtering, users-restore, how-to-create-delete-users and group-management excerpts; none states this consequence. | Fix: Remove 'group membership' from the consequences listed in the sentence beginning 'In Connect Sync, filtering changes can delete cloud objects'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: PHS recommendation / behaviour: Microsoft recommends PHS for most organizations. | Found: For most organizations that just want to enable user sign-in to Microsoft 365, SaaS applications, and other Microsoft Entra ID-based resources, we recommend the default password hash synchronization option. | Fix: Replace with: 'For most organisations that just want to enable user sign-in to Microsoft 365, SaaS applications and other Microsoft Entra ID-based resources, Microsoft recommends the default password hash synchronisation option.' | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/plan-connect-user-signin
- [supported, minor] Why it matters: federated token validation default / default: The stricter federated-token-validation default blocks sign-in when the federation realm and mapped user's UPN root domains differ. | Found: Microsoft uses a stricter default that blocks cross-domain sign-ins when the federation realm root domain and the mapped user UPN root domain don't match. The change applies to federated domains that have an associated internalDomainFederation object. | Fix: Replace with: 'Microsoft documents a stricter default for federated domains with an associated internalDomainFederation object: sign-in is blocked when the federation realm root domain and the mapped user's UPN root domain differ. The policy resource and its Microsoft Graph APIs are in preview.' Retain the related-briefing link. | Source: https://learn.microsoft.com/entra/identity/users/strengthen-federated-sign-in-security
- [supported, minor] Cost and licensing: Indirect costs, AD FS / behaviour: Federation with AD FS requires two or more AD FS servers. | Found: Two or more AD FS servers | Fix: Replace the AD FS server requirement with: 'Microsoft's authentication comparison table lists two or more AD FS servers; its new-farm deployment instructions list one federation server.' The differing instructions are at https://learn.microsoft.com/entra/identity/hybrid/connect/plan-connect-user-signin. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/choose-ad-authn
- [supported, minor] Cost and licensing: Indirect costs, Web Application Proxy / behaviour: Federation with AD FS requires two or more Web Application Proxy servers in the perimeter network. | Found: Two or more WAP servers in the perimeter/DMZ network | Fix: Replace the Web Application Proxy requirement with: 'The comparison table lists two or more Web Application Proxy servers in the perimeter network; the new-farm deployment instructions list one Web Application Proxy server.' The differing instructions are at https://learn.microsoft.com/entra/identity/hybrid/connect/plan-connect-user-signin. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/choose-ad-authn
- [supported, minor] Risks and limits: Filtering deletes, default scope / default: Connect Sync synchronizes all users, contacts, groups and Windows 10 computers by default. | Found: By default all users, contacts, groups, and Windows 10 computers are synchronized. | Fix: Replace with: 'By default Connect Sync synchronises users, contacts, groups and Windows 10 computers, excluding Active Directory objects whose isCriticalSystemObject attribute is True.' The already cited https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-configure-filtering explicitly excludes these objects, including built-in Administrator, DomainAdmins and EnterpriseAdmins. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-install-roadmap
- [supported, minor] controls[0].api / command: POST /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/jobs creates the described Cloud Sync jobs. | Found: POST https://graph.microsoft.com/beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/jobs | Fix: Add to the row note: 'The Microsoft Graph beta APIs are subject to change and are not supported for use in production applications.' This warning is documented at https://learn.microsoft.com/graph/api/synchronization-synchronization-post-jobs?view=graph-rest-beta. | Source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph
- [supported, minor] controls[1].ui / admin-path: Staged rollout is reached through Entra ID > Entra Connect > Connect sync > Staged rollout of cloud authentication > Enable staged rollout for managed user sign-in. | Found: Browse to Entra ID > Entra Connect > Connect sync. ... under the Staged rollout of cloud authentication, select the Enable staged rollout for managed user sign-in link. | Fix: Extend the path to 'Entra ID > Entra Connect > Connect sync > Staged rollout of cloud authentication > Enable staged rollout for managed user sign-in > Enable staged rollout feature > chosen option'. In the note, name Password Hash Sync, Pass-through authentication or Seamless single sign-on, and say to slide the chosen option to On, then add groups. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout
- [supported, minor] controls[2].ui / admin-path: The Cloud Sync threshold is reached through Entra ID > Entra Connect > Cloud sync > configuration > View default properties > Basics > Accidental deletion threshold. | Found: Under Configuration, select your configuration. ... Select View default properties. ... Click the pencil next to Basics ... Accidental deletion threshold - enter the number of objects to stop synchronization and send a notification | Fix: Retain the cited path. Add to the row note: 'The Cloud Sync-specific accidental-delete page instead labels this step Properties.' Cite https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-accidental-deletes, which gives Properties > Basics > Accidental deletion threshold. | Source: https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes
- [supported, minor] controls[2].api / command: PUT /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/secrets sets Cloud Sync deletion-prevention settings. | Found: The delete threshold settings are a part of the SyncNotificationSettings and can be modified via graph. ... PUT – https://graph.microsoft.com/beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/secrets | Fix: Add to the row note: 'The Microsoft Graph beta APIs are subject to change and are not supported for use in production applications.' The general beta API warning is stated at https://learn.microsoft.com/graph/api/synchronization-synchronization-post-jobs?view=graph-rest-beta. | Source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph
- [contradicted, minor] What to check: PHS; Governance controls table / consistency: The checklist asks readers to review PHS across sign-in arrangements, but the table has no control for reviewing PHS in Connect Sync. | Found: What to check: 'Confirm password hash synchronisation is enabled even where PTA or federation is the primary sign-in method.' The PHS-related table row governs 'Creation of Cloud Sync configurations and their provisioning/password-hash jobs'. | Fix: Remove the checklist bullet beginning 'Confirm password hash synchronisation is enabled'; the table has no row for reviewing Connect Sync PHS. Retain the independently supported Microsoft recommendation in What it is.
- [supported, minor] sources / behaviour: Some supported statements and qualifications rely on Microsoft pages missing from the sources list. | Found: When a user is deleted, any licenses consumed by the user are made available for other users. | Fix: Add these supporting URLs to sources: https://learn.microsoft.com/entra/fundamentals/how-to-create-delete-users; https://learn.microsoft.com/entra/fundamentals/users-restore; https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements; https://learn.microsoft.com/graph/api/synchronization-synchronization-post-jobs?view=graph-rest-beta; https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-accidental-deletes. | Source: https://learn.microsoft.com/entra/fundamentals/how-to-create-delete-users
-->
