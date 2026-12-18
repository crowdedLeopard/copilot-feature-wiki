---
title: "Outlook: search results from several mailboxes in one ranked list"
slug: "outlook-multi-account-search"
roadmapId: 570441
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook search that mixes results from several mailboxes into one ranked list, with normal mail actions. Targeted Release notes for new Outlook for Windows list it from 20 November 2026; no admin setting is documented. Review which mailboxes users can open."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Outlook on the web is listed as available in every plan in the Exchange Online service description, and shared mailboxes need no user subscription. A licence or charge specific to multi-account search is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","exchange","shared-mailboxes","delegation","user-experience","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 570441"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570441"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Supported accounts in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Manage All Accounts view in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/manage-all-accounts-view"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Manage permissions for recipients in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
videos: []
related: ["outlook-all-accounts-view-unified-inbox-brings-your-email-into-a-single-inbox-view","outlook-expand-or-collapse-all-accounts-at-once","outlook-copilot-now-provides-concise-summaries-with-outlook-search-results"]
controls:
  - governs: "Tenant-wide switch for multi-account search"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this feature at the time of writing (December 2026)."
  - governs: "Which delegates hold Full Access on a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access) > Edit > Add members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Existing control over who can open a mailbox. Microsoft has not documented whether multi-account search includes mailboxes opened this way. Full Access does not let the delegate open a mailbox hidden from address lists."
  - governs: "Whether users can add personal accounts in Outlook (formerly the new Outlook for Windows)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -PersonalAccountsEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    note: "Default is $true. Set per Outlook on the web mailbox policy. Governs which accounts are in the client, not search itself."
  - governs: "Which domains' work or school accounts users can add in Outlook (formerly the new Outlook for Windows)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -AllowedOrganizationAccountDomains <domain1>,<domain2>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    note: "Default is blank ($null), which allows work or school accounts from any domain; an empty list prevents any from being added."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-06"
roadmapModified: "2026-09-17T23:00:52"
changes:
  - date: "2026-12-05"
    note: "First briefing: multi-account search in Outlook (Web platform) is in development with no Learn page yet; lists the existing mailbox access and account controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: Targeted Release notes for new Outlook for Windows list multi-mailbox search from November 20, 2026, delivered automatically; default now On, action Prepare; Full Access hidden-mailbox limit added."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-18"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 57
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "783bfc0f45fa18b4545a239ccfca3289"
---

## What's changing

Microsoft plans to let Outlook users search several mailboxes at once and see the results in a single ranked list. The roadmap item states that users "will be able to see results from multiple mailboxes interweaved in a single ranked list and will be able to do standard mail actions" on them.

Microsoft's November 20, 2026 Targeted Release notes for new Outlook for Windows say users can now search across multiple mailboxes at once. The roadmap still lists In development, an October CY2026 target and the Web platform. The single ranked list and the mail actions are described in the roadmap item; the release notes do not describe them. The item does not say which kinds of mailbox are included (shared mailboxes, delegated mailboxes, other work accounts or personal accounts). The Targeted Release notes describe automatic feature delivery in new Outlook for Windows; whether the combined list is the default search scope remains unstated.

The roadmap item is **In development**, targeted for **October CY2026**, for general availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform. That target month has passed while the item still shows In development, so treat the date as slipped until Microsoft updates it. No Message center post for the item has been supplied.

## Why it matters

Search is where people who handle several mailboxes lose the most time, so a combined list will be welcome on shared-mailbox teams and among executive assistants. It also puts mail from different mailboxes side by side, so a reply, move or delete could be made on an item from a mailbox the user did not mean to touch. The Targeted Release notes describe automatic feature delivery in new Outlook for Windows; whether the combined list is the default search scope remains unstated.

Existing controls govern mailbox access (Full Access grants on shared and user mailboxes) and additional accounts in new Outlook for Windows; Microsoft has not documented which mailboxes multi-account search includes. The related [All Accounts view](/features/outlook-all-accounts-view-unified-inbox-brings-your-email-into-a-single-inbox-view/) already brings email from connected accounts into one view in new Outlook for Windows.

