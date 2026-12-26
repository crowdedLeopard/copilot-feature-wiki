---
title: "Outlook: more Search Folder types, folder filters and Search Folders in Settings (Worldwide)"
slug: "outlook-new-search-folder-types-549286"
roadmapId: 549286
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook for Windows and Outlook on the web gain Search Folder types such as Mail with attachments, Old mail and Large mail, folder filters, and a Settings home for Search Folders. Launched for Worldwide; no admin action is required."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Part of Outlook. Using new Outlook for Windows with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps. Microsoft publishes no licence or charge specific to these Search Folder types."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","new-outlook","exchange","user-experience","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 549286"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=549286"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap 549287"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=549287"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/troubleshoot/outlook/installation/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-web-app-mailbox-policies"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Work with search folders by using EWS in Exchange"
    url: "https://learn.microsoft.com/exchange/client-developer/exchange-web-services/how-to-work-with-search-folders-by-using-ews-in-exchange"
    kind: "learn"
videos: []
related: ["outlook-instantly-find-rules-quick-steps-and-more-by-name","outlook-multi-account-search"]
controls:
  - governs: "Whether Search Folders are visible to users of an Outlook on the web mailbox policy"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -SearchFoldersEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "$true (default) shows Search Folders; $false hides them. Applies to mailboxes under the policy; changes can take up to 60 minutes."
  - governs: "Which individual Search Folder types users can create"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no per-type control at the time of writing (December 2026); SearchFoldersEnabled covers Search Folders as a whole."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-12-07"
    note: "New briefing: Worldwide launch of new Search Folder types, folder filters and Search Folders in Settings, with the SearchFoldersEnabled policy control."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 48 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: removed unsupported statements that Search Folders reach no new data and that the change adds no sign-in, permission or sharing mechanism; added two sources."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 50
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8bcad95173cefb5457f7ddc3381ff69c"
---

## What's changing

Search Folders (saved searches that show matching mail from across the mailbox as if it were one folder) get more built-in types and a new home in new Outlook for Windows and Outlook on the web. The roadmap item states that Search Folders move to the Settings experience, that supported types expand to include Mail with attachments, Old mail, Large mail "and more", and that users can filter a Search Folder by specific folders.

Microsoft Learn has no page about this feature itself, so what follows about its behaviour is the roadmap's description. Microsoft's release notes for new Outlook for Windows list it under 23 January 2026: "Search folders: Added new options, including scoping to specific folders." The same release notes state that features in them roll out to all versions automatically. A later entry, dated 16 October 2026, adds that Search Folders now expire automatically and can be restored when needed.

This roadmap item covers the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web, with status Launched, release phase General Availability and a target of February CY2026. Microsoft lists the same feature for GCC, GCC High and DoD under a separate roadmap item, 549287, with a target of March CY2026. The release-notes date (January 2026) is a month earlier than the roadmap target.

## Why it matters

For most tenants this is a user-experience change, not a governance one. Search Folders display mailbox items matching their search scope and criteria, so the new types (attachments, age, size) and the folder filter change how people find mail. The visible change for support staff is that managing Search Folders now sits in Settings, and that Search Folders now expire automatically, which may prompt "my Search Folder disappeared" calls.

If nobody acts, users get the new options: the release notes say these features roll out automatically, and Search Folders are visible by default in Outlook on the web mailbox policies.

## Risk assessment

**Data exposure**
- Search Folders display mailbox items matching their search scope and criteria.

**Security & identity**
- Microsoft's roadmap description does not mention changes to sign-in, permissions or sharing.

**Autonomy & actions**
- No change: Search Folders filter and display mail; Microsoft describes no actions they take on items.

**Change & support**
- Moving Search Folders into Settings changes where users create and manage them; help desk scripts that describe the old location will be out of date.
- Search Folders now expire automatically (release notes, 16 October 2026); users who rely on long-lived Search Folders should know they can restore them.
- The only documented admin control is all-or-nothing: `SearchFoldersEnabled` in an Outlook on the web mailbox policy shows or hides Search Folders entirely, not individual types.

## Cost and licensing

