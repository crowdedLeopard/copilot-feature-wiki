---
title: "Outlook: S/MIME signing and encryption in shared and delegate mailboxes in new Outlook for Windows"
slug: "outlook-s-mime-support-for-shared-mailboxes-and-delegate-mailboxes-in-new-outlook-for-wind"
roadmapId: 565861
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook for Windows is planned to let users sign, encrypt, decrypt and reply to S/MIME messages from shared and delegated mailboxes. Exchange admins should check who holds Full Access and how certificates are issued before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "July CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "S/MIME is listed as available in every plan column of the Exchange Online service description feature table, and shared mailboxes do not need a user subscription. Microsoft publishes no licence or price specific to this extension at the time of writing (November 2026)."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["outlook","new-outlook","smime","encryption","delegation","exchange","powershell","gcc"]
sources:
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Configure S/MIME in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/smime-exo/configure-smime-exo"
    kind: "learn"
  - title: "S/MIME for message signing and encryption in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/smime-exo/smime-exo"
    kind: "learn"
  - title: "S/MIME for message signing and encryption"
    url: "https://learn.microsoft.com/exchange/policy-and-compliance/smime/smime"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "docs"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Outlook: S/MIME support for Shared Mailboxes and Delegate Mailboxes in New Outlook for Windows"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565861"
    kind: "roadmap"
  - title: "Which delegates hold Full Access on a mailbox and so can open it (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    kind: "learn"
  - title: "Whether shared mailboxes can be opened in new Outlook for Windows (existing control) (PowerShell)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "Which certification authorities Exchange Online trusts for S/MIME (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-grant-mail-delegate-sharing-permissions-from-the-new-outlook","outlook-support-for-enhanced-calendar-sharing-architecture-in-the-new-outlook-for-windows"]
controls:
  - governs: "Tenant-wide switch for S/MIME in shared and delegate mailboxes in new Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-SmimeConfig changes the organisation's S/MIME configuration but has no parameter for shared or delegate mailboxes."
  - governs: "Which delegates hold Full Access on a mailbox and so can open it"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access) > Edit > Add members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Remove-MailboxPermission with the same syntax removes the grant. Covers user and shared mailboxes."
  - governs: "Which delegates hold Send as on a mailbox and so can send signed mail from it"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox Delegation > Send as > Edit > Add members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    api:
      kind: "powershell"
      call: "Add-RecipientPermission -Identity <MailboxOrGroupIdentity> -Trustee <DelegateIdentity> -AccessRights SendAs"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Send as does not let the delegate read the mailbox."
  - governs: "Whether shared mailboxes can be opened in new Outlook for Windows (existing control)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Applies to users assigned the Outlook on the web mailbox policy. Blocks the mailbox in new Outlook entirely; not specific to S/MIME."
  - governs: "Which certification authorities Exchange Online trusts for S/MIME"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SmimeConfig -SMIMECertificateIssuingCA ([System.IO.File]::ReadAllBytes('<Path>\\<FileName>'))"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    note: "The operation fails if any certificate in the SST file is expired."
  - governs: "Whether outgoing messages are signed automatically"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SmimeConfig -OWAAlwaysSign $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    note: "Default $false. Not documented whether it applies to mail sent from shared or delegate mailboxes."
  - governs: "Whether outgoing messages are encrypted automatically"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SmimeConfig -OWAAlwaysEncrypt $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    note: "Default $false. Not documented whether it applies to mail sent from shared or delegate mailboxes."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-11-30"
    note: "New briefing: S/MIME in shared and delegate mailboxes in new Outlook for Windows, with the mailbox permission and S/MIME configuration controls that apply today."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 75 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 69
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "83ada63a37c3d699d54cc93e9b0b8e08"
---

## What's changing

New Outlook for Windows is planned to let people sign, encrypt, decrypt and reply to S/MIME-protected messages while working in shared mailboxes and in mailboxes delegated to them, not only in their own mailbox. S/MIME (Secure/Multipurpose Internet Mail Extensions) is the certificate-based standard for digitally signing and encrypting email.

Microsoft Learn does not describe this extension yet, so what follows about its behaviour is the roadmap's description. The roadmap item states that S/MIME support will extend to shared mailboxes and delegate mailboxes "associated with a user's primary account". The [release notes for Outlook for Windows (new)](https://learn.microsoft.com/officeupdates/release-notes-outlook-new) record S/MIME signing and encryption as supported from 28 February 2025, with the note that "All new and existing S/MIME configurations work without any explicit action from your administrator". At the time of writing (November 2026) those release notes, most recently dated 20 November 2026, carry no entry for S/MIME in shared or delegate mailboxes.

