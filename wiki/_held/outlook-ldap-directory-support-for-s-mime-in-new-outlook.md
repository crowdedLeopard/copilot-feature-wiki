---
title: "Outlook: LDAP directories as a certificate source for S/MIME encryption in new Outlook for Windows"
slug: "outlook-ldap-directory-support-for-s-mime-in-new-outlook"
roadmapId: 518287
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can add an LDAP directory and fetch recipients' certificates from it when sending S/MIME encrypted mail. It matters only where S/MIME is in use; review which directories users may add."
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
  notes: "Covered by the licence new Outlook for Windows already needs: a plan that includes the desktop versions of the Microsoft 365 apps (Understand licensing in new Outlook for Windows). Nothing specific to LDAP certificate lookup is published."
audiences: ["m365-admin","security"]
tags: ["new-outlook","outlook","smime","encryption","exchange","gcc"]
sources:
  - title: "Outlook: LDAP directory support for S/MIME in New Outlook"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518287"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Set-SmimeConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    kind: "learn"
  - title: "Add-LdapDirectory"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-ldapdirectory?view=exchange-ps"
    kind: "learn"
  - title: "Get-LdapDirectory"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-ldapdirectory?view=exchange-ps"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Configure S/MIME in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/smime-exo/configure-smime-exo"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
videos: []
related: ["outlook-s-mime-support-for-shared-mailboxes-and-delegate-mailboxes-in-new-outlook-for-wind"]
controls:
  - governs: "Whether signed or encrypted messages are blocked when the certificate revocation list cannot be reached"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SmimeConfig -OWACheckCRLOnSend $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps"
    note: "Organisation-wide S/MIME setting for Outlook on the web and new Outlook for Windows; default $false. Not documented as applying to LDAP-fetched certificates."
  - governs: "Which LDAP directory configurations are stored for the organisation in Exchange Online"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Add-LdapDirectory -Organization <organization> -Id <id> -Host <host> -Port 636 -UseSsl"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-ldapdirectory?view=exchange-ps"
    note: "Exchange Online only. The reference does not say whether new Outlook uses these configurations for S/MIME lookup."
  - governs: "Whether users may add their own LDAP directories in new Outlook for Windows"
    scope: "user"
    ui: null
    api: null
    note: "No admin setting documented at the time of writing (December 2026); Set-OwaMailboxPolicy and Set-SmimeConfig list no LDAP parameter."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: LDAP directories as a certificate source for S/MIME encryption in new Outlook for Windows, with the organisation's S/MIME and LDAP directory cmdlets."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 42
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "28183017aa2f59d9ec70c007c7dbe818"
---

## What's changing

New Outlook for Windows can now use an LDAP (Lightweight Directory Access Protocol) directory as a source of recipients' certificates when a user sends an S/MIME encrypted message. S/MIME encryption needs the recipient's public certificate; this change lets Outlook find that certificate in a directory the user has configured, not only in the organisation's own address list.

The roadmap item states that users add an LDAP directory in new Outlook and use it to fetch recipients' certificates from the configured directory when sending S/MIME encrypted messages. The release notes for Outlook for Windows (new) describe it in the same terms: "You can now add Lightweight Directory Access Protocol (LDAP) directories to search contacts and select certificates for encrypted email." Microsoft Learn does not yet describe how the lookup works (which component connects to the directory, which authentication it supports, or the order in which sources are searched), so what follows about behaviour is the roadmap's and the release notes' description.

The roadmap record lists the item as **Launched**, General Availability, with a target of May CY2026, on Desktop, for Worldwide (Standard Multi-Tenant) and GCC. The release notes for new Outlook for Windows, both the current and the Targeted Release pages, list the capability under **October 30, 2026**, later than the roadmap's target month.

## Why it matters

For organisations that exchange encrypted mail with partners whose certificates are published in an LDAP directory, this gives S/MIME users in new Outlook a way to find those certificates from within Outlook.

If nobody acts, the roadmap and release notes describe nothing happening until a user adds a directory. The question for administrators is which directories users will point Outlook at. A directory chosen by a user decides which certificate a message is encrypted to, so the organisation's revocation checking settings for new Outlook are worth confirming before users rely on it.

## Risk assessment

**Data exposure**
- A lookup sends the recipient's address or name to whichever LDAP directory the user has added. Microsoft has not documented whether new Outlook on the device or the Microsoft 365 service makes that connection, so confirm this before allowing directories outside the organisation.

**Security & identity**
- A certificate taken from a directory the user chose decides who can read the encrypted message. The organisation's S/MIME settings for Outlook on the web and new Outlook for Windows are set with `Set-SmimeConfig`; with `-OWACheckCRLOnSend $true`, the reference says Outlook on the web blocks signed or encrypted sends when the certificate revocation list (CRL) cannot be reached (the default is `$false`). Microsoft has not said whether that check applies to certificates fetched from an LDAP directory.
- Microsoft Learn documents no setting that limits which LDAP directories users may add at the time of writing (December 2026).

