---
kind: "concept"
title: "Hybrid identity: how on-premises Active Directory accounts reach Microsoft Entra ID and sign in"
slug: "hybrid-identity"
summary: "Hybrid identity gives each person one identity across on-premises Active Directory and Microsoft Entra ID, through a sync engine and a sign-in method. Administrators use it to decide which objects sync, where passwords are checked and how mass deletions are stopped."
created: "2026-12-05"
updated: "2026-12-05"
version: 1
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
  - title: "Create featureRolloutPolicy"
    url: "https://learn.microsoft.com/graph/api/featurerolloutpolicies-post?view=graph-rest-1.0"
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
  - governs: "Cloud Sync configuration: which domain is provisioned and whether password hashes are synchronised"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Entra Connect > Cloud sync > New configuration"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-configure"
    api:
      kind: "graph"
      call: "POST /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/jobs"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph"
    note: "At least Hybrid Identity Administrator. The request body sets templateId: AD2AADProvisioning for users and groups, AD2AADPasswordHash for password hashes."
  - governs: "Which groups are moved to cloud authentication (PHS, PTA or seamless SSO) before a domain is converted"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Entra Connect > Connect sync > Enable staged rollout for managed user sign-in"
      docs: "https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout"
    api:
      kind: "graph"
      call: "POST /v1.0/policies/featureRolloutPolicies"
      docs: "https://learn.microsoft.com/graph/api/featurerolloutpolicies-post?view=graph-rest-1.0"
    note: "At least Hybrid Identity Administrator. The request body sets feature (passwordHashSync, passthroughAuthentication, seamlessSso) and isEnabled."
  - governs: "Accidental-deletion threshold for a Cloud Sync configuration"
    scope: "other"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Entra Connect > Cloud sync > configuration > View default properties > Basics > Prevent accidental deletions"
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
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 92
  confirmed: 85
  unconfirmed: 1
  contradicted: 6
  attempts: 1
  hash: "a6cbc047ba9a577d3b5391322bacde75"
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

It also sets how far an Active Directory change travels. A filter change or an OU (organisational unit) rename reaches Microsoft Entra ID on the next sync and can delete cloud objects, with everything that hangs off them: group membership, licence assignment and access to Microsoft 365 and Copilot. Features that compare the two copies of an account fail where they disagree: Microsoft's stricter federated token validation default blocks a federated sign-in when the federation realm root domain and the user's UPN root domain do not match (see [/features/microsoft-entra-upcoming-changes-to-federatedtokenvalidationpolicy-default-settings/](/features/microsoft-entra-upcoming-changes-to-federatedtokenvalidationpolicy-default-settings/)).

## Cost and licensing

- **Microsoft Entra Connect**: Microsoft's licensing page says "Using this feature is free and included in your Azure subscription."
- **Pass-through authentication**: Microsoft's FAQ calls it a free feature that needs no paid edition of Microsoft Entra ID.
- **Microsoft Entra Connect Health** (monitoring agents for sync, AD FS and domain controllers) requires Microsoft Entra ID P1. The first registered agent needs at least one P1 or P2 licence and each additional agent 25 more; the licences do not have to be assigned to particular users.
- **Indirect costs** are servers beyond Microsoft Entra Connect: PTA needs one server for each additional authentication agent, and federation with AD FS two or more AD FS servers and two or more Web Application Proxy servers in the perimeter network.
- Some premium features, such as Microsoft Entra ID Protection and Microsoft Entra Domain Services, need password hash synchronisation whatever sign-in method is chosen, so the licence for those features assumes PHS is on.

## Risks and limits