The roadmap item is **In development**, with a target of July CY2026 for General Availability on Desktop, in the Worldwide (Standard Multi-Tenant) and GCC clouds. That target month has passed while the status still reads In development, and the record has not been modified since it was created in June 2026. Microsoft has not stated whether the capability will be on by default when it arrives.

## Why it matters

For organisations that use S/MIME, this item decides whether people who work from a shared mailbox or as a delegate can move to new Outlook for Windows. The roadmap describes this as an extension of S/MIME support, so plan on those users keeping their current client for S/MIME work in those mailboxes until the release notes list the change. When it does ship, the set of people who can read encrypted mail in a shared mailbox becomes a question of who holds Full Access on that mailbox and which certificates their computers hold, because Microsoft's S/MIME guidance says the sender's client encrypts with the recipient's public certificate and that the certificate must be installed on the user's computer or device.

Microsoft has not stated what happens on arrival, and no source says existing S/MIME settings change. Plan on the basis that the capability could appear for delegates without an admin step, and review Full Access grants and certificate handling for shared mailboxes now.

## Risk assessment

**Data exposure**
- Decrypting S/MIME mail in a shared mailbox would put its content in front of every delegate who can open the mailbox and use the right certificate. Full Access, which "Allows the delegate to open the mailbox, and view, add and remove the contents of the mailbox", is the control that decides who can open it (Exchange admin center > Mailbox Delegation, or `Add-MailboxPermission`).
- Microsoft has not described which certificate new Outlook uses to decrypt mail addressed to a shared mailbox, or where its private key must sit.

**Security & identity**
- Signing from a shared mailbox puts a signature on mail that appears to come from that mailbox. Send as, which "Allows the delegate to send messages as if they came directly from the mailbox or group", decides who can send from it.
- Whether a shared mailbox needs its own published certificate for this feature is not yet documented.

**Autonomy & actions**
- No change: the roadmap describes actions a user takes (sign, encrypt, decrypt, reply); nothing runs on its own.

**Change & support**
- Users who were told to keep shared-mailbox S/MIME work in another client will need new guidance once the release notes list the change.
- The organisation-wide `OWAAlwaysSign` and `OWAAlwaysEncrypt` settings are documented for Outlook on the web and new Outlook, but Microsoft has not said whether they apply to messages sent from a shared or delegate mailbox.

## Cost and licensing

**Licence.** The [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) lists S/MIME as available (Yes) in every plan column of its feature table, from Microsoft 365 Business Basic to Exchange Online Kiosk. The same page says "User subscriptions are not required for conference rooms and shared mailboxes", which licensed users access through delegation. The [Outlook for Windows access page](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook) says that to use any version of Outlook with a work or school mailbox, users need the correct Microsoft 365 or Office 365 licence.

**Meter.** The service description publishes no meter or add-on for S/MIME; it is listed as a feature of the Exchange Online plans above.

**Indirect costs.** Certificates: Microsoft's S/MIME setup asks admins to issue certificates for each user and publish them to Microsoft 365, from a Windows certification authority or a third-party provider. If shared mailboxes need their own certificates for this feature, that is extra issuance work and, with a commercial provider, extra certificates. Admin time to test and to brief delegates.

**Not yet published.** A licence or price specific to S/MIME in shared and delegate mailboxes.

## Scope

- **Who:** users of new Outlook for Windows who work in shared mailboxes or as delegates on another person's mailbox, in organisations that have configured S/MIME in Exchange Online. Microsoft Learn now calls the client "Outlook for Windows (formerly known as the new Outlook for Windows)".
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them. The release notes state that Outlook for Windows (new) is currently not available in Azure Government.
- **Platform:** Desktop.
- **Prerequisites:** S/MIME set up in Exchange Online: certificates issued and published to Microsoft 365, the trusted certification authorities loaded with `Set-SmimeConfig -SMIMECertificateIssuingCA`, and the certificate installed on the user's computer.
- **Access to shared mailboxes:** Microsoft states that access to shared mailboxes and public folders in Outlook for Windows is controlled by Outlook on the web mailbox policy settings, not CAS mailbox settings.
- **Rollout:** In development, target July CY2026; no rollout window has been published.

## Governance guidance

### Before rollout
- List the shared mailboxes that receive S/MIME-encrypted mail and export who holds Full Access and Send as on each (Exchange admin center > Recipients > Mailboxes > mailbox > Mailbox Delegation).
- Remove Full Access from delegates who should not be able to read encrypted content once decryption works in new Outlook.
- Refresh the trusted certification authorities with `Set-SmimeConfig -SMIMECertificateIssuingCA`; the reference says the operation fails if any certificate in the SST file is expired.
- Decide whether S/MIME users in shared mailboxes stay off new Outlook until this ships, using `Set-OwaMailboxPolicy -OneWinNativeOutlookEnabled` on their Outlook on the web mailbox policy.
- Confirm with Microsoft or your certificate provider whether shared mailboxes need their own certificates for this feature before buying or issuing any.

