---
title: "Power Automate: built-in credential vault for desktop flows"
slug: "power-automate-built-in-power-automate-credential-vault"
roadmapId: 579908
topic: "power-platform"
products: ["Power Automate"]
summary: "Microsoft plans a first-party credential store in Power Automate for desktop flows, alongside Azure Key Vault and CyberArk. Optional for makers; review sharing, data policies and auditing before it arrives. Nothing is documented on Learn yet."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2027"
previewDate: "January CY2026"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Premium RPA features page lists Credentials (retrieve and use credentials in desktop flows) among the features the Power Automate Premium licence includes; unattended runs need the Power Automate Process plan. Licensing specific to the built-in vault is not yet published."
audiences: ["power-platform-admin","security","maker","service-owner"]
tags: ["power-automate","desktop-flows","desktop-flow-credentials","data-policies","dataverse","unattended-rpa","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 579908"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579908"
    kind: "roadmap"
  - title: "Create an Azure Key Vault credential"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/create-azurekeyvault-credential"
    kind: "learn"
  - title: "Secure your data"
    url: "https://learn.microsoft.com/power-automate/guidance/desktop-flow-coding-guidelines/secure-your-data"
    kind: "learn"
  - title: "Premium RPA features"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/premium-features"
    kind: "learn"
  - title: "Data loss prevention (DLP) policy creation"
    url: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    kind: "learn"
  - title: "Data loss prevention (DLP) policies"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/data-loss-prevention"
    kind: "learn"
  - title: "credential EntityType"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/credential"
    kind: "learn"
  - title: "Use Web API actions"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/use-web-api-actions"
    kind: "learn"
  - title: "Manage Dataverse auditing"
    url: "https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing"
    kind: "learn"
  - title: "Configure auditing"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure"
    kind: "learn"
  - title: "Who can use or share a credential (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/grantaccess"
    kind: "learn"
videos: []
related: ["power-automate-credentials-integration-with-delinea-secret-server","power-automate-bring-your-own-connection-in-attended-unattended-cloud-triggered-runs","security-roles"]
controls:
  - governs: "Whether makers can store credentials in the built-in Power Automate vault"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft has documented no switch for the built-in store at the time of writing (December 2026); the roadmap item is In development."
  - governs: "Whether desktop flow modules, including Power Automate Secret Variables, can be classified in a data policy"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Settings > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies"
      docs: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -Connectors <desktop flow module objects> -PolicyName <policy name> -Classification Blocked"
      docs: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    note: "The setting is tenant-wide and cannot be changed once on; the cmdlet classifies modules in a policy without it. Covers today's Get credential action, not confirmed for built-in credentials."
  - governs: "Who can use or share a credential"
    scope: "maker"
    ui:
      surface: "Power Automate"
      path: "Credentials > credential > Share > Add people > role"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/create-azurekeyvault-credential"
    api:
      kind: "rest"
      call: "POST [organization URI]/api/data/v9.2/GrantAccess"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/grantaccess"
    note: "Documented for Azure Key Vault and CyberArk credentials held in the Credential table. Roles: Co-owner, User (can view only), User (can view and share)."
  - governs: "Whether Dataverse auditing is on for an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Audit and logs > Audit settings > Global Audit Settings > Start Auditing"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing"
    api:
      kind: "rest"
      call: "PATCH [Organization URI]/api/data/v9.2/organizations([Organization ID])"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure"
    note: "The request body sets isauditenabled. Needs System Administrator or System Customizer. Tables must also be enabled for auditing."
confidence: "low"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:11:06"
changes:
  - date: "2026-12-16"
    note: "New briefing on the planned built-in credential vault for desktop flows, with today's credential sharing, data policy and auditing controls."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 64 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 59
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "6a2b09d95066e1a1ae48c043e4086534"
---

## What's changing

Microsoft plans to add a built-in credential store to Power Automate for desktop flows: a first-party place to store credentials and use them directly in Power Automate, without setting up or maintaining an external vault. The roadmap item states that organisations can keep using the existing integrations with Azure Key Vault and CyberArk. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Today the **Credentials** page in Power Automate creates, edits and shares sign-in credentials backed by Azure Key Vault or CyberArk, for use in desktop flows, desktop flow connections and network connections. For Azure Key Vault, the Learn page says the admin must first set up the vault and give the Dataverse service principal permission to use its secrets. In a desktop flow, the **Get credential** action retrieves a credential into a variable that is marked sensitive and is not stored in the logs. Microsoft has not said whether built-in credentials will appear on the same page, use the same action, or need any admin set-up.

The roadmap item is **In development**, with a preview date of January CY2026 and a general availability target of March CY2027, for the Worldwide (Standard Multi-Tenant) cloud on the Desktop platform. Microsoft has not stated what happens on arrival: whether the store is available to every maker or must be enabled first.

## Why it matters

The Azure Key Vault prerequisite is, today, the point where an administrator decides which secrets desktop flows may use: someone has to create the vault, grant the Dataverse service principal access and make sure the makers who create credentials have permissions on the vault. A first-party store that makers can use "without setting up or maintaining an external credential store" may move that decision to the maker who creates the credential, so the secrets used by attended and unattended runs could sit outside the vault policies, rotation and access reviews your security team runs today.

No source says existing credentials or flows change: the roadmap says Azure Key Vault and CyberArk integrations continue. The decisions are therefore about whether to allow the new store, who may share what is in it, and whether your audit trail covers it. Plan them before March CY2027, because Microsoft has not said whether an administrator will be asked first.

## Risk assessment

**Data exposure**
- Credentials in the built-in store would hold passwords for the machines and applications desktop flows sign in to. Where they are stored, how they are encrypted and who at Microsoft or in the tenant can read them is not yet documented.
- Sharing a credential today also shares every environment variable it uses, and removing permission on the credential does not remove it on those variables. Whether built-in credentials follow the same sharing model is not yet documented.

**Security & identity**
- A credential shared with the **User** role can be used in flows; a **Co-owner** can also edit, share and delete it. Anyone who can use a credential can run automation that signs in as the account it holds, so the sharing list is the control that matters.
- The Secure your data page says access to credentials can also be managed through a Dataverse security role that grants access to records in the Credential table, so check which security roles reach that table, not only share lists.

**Autonomy & actions**
- Credentials used in a desktop flow connection sign in to the machine during attended and unattended runs, with no person present for unattended ones. Blocking the **Power Automate Secret Variables** module in a data policy suspends desktop flows that use its **Get credential** action; whether built-in credentials are retrieved through that module is not yet documented.

**Change & support**
- Makers may prefer the built-in store to avoid the Azure Key Vault set-up. Expect questions about which store to use; decide the answer before the preview reaches your tenant.

## Cost and licensing

The Premium RPA features page lists **Credentials**, described as "Retrieve and use credentials in desktop flows", among the features the Power Automate Premium user licence includes, and says unattended desktop flow executions require the Power Automate Process plan. That page also says desktop flow users in a pay-as-you-go-enabled environment have access to most of the premium features in that environment.

Microsoft has not published any licensing, storage consumption or charge specific to the built-in vault. Plan admin time to set sharing rules, data policy classification and auditing.

## Scope

- **Who:** desktop flow makers in Power Automate, according to the roadmap item. Which licence or role is needed to create a built-in credential is not yet published; for today's credentials, the Premium RPA features page places them under Power Automate Premium.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Desktop.
- **Release phase:** Preview and General Availability, with a preview date of January CY2026 and a general availability target of March CY2027.
- **Prerequisites:** not yet published. For today's credentials, the Get credential action needs a registered machine where the desktop flow runs.
- **Unchanged:** the roadmap item states that Azure Key Vault and CyberArk integrations continue.

## Governance guidance

### Before rollout
- Decide, with the owners of your Azure Key Vault and CyberArk vaults, whether desktop flow credentials may live in the built-in store or must stay in an external vault.
- Review who holds the **Co-owner** and **User** roles on existing credentials (Power Automate > Credentials > credential > Share), since anyone who can use a credential can run automation as its account.
- Turn on **Show desktop flow actions in DLP policies** (Power Platform admin center > Settings > Tenant settings) if it is off, so the **Power Automate Secret Variables** module can be classified; note it cannot be turned off again.
- Turn on Dataverse auditing in environments that run desktop flows, and for the automation tables you want logged.

### At rollout
- Check the Credentials page and Message center for the new store type, any admin setting that controls it, and whether it is in preview.
- Confirm whether built-in credentials are retrieved through the **Get credential** action before relying on a data policy on the **Power Automate Secret Variables** module to govern them.
- Tell desktop flow makers which credential store your organisation expects them to use, and for which accounts.

### After rollout
- Review the sharing lists of credentials created in the built-in store, as you do for vault-backed ones.
- Check the Dataverse audit logs for credential changes, once Microsoft documents what the built-in store records.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether makers can store credentials in the built-in Power Automate vault</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft has documented no switch for the built-in store at the time of writing (December 2026); the roadmap item is In development.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether desktop flow modules, including Power Automate Secret Variables, can be classified in a data policy</strong><br><small>Tenant</small><br><small class="controls__note">The setting is tenant-wide and cannot be changed once on; the cmdlet classifies modules in a policy without it. Covers today's Get credential action, not confirmed for built-in credentials.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Settings › Tenant settings › Desktop flow actions in DLP › Show desktop flow actions in DLP policies <a href="https://learn.microsoft.com/power-automate/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -Connectors &lt;desktop flow module objects&gt; -PolicyName &lt;policy name&gt; -Classification Blocked</code> <a href="https://learn.microsoft.com/power-automate/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can use or share a credential</strong><br><small>Maker</small><br><small class="controls__note">Documented for Azure Key Vault and CyberArk credentials held in the Credential table. Roles: Co-owner, User (can view only), User (can view and share).</small></td><td data-label="Admin UI"><strong>Power Automate</strong><br>Credentials › credential › Share › Add people › role <a href="https://learn.microsoft.com/power-automate/desktop-flows/create-azurekeyvault-credential" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST [organization URI]/api/data/v9.2/GrantAccess</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/grantaccess" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Dataverse auditing is on for an environment</strong><br><small>Environment</small><br><small class="controls__note">The request body sets isauditenabled. Needs System Administrator or System Customizer. Tables must also be enabled for auditing.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Audit and logs › Audit settings › Global Audit Settings › Start Auditing <a href="https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [Organization URI]/api/data/v9.2/organizations([Organization ID])</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or API that governs the built-in vault itself at the time of writing (December 2026); the first row records that gap. The other rows are existing controls over Power Automate credentials and desktop flows, not controls confirmed to reach the built-in store.

- **Sharing** is done from the Credentials page by the credential's owner, a co-owner, or a user given **User** (can view and share). Access can also come from a Dataverse security role that grants access to the records in the Credential table, so review roles as well as share lists.
- **Data policies** enforce only desktop flow modules that are explicitly classified as **Business**, **Non-business** or **Blocked**; modules left in the default group are not blocked even when the default group is **Blocked**. A flow that violates a policy is suspended and cannot run, and so is a cloud flow that uses it.
- **Auditing** needs the System Administrator or System Customizer role, and must be on for the environment and for each table you want logged.

## Open questions

- Will the built-in vault be available to every maker on arrival, or will an administrator have to enable it, and at what scope (tenant or environment)? Watch Message center and the Power Automate credentials pages on Learn.
- Where are built-in credentials stored and encrypted, and can anyone, including administrators, read a stored password back?
- Are built-in credentials retrieved through the **Get credential** action, so that a data policy on the **Power Automate Secret Variables** module governs them?
- Does the built-in store support password rotation, expiry or certificate-based authentication as the Azure Key Vault option does?
- Which licence and how much storage does the built-in store use, and are its credential changes written to the Dataverse audit log?

<!-- rationale
risk: Medium. A new place to keep the passwords desktop flows sign in with, which the roadmap says makers can manage without an external store; credential sharing and data policies exist, but no admin switch for the vault is documented.
cost: Low. Credentials are a premium RPA feature included with Power Automate Premium; the known cost is admin time, and licensing or storage specific to the built-in vault is not yet published.
impact: Low. Only desktop flow makers who choose the built-in store, and the administrators who govern their credentials, notice the change.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Why it matters / role: The Dataverse service principal needs permission to use the Azure Key Vault secrets. | Found: If your environment uses a managed identity to access your Azure Data Lake, that identity is also used to access your Azure Key Vault. | Fix: Qualify the Dataverse-principal prerequisite in What's changing and Why it matters with: 'If the environment uses a managed identity to access Azure Data Lake, that identity is also used to access Azure Key Vault and needs appropriate permissions to the vault resource.' This exception is in https://learn.microsoft.com/power-automate/desktop-flows/create-azurekeyvault-credential#limitations. | Source: https://learn.microsoft.com/power-automate/desktop-flows/create-azurekeyvault-credential
- [unsupported, blocker] Why it matters: first paragraph / role: Makers who create credentials must have permissions on the Azure Key Vault. | Found: Searched: Power Automate create credential Azure Key Vault permissions existing environment variables user access validation. Read Create an Azure Key Vault credential; the prerequisite and validation text concern environment-variable creation, not all credential creation. | Fix: Replace 'make sure the makers who create credentials have permissions on the vault' with 'make sure users who create the environment variables have appropriate permissions to the Azure Key Vault resource', as stated at https://learn.microsoft.com/power-automate/desktop-flows/create-azurekeyvault-credential.
- [contradicted, blocker] Governance guidance: Before rollout, Show desktop flow actions in DLP policies / admin-path: The checklist directs readers to the display setting through Power Platform admin center > Settings > Tenant settings without selecting Desktop flow actions in DLP. | Found: On the Tenant settings page, select Desktop flow actions in DLP. ... Turn on Show desktop flow actions in DLP policies, and then select Save. | Fix: Replace the parenthetical route in that checklist item with 'Power Platform admin center > Settings > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies'. The controls[1].ui route already gives this correctly. | Source: https://learn.microsoft.com/power-automate/prevent-data-loss
- [unsupported, major] Risk assessment: Data exposure, first bullet; rationale: risk / behaviour: Built-in credentials will hold passwords for both machines and applications that desktop flows sign in to. | Found: Searched: Power Automate built-in credential store encryption sharing auditing Get credential prerequisites. The roadmap states credentials for desktop flows; Create an Azure Key Vault credential and Secure your data describe machine/application uses only for existing external-vault credentials. | Fix: Replace 'Credentials in the built-in store would hold passwords for the machines and applications desktop flows sign in to' with 'The roadmap describes a built-in store for desktop flow credentials'. In the risk rationale, replace 'the passwords desktop flows sign in with' with 'desktop flow credentials'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Existing credentials can be used in desktop flows, desktop flow connections and network connections. | Found: Use them in desktop flow connections, desktop flows, or network connections. | Fix: After the existing-credential usage sentence, add: 'The Azure Key Vault credential page also retains a conflicting limitation saying this feature is available only for desktop flow connections.' Both that page and Secure your data are already cited. | Source: https://learn.microsoft.com/power-automate/guidance/desktop-flow-coding-guidelines/secure-your-data
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Unattended desktop flow runs do not need a person supervising them. | Found: Unattended desktop flows are ideal for automating tasks that don't need human supervision. | Fix: Add https://learn.microsoft.com/power-automate/desktop-flows/run-unattended-desktop-flows to sources for the statement about unattended runs requiring no person present. | Source: https://learn.microsoft.com/power-automate/desktop-flows/run-unattended-desktop-flows
- [supported, minor] controls[2].api / command: POST [organization URI]/api/data/v9.2/GrantAccess grants access to an existing credential record. | Found: Grants a security principal (user, team, or organization) access to the specified record. | Fix: Keep the call. Add to controls[2].note: 'The request body identifies the credential in Target and the recipient and rights in PrincipalAccess, including AccessMask.' The action reference documents Target and PrincipalAccess; https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/principalaccess documents AccessMask. Add that latter URL to sources. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/grantaccess
- [supported, minor] Open questions: password rotation, expiry and certificate-based authentication / behaviour: Azure Key Vault secrets support expiry. | Found: Set the secret name, the initial password from the SQL database ... and an expiration date set to tomorrow so rotation triggers immediately. | Fix: Add https://learn.microsoft.com/azure/key-vault/secrets/tutorial-rotation to sources for the Azure Key Vault secret-expiry premise, or remove 'expiry' from that comparison. | Source: https://learn.microsoft.com/azure/key-vault/secrets/tutorial-rotation
- [contradicted, minor] Governance guidance: Before rollout, table-level auditing / consistency: The checklist tells administrators to enable table-level auditing, but the auditing control row governs only environment auditing. | Found: Turn on Dataverse auditing in environments that run desktop flows, and for the automation tables you want logged. / Whether Dataverse auditing is on for an environment | Fix: Remove ', and for the automation tables you want logged' from the Before rollout checklist item. Keep the existing explanatory table-auditing prerequisite in controls[3].note and Governance controls; no additional control row is requested.
-->
