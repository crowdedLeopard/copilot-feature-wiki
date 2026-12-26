---
title: "Outlook: new search folder types and folder filters, managed in Settings (GCC, GCC High, DoD)"
slug: "outlook-new-search-folder-types"
roadmapId: 549287
topic: "modern-work"
products: ["Outlook"]
summary: "In new Outlook for Windows and Outlook on the web (GCC, GCC High, DoD), search folders move into Settings and gain types such as old mail and large mail. They stay visible unless a mailbox policy hides them; brief users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Outlook. Microsoft's new Outlook licensing page says the desktop app with a work address needs a plan that includes the desktop Microsoft 365 apps, and that Business Basic gives the web and mobile versions of Outlook. Nothing specific to search folders is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","exchange","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Apply or remove mailbox policies for Outlook on the web and the new Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Work with search folders by using EWS in Exchange"
    url: "https://learn.microsoft.com/exchange/client-developer/exchange-web-services/how-to-work-with-search-folders-by-using-ews-in-exchange"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 549287"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=549287"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap item 549286"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=549286"
    kind: "roadmap"
videos: []
related: ["outlook-instantly-find-rules-quick-steps-and-more-by-name","outlook-sort-your-subfolders-from-a-to-z","outlook-choose-to-show-unread-or-total-count-for-each-folder"]
controls:
  - governs: "Whether Search Folders are visible in Outlook on the web and new Outlook for Windows"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <MailboxPolicyIdParameter> -SearchFoldersEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Set per Outlook on the web mailbox policy; default $true. Covers Search Folders as a whole, not individual types. Changes might take up to 60 minutes."
  - governs: "Which Outlook on the web mailbox policy applies to a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "The assigned policy controls both Outlook on the web and new Outlook for Windows for the user."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-12-07"
    note: "New briefing for the GCC, GCC High and DoD roadmap item, with the SearchFoldersEnabled mailbox policy control and how to assign it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the statement that Microsoft Learn does not describe this change: the new Outlook release notes for January 23, 2026 document new search folder options, including scoping to specific folders. Added roadmap item 549286 as a source."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 44
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "abdf4ca3737464363f03c43af85b5918"
---

## What's changing

Search folders in the new Outlook for Windows and Outlook on the web move into the Settings experience, and users get more kinds of search folder to choose from. The roadmap item names mail with attachments, old mail and large mail "and more", and says users will also be able to limit a search folder to specific folders. Microsoft Learn release notes for January 23, 2026 document new search-folder options, including scoping to specific folders; the Settings move and named types are described in the roadmap item.

A search folder is not a copy of mail. Exchange's developer documentation describes it as a persistent "always-on" search in a user's mailbox that holds a "virtual" copy of the items in its search scope that match its criteria. The new types are new saved searches over the same mailbox.

Search Folders are on unless an administrator has turned them off. The Set-OwaMailboxPolicy reference gives `$true` (Search Folders visible) as the default for the `SearchFoldersEnabled` parameter, and the roadmap describes the new types and the folder filter as abilities users gain.

This item (549287) covers GCC, GCC High and DoD. Its status is Launched, in General Availability, with a target of March CY2026, on Desktop and Web. Microsoft lists the same feature for Worldwide under roadmap item 549286 (Launched, target February CY2026).

## Why it matters

For most tenants this is a usability change with a support angle. Users who built their filing around search folders will find them managed from Settings rather than where they used to be, and some will ask the help desk where they went. The new old mail and large mail types give users a built-in way to find mail they may want to clean up.

If nobody acts, the change reaches users with Search Folders visible, which is the policy default. The one decision for an administrator is whether any group of mailboxes should not have Search Folders at all; that is set per Outlook on the web mailbox policy, which covers new Outlook for Windows too.

## Risk assessment

**Data exposure**
- No change: a search folder shows items already in the user's own mailbox, so the new types read nothing the user could not already open.

**Security & identity**
- No change: the roadmap describes no new permissions, sharing or sign-in behaviour.

**Autonomy & actions**
- No change: search folders are views that the user creates; the roadmap describes no automatic action on mail.

**Change & support**
- Users who switch between classic Outlook and new Outlook may see different search folders. Exchange's developer documentation says search folders do not sync, so those created in online mode do not appear in cached mode; confirm how this plays out between new Outlook and classic Outlook in cached mode before advising users.
- The control is all or nothing. The Set-OwaMailboxPolicy reference describes `SearchFoldersEnabled` only as making Search Folders visible or not visible, with no setting for individual types or for the folder filter.

## Cost and licensing

**Licence.** Search folders are part of Outlook. Microsoft's page *Understand licensing in new Outlook for Windows* says that using the Outlook for Windows desktop app (classic or new) with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan gives access to the web and mobile versions of Outlook. The same page says users with Microsoft 365 frontline licences are required to use the web and mobile versions of Outlook.

**Meter.** None is documented for this feature.

**Indirect costs.** Help desk time and user communication about where search folders are now managed.

**Not yet published.** Microsoft publishes no separate licence or charge for the new search folder types at the time of writing (December 2026).

## Scope

