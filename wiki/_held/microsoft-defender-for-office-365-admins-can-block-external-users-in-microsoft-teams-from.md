---
title: "Microsoft Defender for Office 365: block external Teams domains and users from the Tenant Allow/Block List"
slug: "microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from"
roadmapId: 542189
topic: "governance"
products: ["Microsoft Defender for Office 365","Microsoft Teams"]
summary: "Security admins can block external domains and addresses in Teams from the Defender portal once a Teams admin delegates it. The roadmap records a paused rollout. Review before enabling."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The roadmap item and Microsoft's Teams external access page name Microsoft Defender for Office 365 Plan 1 or Plan 2. The Defender page for the feature says admins in all organisations with Microsoft Teams and cloud mailboxes can manage these entries. The sources disagree."
audiences: ["security","m365-admin","service-owner"]
tags: ["defender-for-office-365","teams","tenant-allow-block-list","admin-controls","delegation","powershell"]
sources:
  - title: "Microsoft 365 Roadmap item 542189"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542189"
    kind: "roadmap"
  - title: "Block domains and addresses in Microsoft Teams using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Set-CsTenantFederationConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    kind: "docs"
  - title: "Set-CsTeamsExternalAccessConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration"
    kind: "docs"
  - title: "New-TenantAllowBlockListItems"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-tenantallowblocklistitems"
    kind: "docs"
  - title: "Manage allows and blocks in the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about"
    kind: "learn"
