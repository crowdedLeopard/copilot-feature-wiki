---
kind: "concept"
title: "Tenant Allow/Block List: how administrators override Microsoft's filtering verdicts"
slug: "tenant-allow-block-list"
summary: "The Tenant Allow/Block List in the Microsoft Defender portal lets administrators override filtering verdicts for senders, files, URLs, spoofed senders, IP addresses and Teams domains. Administrators use it to decide what is always blocked and what is let through."
created: "2026-12-06"
updated: "2026-12-06"
version: 2
tags: ["tenant-allow-block-list","defender-for-office-365","exchange","teams","external-access","quarantine","threat-detection","powershell"]
covers: []
sources:
  - title: "Manage allows and blocks in the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about"
    kind: "learn"
  - title: "Allow or block email using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    kind: "learn"
  - title: "Allow or block files using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure"
    kind: "learn"
  - title: "Allow or block URLs using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-urls-configure"
    kind: "learn"
  - title: "Allow or block IPv6 addresses using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-ip-addresses-configure"
    kind: "learn"
  - title: "Block domains and addresses in Microsoft Teams using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Set-CsTenantFederationConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    kind: "docs"
related: ["microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge","microsoft-defender-for-office-365-overview-dashboard","external-access","user-reported-messages"]
controls:
  - governs: "Which domains and email addresses are blocked for inbound and outbound mail across the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Domains & addresses > Add > Block"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    api:
      kind: "powershell"
      call: "New-TenantAllowBlockListItems -ListType Sender -Block -Entries <DomainOrEmailAddress> -ExpirationDate <Date>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    note: "Exchange Online PowerShell. Default expiry 30 days; up to 90 days or Never expire."
  - governs: "Which domains and email addresses bypass spam, bulk and phishing verdicts"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Domains & addresses > Add > Allow"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    api:
      kind: "powershell"
      call: "New-TenantAllowBlockListItems -ListType Sender -Allow -Entries <DomainOrEmailAddress>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    note: "Not for malware or high confidence phishing verdicts; those allows come from Submissions."
  - governs: "When an existing domain or address entry expires"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Domains & addresses > entry > Edit"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    api:
      kind: "powershell"
      call: "Set-TenantAllowBlockListItems -ListType Sender -Ids <Identity value> -ExpirationDate <Date>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    note: "In Edit domains & addresses, use Remove block entry after for a block entry or Remove allow entry after for an allow entry."
  - governs: "Removal of domain and address entries, including those added from submissions"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Domains & addresses > entry > Delete"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    api:
      kind: "powershell"
      call: "Remove-TenantAllowBlockListItems -ListType Sender -Ids <Identity value>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
  - governs: "Removal of file hash allow and block entries"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Files > entry > Delete"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure"
    api:
      kind: "powershell"
      call: "Remove-TenantAllowBlockListItems -ListType FileHash -Ids <Identity value>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure"
  - governs: "Which spoofed sender and sending infrastructure pairs are allowed or blocked"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Spoofed senders > Add > Add new domain pairs > Action"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    api:
      kind: "powershell"
      call: "New-TenantAllowBlockListSpoofItems -Identity Default -Action Block -SpoofedUser <Domain | EmailAddress> -SendingInfrastructure <Domain | IPAddress/24> -SpoofType <External | Internal>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    note: "Action is Allow or Block; in PowerShell use -Action Allow for an allow entry. Spoofed sender entries never expire."
  - governs: "Whether the security team can manage Teams blocked domains and users from the Defender portal"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External Access > Allow my security team to manage blocked domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -SecurityTeamAllowBlockListDelegation Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "Default value is Disabled. Marked public preview on the Teams page."
  - governs: "Which external domains are blocked in Teams from the Defender portal"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockedDomains <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "Same list as the Teams blocked domain list. Roles: Teams Administrator, Security Administrator or Security Operator. The UI also accepts individual addresses; this PowerShell call configures domains only."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-06"
    note: "New concept page explaining the Tenant Allow/Block List: entry types, expiry, plan-based limits, roles and the Teams delegation setting."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 129 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: Teams PowerShell row narrowed to domains; Submissions allow behaviour and unified RBAC workload conditions qualified; IPv6 expiry clarified; checklist limited to controls in the table."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 153 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 149 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-21"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 149
  confirmed: 148
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "b3008ca01f3fafa65fabccf86d426db5"
---

## What it is

The Tenant Allow/Block List is a tenant-wide list in the Microsoft Defender portal where administrators manually override Microsoft's filtering verdict, when a good message is marked as bad or a bad one is let through. It is used during mail flow for email, and at time of click for email, Teams and Office apps.

It lives at **Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists**, with one tab per entry type:

| Entry type | Block entries | Allow entries |
| --- | --- | --- |
| Domains & addresses | Created directly or from Submissions | Created directly for bulk, spam, high confidence spam and phishing; otherwise from Submissions |
| Files (SHA256 hash) | Created directly or from Submissions | From Submissions only |
| URLs | Created directly or from Submissions | As domains & addresses |
| Spoofed senders | Created directly | Created directly or from Submissions |
| IP addresses (IPv6) | Created directly | Created directly |
| Teams senders | Created directly | Microsoft documents block entries only |