### At rollout
- Watch the [Outlook for Windows (new) release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-new) and Message center for the entry that announces the change.
- Test sign, encrypt, decrypt and reply from a shared mailbox and from a delegated mailbox with a pilot group before telling users.
- Check whether `OWAAlwaysSign` and `OWAAlwaysEncrypt` apply to messages sent from the shared mailbox in that test.

### After rollout
- Lift any `OneWinNativeOutlookEnabled` restriction set for S/MIME users once testing passes.
- Review Full Access grants on S/MIME shared mailboxes on a schedule, since each grant is a potential reader of encrypted mail.
- Update help desk guidance that sends shared-mailbox S/MIME work to another client.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for S/MIME in shared and delegate mailboxes in new Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Set-SmimeConfig changes the organisation's S/MIME configuration but has no parameter for shared or delegate mailboxes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which delegates hold Full Access on a mailbox and so can open it</strong><br><small>User</small><br><small class="controls__note">Remove-MailboxPermission with the same syntax removes the grant. Covers user and shared mailboxes.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox Delegation › Read and manage (Full Access) › Edit › Add members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which delegates hold Send as on a mailbox and so can send signed mail from it</strong><br><small>User</small><br><small class="controls__note">Send as does not let the delegate read the mailbox.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox Delegation › Send as › Edit › Add members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RecipientPermission -Identity &lt;MailboxOrGroupIdentity&gt; -Trustee &lt;DelegateIdentity&gt; -AccessRights SendAs</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether shared mailboxes can be opened in new Outlook for Windows (existing control)</strong><br><small>User</small><br><small class="controls__note">Applies to users assigned the Outlook on the web mailbox policy. Blocks the mailbox in new Outlook entirely; not specific to S/MIME.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which certification authorities Exchange Online trusts for S/MIME</strong><br><small>Tenant</small><br><small class="controls__note">The operation fails if any certificate in the SST file is expired.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SmimeConfig -SMIMECertificateIssuingCA ([System.IO.File]::ReadAllBytes('&lt;Path&gt;\&lt;FileName&gt;'))</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether outgoing messages are signed automatically</strong><br><small>Tenant</small><br><small class="controls__note">Default $false. Not documented whether it applies to mail sent from shared or delegate mailboxes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SmimeConfig -OWAAlwaysSign $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether outgoing messages are encrypted automatically</strong><br><small>Tenant</small><br><small class="controls__note">Default $false. Not documented whether it applies to mail sent from shared or delegate mailboxes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SmimeConfig -OWAAlwaysEncrypt $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns S/MIME on or off for shared or delegate mailboxes specifically at the time of writing (November 2026). `Set-SmimeConfig` changes the organisation's S/MIME configuration for Outlook on the web and new Outlook for Windows and has no parameter naming shared or delegate mailboxes. The older `SMimeEnabled` parameter on `Set-OwaMailboxPolicy` is "functional only in Exchange Server 2010" and is not a control in Exchange Online.

The controls that decide exposure today are the mailbox permissions: Full Access decides who can open the mailbox and Send as decides who can send from it. Removing a mailbox's access through `OneWinNativeOutlookEnabled` keeps it out of new Outlook altogether; it is a blunt control, not a switch for S/MIME. Each Exchange cmdlet needs the permissions listed for it in Feature permissions in Exchange Online.

## Open questions

- Will S/MIME in shared and delegate mailboxes be on by default for every new Outlook user with Full Access, or will an admin or user setting be needed? Watch Message center and the release notes.
- Which certificate does new Outlook use to decrypt mail sent to a shared mailbox, and does the shared mailbox need its own certificate published to Microsoft 365?
- Do `OWAAlwaysSign` and `OWAAlwaysEncrypt` apply to messages sent from shared and delegate mailboxes?
- What is the new target date, given that July CY2026 has passed with the item still In development?