## Risk assessment

**Data exposure**
- The roadmap describes combining results from mailboxes, not new access. Microsoft has not documented which mailboxes the search includes, so confirm before rollout whether a mailbox opened through Full Access is searched; Full Access lets a delegate open the mailbox and view, add and remove its contents. Full Access does not let the delegate open a mailbox hidden from address lists.
- If personal accounts are included in the client, personal and work mail could appear in one list. In Outlook (formerly the new Outlook for Windows), users can add personal accounts unless `PersonalAccountsEnabled` is set to `$false` on their Outlook on the web mailbox policy.

**Security & identity**
- No change documented: the roadmap item names no new sign-in, permission or identity.

**Autonomy & actions**
- "Standard mail actions" on a combined list mean a user acts on items from several mailboxes in one view. Microsoft has not described how the list shows which mailbox each result belongs to; test this before telling shared-mailbox teams to rely on it.

**Change & support**
- Expect questions from users who see results from a shared mailbox they had forgotten they could open, and from service desk staff asked why a result appears or does not.

## Cost and licensing

- **Licence.** The Exchange Online service description lists Outlook on the web as available in Microsoft 365 Business Basic, Business Standard and Business Premium, Office 365 E1, Microsoft 365 E3/E5 and Office 365 E3/E5, Microsoft 365 F3 and Office 365 F3, and Exchange Online Plan 1, Plan 2 and Kiosk. The same page says user subscriptions are not required for shared mailboxes, which licensed users with the appropriate permissions reach through delegation.
- **New Outlook for Windows.** Microsoft's licensing page for that client says that once an account with a qualifying licence is added, users can add secondary accounts with licences that do not include the desktop apps, such as Business Basic or E1.
- **Meter.** No meter is documented for this feature.
- **Not yet published.** A licence or charge specific to multi-account search.
- **Indirect costs.** Admin time to review Full Access grants and account policies, and user communication for shared-mailbox teams.

## Scope

- **Users:** the roadmap item does not say which users or licences are in scope; people with access to more than one mailbox are the ones it can affect.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web, as the roadmap record lists it. The November 20, 2026 Targeted Release notes document multi-mailbox search in new Outlook for Windows; the roadmap still lists Web.
- **Release phase:** General Availability, targeted for October CY2026; status In development.
- **Roles:** no role for configuring this feature is documented. Full Access grants are managed in the Exchange admin center or Exchange Online PowerShell; the permissions needed are listed under the "Mailbox settings" entry in Feature permissions in Exchange Online.
- **Prerequisites:** not stated.

## Governance guidance

### Before rollout
- Review Full Access grants on shared and user mailboxes (Exchange admin center > Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access)) and remove grants people no longer need, since those mailboxes are the ones users can open today.
- Decide whether users may add personal accounts in Outlook (formerly the new Outlook for Windows) and set `PersonalAccountsEnabled` on the Outlook on the web mailbox policy to match.
- Decide which domains' work accounts users may add, using `AllowedOrganizationAccountDomains` on the same policy.
- Tell shared-mailbox teams and executive assistants that a combined search is planned, and that they should check which mailbox a result comes from before replying, moving or deleting.

### At rollout
- Watch Message center for a post on roadmap item 570441 that states the default, the clients and any admin setting.
- Test with a pilot user who holds Full Access to a shared mailbox: record which mailboxes appear in the combined results and which mailbox an action changes.