- **Mass deletion.** Connect Sync and Cloud Sync install with accidental-deletion prevention on, refusing an export with more than 500 deletes. Disabling it to clear one blocked export, and forgetting to turn it back on, leaves the next mistaken filter or OU rename free to delete cloud accounts.
- **Filtering deletes.** In Connect Sync, objects that were synchronised and are then filtered out are deleted in Microsoft Entra ID. By default Connect Sync synchronises all users, contacts, groups and Windows 10 computers.
- **Account state lag.** With PHS a disabled account is reflected after up to 30 minutes; locked-out, expired and sign-in-hours states are enforced only by PTA and federation. Microsoft points organisations that must enforce on-premises account states, password policies and sign-in hours immediately to PTA.
- **No automatic fallback.** PTA does not fail over to password hash synchronisation; Microsoft advises configuring PTA for high availability to avoid sign-in failures.
- **Hashes stay.** Switching from PHS to PTA leaves previously synchronised password hashes stored in Microsoft Entra ID.
- **Account takeover by matching.** Soft and hard matching let an on-premises object take over an existing cloud-only account. Microsoft advises disabling both unless that takeover is needed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Cloud Sync configuration: which domain is provisioned and whether password hashes are synchronised</strong><br><small>Tenant</small><br><small class="controls__note">At least Hybrid Identity Administrator. The request body sets templateId: AD2AADProvisioning for users and groups, AD2AADPasswordHash for password hashes.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Entra Connect › Cloud sync › New configuration <a href="https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/jobs</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups are moved to cloud authentication (PHS, PTA or seamless SSO) before a domain is converted</strong><br><small>Group</small><br><small class="controls__note">At least Hybrid Identity Administrator. The request body sets feature (passwordHashSync, passthroughAuthentication, seamlessSso) and isEnabled.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Entra Connect › Connect sync › Enable staged rollout for managed user sign-in <a href="https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/policies/featureRolloutPolicies</code> <a href="https://learn.microsoft.com/graph/api/featurerolloutpolicies-post?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Accidental-deletion threshold for a Cloud Sync configuration</strong><br><small class="controls__note">The request body sets SyncNotificationSettings with DeleteThresholdEnabled and DeleteThresholdValue. PATCH is not supported for secrets.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Entra Connect › Cloud sync › configuration › View default properties › Basics › Prevent accidental deletions <a href="https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PUT /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/secrets</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Accidental-deletion threshold for a Microsoft Entra Connect Sync server</strong><br><small class="controls__note">ADSync module on the Connect Sync server; default 500. Disable-ADSyncExportDeletionThreshold turns the protection off.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-ADSyncExportDeletionThreshold -DeletionThreshold &lt;number&gt; -AADUserName &lt;UserPrincipalName&gt;</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-feature-prevent-accidental-deletes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether on-premises objects can take over existing cloud accounts by soft or hard match</strong><br><small>Tenant</small><br><small class="controls__note">The features object sets BlockSoftMatchEnabled and BlockCloudObjectTakeoverThroughHardMatchEnabled to $true.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgDirectoryOnPremiseSynchronization -OnPremisesDirectorySynchronizationId &lt;id&gt; -Features &lt;features&gt;</code> <a href="https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-install-existing-tenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's role reference lists **Hybrid Identity Administrator** as a privileged role that manages Microsoft Entra Connect, Cloud Sync provisioning, PTA, PHS, seamless SSO and federation settings, but not Microsoft Entra Connect Health. The admin-centre procedures in the table ask for at least this role. The soft- and hard-match switches sit on the tenant's onPremisesDirectorySynchronization object, and the Microsoft Graph update operation for that object supports Global Administrator only.

The Connect Sync deletion threshold is set with PowerShell on the sync server, and counts deletes within one 30-minute scheduler cycle; Cloud Sync's threshold is set on each configuration. Staged rollout moves selected groups to cloud authentication so they can be tested before a federated domain is converted; enabling it and adding groups to it write audit events. Connect Health raises an alert when an export is stopped by the accidental delete threshold.

## What to check

- Open Entra ID > Entra Connect > Connect sync and note the last synchronisation, then open Cloud sync to list any Cloud Sync configurations, so you know which engine serves each forest.
- Confirm password hash synchronisation is enabled even where PTA or federation is the primary sign-in method.
- Run Get-ADSyncExportDeletionThreshold on each Connect Sync server and check that protection is on at a value sized for your organisation.
- Check that BlockSoftMatchEnabled and BlockCloudObjectTakeoverThroughHardMatchEnabled are set to true unless a migration needs matching.
- Look for staged rollout groups left in place after a migration finished.