videos: []
related: ["microsoft-teams-voice-phishing-detection-for-external-calls","microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge","microsoft-defender-for-office-365-admins-can-hunt-on-calls-in-microsoft-teams","microsoft-teams-qr-code-protection-in-teams-messaging"]
controls:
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
    note: "The Teams page marks this setting as Public Preview (MC1133508)."
  - governs: "Which external domains are on the Teams blocked domains list"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations > Block only specific external domains > Block external domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockedDomains @{Add=$x}"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "$x is a domain object created with New-CsEdgeDomainPattern. Same list as the Defender domain entries."
  - governs: "Which individual external users are blocked from communicating with the organisation in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Block specific users from communicating with people in my organization > Block a user"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers @(\"<email address>\")"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration"
    note: "The setting is off by default and must be on for Defender address entries. Up to 200 users."
confidence: "high"
created: "2026-11-29"
updated: "2026-12-31"
roadmapModified: "2026-02-24T00:15:57"
changes:
  - date: "2026-11-29"
    note: "New briefing: Teams domain and address blocking from the Defender Tenant Allow/Block List, its Teams delegation setting and the paused rollout."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 52 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: removed the Defender row that wrongly said its lists had no documented automation, split the delegation and blocked-user commands, narrowed three unsupported statements, added the overview's 5-minute timing and dropped the anomalies report step."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-31"
    note: "Corrected after the independent check: fixed the blocked-user enforcement parameter to -BlockExternalUserAccess, narrowed the Security Operator statements to changing organisation-level block lists, and dropped the role-review step from Before rollout."
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-31"
    note: "Corrected after the independent check: the delegation setting's rollout default is now Not stated, since the cmdlet reference gives no default; removed the Defender-tab checklist steps that had no control row."
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-31"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 3
  hash: "0f23b2b73b31d7d86146a5309da72ab7"
---

## What's changing

Security administrators can add Microsoft Teams block entries for external domains and email addresses on the **Teams senders** tab of the Tenant Allow/Block List in the Microsoft Defender portal. Microsoft's Defender page says that once an entry is added, all new Teams communication from that organisation is blocked, including new Teams meetings, chats, channels and calls. The entries are the same lists the Teams admin centre keeps on its **External access** page: blocked domains appear under **Allow or block external domains**, and blocked addresses under **Block specific users from communicating with people in my organization**.

The Defender page lists three Teams admin centre prerequisites: **Teams and Skype for Business users in external organizations** set to **Allow all external domains** or **Block only specific external domains**, **Allow my security team to manage blocked domains** turned on, and **Block specific users from communicating with people in my organization** turned on. Teams documents the blocked users option as turned off by default. Entries never expire, should be active within 24 hours, and are limited to 4,000 domain entries and 200 user entries. The general Tenant Allow/Block List overview instead says entries start working within 5 minutes.

The roadmap item is marked Launched, General Availability, with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web. Its description carries an update dated January 28, 2026 saying Microsoft is pausing the rollout while it addresses an ongoing issue, and the record does not say the rollout has resumed. Microsoft's Teams external access page still describes the delegation setting as in Public Preview under Message center post MC1133508, and names the Defender tab **Teams domains** where the Defender page names it **Teams senders**.

## Why it matters

This lets delegated security operations staff manage shared Teams block lists in the Defender portal, where they already block email senders. That shortens the time from spotting a malicious tenant to stopping its chats and calls. It also lets a Security Operator change shared organisation-level Teams block lists without the Teams owners being involved.

Microsoft has not stated the delegation setting's rollout default. The decision for Teams and security owners is whether to turn delegation on, and who signs off a block on a domain the business works with.

## Risk assessment

**Data exposure**
- The documented control adds domain and address block entries; the feature page does not describe message-content access.

**Security & identity**
- Once delegation is on, Global Administrator, Teams Administrator, Security Administrator and Security Operator can add, modify and delete Teams entries; Global Reader and Security Reader see them read-only. Security Operator gains a way to change organisation-level Teams block lists, so check who holds it before turning delegation on.
- A block is narrower than it looks: Teams documents that people from blocked domains can still join meetings anonymously if anonymous access is allowed, and that blocking a domain does not block its subdomains by default.

**Autonomy & actions**
- Microsoft documents administrator-created block entries. Entries never expire, so a block stays until someone deletes it.

**Change & support**
- A block on a working partner's domain stops new meetings, chats, channels and calls with that organisation, and Teams documents that a user added to the blocked users list is removed from existing chats. Expect help desk calls if blocks are not shared with the Teams owners.
- The roadmap records a paused rollout and the Teams page still calls the setting Public Preview, so the tab may not be present in every tenant yet.

## Cost and licensing

**Licence.** The roadmap item describes the capability for security admins with Defender for Office 365 Plan 1 and above, and Microsoft's Teams external access page lists Microsoft Defender for Office 365 Plan 1 or Plan 2 as a prerequisite. The Defender page for the feature (Block domains and addresses in Microsoft Teams using the Tenant Allow/Block List) says that in all organisations with Microsoft Teams and cloud mailboxes, admins can create and manage these block entries. The two statements disagree; a tenant without Defender for Office 365 should check whether the tab works before budgeting for a licence.

**Meter and caps.** The pages name a licence, not a meter. The entry limits (4,000 domains, 200 users) are capacity limits on the lists, not spending controls.

**Indirect cost.** Admin time to agree a blocking process between the Teams and security teams, and help desk time when a blocked partner domain stops working.

## Scope

- **Who configures it:** a Teams administrator turns on delegation in the Teams admin centre; Global Administrator, Teams Administrator, Security Administrator or Security Operator add and delete entries; Global Reader and Security Reader view them.
- **Who is affected:** the external domains and users on the list, and internal users who work with them.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant).
- **Platform:** Web (Microsoft Defender portal).
- **Prerequisites:** Teams external access set to **Allow all external domains** or **Block only specific external domains**, with the delegation and blocked users settings on. A tenant set to **Allow only specific external domains** does not meet the settings the Defender page lists.
- **Limits:** 4,000 domain entries and 200 user entries; up to 20 domains at a time in the **Block** flyout.

## Governance guidance

### Before rollout
- Check in the Teams admin centre (Users > External access) whether external access is set to **Allow all external domains** or **Block only specific external domains**; an allow-list tenant does not meet the Defender page's prerequisites.
- Decide with the Teams owners whether the security team should block Teams senders.
- Agree an approval step for blocking a domain the business works with, since entries never expire.

