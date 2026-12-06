---
title: "Outlook: store S/MIME encryption certificates on contacts in new Outlook for Windows"
slug: "outlook-support-for-storing-s-mime-certificates-in-contacts-in-new-outlook"
roadmapId: 518288
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can save a recipient's S/MIME encryption certificate on a contact and use it to send encrypted mail. Launched; no admin switch for it is documented, so review S/MIME settings and user guidance."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Exchange Online service description lists S/MIME as available in every plan it compares, Business, Enterprise, F3 and Exchange Online plans included. Nothing specific to storing certificates on contacts is published."
audiences: ["m365-admin","security"]
tags: ["outlook","new-outlook","smime","encryption","exchange","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 518288"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518288"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Configure S/MIME in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/smime-exo/configure-smime-exo"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Set-SmimeConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-s-mime-support-for-shared-mailboxes-and-delegate-mailboxes-in-new-outlook-for-wind"]
controls:
  - governs: "Whether users can store S/MIME certificates on contacts, or new Outlook uses them"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this at the time of writing (December 2026); Set-SmimeConfig has no contact-related parameter."
  - governs: "Which certificate authorities Exchange Online trusts to validate S/MIME certificates"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SmimeConfig -SMIMECertificateIssuingCA ([System.IO.File]::ReadAllBytes('<Path>\\<FileName>'))"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    note: "Sets the virtual certificate collection. Not documented as applying to certificates saved on contacts."
  - governs: "Whether signed or encrypted mail is blocked when the certificate revocation list cannot be reached"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SmimeConfig -OWACheckCRLOnSend $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    note: "Default is $false, which allows sending. The parameter is described for Outlook on the web; the cmdlet covers new Outlook for Windows."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: S/MIME certificates on contacts in new Outlook for Windows, with the October 2026 contact fallback and the Set-SmimeConfig settings that exist today."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 41 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 36
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "c5eecfcf44bd390f7ef5bccf0b5f0403"
---

## What's changing

New Outlook for Windows lets users save S/MIME (Secure/Multipurpose Internet Mail Extensions) encryption certificates on entries in their Contacts, and then use those certificates to send S/MIME-encrypted email to those contacts. The sender's email client uses the recipient's public certificate to encrypt a message, so this gives users a way to keep that certificate on the contact itself.

Microsoft Learn has no page for this feature yet, so what follows about its behaviour is the roadmap's description. The release notes for new Outlook for Windows dated October 30, 2026 add a related change: Outlook now checks personal contacts for S/MIME certificates when it cannot find them in the organisation's address list. The same notes list LDAP (Lightweight Directory Access Protocol) directories as a new place to search contacts and select certificates for encrypted email.

The roadmap item is **Launched**, in General Availability, for the Desktop platform, with a target of May CY2026. It lists the Worldwide (Standard Multi-Tenant) and GCC clouds.

## Why it matters

The route Microsoft documents for certificates in Exchange Online is the directory: administrators publish each user's certificate to on-premises Active Directory and synchronise it to Microsoft 365. Certificates saved on personal contacts sit outside that route, so users can add certificates for people the organisation never published, including outside correspondents, and encrypt mail to them. Expect more encrypted mail to outside recipients from users who already use S/MIME, and support calls when a saved certificate expires or is replaced.

If nobody acts, the option is simply there for users to use; Microsoft Learn documents no tenant setting that turns it off at the time of writing (December 2026). Whether your content inspection, journaling and eDiscovery processes can read S/MIME-encrypted mail is the question to settle before more of it is sent.

## Risk assessment

**Data exposure**
- Users can encrypt mail to contacts whose certificates they save, including recipients outside the organisation. Confirm whether your data loss prevention and mail flow rules can inspect S/MIME-encrypted content before relying on them for this mail.

**Security & identity**
- A certificate saved on a contact does not come through the organisation's directory publishing process. Exchange Online validates S/MIME certificates through the virtual certificate collection set with `Set-SmimeConfig -SMIMECertificateIssuingCA`; whether it covers certificates saved on contacts is discussed under the controls table.

**Autonomy & actions**
- No change: the feature acts only when a user saves a certificate or sends an encrypted message.

**Change & support**
- Users who move from classic Outlook may expect certificates to behave as they did there. The October 30, 2026 release notes say Outlook now falls back to personal contacts when the organisation's address list has no certificate, so a stale certificate on a contact may be the one used. Prepare help desk guidance for replacing it.

## Cost and licensing

- **Licence.** The [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) lists S/MIME as available in Microsoft 365 Business Basic, Business Standard and Business Premium, Office 365 E1, Microsoft 365 and Office 365 E3/E5, F3, and Exchange Online Plan 1, Plan 2 and Kiosk. Nothing specific to storing certificates on contacts is published.
- **Meter.** No meter is documented for this feature.
- **Indirect costs.** Issuing or obtaining S/MIME certificates, and help desk time for users who save, renew or remove certificates on contacts.

## Scope

- **Users:** people using new Outlook for Windows who send S/MIME-encrypted mail. The roadmap lists the Desktop platform only.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Prerequisites:** S/MIME itself. Microsoft's new Outlook release notes for February 28, 2025 say S/MIME signing and encryption is supported and that new and existing S/MIME configurations work without action from the administrator. [Configure S/MIME in Exchange Online](https://learn.microsoft.com/exchange/security-and-compliance/smime-exo/configure-smime-exo) says each user requires their own certificate issued for signing and encryption.
- **Related change:** S/MIME in shared and delegate mailboxes is covered in [its own briefing](/features/outlook-s-mime-support-for-shared-mailboxes-and-delegate-mailboxes-in-new-outlook-for-wind/).

## Governance guidance

### Before rollout
- Confirm with the messaging team whether users in your tenant already send S/MIME-encrypted mail from new Outlook for Windows; if not, this change has little effect.
- Review which certificate authorities are loaded into the virtual certificate collection (`SMIMECertificateIssuingCA`, second row of the table), and who maintains that list.
- Decide whether users may encrypt to outside recipients using certificates they collect themselves, and write that into the email encryption policy.

### At rollout
- Tell S/MIME users how saved contact certificates are used, and that Outlook falls back to personal contacts when the organisation's address list has no certificate.
- Brief the help desk on replacing an expired or changed certificate saved on a contact.

### After rollout
- Review whether `OWACheckCRLOnSend` should be `$true`, so that signed or encrypted mail is not sent when the revocation list cannot be reached.
- Watch the new Outlook release notes and the Exchange Online S/MIME pages for a setting that governs contact certificates.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can store S/MIME certificates on contacts, or new Outlook uses them</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this at the time of writing (December 2026); Set-SmimeConfig has no contact-related parameter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which certificate authorities Exchange Online trusts to validate S/MIME certificates</strong><br><small>Tenant</small><br><small class="controls__note">Sets the virtual certificate collection. Not documented as applying to certificates saved on contacts.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SmimeConfig -SMIMECertificateIssuingCA ([System.IO.File]::ReadAllBytes('&lt;Path&gt;\&lt;FileName&gt;'))</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether signed or encrypted mail is blocked when the certificate revocation list cannot be reached</strong><br><small>Tenant</small><br><small class="controls__note">Default is $false, which allows sending. The parameter is described for Outlook on the web; the cmdlet covers new Outlook for Windows.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SmimeConfig -OWACheckCRLOnSend $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The S/MIME settings in the table are organisation-wide `Set-SmimeConfig` settings. The cmdlet reference says it configures S/MIME for Outlook on the web and new Outlook for Windows, while the individual parameter descriptions refer to Outlook on the web. Microsoft has not said whether the certificate authority collection or the revocation check applies to certificates users save on contacts, so treat these rows as the S/MIME settings that exist today, not as controls over this feature. You need the Exchange Online permissions for `Set-SmimeConfig`; the reference points to the cmdlet permissions lookup for which role that is.

## Open questions

- Can administrators stop users saving S/MIME certificates on contacts, or stop new Outlook using them? Watch the Set-SmimeConfig reference and Message center.
- Are certificates saved on contacts validated against the virtual certificate collection set with SMIMECertificateIssuingCA, and are they checked for revocation?
- When a recipient has a certificate in the organisation's address list and a different one on the user's contact, which does new Outlook use?
- Do certificates saved on contacts in new Outlook also appear to classic Outlook, Outlook on the web and Outlook mobile for the same mailbox?

<!-- rationale
risk: Low. The change adds a place where new Outlook can find a recipient's encryption certificate; it reads no new organisational data and only matters to users who already send S/MIME-encrypted mail.
cost: Low. The Exchange Online service description lists S/MIME for every plan in its table; the cost is support time for users who save, replace or troubleshoot certificates on contacts.
impact: Low. Only users who send S/MIME-encrypted email notice it, and only when they choose to save a certificate on a contact.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.model and notes; Cost and licensing: Licence / licensing: Licensing is included in the listed Exchange Online plans, without a qualification about licensing the Windows client. | Found: Connecting an Office 365 E1, Microsoft 365 Business Basic, Microsoft Exchange Online P1 or P2 to Outlook for Windows, classic Outlook for Windows, and Outlook for Mac requires that those applications first be licensed with an account that includes the rights to Microsoft 365 desktop apps. | Fix: Keep model 'included', but add to the licensing notes and Licence bullet: 'For Office 365 E1, Microsoft 365 Business Basic and Exchange Online Plan 1 or Plan 2, connecting to Outlook for Windows requires the application first to be licensed with an account that includes rights to Microsoft 365 desktop apps.' Cite footnote 8 at https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
- [unsupported, major] Why it matters; Risk assessment: Security & identity / behaviour: Certificates saved on contacts do not come through the organisation's directory publishing process. | Found: Searched: 'new Outlook for Windows save recipient S/MIME certificate contacts external recipients'; opened Configure S/MIME and release notes. They describe directory publication and personal-contact lookup, not the provenance of every certificate saved on a contact. | Fix: Replace the assertions that contact certificates sit outside or do not come through directory publishing with: 'The October 30, 2026 release notes document personal contacts as a fallback when Outlook cannot find a certificate in the organisation's address list.'
- [contradicted, blocker] Governance controls / applicability: Microsoft has not said whether the certificate-authority collection applies to contact certificates, so the collection should not be treated as a control over this feature. | Found: The virtual certificate collection is responsible for validating S/MIME certificates. | Fix: Replace the sentence beginning 'Microsoft has not said whether' with: 'Microsoft describes the virtual certificate collection as responsible for validating S/MIME certificates. The OWACheckCRLOnSend parameter description refers to Outlook on the web and does not explicitly describe revocation checks for certificates saved on contacts in new Outlook for Windows.' | Source: https://learn.microsoft.com/exchange/security-and-compliance/smime-exo/configure-smime-exo
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Prerequisites / behaviour: The February 28, 2025 new Outlook release notes document support for S/MIME signing and encryption. | Found: ## February 28, 2025 S/MIME (Secure/Multipurpose Internet Mail extensions) signing and encryption is now supported. | Fix: Add: 'The separate Security and compliance in new Outlook for Windows page still labels S/MIME encryption "Coming soon", whereas the February 28, 2025 release notes document support.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/security/security-compliance#encrypt-messages. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Users can send S/MIME-encrypted messages to outside contacts with suitable encryption certificates. | Found: When you use Secure/Multipurpose Internet Mail Extensions (S/MIME), you can send encrypted messages to people in your organization and to external contacts who have the right encryption certificates. | Fix: Add https://learn.microsoft.com/windows/security/operating-system-security/data-protection/email-protection to sources for the external-recipient claim. | Source: https://learn.microsoft.com/windows/security/operating-system-security/data-protection/email-protection
- [unsupported, minor] rationale: risk / behaviour: The change reads no new organisational data. | Found: Searched: 'new Outlook for Windows S/MIME encryption contact certificates no new data only user sends'; opened release notes and read Email protection and Security and compliance excerpts. None states that this change reads no new organisational data. | Fix: Remove 'it reads no new organisational data' from the risk rationale.
- [unsupported, minor] rationale: risk / behaviour: The change only matters to users who already send S/MIME-encrypted mail. | Found: Searched: 'new Outlook for Windows S/MIME encryption contact certificates no new data only user sends'; read the roadmap, release notes and Email protection excerpt. They describe S/MIME users and capabilities, not an exclusive restriction to existing senders. | Fix: Replace 'only matters to users who already send S/MIME-encrypted mail' with 'is relevant to users who send S/MIME-encrypted mail'.
- [supported, minor] controls[1].note / applicability: The correctly documented certificate-authority collection control is labelled not documented as applying to certificates saved on contacts. | Found: The virtual certificate collection is responsible for validating S/MIME certificates. | Fix: Replace 'Not documented as applying to certificates saved on contacts' with 'Microsoft describes the virtual certificate collection as responsible for validating S/MIME certificates.' This uses the documented general reach without inventing a contact-specific validation sequence. | Source: https://learn.microsoft.com/exchange/security-and-compliance/smime-exo/configure-smime-exo
-->
