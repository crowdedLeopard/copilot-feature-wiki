---
kind: "concept"
title: "Encryption with Azure Rights Management: who can open protected content, and who can always recover it?"
slug: "encryption"
summary: "Azure Rights Management is the Microsoft Purview service that encrypts files and emails and grants usage rights to the people allowed to open them. Administrators use it to decide who can encrypt, what readers and Copilot may do with protected content, and who can recover it."
created: "2026-11-30"
updated: "2026-12-25"
version: 4
tags: ["encryption","sensitivity-labels","information-protection","purview","m365-copilot","ediscovery","powershell","customer-key"]
covers: []
sources:
  - title: "Learn about the Azure Rights Management encryption service"
    url: "https://learn.microsoft.com/purview/azure-rights-management-learn-about"
    kind: "learn"
  - title: "How the Azure Rights Management service works: Technical details"
    url: "https://learn.microsoft.com/purview/rights-management-how-does-it-work"
    kind: "learn"
  - title: "Configure usage rights for the Azure Rights Management service"
    url: "https://learn.microsoft.com/purview/rights-management-usage-rights"
    kind: "learn"
  - title: "Restrict access to content by using sensitivity labels to apply encryption"
    url: "https://learn.microsoft.com/purview/encryption-sensitivity-labels"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Set-Label"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    kind: "learn"
  - title: "Activate the Azure Rights Management service"
    url: "https://learn.microsoft.com/purview/activate-rights-management-service"
    kind: "learn"
  - title: "Set-AipServiceOnboardingControlPolicy"
    url: "https://learn.microsoft.com/powershell/module/aipservice/set-aipserviceonboardingcontrolpolicy?view=azureipps"
    kind: "learn"
  - title: "Configure Azure Rights Management super users for discovery services or data recovery"
    url: "https://learn.microsoft.com/purview/encryption-super-users"
    kind: "learn"
  - title: "Enable-AipServiceSuperUserFeature"
    url: "https://learn.microsoft.com/powershell/module/aipservice/enable-aipservicesuperuserfeature?view=azureipps"
    kind: "learn"
  - title: "Add-AipServiceSuperUser"
    url: "https://learn.microsoft.com/powershell/module/aipservice/add-aipservicesuperuser?view=azureipps"
    kind: "learn"
  - title: "Enable co-authoring for files encrypted with sensitivity labels"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-coauthoring"
    kind: "learn"
  - title: "Usage logging for the Azure Rights Management service"
    url: "https://learn.microsoft.com/purview/rights-management-usage-logging"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Entra-registered AI apps"
    url: "https://learn.microsoft.com/purview/ai-entra-registered"
    kind: "learn"
  - title: "Considerations to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot-considerations"
    kind: "learn"
  - title: "Microsoft Azure Information Protection service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/azure-information-protection"
    kind: "learn"
  - title: "Comparing the Azure Rights Management service with AD RMS"
    url: "https://learn.microsoft.com/azure/information-protection/compare-on-premise"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Decommission and deactivate the Azure Rights Management service"
    url: "https://learn.microsoft.com/purview/deactivate-rights-management-service"
    kind: "learn"
  - title: "Overview of Service encryption with Microsoft Purview Customer Key"
    url: "https://learn.microsoft.com/purview/customer-key-overview"
    kind: "learn"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
