---
kind: "concept"
title: "Tenant Allow/Block List: how administrators override Microsoft's filtering verdicts"
slug: "tenant-allow-block-list"
summary: "The Tenant Allow/Block List in the Microsoft Defender portal lets administrators override filtering verdicts for senders, files, URLs, spoofed senders, IP addresses and Teams domains. Administrators use it to decide what is always blocked and what is let through."
created: "2026-12-06"
updated: "2026-12-06"
version: 1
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
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Spoofed senders > Add"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    api:
      kind: "powershell"
      call: "New-TenantAllowBlockListSpoofItems -Identity Default -Action Block -SpoofedUser <Domain | EmailAddress> -SendingInfrastructure <Domain | IPAddress/24> -SpoofType <External | Internal>"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure"
    note: "Use -Action Allow for an allow entry. Spoofed sender entries never expire."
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
  - governs: "Which external domains and addresses are blocked in Teams from the Defender portal"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block"
      docs: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockedDomains <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "The Teams blocked domain list is the same list the Teams senders tab writes to. Roles: Teams Administrator, Security Administrator or Security Operator."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-06"
    note: "New concept page explaining the Tenant Allow/Block List: entry types, expiry, plan-based limits, roles and the Teams delegation setting."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 129 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 129
  confirmed: 125
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "5490460638e01dc7ad7c2b443af46e25"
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

**Submissions** (admin submission) is the page where an administrator reports a message, file or URL to Microsoft; confirming an item as clean there creates the allow entry. Block entries take precedence over allow entries. Domain and address entries apply to the From address (the `5322.From` address), not the envelope MAIL FROM address.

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
- **Expiry differs by type.** Domain, address, file and URL blocks expire after 30 days by default (up to 90 days or never); allows created from submissions last 45 days after the entity is found clean, or up to 30 days after creation. Spoofed sender, IP address and Teams entries never expire, so stale entries stay until someone removes them.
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
<tr><td data-label="Control"><strong>When an existing domain or address entry expires</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Domains &amp; addresses › entry › Edit <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-TenantAllowBlockListItems -ListType Sender -Ids &lt;Identity value&gt; -ExpirationDate &lt;Date&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of domain and address entries, including those added from submissions</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Domains &amp; addresses › entry › Delete <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-TenantAllowBlockListItems -ListType Sender -Ids &lt;Identity value&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of file hash allow and block entries</strong><br><small>Tenant</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Files › entry › Delete <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-TenantAllowBlockListItems -ListType FileHash -Ids &lt;Identity value&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-files-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which spoofed sender and sending infrastructure pairs are allowed or blocked</strong><br><small>Tenant</small><br><small class="controls__note">Use -Action Allow for an allow entry. Spoofed sender entries never expire.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Spoofed senders › Add <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-TenantAllowBlockListSpoofItems -Identity Default -Action Block -SpoofedUser &lt;Domain | EmailAddress&gt; -SendingInfrastructure &lt;Domain | IPAddress/24&gt; -SpoofType &lt;External | Internal&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the security team can manage Teams blocked domains and users from the Defender portal</strong><br><small>Tenant</small><br><small class="controls__note">Default value is Disabled. Marked public preview on the Teams page.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External Access › Allow my security team to manage blocked domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -SecurityTeamAllowBlockListDelegation Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains and addresses are blocked in Teams from the Defender portal</strong><br><small>Tenant</small><br><small class="controls__note">The Teams blocked domain list is the same list the Teams senders tab writes to. Roles: Teams Administrator, Security Administrator or Security Operator.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Rules › Tenant Allow/Block Lists › Teams senders › Block <a href="https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Adding and removing email, file and URL entries needs the Exchange Online **Organization Management** or **Security Administrator** role group, **Security Operator** (Tenant AllowBlockList Manager, which works only when assigned directly in the Exchange admin center), or the Microsoft Entra **Security Administrator** role. Global Reader, Security Reader, View-Only Configuration and View-Only Organization Management give read-only access. Under Defender XDR unified role-based access control, the permission is **Authorization and settings/Security settings/Detection tuning (manage)**; it affects the Defender portal only, not PowerShell. Teams entries need Teams Administrator, Security Administrator or Security Operator to change, and Global Reader or Security Reader to view.

**Interaction.** The Teams senders tab works only when a Teams administrator has turned on the delegation setting, external access is set to allow all or block only specific domains, and blocking specific users is on. Microsoft marks the delegation setting as public preview on the Teams page.

**Watching.** The **Domains & addresses** and **Files** tabs show **Modified by**, **Last used date** and **Remove on** columns; entries created by a submission link back to it with **View submission**.

## What to check

- Review the **Domains & addresses**, **Files** and **URLs** tabs for allow entries, and remove any you cannot justify.
- Use the **Never expire** filter on the **Domains & addresses** and **Files** tabs, and review the **Spoofed senders**, **IP addresses** and **Teams senders** tabs, whose entries never expire; remove entries no longer needed.
- Check quarantined high confidence phishing from legitimate senders against block entries for their URLs and domains.
- Confirm who holds Security Operator, Security Administrator or the Detection tuning permission, since each can add allow entries for the whole tenant.
- Decide whether to turn on **Allow my security team to manage blocked domains** in the Teams admin center before the security team uses the Teams senders tab.
- Use the advanced delivery policy, not URL allow entries, for third-party phishing simulations.