## Open questions

- Will Microsoft add an admin-centre setting for blocking soft and hard matching, which today is set through Microsoft Graph PowerShell?
- Does the accidentalDeletionPrevention setting on the Microsoft Graph onPremisesDirectorySynchronization object govern Connect Sync, Cloud Sync, or both?
- Does Microsoft publish a licensing statement specific to Microsoft Entra Cloud Sync agents?

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: 'on the next sync' / behaviour: A filter change or OU rename reaches Microsoft Entra ID on the next sync. | Found: Domain/OU scoping filter and sync rule changes don't take effect until you run a full sync cycle: Start-ADSyncSyncCycle -PolicyType Initial. | Fix: Replace 'A filter change or an OU (organisational unit) rename reaches Microsoft Entra ID on the next sync and can delete cloud objects' with 'In Connect Sync, filtering changes can delete cloud objects after a full sync cycle; renaming a selected OU can put its child objects out of scope when a full import reevaluates scope.' See https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-configure-filtering. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-feature-prevent-accidental-deletes
- [contradicted, blocker] Why it matters: 'Features that compare the two copies' / behaviour: Federated token validation is an example of comparing the on-premises and cloud copies of an account. | Found: When validation is enforced, Microsoft Entra ID compares the federated account or trusted realm root domain with the root domain of the mapped Microsoft Entra account. | Fix: Remove 'Features that compare the two copies of an account fail where they disagree:' and retain the following sentence about federation realm and mapped user UPN root domains. These are federation-trust and cloud-account domains, not a comparison of the two directory account copies. | Source: https://learn.microsoft.com/entra/identity/users/strengthen-federated-sign-in-security
- [unsupported, blocker] Cost and licensing: 'the licence ... assumes PHS is on' / licensing: The licences for ID Protection and Domain Services assume PHS is enabled. | Found: Searched: ID Protection password hash license prerequisite; read choose-ad-authn, fundamentals/licensing and ID Protection overview/FAQ excerpts. They describe technical prerequisites and licences separately, not a licence condition that assumes PHS is enabled. | Fix: Remove ', so the licence for those features assumes PHS is on'. Keep the preceding sourced technical requirement; do not turn it into a licensing condition.
- [contradicted, blocker] controls[0].api / command: POST /beta/servicePrincipals/[SERVICE_PRINCIPAL_ID]/synchronization/jobs with the two templateIds selects the domain and configuration-level PHS. | Found: Run the following two commands to create two jobs: one for user/group provisioning, and one for password hash syncing. It's the same request twice but with different template IDs. | Fix: Narrow controls[0].governs to 'Creation of Cloud Sync configurations and their provisioning/password-hash jobs'. Retain the call and templateIds, but replace note with 'At least Hybrid Identity Administrator for the UI. The API creates jobs using templateId AD2AADProvisioning or AD2AADPasswordHash; it does not set the target domain or enable configuration-level password hash sync.' The cited tutorial documents separate secrets and schema updates for those settings. | Source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph
- [contradicted, blocker] controls[1].api / command: POST /v1.0/policies/featureRolloutPolicies sets which groups receive cloud authentication. | Found: Create a new featureRolloutPolicy object. | Fix: Replace the call with 'POST /v1.0/policies/featureRolloutPolicies/{id}/appliesTo/$ref' and docs with https://learn.microsoft.com/graph/api/featurerolloutpolicy-post-appliesto?view=graph-rest-1.0. Replace the note's request-body sentence with 'For an existing enabled feature rollout policy, the request body sets @odata.id to the group directoryObject URL.' This assigns the group; the existing call only creates the policy. | Source: https://learn.microsoft.com/graph/api/featurerolloutpolicies-post?view=graph-rest-1.0
- [contradicted, blocker] controls[2].ui / admin-path: The Cloud Sync path ending in Basics > Prevent accidental deletions sets the accidental-deletion threshold. | Found: Prevent accidental deletions - check this box to enable the feature Accidental deletion threshold - enter the number of objects to stop synchronization and send a notification | Fix: Replace the path with 'Entra ID > Entra Connect > Cloud sync > configuration > View default properties > Basics > Accidental deletion threshold'. The current last label enables protection rather than setting its threshold. Source: https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes. | Source: https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Indirect costs / behaviour: The authentication comparison gives two or more AD FS servers for federation with AD FS. | Found: Two or more AD FS serversTwo or more WAP servers in the perimeter/DMZ network | Fix: Narrow the federation infrastructure clause to 'Microsoft's authentication-method comparison budgets for two or more AD FS servers and two or more Web Application Proxy servers in the perimeter network; its Connect user-sign-in deployment page also describes a new farm with one federation server and one proxy server.' Both cited pages were read and differ: https://learn.microsoft.com/entra/identity/hybrid/connect/choose-ad-authn and https://learn.microsoft.com/entra/identity/hybrid/connect/plan-connect-user-signin. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/choose-ad-authn
- [supported, minor] Risks and limits: Mass deletion; controls[3].note / behaviour: Both engines are documented as refusing exports with more than 500 deletes by default. | Found: When installing either cloud sync or Microsoft Entra Connect, this feature is enabled by default and configured to not allow an export with more than 500 deletes. | Fix: Replace 'refusing an export with more than 500 deletes' with 'using a default deletion threshold of 500. The general prevention page says exports with more than 500 deletes are blocked; the Cloud Sync Graph configuration page says a threshold of 500 permits at most 499 deletes per job execution.' Both pages are already cited: https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes and https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-inbound-synch-ms-graph. | Source: https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes
- [supported, minor] Risks and limits: Account takeover; What to check: matching / behaviour: Microsoft advises disabling soft matching unless cloud-only account takeover is needed. | Found: We advise customers to disable soft matching unless they need it to take over cloud-only accounts. | Fix: Qualify the soft-match advice with 'Microsoft's sync-service feature reference also says new hybrid-joined devices can encounter InvalidSoftMatch while BlockSoftMatch is enabled, and advises temporarily disabling it to allow hybrid join.' Add https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-syncservice-features to sources. Apply the same qualification to the matching checklist bullet. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-install-existing-tenant
- [supported, minor] controls[0].ui / admin-path: Entra ID > Entra Connect > Cloud sync > New configuration reaches Cloud Sync configuration creation. | Found: Select New configuration. Select AD to Microsoft Entra ID sync. On the configuration screen, select your domain and whether to enable password hash sync. | Fix: The printed path stops early on the creation page. Extend it to 'Entra ID > Entra Connect > Cloud sync > New configuration > AD to Microsoft Entra ID sync'; retain the note that the configuration screen selects the domain and password hash sync. Source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-configure. | Source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-configure
- [supported, minor] controls[1].ui / admin-path: Entra ID > Entra Connect > Connect sync > Enable staged rollout for managed user sign-in reaches the staged-rollout controls. | Found: under the Staged rollout of cloud authentication, select the Enable staged rollout for managed user sign-in link. | Fix: Include the omitted heading: 'Entra ID > Entra Connect > Connect sync > Staged rollout of cloud authentication > Enable staged rollout for managed user sign-in'. Add to the note 'On the feature page, enable the chosen option, then add security groups to it; seamless SSO applies only to users also in a PHS or PTA group.' Source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout. | Source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-staged-rollout
- [contradicted, minor] What to check: sync status; Governance controls table / consistency: The checklist asks readers to check Connect Sync status, but the controls table has no status row. | Found: Open Entra ID > Entra Connect > Connect sync and note the last synchronisation. The table covers configuration creation, staged rollout, deletion thresholds and matching, but not synchronization status. | Fix: Remove the checklist instruction 'Open Entra ID > Entra Connect > Connect sync and note the last synchronisation, then' and capitalise the remaining 'open Cloud sync' instruction. This removes the unmatched checklist control without adding a row.
-->
