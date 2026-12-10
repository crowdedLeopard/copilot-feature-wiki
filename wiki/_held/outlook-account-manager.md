---
title: "Outlook: Account Manager for viewing the profile and adding accounts"
slug: "outlook-account-manager"
roadmapId: 497546
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook users get an Account Manager to see their Microsoft account and profile picture and add accounts where policy allows. No new switch; review the mailbox policy settings that decide which accounts can be added."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Outlook, which comes with Exchange Online; Microsoft states Exchange is included with Microsoft 365 Business and Microsoft 365 for enterprise subscriptions. No licence or charge specific to the Account Manager is published."
audiences: ["m365-admin","security","end-user"]
tags: ["outlook","new-outlook","outlook-mailbox-policies","exchange","user-profiles"]
sources:
  - title: "Outlook: Account Manager"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497546"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Supported accounts in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Exchange Online"
    url: "https://learn.microsoft.com/exchange/exchange-online"
    kind: "learn"
videos: []
related: ["outlook-all-accounts-view-unified-inbox-brings-your-email-into-a-single-inbox-view","outlook-multi-account-search","user-profiles","outlook-account-selector-in-outlook-copilot-side-pane"]
controls:
  - governs: "Whether the Account Manager can be hidden or turned off as a feature in its own right"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the Account Manager itself at the time of writing (December 2026)."
  - governs: "Whether users can add personal accounts such as Outlook.com, Gmail or Yahoo! in Outlook"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -PersonalAccountsEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Per Outlook on the web mailbox policy; $true by default. Described for Outlook (formerly the new Outlook for Windows); not stated for the web Account Manager."
  - governs: "Which domains' work or school accounts users can add in Outlook"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -AllowedOrganizationAccountDomains \"fabrikam.com\",\"contoso.com\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Blank ($null) by default, which allows any domain; an empty list prevents any work or school account from being added."
  - governs: "Whether users can move or copy messages between accounts"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -ItemsToOtherAccountsEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Existing control; $false is the default. Does not affect moves between Microsoft 365 Groups and shared mailboxes within the organisation."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-12T22:00:47"
changes:
  - date: "2026-12-10"
    note: "New briefing: the Account Manager in Outlook, and the mailbox policy settings that decide which accounts users can add."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 49
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "406639b8fe1b3772cb91fec0fb2be8cd"
---

## What's changing

Outlook gains an Account Manager: a place where users can learn more about their Microsoft account, see their profile picture and add further accounts, if their organisation permits it. The roadmap item lists it for Outlook on the web, under General Availability and Targeted Release, in the Worldwide (Standard Multi-Tenant) cloud.

Microsoft Learn has no page about the Account Manager itself at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description and one release note. The release notes for Outlook for Windows (new) list it in the June 18, 2026 update: the Account Manager "provides a streamlined way to view your profile, manage accounts, and add new accounts when your organization's policies allow it." Those notes are for the new Outlook for Windows, while the roadmap item lists only the Web platform.

The policies that decide which accounts can be added are existing settings on Outlook on the web mailbox policies. The Set-OwaMailboxPolicy reference documents `PersonalAccountsEnabled`, which decides whether users can add personal accounts such as Outlook.com, Gmail or Yahoo! and is `$true` by default, and `AllowedOrganizationAccountDomains`, which limits the domains of work or school accounts users can add and is blank by default, allowing any domain. The reference describes both for "Outlook (formerly known as the new Outlook for Windows)".

The roadmap item's status is Launched, with a target of February CY2026.

## Why it matters

For most tenants this is a small change to the Outlook interface. What makes it worth a look is the add-account step: it gives users a visible route to add another account, and the settings that decide what can be added start at their permissive values. A tenant that has never set `PersonalAccountsEnabled` lets users add personal accounts in Outlook (formerly the new Outlook for Windows), and one that has never set `AllowedOrganizationAccountDomains` lets them add work or school accounts from any domain.

The roadmap and the release notes describe the Account Manager as available to users, so expect users to see it without any administrator action. Moving or copying mail between accounts is a separate setting, `ItemsToOtherAccountsEnabled`, which is `$false` by default.

## Risk assessment

**Data exposure**
- Adding a personal account puts personal and work mail side by side in Outlook. Moving or copying messages to and from external accounts is governed by `ItemsToOtherAccountsEnabled`, `$false` by default; in new Outlook it must be `$true` on both the source and destination accounts before items can move from an enterprise account to another enterprise or personal account.
- The roadmap describes the Account Manager as displaying the profile picture. Whether it also lets users change the picture is not stated. The existing `SetPhotoEnabled` setting decides whether users can manage their photo in Outlook on the web and Teams, and does not control photo updates at myaccount.microsoft.com.