**Submissions** (admin submission) is the page where an administrator reports a message, file or URL to Microsoft; after confirming a blocked item as clean, select **Allow this message**, **Allow this file** or **Allow this URL** as appropriate to create the relevant allow entry; messages not blocked by filtering create no allow entry, and impersonation submissions update the anti-phishing policy instead. Block entries take precedence over allow entries. Domain and address entries apply to the From address (the `5322.From` address), not the envelope MAIL FROM address.

Teams sender entries are the same blocked-domain list the Teams admin centre shows under external access; see [Teams external access](/concepts/external-access/).

## Why it matters

A block entry for a domain, address or URL makes matching mail *high confidence phishing* and sends it to quarantine, even from a legitimate sender; a file block entry quarantines the message as malware; an IPv6 block entry rejects mail at the service edge. One wrong entry therefore quarantines or rejects real mail across the organisation within about five minutes.

An allow entry is the opposite risk: when a message passes the other checks, every filter associated with the allowed entity is skipped. Microsoft limits direct allow entries for that reason, so the list is also where the security team can see how much filtering the organisation has switched off.

## Cost and licensing

Microsoft documents the list as available in all organisations with cloud mailboxes; it does not require Defender for Office 365. The plan sets the entry limits for domains and addresses, files and URLs (each counted separately):

| Organisation | Allow entries | Block entries |
| --- | --- | --- |
| Without Defender for Office 365 | 500 | 500 |
| Defender for Office 365 Plan 1 | 1000 | 1000 |
| Defender for Office 365 Plan 2 | 5000 | 10000 |

Spoofed senders share 1024 entries. Teams allows 4,000 domain and 200 user block entries. For Teams entries, the Defender page says organisations with Teams and cloud mailboxes can use them, while the Teams external access page lists Defender for Office 365 Plan 1 or Plan 2 as a prerequisite for the delegation setting. The Tenant Allow/Block List pages publish no separate price or meter for the list.

## Risks and limits

- **Blocks work both ways.** A domain or address block entry also stops users sending to it: the whole message bounces with NDR `550 5.7.703` for every recipient, even if only one is blocked.
- **Blocks mean high confidence phishing, not spam.** To treat a sender as spam, Microsoft points to the blocked senders and domains lists in anti-spam policies instead.
- **Malware and high confidence phishing cannot be allowed directly.** Those verdicts, and all file allows, go through Submissions; an analyst who expects a direct allow will not find one.
- **Expiry differs by type.** Domain, address, file and URL blocks expire after 30 days by default (up to 90 days or never); allows created from submissions last 45 days after the entity is found clean, or up to 30 days after creation. Spoofed sender and Teams entries never expire, so stale entries stay until someone removes them. The overview also says IP blocks never expire, but the IPv6 configuration page documents Never expire as the default and offers date-based expiry for both allows and blocks.
- **Microsoft removes allow entries it judges unnecessary**, and raises the **Removed an entry in Tenant Allow/Block List** alert.
- **Teams blocks are slower and broader.** An entry should be active within 24 hours, blocks new meetings, chats, channels and calls, and deletes existing communication. People from blocked domains can still join meetings anonymously if anonymous access is allowed.
- **Attack simulation needs a different control.** Microsoft says not to use URL allow entries for non-Microsoft phishing simulations; use the advanced delivery policy.
- **Impersonation is handled elsewhere.** When impersonation protection blocked a message, submitting it as clean adds the sender to the anti-phishing policy's trusted senders, not to this list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which domains and email addresses are blocked for inbound and outbound mail across the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Exchange Online PowerShell. Default expiry 30 days; up to 90 days or Never expire.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Domains &amp; addresses › Add › Block <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-TenantAllowBlockListItems -ListType Sender -Block -Entries &lt;DomainOrEmailAddress&gt; -ExpirationDate &lt;Date&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which domains and email addresses bypass spam, bulk and phishing verdicts</strong><br><small>Tenant</small><br><small class="controls__note">Not for malware or high confidence phishing verdicts; those allows come from Submissions.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Domains &amp; addresses › Add › Allow <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-TenantAllowBlockListItems -ListType Sender -Allow -Entries &lt;DomainOrEmailAddress&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>When an existing domain or address entry expires</strong><br><small>Tenant</small><br><small class="controls__note">In Edit domains &amp; addresses, use Remove block entry after for a block entry or Remove allow entry after for an allow entry.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Domains &amp; addresses › entry › Edit <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-TenantAllowBlockListItems -ListType Sender -Ids &lt;Identity value&gt; -ExpirationDate &lt;Date&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of domain and address entries, including those added from submissions</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Domains &amp; addresses › entry › Delete <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-TenantAllowBlockListItems -ListType Sender -Ids &lt;Identity value&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of file hash allow and block entries</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Files › entry › Delete <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-TenantAllowBlockListItems -ListType FileHash -Ids &lt;Identity value&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which spoofed sender and sending infrastructure pairs are allowed or blocked</strong><br><small>Tenant</small><br><small class="controls__note">Action is Allow or Block; in PowerShell use -Action Allow for an allow entry. Spoofed sender entries never expire.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Spoofed senders › Add › Add new domain pairs › Action <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-TenantAllowBlockListSpoofItems -Identity Default -Action Block -SpoofedUser &lt;Domain | EmailAddress&gt; -SendingInfrastructure &lt;Domain | IPAddress/24&gt; -SpoofType &lt;External | Internal&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the security team can manage Teams blocked domains and users from the Defender portal</strong><br><small>Tenant</small><br><small class="controls__note">Default value is Disabled. Marked public preview on the Teams page.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External Access › Allow my security team to manage blocked domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -SecurityTeamAllowBlockListDelegation Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains are blocked in Teams from the Defender portal</strong><br><small>Tenant</small><br><small class="controls__note">Same list as the Teams blocked domain list. Roles: Teams Administrator, Security Administrator or Security Operator. The UI also accepts individual addresses; this PowerShell call configures domains only.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Teams senders › Block <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Adding and removing email, file and URL entries needs the Exchange Online **Organization Management** or **Security Administrator** role group, **Security Operator** (Tenant AllowBlockList Manager, which works only when assigned directly in the Exchange admin center), or the Microsoft Entra **Security Administrator** role. Global Reader, Security Reader, View-Only Configuration and View-Only Organization Management give read-only access. Under Defender XDR unified role-based access control, the permission is **Authorization and settings/Security settings/Detection tuning (manage)**; it affects the Defender portal only, not PowerShell. For domains and addresses, both Email & collaboration > Defender for Office 365 and Email & collaboration > Exchange Online permissions must be Active; the files and URLs pages require Defender for Office 365 permissions to be Active. Teams entries need Teams Administrator, Security Administrator or Security Operator to change, and Global Reader or Security Reader to view.