related: ["sensitivity-labels","ediscovery","endpoint-dlp","copilot-studio-purview-information-protection-labelled-files","microsoft-purview-apply-sensitivity-labels-with-user-defined-permissions-in-office-for-the","microsoft-purview-information-protection-rights-management-connector-certificate-based-aut","onedrive-block-screen-capture-for-sensitivity-labeled-pdfs-in-the-onedrive-and-sharepoint","microsoft-purview-compliance-portal-ediscovery-premium-cmk-customer-managed-keys-encryptio"]
controls:
  - governs: "Whether the Azure Rights Management service is active for the tenant"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Enable-AipService"
      docs: "https://learn.microsoft.com/purview/activate-rights-management-service"
    note: "AIPService module. Get-AipService returns Enabled or Disabled. Subscriptions obtained from late February 2018 are activated automatically."
  - governs: "Which users can apply encryption (onboarding controls)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-AipServiceOnboardingControlPolicy -UseRmsUserLicense $False -SecurityGroupObjectId <group object id>"
      docs: "https://learn.microsoft.com/powershell/module/aipservice/set-aipserviceonboardingcontrolpolicy?view=azureipps"
    note: "Takes a security group, not individual users. -UseRmsUserLicense $True limits encryption to licensed users. Does not stop anyone opening protected content."
  - governs: "Who gets which usage rights to content a sensitivity label encrypts"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Sensitivity labels > + Create a label > Files & other data assets > Choose protection settings for the types of items you selected > Control access > Access control > Configure access control settings > Assign permissions now"
      docs: "https://learn.microsoft.com/purview/encryption-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label> -EncryptionEnabled $true -EncryptionRightsDefinitions <EncryptionRightsDefinitionsParameter>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    note: "Start at Solutions > Information Protection; choose Files & other data assets as the label scope. Modern label scheme: + Create and then Label. Under Assign permissions now, choose permissions; or choose Let users assign permissions."
  - governs: "How long users can open a label's encrypted content without reconnecting"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Sensitivity labels > label > Edit label > Choose protection settings for the types of items you selected > Control access > Access control > Configure access control settings > Assign permissions now > Allow offline access"
      docs: "https://learn.microsoft.com/purview/encryption-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label> -EncryptionOfflineAccessDays <days>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    note: "Start at Solutions > Information Protection. Only labels that assign permissions now take their own value; others use the tenant use licence validity period, 30 days by default."
  - governs: "Whether super users can decrypt all content the tenant protected"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Enable-AipServiceSuperUserFeature"
      docs: "https://learn.microsoft.com/powershell/module/aipservice/enable-aipservicesuperuserfeature?view=azureipps"
    note: "Off by default. Microsoft recommends enabling it as needed. It is enabled automatically if you configure the Rights Management connector for Exchange."
  - governs: "Which accounts are super users"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Add-AipServiceSuperUser -EmailAddress <email address>"
      docs: "https://learn.microsoft.com/powershell/module/aipservice/add-aipservicesuperuser?view=azureipps"
    note: "Set-AipServiceSuperUserGroup assigns a group instead. Group membership is cached, so add urgent super users individually."
  - governs: "Whether Office desktop apps can co-author and AutoSave files encrypted with sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Solution settings > Information Protection > Co-authoring for files with sensitivity labels > Turn on co-authoring for files with sensitivity labels"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-coauthoring"
    api:
      kind: "powershell"
      call: "Set-PolicyConfig -EnableLabelCoauth:$false"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-coauthoring"
    note: "Learn gives the PowerShell command for turning the setting off, which the portal cannot do. Allow 24 hours for the setting to replicate."
confidence: "medium"
dependents: 26
changes:
  - date: "2026-11-30"
    note: "New concept page: how Azure Rights Management encryption works, what it needs in licences, how Copilot treats encrypted content, and where activation, onboarding, label permissions, super users and co-authoring are controlled."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 116 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: Customer Key now names Windows 365 Enterprise Cloud PCs; the label encryption and offline-access paths now include the label scope, Edit label and Access control steps; added Copilot's documented EXTRACT exceptions and that AIP P1 standalone is closed to new customers."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 122 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 120 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Corrected: the label encryption and offline-access paths now include the Choose protection settings for the types of items you selected page and end at Assign permissions now."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 113 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 110 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-25"
    note: "Corrected: for labels that let users assign permissions, Outlook now reads that the administrator selects Do Not Forward or Encrypt-Only and the user chooses recipients; in Word, PowerPoint and Excel the user chooses users and permissions."
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 119 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-25"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 119
  confirmed: 118
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "b1df635d5aba83b724a850002f955f49"
---

## What it is

Encryption in Microsoft 365 information protection is, in most cases, the Azure Rights Management service, which Microsoft calls the main cloud-based encryption service from Microsoft Purview Information Protection. It encrypts a file or email together with a policy saying who may open it and what each person may do, and that protection stays with the item inside or outside your organisation, even if the file is renamed.

### How it works

Each document is encrypted with its own content key, which is in turn encrypted with your tenant's root key. Microsoft can generate and manage that root key, or you can manage your own. The service does not see or store the content as part of encryption. When someone opens an item, they are granted a **use licence**: a certificate holding their usage rights and the content key. While it is valid they are not re-checked, which is what allows offline access. The tenant default is 30 days.

**Usage rights** are the individual permissions, such as Copy (EXTRACT). Predefined permission levels such as Editor or Restricted Editor bundle them. Whoever applies encryption becomes the Rights Management issuer and always has Full Control.