- **Clouds:** GCC, GCC High and DoD, as the record lists them. Worldwide is roadmap item 549286.
- **Platforms:** Desktop and Web: the new Outlook for Windows and Outlook on the web.
- **Release phase:** General Availability; status Launched, target March CY2026.
- **Users:** anyone whose mailbox policy leaves Search Folders visible. Desktop use needs a plan that includes the desktop Microsoft 365 apps; frontline licence holders use the web version.
- **Admin roles:** the permissions for changing Outlook on the web mailbox policies are listed under the "Outlook on the web mailbox policies" entry in *Feature permissions in Exchange Online*.
- **Out of scope:** classic Outlook for Windows, which the record does not list.

## Governance guidance

### Before rollout
- Check whether any Outlook on the web mailbox policy in the tenant sets `SearchFoldersEnabled` to `$false`, using `Get-OwaMailboxPolicy` in Exchange Online PowerShell.
- Decide whether any group of mailboxes should not have Search Folders, and if so set `-SearchFoldersEnabled $false` on a dedicated policy rather than on OwaMailboxPolicy-Default.
- Brief the help desk that search folders in new Outlook and Outlook on the web are now managed from Settings, with new types for attachments, old mail and large mail.

### At rollout
- Assign the dedicated policy to the chosen mailboxes in the Exchange admin center or with `Set-CasMailbox -OwaMailboxPolicy`.
- Allow up to 60 minutes for a policy change to take effect before testing it on a pilot mailbox.
- Tell users who rely on search folders where to find them in Settings and how to limit one to specific folders.

### After rollout
- Track help desk tickets from users who move between classic Outlook and new Outlook and report missing search folders.
- Point users who need to free mailbox space at the old mail and large mail search folders.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Search Folders are visible in Outlook on the web and new Outlook for Windows</strong><br><small class="controls__note">Set per Outlook on the web mailbox policy; default $true. Covers Search Folders as a whole, not individual types. Changes might take up to 60 minutes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;MailboxPolicyIdParameter&gt; -SearchFoldersEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy applies to a mailbox</strong><br><small>User</small><br><small class="controls__note">The assigned policy controls both Outlook on the web and new Outlook for Windows for the user.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

`SearchFoldersEnabled` is set on the Outlook on the web mailbox policy, and Microsoft says most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so it cannot be set for one client and not the other. Microsoft's guide to mapping classic Outlook policies names this parameter as the new Outlook equivalent of the classic Group Policy settings for Search Folders. Microsoft Learn documents no Exchange admin center checkbox for Search Folders at the time of writing (December 2026), so the setting is changed in Exchange Online PowerShell; assigning the policy to mailboxes can be done in either place. Changes to these policies might take up to 60 minutes to take effect.

## Open questions

- Does setting `SearchFoldersEnabled` to `$false` also hide the search folder page in Settings and the new types in new Outlook for Windows, not only in Outlook on the web? Watch the Set-OwaMailboxPolicy reference.
- Which search folder types are included beyond mail with attachments, old mail and large mail? Watch Message center and Outlook support pages.
- Do search folders created in new Outlook appear in classic Outlook in cached mode, and the other way round?
- When a user deletes a message shown in one of the new search folders, is it deleted from its original folder? Watch the new Outlook support pages.

<!-- rationale
risk: Low. A search folder is a saved search over items already in the user's mailbox, so the new types and filters reach no new data; administrators can hide Search Folders through the Outlook on the web mailbox policy.
cost: Low. Search folders come with the Outlook licence users already need, and Microsoft publishes no separate licence or charge for the new types; the cost is user communication and help desk time.
impact: Medium. Users who rely on search folders in new Outlook for Windows or Outlook on the web find them managed from Settings and gain new types; other users notice little.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; front matter: clouds; What's changing; Scope: Clouds / availability: The roadmap lists GCC, GCC High and DoD for the change, with desktop and web presented together. | Found: "clouds": ["GCC", "GCC High", "DoD"]; "platforms": ["Desktop", "Web"] | Fix: Keep the roadmap clouds and platforms. Replace the summary with 'The roadmap lists new search folder options for GCC, GCC High and DoD; Microsoft scopes new Outlook for Windows to GCC. Search folders move into Settings and gain types such as old mail and large mail; brief users.' Add to Scope: 'Microsoft's government release notes scope new Outlook for Windows to GCC and say GCC-High and DoD labels may describe Outlook on the web.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc, which states 'Outlook for Windows (new) is currently scoped to GCC. However, many of the documented items may apply to the Outlook Web application as well, which explains the presence of GCC-High and DoD labels.'
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Mailbox policy assignment is at Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy in the Exchange admin center. | Found: In the Details flyout that opens, select Manage email apps settings under Email apps & mobile devices section. In the Manage settings for email apps flyout that opens, delete the existing value OwaMailboxPolicy-Default from the Outlook web app mailbox policy box. | Fix: Set controls[1].ui.path and the rendered table path to 'Recipients > Mailboxes > Manage mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Manage settings for email apps > Outlook web app mailbox policy'. The omitted labels are page and flyout headings, not missing selectable steps. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
- [supported, minor] Scope: Admin roles / role: Feature permissions in Exchange Online lists the permissions for managing Outlook on the web mailbox policies. | Found: Outlook on thew web mailbox policies | Organization Management <br> Recipient Management | Fix: Add 'Feature permissions in Exchange Online' to sources with URL https://learn.microsoft.com/exchange/permissions-exo/feature-permissions. Keep the existing permissions-pointer sentence. | Source: https://learn.microsoft.com/exchange/permissions-exo/feature-permissions
-->