**Security & identity**
- `PersonalAccountsEnabled` and `AllowedOrganizationAccountDomains` decide which accounts users can add in Outlook (formerly the new Outlook for Windows). Microsoft has not stated whether the Account Manager in Outlook on the web is governed by the same two settings.
- Where `PersonalAccountsEnabled` is set to `$false` after users have added personal accounts, Microsoft states those accounts are disabled when the policy is detected.

**Autonomy & actions**
- No change: the Account Manager is a screen users act in themselves, and Microsoft describes no action it takes on its own.

**Change & support**
- Users who try to add an account that a policy blocks, or an account type Outlook does not support, are likely to contact the helpdesk. The Supported accounts page notes that on-premises Exchange accounts aren't supported in new Outlook for Windows.

## Cost and licensing

- **Licence.** The Account Manager is part of Outlook, which comes with Exchange Online. Microsoft's Exchange Online page states that Exchange is included when you sign up for Microsoft 365 Business or Microsoft 365 for enterprise subscriptions, and that users connect with apps such as Outlook and Outlook on the web. Nothing specific to the Account Manager is published.
- **Meter.** Microsoft publishes no meter or charge for the Account Manager at the time of writing (December 2026).
- **Accounts that can be added.** For new Outlook for Windows, the Supported accounts page says accounts associated with SKUs that don't carry licences for Outlook client apps are not supported, and directs those users to Outlook on the web.
- **Indirect cost.** Admin time to review the mailbox policy settings in the controls table, and helpdesk time for users whose account additions are blocked.

## Scope

- **Users:** Outlook on the web users, according to the roadmap item. The Outlook for Windows (new) release notes record the Account Manager in the June 18, 2026 update.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. The release notes state that Outlook for Windows (new) is currently not available in Azure Government.
- **Release phase:** General Availability and Targeted Release.
- **Accounts users can add in new Outlook for Windows:** Microsoft 365 work and school accounts (Exchange Online), Outlook.com / Hotmail, Gmail, Yahoo, iCloud, and other accounts connecting via IMAP and POP. On-premises Exchange accounts aren't supported.
- **Roles:** changing Outlook on the web mailbox policies needs the permissions listed under the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Decide with the security team whether users may add personal accounts such as Outlook.com, Gmail or Yahoo!, and set `PersonalAccountsEnabled` on each Outlook on the web mailbox policy to match.
- List the domains whose work or school accounts users may add, and set `AllowedOrganizationAccountDomains` on each policy; an empty list prevents any work or school account from being added.
- Check that `ItemsToOtherAccountsEnabled` is still `$false` on policies for users who may add other accounts, unless moving mail between accounts is intended.

### At rollout
- Test with a pilot mailbox in Outlook on the web whether a personal account, or a work account from an unlisted domain, can be added through the Account Manager under your policy settings.
- Tell users where the Account Manager is and which account types the organisation permits, so that a blocked addition is not reported as a fault.

### After rollout
- Run `Get-OwaMailboxPolicy -Identity "<Policy Name>"` after each policy change to confirm the values took effect.
- Watch the Outlook for Windows (new) release notes and Message center for changes to the Account Manager or to the account policy parameters.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Account Manager can be hidden or turned off as a feature in its own right</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the Account Manager itself at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can add personal accounts such as Outlook.com, Gmail or Yahoo! in Outlook</strong><br><small class="controls__note">Per Outlook on the web mailbox policy; $true by default. Described for Outlook (formerly the new Outlook for Windows); not stated for the web Account Manager.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -PersonalAccountsEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which domains' work or school accounts users can add in Outlook</strong><br><small class="controls__note">Blank ($null) by default, which allows any domain; an empty list prevents any work or school account from being added.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -AllowedOrganizationAccountDomains &quot;fabrikam.com&quot;,&quot;contoso.com&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can move or copy messages between accounts</strong><br><small class="controls__note">Existing control; $false is the default. Does not affect moves between Microsoft 365 Groups and shared mailboxes within the organisation.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -ItemsToOtherAccountsEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The account settings live on Outlook on the web mailbox policies, so they apply to the mailboxes each policy is assigned to. Microsoft states that most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so they can't be enabled on one client but not the other.
- Microsoft Learn documents these parameters through Exchange Online PowerShell only; the Exchange admin center page for Outlook web app policies names its feature sections but documents no setting for them at the time of writing (December 2026).
- For new Outlook for Windows, Microsoft recommends pairing `PersonalAccountsEnabled` with the Intune policy **Require the Primary Account to match the Windows signed-in account** (Microsoft Intune admin center > Apps > Policies for Microsoft 365 apps).
- Changing these policies needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Open questions

- Do `PersonalAccountsEnabled` and `AllowedOrganizationAccountDomains` govern account additions made through the Account Manager in Outlook on the web, or only in Outlook (formerly the new Outlook for Windows)? Watch the Set-OwaMailboxPolicy reference.
- Will Microsoft provide a setting to hide or turn off the Account Manager itself? Watch Message center.
- Does the Account Manager let users change their profile picture, and if so does `SetPhotoEnabled` apply to it?
- Which account types can be added through the Account Manager in Outlook on the web, and is the list the same as for new Outlook for Windows?
- Why does the roadmap list only the Web platform while the release notes record the Account Manager in new Outlook for Windows?