**Interaction.** The Teams senders tab works only when a Teams administrator has turned on the delegation setting, external access is set to allow all or block only specific domains, and blocking specific users is on. Microsoft marks the delegation setting as public preview on the Teams page. The Defender configuration page calls the tab Teams senders; the Teams external access page calls it Teams domains.

**Watching.** The **Domains & addresses** and **Files** tabs show **Modified by**, **Last used date** and **Remove on** columns; entries created by a submission link back to it with **View submission**.

## What to check

- Review the **Domains & addresses** and **Files** tabs for allow entries, and remove any you cannot justify.
- Use the **Never expire** filter on the **Domains & addresses** and **Files** tabs, and set an expiry for or remove entries no longer needed.
- Check quarantined high confidence phishing from legitimate senders against block entries for their domains on the **Domains & addresses** tab.
- Decide whether to turn on **Allow my security team to manage blocked domains** in the Teams admin center before the security team uses the Teams senders tab.

## Open questions

- When the Teams delegation setting leaves public preview, will Defender for Office 365 Plan 1 or Plan 2 remain a prerequisite, given that the Defender page does not list it?
- How does Microsoft decide an allow entry is no longer needed before removing it?

<!-- verifier-findings (2026-12-21, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Defender sender-expiry path ends Tenant Allow/Block Lists > Domains & addresses > entry > Edit. | Found: In the **Edit domains & addresses** flyout that opens, the following settings are available: - **Block entries**: - **Remove block entry after** | Fix: Extend controls[2].ui.path and the rendered path to 'Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Domains & addresses > entry > Edit > Edit domains & addresses > Remove block entry after'. Retain the note naming 'Remove allow entry after' for allow entries. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure
- [supported, minor] Risks and limits: Expiry, submission-created allows / behaviour: Submission-created domain, address, file and URL allows last 45 days after the filtering system determines the entity is clean. | Found: are kept for 45 days after the filtering system determines that the entity is clean, and then the allow entry is removed. | Fix: Retain the overview's description but append: 'The sender and URL configuration pages instead label the default "45 days after last used date"; the file editing options use that label too.' These descriptions are at the already-cited tenant-allow-block-list-email-spoof-configure, tenant-allow-block-list-urls-configure and tenant-allow-block-list-files-configure Microsoft Learn URLs. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about
- [supported, minor] Risks and limits: Teams blocks are slower and broader / behaviour: Teams entries block new meetings, chats, channels and calls. | Found: After you add the block entry for the domain or sender address in Teams, all new Teams communication from that organization is blocked. Block communication includes new Teams meetings, chats, channels, and calls. | Fix: Append to this bullet: 'For domain blocking, the Teams external access page also says a custom external access policy's domain settings take precedence over organization settings.' The already-cited https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat states this under 'Configure granular domains in external access policies'. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [contradicted, minor] What to check: set an expiry for Files; Governance controls table / consistency: The checklist's instruction to set file-entry expiry is represented in the controls table. | Found: Checklist: 'Domains & addresses and Files tabs, and set an expiry for or remove entries no longer needed.' Table: 'When an existing domain or address entry expires'; 'Removal of file hash allow and block entries'. | Fix: Replace the second What to check bullet with 'Use the **Never expire** filter on the **Domains & addresses** and **Files** tabs, and remove entries no longer needed.' Do not add a control row.
-->