**Autonomy & actions**
- No change: the feature looks up certificates when a user sends an encrypted message and acts on nothing by itself.

**Change & support**
- Expect helpdesk questions on how to add a directory, which host and port to use, and why a certificate is not found. Exchange Online also has organisation-level LDAP directory configurations (`Add-LdapDirectory`), and Microsoft has not said whether new Outlook uses them, which may confuse support staff.

## Cost and licensing

**Licence.** Understand licensing in new Outlook for Windows says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. Users with Microsoft 365 frontline licences are required to use the web and mobile versions of Outlook, per the same page. LDAP certificate lookup is part of new Outlook, so it comes with that licence.

**Meter.** Microsoft publishes no separate price or meter for LDAP certificate lookup in new Outlook at the time of writing (December 2026).

**Indirect costs.** S/MIME itself needs a certificate infrastructure: Configure S/MIME in Exchange Online says you need to set up certificates for each user and publish their public X.509 certificates to Microsoft 365 before anyone can send S/MIME-protected messages. Plan admin time to decide which partner directories are acceptable and to tell S/MIME users how to add them.

## Scope

- **Who:** users of new Outlook for Windows who send S/MIME encrypted mail and add an LDAP directory. The roadmap lists Desktop as the platform.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Licences:** a plan that includes the desktop Microsoft 365 apps, as for new Outlook generally.
- **Prerequisites:** S/MIME configured for the organisation in Exchange Online, with users holding S/MIME certificates.
- **Rollout:** the roadmap status is Launched (target May CY2026); the release notes list it on October 30, 2026.
- **Not covered:** classic Outlook for Windows and Outlook mobile, which this roadmap item does not mention.

## Governance guidance

### Before rollout
- Decide which external LDAP directories S/MIME users may add, and publish the host names and ports to them.
- Decide whether to set `Set-SmimeConfig -OWACheckCRLOnSend $true` in Exchange Online PowerShell, so signed or encrypted sends are blocked when revocation lists cannot be reached.
- Run `Get-LdapDirectory -Organization <tenant>` in Exchange Online PowerShell to see whether any organisation-level LDAP directory configurations already exist.

### At rollout
- Tell S/MIME users in new Outlook that they can add an LDAP directory to find recipients' certificates, and which directories are approved.
- Confirm with a test mailbox which component connects to the LDAP directory before changing firewall rules for it.

### After rollout
- Watch helpdesk tickets for certificates not found or encryption failures to partners, and record which directories users have added.
- Follow the new Outlook release notes and Message center for documentation of the LDAP settings and any admin control over them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether signed or encrypted messages are blocked when the certificate revocation list cannot be reached</strong><br><small>Tenant</small><br><small class="controls__note">Organisation-wide S/MIME setting for Outlook on the web and new Outlook for Windows; default $false. Not documented as applying to LDAP-fetched certificates.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SmimeConfig -OWACheckCRLOnSend $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-smimeconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which LDAP directory configurations are stored for the organisation in Exchange Online</strong><br><small>Tenant</small><br><small class="controls__note">Exchange Online only. The reference does not say whether new Outlook uses these configurations for S/MIME lookup.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-LdapDirectory -Organization &lt;organization&gt; -Id &lt;id&gt; -Host &lt;host&gt; -Port 636 -UseSsl</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-ldapdirectory?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users may add their own LDAP directories in new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">No admin setting documented at the time of writing (December 2026); Set-OwaMailboxPolicy and Set-SmimeConfig list no LDAP parameter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The `Set-SmimeConfig` reference describes the cmdlet as modifying the S/MIME configuration for Outlook on the web and new Outlook for Windows; the `OWACheckCRLOnSend` parameter text itself refers only to Outlook on the web. Exchange Online PowerShell permissions are needed; the cmdlet pages point to Find the permissions required to run any Exchange cmdlet rather than naming a role.
- `Add-LdapDirectory`, `Get-LdapDirectory`, `Set-LdapDirectory` and `Remove-LdapDirectory` manage LDAP directory configurations stored for the organisation in Exchange Online. Their reference pages do not say which Outlook clients read these configurations, so do not treat them as a confirmed control over the directories users add in new Outlook.
- `Set-OwaMailboxPolicy -SMimeEnabled` is not a usable switch here: the reference says the parameter is functional only in Exchange Server 2010.

## Open questions