<!-- rationale
risk: Low. The Account Manager is a profile and account screen; Microsoft says new accounts can be added only where organisation policies allow, and those policies are existing mailbox policy settings, two of which allow additions by default.
cost: Low. Outlook comes with Exchange Online, and Microsoft publishes no separate licence or meter for the Account Manager; the visible cost is admin time to review mailbox policies and answer user questions.
impact: Medium. Outlook users see a new account screen, but it changes little day to day; the users who notice most are those who add a personal or second work account.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters; rationale: impact / default: The Account Manager is on by default and users see it without administrator action. | Found: Searched: '"Account Manager" "Outlook" "default"' and '"Outlook" "Account Manager" "automatically"'; opened the cited release notes and checked the roadmap. Neither states automatic rollout, availability to all users, or the feature's default state. | Fix: Set defaultState to "unknown". Replace the automatic-arrival sentence in Why it matters with "Microsoft has not stated what the Account Manager does on arrival if administrators take no action." In the impact rationale, replace "Outlook users see a new account screen" with "The roadmap describes a profile and account screen for Outlook users".
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; rationale: cost / licensing: Outlook comes with Exchange Online, without distinguishing the web application from the Windows desktop application. | Found: To use the Outlook for Windows desktop app (either the classic or new version) with a Microsoft 365 organizational email address, you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps. | Fix: Set licensing.notes to "Part of Outlook on the web, which is available with Exchange Online plans. No licence or charge specific to the Account Manager is published." Replace the Licence bullet's first sentence with "For the web platform listed on the roadmap, Outlook on the web is available with Exchange Online plans." Replace the cost rationale with "Low. Microsoft publishes no separate licence or meter for the Account Manager; the visible cost is admin time to review mailbox policies and answer user questions." Cite https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
- [unsupported, blocker] summary; What's changing: policy introduction; rationale: risk / applicability: The existing mailbox account-addition settings decide which accounts can be added through the web Account Manager. | Found: Searched: 'Outlook on the web Account Manager PersonalAccountsEnabled AllowedOrganizationAccountDomains'; read the roadmap, release notes, Policy Management and parameter reference. None connects the web Account Manager to these Windows-specific restrictions. | Fix: Replace the summary with "Outlook's Account Manager displays profiles and adds accounts where permitted. Existing mailbox policies restrict account additions in new Outlook for Windows; their effect on the web Account Manager is not documented." Replace "The policies that decide which accounts can be added are existing settings on Outlook on the web mailbox policies" with "Existing Outlook on the web mailbox policies contain account-addition restrictions documented for new Outlook for Windows." Replace the risk rationale with "Low. Microsoft says accounts can be added only where organisation policies allow. The documented Windows account-addition restrictions are permissive by default; their applicability to the web Account Manager is not stated."
- [unsupported, blocker] summary: No new switch / absence: There is no new switch for the Account Manager. | Found: Searched: '"Account Manager" Outlook hide disable policy PowerShell'; read Policy Management and searched Set-OwaMailboxPolicy. No passage states that no switch exists; the search establishes only that no dedicated switch is documented. | Fix: Remove "No new switch" from the summary, as in the replacement summary above. If retained elsewhere, use "No dedicated Account Manager switch is documented at the time of writing (December 2026)" rather than asserting that none exists.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is included for this option within Outlook on the web. | Found: Outlook on the web^1,^^10^, Outlook for iOS and Android^1,^^10^, Exchange ActiveSync and SMTP^10^ | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Fix: Keep licensing.model as "included" and cite https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description for Outlook on the web entitlement. Keep the notes explicitly scoped to Outlook on the web, rather than all Outlook applications. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
- [supported, minor] Cost and licensing: Accounts that can be added / licensing: The Supported accounts page says accounts without Outlook client-app licensing are unsupported and directs those users to the web. | Found: Accounts associated with SKUs that don't carry licenses for Outlook client apps are also not supported. | Fix: Replace this bullet with: "The Supported accounts page says accounts without Outlook client-app rights are unsupported. However, Microsoft's Understand licensing in new Outlook for Windows page says that once any signed-in account has desktop-app rights, secondary accounts such as Business Basic or E1 can be added." Cite https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options alongside the existing source. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types
- [supported, minor] Governance controls: Intune path / admin-path: The Intune policy is reached through Microsoft Intune admin center > Apps > Policies for Microsoft 365 apps. | Found: Select Apps > Policies for Microsoft 365 apps. Select the Require the Primary Account to match the Windows signed-in account policy and configure it. | Fix: Complete the printed path as "Microsoft Intune admin center > Apps > Policies for Microsoft 365 apps > Require the Primary Account to match the Windows signed-in account". | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management
-->