### After rollout
- Check the Outlook mailbox policy documentation for a setting that turns multi-account search on or off, and add it to your policy baseline when it appears.
- Track service desk tickets about unexpected results from shared mailboxes for the first month, and review the Full Access grants they point to.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for multi-account search</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which delegates hold Full Access on a mailbox</strong><br><small>User</small><br><small class="controls__note">Existing control over who can open a mailbox. Microsoft has not documented whether multi-account search includes mailboxes opened this way. Full Access does not let the delegate open a mailbox hidden from address lists.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox Delegation › Read and manage (Full Access) › Edit › Add members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can add personal accounts in Outlook (formerly the new Outlook for Windows)</strong><br><small>User</small><br><small class="controls__note">Default is $true. Set per Outlook on the web mailbox policy. Governs which accounts are in the client, not search itself.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -PersonalAccountsEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which domains' work or school accounts users can add in Outlook (formerly the new Outlook for Windows)</strong><br><small>User</small><br><small class="controls__note">Default is blank ($null), which allows work or school accounts from any domain; an empty list prevents any from being added.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -AllowedOrganizationAccountDomains &lt;domain1&gt;,&lt;domain2&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for multi-account search itself at the time of writing (December 2026): the Set-OwaMailboxPolicy reference's only search setting is `SearchFoldersEnabled`, for Search Folders. The rows below are existing controls over which mailboxes and accounts a user has in Outlook; Microsoft has not documented which of them the combined search includes.

`PersonalAccountsEnabled` and `AllowedOrganizationAccountDomains` are configured with Set-OwaMailboxPolicy for new Outlook for Windows, and every organisation has a default policy named OwaMailboxPolicy-Default applied to all user mailboxes. If a user added personal accounts before `PersonalAccountsEnabled` was set to `$false`, those accounts are disabled when the policy is detected.

## Open questions

- Is multi-account search available in Standard Release or Outlook on the web? Watch the roadmap item and Message center.
- Which mailboxes does the combined search include: shared mailboxes opened through Full Access, other users' mailboxes, archive mailboxes, other work accounts, personal accounts?
- Is the combined list the default search scope, or does each user choose it, and will an Outlook on the web mailbox policy or Cloud Policy setting control it?
- Which "standard mail actions" are available on results from another mailbox, and how does the list show which mailbox a result belongs to?
- With the October CY2026 target passed and the item still In development, when will Microsoft publish a revised date?

<!-- rationale
risk: Low. The roadmap item describes combining search results from mailboxes into one list; it names no new permission, data source or sharing.
cost: Low. Outlook on the web comes with every Exchange Online plan in Microsoft's service description; the only known cost is admin time and user communication. No licence specific to this feature is published.
impact: Medium. People who work across more than one mailbox, such as shared-mailbox teams and delegates, will notice; single-mailbox users are unlikely to.
-->

<!-- verifier-findings (2026-12-18, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: Standard Release availability; What's changing; summary / absence: Whether multi-account search is available in Standard Release remains an open question. | Found: ## December 17, 2026 - You can now search across multiple mailboxes at once. | Fix: In What's changing, add: "Microsoft's December 17, 2026 Standard Release notes for new Outlook for Windows also say users can now search across multiple mailboxes at once; the roadmap still lists In development and Web." In the summary, replace the Targeted Release sentence with: "Standard Release notes for new Outlook for Windows list it from December 17, 2026; no admin setting is documented." Replace the first Open questions bullet with: "Is multi-account search available in Outlook on the web? Watch the roadmap item and Message center." Retain both release-note sources and the distinction between automatic delivery and an unstated default search scope. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: The Exchange Online service description says user subscriptions are not required for shared mailboxes. | Found: User subscriptions are not required for conference rooms and shared mailboxes. | Fix: After the shared-mailbox subscription statement, add: "Microsoft's shared-mailbox guidance separately requires additional licences for mailboxes over 50 GB, expanded archiving and litigation hold, and says advanced features might require licences." Cite https://learn.microsoft.com/microsoft-365/admin/email/about-shared-mailboxes#before-creating-a-shared-mailbox. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
- [supported, minor] Cost and licensing: New Outlook for Windows / licensing: The new Outlook licensing page permits secondary Business Basic or E1 accounts after an account with a qualifying desktop-app licence is added. | Found: Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: Append: "Microsoft's Supported accounts in new Outlook for Windows page says accounts with SKUs lacking Outlook client-app licences are not supported; that statement differs from the licensing page's explicit allowance for secondary accounts." Cite https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types alongside the licensing page. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
-->