### How encryption gets applied

| Route | Who sets the permissions |
| --- | --- |
| Sensitivity label set to **Assign permissions now** | The administrator, in the label |
| Sensitivity label set to **Let users assign permissions** | In Outlook, the administrator selects Do Not Forward or Encrypt-Only and the user chooses recipients; in Word, PowerPoint and Excel, the user chooses users and permissions |
| Microsoft Purview Message Encryption, IRM, the Rights Management connector or SDK | The product, without a label |

Not every kind of encryption uses this service. S/MIME in Outlook, and the encryption labels apply to Teams meeting audio and video, use other methods. Customer Key is a separate layer: it encrypts data at rest in Microsoft's datacentres with keys you supply, for Exchange, SharePoint, OneDrive, Teams and Windows 365 Enterprise Cloud PCs. Labels themselves are explained on [Sensitivity labels](/concepts/sensitivity-labels/).

## Why it matters

Encryption is the protection that travels with the item, so its permissions decide what people, and AI, can do with content wherever it ends up. For Copilot, the user needs both the VIEW and EXTRACT usage rights before Copilot summarises or returns encrypted content; with VIEW but not EXTRACT, Copilot can return only a link. Documented [exceptions](https://learn.microsoft.com/purview/ai-m365-copilot-considerations): Copilot in Edge or Windows can reference encrypted content from the active Edge tab without EXTRACT unless Edge uses DLP, and content encrypted independently of its label can be returned without EXTRACT. Copilot and agents cannot access content protected by Double Key Encryption. The permission levels in a label are therefore also a decision about Copilot: a label that withholds Copy and extract content keeps its items out of Copilot answers for those users.

The service also gives the organisation a way back in. The super user feature lets nominated accounts decrypt and remove protection from anything your tenant protected, for eDiscovery, data recovery or a trusted scanning application. It is off by default and is configured only in PowerShell. Microsoft notes that a super user added today can immediately open content protected earlier, so the feature can be enabled when it is needed rather than left on.

## Cost and licensing

- **Encrypting needs a licence; opening does not.** Microsoft states that the service requires a licence for Microsoft Purview Information Protection with Microsoft 365 to encrypt content, and that no licence is required to consume protected content, including for users from another organisation. Activating the service needs a service plan that includes Azure Rights Management.
- **Tiers.** The Azure Information Protection service description lists content creation and administrative controls (activation, onboarding controls, usage logging, super users) for Purview Information Protection for Office 365, Azure Information Protection Premium P1 and P2. Document tracking and revocation, and generic protection of non-Office formats, need P1 or P2. Double Key Encryption needs P2. Bring Your Own Key needs an Azure subscription.
- **Message Encryption**, which is built on Azure Rights Management, is included in Microsoft 365 F3/E3/A3/G3/E5/A5/G5, Business Premium and Office 365 A1/E3/A3/G3/E5/A5/G5, according to the Microsoft Purview service description. Azure Information Protection Plan 1 adds it to some other plans. The AIP P1 standalone offer closed to new customers in January 2024.
- **Logging** has no extra cost for log storage or the logging feature.

## Risks and limits

- **Changes arrive late.** A user who has already opened an item keeps their old rights until their use licence expires. Content protected with user-defined permissions must be encrypted again to change them.
- **The issuer is never locked out.** The Rights Management issuer can still open a document after its expiry date and after it is revoked, and can always open it offline.
- **Super users can read everything.** When the feature is on, super users can decrypt content your tenant protected even after expiry. Microsoft recommends enabling it only as needed. Group membership is cached, so add an urgent super user individually.
- **Onboarding controls are not access control.** They hide encryption options in user apps; they do not stop anyone opening protected content or stop admin-configured services such as mail flow rules.
- **Microsoft Entra settings can block readers.** Cross-tenant access settings and Conditional Access policies can prevent authorised access, and nothing checks the prerequisites when you configure encryption.
- **Exchange needs its own configuration.** Until it is configured for the service, users can't view encrypted emails in Outlook on the web or on mobile phones, and encrypted emails can't be indexed for search.
- **Co-authoring changes metadata.** Once turned on, it cannot be turned off in the portal; turning it off in PowerShell loses labelling information for unencrypted Word, Excel and PowerPoint files. Labels with an expiry other than Never, or with Double Key Encryption, do not support co-authoring and AutoSave.
- **Apps differ.** Microsoft says applications may vary in how they implement usage rights. Office for the web does not prevent screen captures of encrypted documents.
- **Leaving needs the key.** Keep a copy of the root key and trusted publishing domain before deactivating; once the subscription expires, the root key can no longer be exported. Do not activate the service where AD RMS is deployed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Azure Rights Management service is active for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">AIPService module. Get-AipService returns Enabled or Disabled. Subscriptions obtained from late February 2018 are activated automatically.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-AipService</code> <a href="https://learn.microsoft.com/purview/activate-rights-management-service" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can apply encryption (onboarding controls)</strong><br><small>Tenant</small><br><small class="controls__note">Takes a security group, not individual users. -UseRmsUserLicense $True limits encryption to licensed users. Does not stop anyone opening protected content.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AipServiceOnboardingControlPolicy -UseRmsUserLicense $False -SecurityGroupObjectId &lt;group object id&gt;</code> <a href="https://learn.microsoft.com/powershell/module/aipservice/set-aipserviceonboardingcontrolpolicy?view=azureipps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who gets which usage rights to content a sensitivity label encrypts</strong><br><small class="controls__note">Start at Solutions &gt; Information Protection; choose Files &amp; other data assets as the label scope. Modern label scheme: + Create and then Label. Under Assign permissions now, choose permissions; or choose Let users assign permissions.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Sensitivity labels › + Create a label › Files &amp; other data assets › Choose protection settings for the types of items you selected › Control access › Access control › Configure access control settings › Assign permissions now <a href="https://learn.microsoft.com/purview/encryption-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label&gt; -EncryptionEnabled $true -EncryptionRightsDefinitions &lt;EncryptionRightsDefinitionsParameter&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How long users can open a label's encrypted content without reconnecting</strong><br><small class="controls__note">Start at Solutions &gt; Information Protection. Only labels that assign permissions now take their own value; others use the tenant use licence validity period, 30 days by default.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Sensitivity labels › label › Edit label › Choose protection settings for the types of items you selected › Control access › Access control › Configure access control settings › Assign permissions now › Allow offline access <a href="https://learn.microsoft.com/purview/encryption-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label&gt; -EncryptionOfflineAccessDays &lt;days&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether super users can decrypt all content the tenant protected</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. Microsoft recommends enabling it as needed. It is enabled automatically if you configure the Rights Management connector for Exchange.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-AipServiceSuperUserFeature</code> <a href="https://learn.microsoft.com/powershell/module/aipservice/enable-aipservicesuperuserfeature?view=azureipps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which accounts are super users</strong><br><small>Tenant</small><br><small class="controls__note">Set-AipServiceSuperUserGroup assigns a group instead. Group membership is cached, so add urgent super users individually.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-AipServiceSuperUser -EmailAddress &lt;email address&gt;</code> <a href="https://learn.microsoft.com/powershell/module/aipservice/add-aipservicesuperuser?view=azureipps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Office desktop apps can co-author and AutoSave files encrypted with sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Learn gives the PowerShell command for turning the setting off, which the portal cannot do. Allow 24 hours for the setting to replicate.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Solution settings › Information Protection › Co-authoring for files with sensitivity labels › Turn on co-authoring for files with sensitivity labels <a href="https://learn.microsoft.com/purview/sensitivity-labels-coauthoring" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PolicyConfig -EnableLabelCoauth:$false</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-coauthoring" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles.** Activation needs a role with permission, for example Compliance Administrator or Compliance Data Administrator. Co-authoring needs at least DLP Compliance Management or Information Protection Admin; Security Administrator and Compliance Administrator also work. Label cmdlets run in Security & Compliance PowerShell; activation, onboarding, super users and logs use the AIPService module.
- **PowerShell only.** Microsoft states that activation, onboarding controls and super users cannot be configured in a management portal.
- **Offline access.** The tenant use licence validity period (default 30 days) is set with Set-AipServiceMaxUseLicenseValidityTime.
- **Watching it.** Usage logging is on by default; download logs with Get-AipServiceUserLog. Logs for the current UTC date are not available, and file access and denied events do not include the file name and are not in the unified audit log. Get-AipServiceAdminLog records administrative tasks such as enabling the super user feature.

## What to check

- Run Get-AipService and confirm the service shows Enabled.
- Check whether an onboarding control policy limits who can encrypt, and whether that is still intended.
- Review which labels apply encryption and whether their permission levels include Copy and extract content (EXTRACT) for users who should use Copilot with that content.
- Review the Allow offline access value on labels that assign permissions now.
- Confirm whether the super user feature is enabled, and who is on the super user list.
- Check whether co-authoring for encrypted files is on, and that your labelling tools support the new metadata before turning it on.

## Open questions

- How long does a tenant remain able to open encrypted content after its subscription expires? Microsoft says only "an extended period".
- How will usage rights such as EXTRACT be honoured by apps that Microsoft documents only as varying in their implementation, beyond Office and Copilot?

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is: How encryption gets applied / behaviour: With a label set to Let users assign permissions, the user chooses users and permissions in Word, PowerPoint and Excel. | Found: In Word, PowerPoint, and Excel, unless the label is configured to extend permissions for a SharePoint document library, a user is prompted to select their own permissions for specific users, groups, or organizations. | Fix: Replace the Word, PowerPoint and Excel clause in the permissions table with: 'In Word, PowerPoint and Excel, the user chooses users and permissions unless the label is configured to extend permissions for a SharePoint document library.' The qualification is stated at https://learn.microsoft.com/purview/encryption-sensitivity-labels. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Withholding Copy and extract content keeps label-encrypted content out of Copilot answers for those users. | Found: The usage right that grants permission to copy text is EXTRACT, with the more user-friendly, common name of Copy. It's this usage right that determines whether Copilot or agents can display text to the user from encrypted content. | Fix: Replace the final sentence of the first Why it matters paragraph with: 'Subject to the documented exceptions above, a label that withholds Copy and extract content keeps its items out of Copilot answers for those users.' This retains the exceptions already stated in the paragraph. | Source: https://learn.microsoft.com/purview/ai-m365-copilot-considerations
- [supported, minor] controls[2].ui / admin-path: The printed classic-label creation path reaches Assign permissions now in the Microsoft Purview portal. | Found: on the Choose protection settings for the types of items you selected page, make sure you select Control access. ... On the Access control page ... Configure access control settings | Fix: Include the navigation already given in the note in the structured and rendered path: 'Solutions > Information Protection > Sensitivity labels > + Create a label > Files & other data assets > Choose protection settings for the types of items you selected > Control access > Access control > Configure access control settings > Assign permissions now'. Keep the existing modern-scheme alternative. https://learn.microsoft.com/purview/create-sensitivity-labels documents + Create a label; the pre-check warning is not a contradiction. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
- [supported, minor] controls[3].ui / admin-path: The printed Edit label route reaches the Allow offline access setting. | Found: When you select Configure access control settings on the Access control page to create or edit a sensitivity label ... Assign permissions now ... Allow offline access | Fix: Include the navigation already given in the note in the structured and rendered path: 'Solutions > Information Protection > Sensitivity labels > label > Edit label > Choose protection settings for the types of items you selected > Control access > Access control > Configure access control settings > Assign permissions now > Allow offline access'. https://learn.microsoft.com/purview/create-sensitivity-labels states 'select it, and then select the Edit label icon'; the pre-check warning is not a contradiction. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
- [supported, minor] controls[3].note / behaviour: Only labels assigning permissions now set their own offline-access value; other labels use the tenant validity period. | Found: Only labels that are configured to assign permissions now support different values for offline access. Labels that let users assign the permissions automatically use the tenant's Rights Management use license validity period. | Fix: Replace the second sentence of controls[3].note, in front matter and the rendered table, with: 'Labels that assign permissions now can set their own offline-access value; labels that prompt users for permissions use the tenant validity period, 30 days by default. Labels extending SharePoint library permissions require connection to the original site.' The cited encryption page supports the general rule, but https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-extend-permissions states that downloaded files cannot be opened offline. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
- [supported, minor] sources; What it is; controls[3].note / behaviour: Additional Microsoft pages support label-independent Message Encryption and SDK protection and qualify the SharePoint-library case. | Found: If your application doesn't need to apply a label, the exception handler isn't required. | Fix: Add these Microsoft sources: https://learn.microsoft.com/purview/ome ; https://learn.microsoft.com/information-protection/develop/concept-user-defined-permissions ; https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-extend-permissions . They support the existing label-independent encryption statements and the offline-access qualification. | Source: https://learn.microsoft.com/information-protection/develop/concept-user-defined-permissions#protecting-for-a-domain
-->