## Open questions

- When the Teams delegation setting leaves public preview, will Defender for Office 365 Plan 1 or Plan 2 remain a prerequisite, given that the Defender page does not list it?
- How does Microsoft decide an allow entry is no longer needed before removing it?

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[7].api / command: Set-CsTenantFederationConfiguration -BlockedDomains <List> is the automation equivalent for blocking external Teams domains and individual addresses. | Found: Administrators can configure blocked user settings using Set-CsTeamsExternalAccessConfiguration PowerShell cmdlet. ... Specify blocked domains | -BlockedDomains | Fix: Keep the existing call but narrow controls[7].governs to 'Which external domains are blocked in Teams from the Defender portal'. Add to its note: 'The UI also accepts individual addresses; this PowerShell call configures domains only.' Apply the same changes to the rendered row. The domain call is documented at https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
- [contradicted, blocker] What it is: Submissions paragraph / behaviour: Confirming an item as clean in Submissions creates the allow entry. | Found: After you select I've confirmed it's clean, you can then select Allow this message or Allow this URL to create an allow entry ... If the message wasn't blocked due to filtering, no allow entries are created anywhere. | Fix: Replace 'confirming an item as clean there creates the allow entry' with 'after confirming a blocked item as clean, select Allow this message, Allow this file or Allow this URL as appropriate to create the relevant allow entry; messages not blocked by filtering create no allow entry, and impersonation submissions update the anti-phishing policy instead'. These conditions are documented at https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about
- [contradicted, blocker] Governance controls: Roles; What to check: Detection tuning permission / role: Under unified RBAC, Detection tuning (manage) grants list-management permissions without a stated workload-activation qualification. | Found: If Email & collaboration > Defender for Office 365 and Email & collaboration > Exchange Online permissions are both Active. Affects the Defender portal only, not PowerShell | Fix: Add to the unified RBAC sentence: 'For domains and addresses, both Email & collaboration > Defender for Office 365 and Email & collaboration > Exchange Online permissions must be Active; the files and URLs pages require Defender for Office 365 permissions to be Active.' In What to check, qualify Detection tuning with 'where unified RBAC is active for the required workloads'. These conditions are in the cited email, files and URLs configuration pages. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui / admin-path: The Defender portal route Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Domains & addresses > entry > Edit reaches the expiry controls. | Found: In the Edit domains & addresses flyout that opens, the following settings are available: ... Remove block entry after ... Remove allow entry after | Fix: Keep the route to Edit and add this row note: 'In Edit domains & addresses, use Remove block entry after for a block entry or Remove allow entry after for an allow entry.' The cited page documents these final controls. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure
- [supported, minor] controls[5].ui / admin-path: The Defender portal route Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Spoofed senders > Add reaches the spoofed sender allow/block controls. | Found: On the Spoofed senders tab, select Add. ... In the Add new domain pairs flyout that opens ... Action: Select Allow or Block. | Fix: Extend the path to 'Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Spoofed senders > Add > Add new domain pairs > Action' and state in the note that Action is Allow or Block, as documented on the cited page. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-email-spoof-configure
- [supported, minor] controls[7].ui / admin-path: The Defender portal route Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block creates Teams domain and address blocks. | Found: On the Tenant Allow/Block Lists page, select the Teams senders tab. ... On the Teams senders tab, select Block. | Fix: Keep the route and add to the Interaction note: 'The Defender configuration page calls the tab Teams senders; the Teams external access page calls it Teams domains.' Both pages are already cited; the conflicting label is at https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [supported, minor] What it is: IP addresses (IPv6) row / behaviour: IPv6 block entries can be created directly. | Found: You can create block entries for IPv6 addresses directly in the Tenant Allow/Block List by using the Microsoft Defender portal or PowerShell | Fix: Add https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-ip-addresses-configure to sources. It supports the IPv6 creation claims and documents the expiry options that qualify the overview's never-expire statement. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-ip-addresses-configure
- [supported, minor] Risks and limits: Expiry differs by type; What to check / behaviour: IP address entries never expire and remain until somebody removes them. | Found: The following types of block entries never expire: ... IP addresses | Fix: Replace the expiry sentence with 'Spoofed sender and Teams entries never expire. The overview also says IP blocks never expire, but the IPv6 configuration page documents Never expire as the default and offers date-based expiry for both allows and blocks.' In What to check, replace 'whose entries never expire' with 'including IP entries configured not to expire'. Cite https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-ip-addresses-configure. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about
- [contradicted, minor] What to check; Governance controls table / consistency: Every control the What to check checklist asks readers to review or use has a controls-table row. | Found: What to check: review URLs, remove stale Spoofed senders/IP addresses/Teams senders, review role holders, use advanced delivery. Table: sender block/allow/expiry/removal, file removal, spoof pair creation, Teams delegation and Teams blocking. | Fix: The checklist's URL-entry review/removal, spoofed-sender removal, IP-entry review/removal, Teams-entry removal, permission review and advanced delivery steps lack corresponding rows. Narrow or remove those checklist instructions if keeping this table unchanged; this finding does not request additional rows.
-->