- Does new Outlook for Windows use the organisation-level LDAP directory configurations created with `Add-LdapDirectory`, or only directories each user adds? Watch the Exchange cmdlet reference and the new Outlook admin documentation.
- Is the LDAP connection made from the user's device or from the Microsoft 365 service, and which ports and authentication methods are supported?
- Do the revocation checks set with `Set-SmimeConfig` apply to certificates fetched from an LDAP directory in new Outlook?
- Will Microsoft add an admin setting to limit or turn off user-added LDAP directories in new Outlook? Watch Message center.
- When does the capability reach GCC, given the release notes date it October 30, 2026 for the commercial channels? Watch the Government Cloud release notes for new Outlook.

<!-- rationale
risk: Low. The change adds a place to look up recipients' public certificates for S/MIME encryption, and a user has to add a directory before it does anything; tenants that do not use S/MIME are not affected.
cost: Low. New Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps; no separate licence or meter for LDAP lookup is published. The cost is admin time on S/MIME and directory planning.
impact: Low. Only people who send S/MIME encrypted mail from new Outlook for Windows and choose to add an LDAP directory will notice.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: A lookup sends the recipient's address or name to the LDAP directory the user added. | Found: Searched: new Outlook for Windows LDAP recipient query; new Outlook LDAP authentication address name directory certificates. Read release notes and LDAP cmdlet references; results about Exchange transport and mobile Outlook do not establish the Windows lookup payload. | Fix: Replace the first sentence with 'Confirm what recipient information the LDAP lookup sends to an external directory before approving it.' Neither the roadmap nor the new Outlook release notes specify the transmitted fields.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts on nothing by itself. | Found: Searched: new Outlook for Windows LDAP automatic; new Outlook LDAP search order. Read roadmap and Windows release notes. They describe lookup when sending encrypted messages but do not state that there is no background or other automatic activity. | Fix: Replace the bullet with 'The roadmap describes fetching recipients' certificates from a configured directory when a user sends an S/MIME encrypted message.' Remove the broader assurance that it acts on nothing by itself.
- [contradicted, blocker] Cost and licensing: Licence; Scope: Licences; front matter: licensing.notes; rationale: cost / licensing: Using new Outlook with a Microsoft 365 organisational address requires a plan including desktop Microsoft 365 apps, without a qualification for secondary accounts. | Found: Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: Qualify the requirement wherever stated: 'For single-account use with a Microsoft 365 organisational address, new Outlook requires a plan including desktop Microsoft 365 apps. Once an account with a qualifying licence is added, secondary accounts can use licences without desktop apps, such as Business Basic or E1.' Retain the separate frontline restriction. Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Security & identity / behaviour: The encryption certificate used for the message determines which corresponding private key can decrypt it. | Found: When sending an encrypted email to another user, the public key of that user's encryption certificate is obtained, and encrypts the email you send. The recipient decrypts the email using the private key on their device. | Fix: Add 'S/MIME overview to sign and encrypt email in Intune' at https://learn.microsoft.com/intune/device-security/certificates/s-mime to sources for the encryption/decryption premise. | Source: https://learn.microsoft.com/intune/device-security/certificates/s-mime
- [supported, minor] Governance controls / command: Set-LdapDirectory modifies LDAP directory configurations stored for the organisation in Exchange Online. | Found: This cmdlet is available only in the cloud-based service. ... Use the Set-LdapDirectory cmdlet to modify LDAP directory configurations. | Fix: Add the Set-LdapDirectory reference https://learn.microsoft.com/powershell/module/exchangepowershell/set-ldapdirectory?view=exchange-ps to sources. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-ldapdirectory?view=exchange-ps
- [supported, minor] Governance controls / command: Remove-LdapDirectory removes LDAP directory configurations stored for the organisation in Exchange Online. | Found: This cmdlet is available only in the cloud-based service. ... Use the Remove-LdapDirectory cmdlet to remove LDAP directory configurations. | Fix: Add the Remove-LdapDirectory reference https://learn.microsoft.com/powershell/module/exchangepowershell/remove-ldapdirectory?view=exchange-ps to sources. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/remove-ldapdirectory?view=exchange-ps
- [supported, minor] Governance controls / command: The Set-OwaMailboxPolicy reference says SMimeEnabled is functional only in Exchange Server 2010, so it is not a usable Exchange Online switch here. | Found: ### -SMimeEnabled Applicable: Exchange Server 2010, Exchange Server 2013, Exchange Server 2016, Exchange Server 2019, Exchange Server SE This parameter is functional only in Exchange Server 2010. | Fix: Add to that bullet: 'Microsoft's Map classic Outlook policies to new Outlook page nevertheless recommends Set-OwaMailboxPolicy with SMimeEnabled for new Outlook, which conflicts with the cmdlet reference.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/manage/map-classic-outlook-policies-to-new-outlook. Keep the reference's limitation and do not present the parameter as a verified Exchange Online switch. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps
-->