**Licence.** Using the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps (Understand licensing in new Outlook for Windows). That page also says Frontline-licensed users must use the web and mobile versions of Outlook. Microsoft publishes no licence, add-on or charge specific to these Search Folder types at the time of writing (December 2026).

**Meter.** None is documented for this feature.

**Indirect costs.** Help desk time for questions about the move to Settings and about Search Folders expiring, and updates to user guidance.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists. GCC, GCC High and DoD are covered by roadmap item 549287.
- **Platforms:** Desktop (new Outlook for Windows) and Web (Outlook on the web), per the record. Classic Outlook for Windows is not named in the record.
- **Users:** anyone whose mailbox can show Search Folders. In Outlook on the web mailbox policies, Search Folders are visible by default.
- **Licences:** new Outlook for Windows needs a plan with the Microsoft 365 desktop apps; Frontline-licensed users use the web and mobile versions of Outlook.
- **Rollout:** listed in the new Outlook for Windows release notes under 23 January 2026; those notes state their features roll out to all versions automatically.
- **Admin role:** changing an Outlook on the web mailbox policy needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Check whether any Outlook on the web mailbox policy sets `SearchFoldersEnabled` to `$false`; users under that policy will not see the new types.
- Update help desk articles that describe where Search Folders are created, pointing to the Settings experience.

### At rollout
- Tell users of new Outlook and Outlook on the web which Search Folder types are now available, and that a Search Folder can be filtered to specific folders.
- Warn users that Search Folders now expire automatically and can be restored.

### After rollout
- Track help desk tickets about missing or expired Search Folders, and refresh guidance if they recur.
- Watch the new Outlook for Windows release notes for further Search Folder changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Search Folders are visible to users of an Outlook on the web mailbox policy</strong><br><small class="controls__note">$true (default) shows Search Folders; $false hides them. Applies to mailboxes under the policy; changes can take up to 60 minutes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -SearchFoldersEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which individual Search Folder types users can create</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no per-type control at the time of writing (December 2026); SearchFoldersEnabled covers Search Folders as a whole.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

`SearchFoldersEnabled` is set per Outlook on the web mailbox policy; in Exchange Online the default policy is named OwaMailboxPolicy-Default. Its reference describes it for Outlook on the web, and Microsoft's guide to mapping classic Outlook policies names it as the new Outlook counterpart for the classic Search Folder policies. Microsoft notes that most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so one cannot be enabled on one client and not the other. Policy changes might take up to 60 minutes to take effect. The setting hides or shows Search Folders as a whole; Microsoft documents no setting that limits individual Search Folder types.

## Open questions

- Which Search Folder types make up the "and more" in the roadmap description, and does any of them reach beyond the user's own mailbox (for example shared or archive mailboxes)? Watch the new Outlook release notes and Microsoft Support articles.
- After how long do Search Folders expire, and can users or administrators change that period? Watch the new Outlook for Windows release notes.
- Does `SearchFoldersEnabled = $false` also hide Search Folders in the Settings experience of new Outlook for Windows? Watch the Set-OwaMailboxPolicy reference.
- Will Microsoft add a per-type setting so administrators can hide individual Search Folder types? Watch Message center.

<!-- rationale
risk: Low. Search Folders display mailbox items matching their search scope and criteria; the change adds ways to filter them and moves their management into Settings.
cost: Low. New Outlook for Windows needs a plan that includes the Microsoft 365 desktop apps; Microsoft publishes no separate licence or charge for these Search Folder types. The only cost shown is help desk and communication time.
impact: Low. Users who build Search Folders in new Outlook or Outlook on the web notice the new types and the move to Settings; other users see no change.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; Scope: Licences; rationale: cost / licensing: Using classic or new Outlook for Windows with a Microsoft 365 organisational address needs a plan including the desktop Microsoft 365 apps. | Found: you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps. Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: Clarify licensing.notes, Cost and licensing, Scope: Licences and the cost rationale: 'For single-account use, classic or new Outlook for Windows with a Microsoft 365 organisational address needs a plan including the desktop Microsoft 365 apps. Once a qualifying account is added, secondary accounts such as Business Basic or E1 can also be added.' Retain https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
-->