<!-- rationale
risk: Medium. Delegates would be able to decrypt S/MIME mail held in shared mailboxes, and who can open each mailbox is decided by existing Full Access grants that need reviewing; Microsoft documents no switch for this feature.
cost: Low. S/MIME is listed for every plan in the Exchange Online service description and shared mailboxes need no user subscription; the known cost is admin time and certificates for shared mailboxes.
impact: Medium. Noticed by people who work from shared or delegated mailboxes in organisations that use S/MIME, such as help desks and executive assistants.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; Risk assessment: Data exposure; Governance guidance: After rollout / applicability: For the planned extension, Full Access and possession of the right local certificate determine every delegate's ability to decrypt shared-mailbox mail. | Found: Searched: new Outlook S/MIME shared mailbox delegate certificate private key default enable tenant switch license price. Read configure-smime-exo, smime-exo, mailbox-permission guidance and roadmap; none specifies this extension's decryption authorisation or certificate/key selection. | Fix: Replace the decryption-mechanism statement in Why it matters with: 'Review Full Access grants and confirm which certificates and private keys the extension requires before relying on shared-mailbox decryption.' In Data exposure replace the first sentence with: 'The roadmap plans shared-mailbox decryption; confirm which delegates can decrypt during the pilot.' Change 'since each grant is a potential reader of encrypted mail' to 'as part of access governance'. Retain the separately documented general Full Access definition.
- [contradicted, blocker] Risk assessment: Data exposure / admin-path: The Full Access control is reached by Exchange admin center > Mailbox Delegation. | Found: In the EAC, click Recipients ... Mailboxes ... select the mailbox ... Click Mailbox Delegation ... Read and manage (Full Access) ... click Edit ... Add members. | Fix: Replace the parenthetical UI path with 'Exchange admin center > Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access) > Edit > Add members', matching controls[1].ui. | Source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients
- [unsupported, blocker] Risk assessment: Security & identity; controls[2].governs / applicability: Send as decides which delegates can send signed mail from a shared mailbox in this extension. | Found: Searched: new Outlook S/MIME shared mailbox delegate certificate private key default enable tenant switch license price. Read roadmap, permissions and S/MIME guidance; no signing authorisation requirements for this extension. | Fix: Change controls[2].governs to 'Which delegates hold Send as on a mailbox and so can send messages from it'. Replace the first Security & identity bullet with: 'Send as allows a delegate to send messages as if they came directly from the mailbox or group. Confirm the signing permissions and certificate requirements for shared-mailbox messages during the pilot.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing in this extension runs on its own. | Found: Searched: Outlook S/MIME shared delegate mailboxes signing encryption configuration licensing default OWAAlwaysSign OWAAlwaysEncrypt. Roadmap lists user capabilities; configuration documents automatic signing/encryption generally, but no complete execution model for this extension. | Fix: Replace the bullet with: 'The roadmap describes users signing, encrypting, decrypting and replying to messages; it does not describe autonomous actions.'
- [contradicted, blocker] rationale: cost; Cost and licensing: Indirect costs / consistency: Certificates for shared mailboxes are a known cost of this extension. | Found: rationale: 'the known cost is admin time and certificates for shared mailboxes'; body: 'If shared mailboxes need their own certificates for this feature'; Security & identity: 'Whether a shared mailbox needs its own published certificate for this feature is not yet documented.' | Fix: Replace the last clause of the cost rationale with: 'the known indirect cost is admin time, while any extra shared-mailbox certificate requirement remains unpublished.' Keep cost low.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / date: The release notes record S/MIME encryption support on 28 February 2025. | Found: February 28, 2025 ... S/MIME (Secure/Multipurpose Internet Mail extensions) signing and encryption is now supported. | Fix: After the release-note statement, add: 'The Security and compliance in new Outlook page still describes S/MIME encryption as coming soon.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/security/security-compliance#encrypt-messages. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The service description says user subscriptions are not required for shared mailboxes. | Found: User subscriptions are not required for conference rooms and shared mailboxes. | Fix: Qualify the shared-mailbox licensing sentence with: 'Separate licences can nevertheless be required for larger shared mailboxes, archiving, litigation hold or advanced features.' Cite https://learn.microsoft.com/microsoft-365/admin/email/about-shared-mailboxes?view=o365-worldwide#before-creating-a-shared-mailbox. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
- [supported, minor] Governance controls / applicability: SMimeEnabled on Set-OwaMailboxPolicy is functional only in Exchange Server 2010, not Exchange Online. | Found: -SMimeEnabled ... Applicable: Exchange Server 2010, Exchange Server 2013, Exchange Server 2016, Exchange Server 2019, Exchange Server SE ... This parameter is functional only in Exchange Server 2010. | Fix: Add after this sentence: 'The policy-mapping page nevertheless recommends Set-OwaMailboxPolicy with SMimeEnabled for new Outlook; that conflicts with the cmdlet reference.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/manage/map-classic-outlook-policies-to-new-outlook. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps
- [contradicted, minor] front matter: action / consistency: The prepare action rating is appropriate for the planned optional S/MIME capability. | Found: action: prepare; defaultState: unknown; 'no source says existing S/MIME settings change'. The standard assigns review to a new capability with unknown default when no source says existing behaviour changes. | Fix: Set action to 'review': this is a new capability, not a documented replacement or automatic change to existing behaviour, and no administrator deadline was supplied.
-->