### At rollout
- Turn on **Allow my security team to manage blocked domains** and **Block specific users from communicating with people in my organization** in the Teams admin centre. `Set-CsTenantFederationConfiguration -SecurityTeamAllowBlockListDelegation Enabled` enables only delegation; separately enable blocked-user enforcement with `Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockExternalUserAccess $true`.
- Test with one domain the organisation does not work with and confirm the entry appears on the External access page in the Teams admin centre.
- Tell Teams support staff where blocks are now made, so they check the Defender portal when a partner reports that chats or calls fail.

### After rollout
- Watch the 200-user and 4,000-domain limits if the security team blocks individual addresses at volume.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the security team can manage Teams blocked domains and users from the Defender portal</strong><br><small>Tenant</small><br><small class="controls__note">The Teams page marks this setting as Public Preview (MC1133508).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External Access › Allow my security team to manage blocked domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -SecurityTeamAllowBlockListDelegation Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains are on the Teams blocked domains list</strong><br><small>Tenant</small><br><small class="controls__note">$x is a domain object created with New-CsEdgeDomainPattern. Same list as the Defender domain entries.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations › Block only specific external domains › Block external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains @{Add=$x}</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which individual external users are blocked from communicating with the organisation in Teams</strong><br><small>Tenant</small><br><small class="controls__note">The setting is off by default and must be on for Defender address entries. Up to 200 users.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Block specific users from communicating with people in my organization › Block a user <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers @(&quot;&lt;email address&gt;&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Defender portal and the Teams admin centre edit the same lists. Microsoft's Teams page says the blocked domain lists in both are the same, and the Defender page says entries added or deleted there show on the External access page after a few minutes. A block can therefore be added or removed from either side, and the delegation setting in the first row decides whether the security team can use the Defender side at all.

In the Microsoft Defender portal, the Defender page gives the route to the entries as Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block. Adding, modifying and deleting entries there needs Global Administrator, Teams Administrator, Security Administrator or Security Operator.

The Exchange Online cmdlet `New-TenantAllowBlockListItems` lists FileHash, Sender, Url and IP as its list types and no Teams type at the time of writing (November 2026); scripted Teams blocks go through the Teams PowerShell cmdlets in the table. Blocking a domain does not block its subdomains by default; Teams documents `Set-CsTenantFederationConfiguration -BlockAllSubdomains $True` for that. People from blocked domains can still join meetings anonymously if anonymous access is allowed, which this list does not govern.

## Open questions

- Has the rollout paused on January 28, 2026 resumed, and is the **Teams senders** tab live in your tenant? Watch the roadmap item and Message center post MC1133508.
- Which licence gates the Defender side: Defender for Office 365 Plan 1 or Plan 2, as the roadmap and the Teams page say, or any organisation with Teams and cloud mailboxes, as the Defender page says?
- Is the delegation setting still Public Preview, as the Teams page says, or generally available, as the roadmap record says?
- Will Microsoft add a Teams list type to `New-TenantAllowBlockListItems`, so Defender-side entries can be scripted from Exchange Online PowerShell? Watch the cmdlet reference.

<!-- rationale
risk: Low. This control governs existing Teams block lists; its rollout default is not stated, so this assessment assumes today's behaviour continues.
cost: Low. The roadmap and the Teams page tie it to Defender for Office 365 Plan 1 or Plan 2, while the Defender page says all organisations with Teams and cloud mailboxes; the known cost is admin time.
impact: Low. Teams and security administrators see the change; users notice only when an organisation they work with is blocked.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; Why it matters; rationale: risk / default: The delegation default is unknown because Microsoft has not stated it. | Found: Example 17 shows how you let your security operations team edit the blocked domains and blocked users lists from Defender for Office 365 (default value is Disabled). | Fix: Set defaultState to admin-opt-in. Replace "Microsoft has not stated the delegation setting's rollout default" with "Delegation is disabled by default; a Teams administrator must enable it." Replace the risk rationale with "Low. This control governs existing Teams block lists, and delegation is disabled by default." Example 17 of https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration explicitly states the default; the parameter-properties table's None does not establish an unpublished tenant default. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration
-->
