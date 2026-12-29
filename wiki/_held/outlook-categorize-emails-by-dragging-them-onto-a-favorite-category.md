---
title: "Outlook: apply a category by dragging email onto a category pinned to Favorites"
slug: "outlook-categorize-emails-by-dragging-them-onto-a-favorite-category"
roadmapId: 567319
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook can pin a colour category to Favorites in the folder pane and drag messages onto it to categorise them. It is a user-side shortcut with no admin setting documented; nothing to configure."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Part of Outlook. Microsoft's licensing page says new Outlook for Windows with a work address needs a plan that includes the desktop apps, and that Business Basic gives web and mobile Outlook. No licence specific to this feature is published."
audiences: ["end-user","change-adoption","m365-admin"]
tags: ["outlook","new-outlook","outlook-categories","user-experience"]
sources:
  - title: "Outlook: Categorize Emails by Dragging Them onto a Favorite Category"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567319"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Create and assign color categories in Outlook"
    url: "https://support.microsoft.com/office/use-categories-in-outlook-a0f709a4-9bd8-45d7-a2b3-b6f8c299e079"
    kind: "docs"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Create Outlook category"
    url: "https://learn.microsoft.com/graph/api/outlookuser-post-mastercategories?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["outlook-add-custom-flag-descriptions-for-clearer-follow-ups","outlook-keep-folders-expanded-when-you-restart-outlook","outlook-expand-or-collapse-all-accounts-at-once"]
controls:
  - governs: "Organisation or mailbox policy switch for dragging email onto a category in Favorites"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no policy for this gesture at the time of writing (December 2026)."
  - governs: "Which categories exist in a user's master category list"
    scope: "user"
    ui:
      surface: "Outlook (new Outlook or Outlook on the web)"
      path: "Settings > Accounts > Categories"
      docs: "https://support.microsoft.com/office/use-categories-in-outlook-a0f709a4-9bd8-45d7-a2b3-b6f8c299e079"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id|userPrincipalName}/outlook/masterCategories"
      docs: "https://learn.microsoft.com/graph/api/outlookuser-post-mastercategories?view=graph-rest-1.0"
    note: "User-side setting. The Graph call needs MailboxSettings.ReadWrite; the request body sets displayName and color."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-25T00:10:31"
changes:
  - date: "2026-12-04"
    note: "New briefing: drag-to-categorise onto Favorites categories, documented in the new Outlook release notes for 23 October 2026."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 34 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 43 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 45 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 41 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 42 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 42 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 41 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 38 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 42 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 45 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 41
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "30577d7fa8a880d5074d2adcb2c99118"
---

## What's changing

Users can add a colour category to **Favorites** in the Outlook folder pane and then drag messages onto it to apply that category, instead of right-clicking each message and choosing **Categorize**. The roadmap item describes it as pinning the category used most to Favorites and dropping emails on it to tag them in one motion.

Microsoft's release notes for new Outlook for Windows list the change under 23 October 2026: "You can now categorize items by dragging them onto a category in Favorites." The categories themselves are unchanged: they are the same user-defined colour categories users already create and rename under **Settings > Accounts > Categories**.

The roadmap item is marked Launched, with a target of October CY2026, General Availability, for the Worldwide (Standard Multi-Tenant) cloud. The record lists the Web platform and carries the #newoutlookforwindows tag, while the release note that documents it is in the new Outlook for Windows release notes.

## Why it matters

For a service owner this is a convenience change with little to govern. The roadmap describes a gesture each user sets up by pinning a category to Favorites, and Microsoft's categories article still documents the right-click **Categorize** route, so there is little to support or train for unless you want users to know about it.

It matters most where teams already use categories as a shared filing scheme, for example in a shared or delegated mailbox. A quicker way to apply categories makes them more likely to be used, so it is worth checking whether the gesture behaves the same in mailboxes users open through delegation before recommending it there.

## Risk assessment

**Data exposure**
- No change: the feature applies a label the user already has to mail the user can already see. Categories come from each user's master list of categories.

**Security & identity**
- No change: the roadmap describes users applying categories to their own email, and Microsoft describes no new sign-in, permission or app consent for it.

**Autonomy & actions**
- No change: nothing is categorised automatically; each category is applied by a user dragging a message.

**Change & support**
- Expect occasional help desk questions from users who drag mail onto a pinned category expecting a folder move. Microsoft's guidance notes that IMAP accounts do not support categories, so users with IMAP accounts added to Outlook cannot categorise those items this way either.

## Cost and licensing

The feature is part of Outlook, and Microsoft publishes no separate licence, price or meter for it at the time of writing (December 2026). The licence is the one a user already needs for Outlook. The [licensing page for new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that using the Outlook for Windows desktop app with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan provides the web and mobile versions of Outlook.

Indirect cost is limited to a line in user communications if you choose to promote it.

## Scope

- **Users:** anyone using new Outlook for Windows (per the release notes) or Outlook on the web (per the roadmap's platform list) with a mailbox that supports categories. Microsoft's categories guidance says IMAP accounts do not support categories.
- **Roles:** Microsoft documents no administrator setting for the gesture; each user pins categories to their own Favorites.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web on the roadmap record; the change also appears in the new Outlook for Windows release notes.
- **Rollout:** the roadmap status is Launched (target October CY2026); the release notes date it 23 October 2026.

## Governance guidance

### Before rollout
- Decide whether to mention the gesture in Outlook tips for teams that already file mail by category.
- Check with one delegate whether a category pinned from a shared or delegated mailbox can be applied by dragging, before recommending it to those teams.

### At rollout
- Tell help desk staff that a category pinned under Favorites applies a label and does not move the message.
- Point users to Microsoft's categories article for creating and renaming categories under Settings > Accounts > Categories.

### After rollout
- Use the Graph master category list API if you standardise category names for a team, so the categories users pin match across mailboxes.
- Watch the new Outlook release notes for any policy or behaviour change to Favorites categories.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Organisation or mailbox policy switch for dragging email onto a category in Favorites</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no policy for this gesture at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which categories exist in a user's master category list</strong><br><small>User</small><br><small class="controls__note">User-side setting. The Graph call needs MailboxSettings.ReadWrite; the request body sets displayName and color.</small></td><td data-label="Admin UI"><strong>Outlook (new Outlook or Outlook on the web)</strong><br>Settings › Accounts › Categories <a href="https://support.microsoft.com/office/use-categories-in-outlook-a0f709a4-9bd8-45d7-a2b3-b6f8c299e079" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id|userPrincipalName}/outlook/masterCategories</code> <a href="https://learn.microsoft.com/graph/api/outlookuser-post-mastercategories?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no organisation or mailbox policy that turns this gesture on or off at the time of writing (December 2026): the Set-OwaMailboxPolicy reference has no category parameter, and the new Outlook policy management page lists none for categories. Categories are each user's own; the Graph row below lets an administrator create categories in a user's master list with the MailboxSettings.ReadWrite permission, but it does not control whether the user pins them to Favorites.

## Open questions

- Does dragging onto a pinned category work for messages in shared or delegated mailboxes, and does it apply the mailbox owner's category? Watch the new Outlook release notes.
- Is the gesture available in Outlook on the web as well as new Outlook for Windows, given the roadmap lists Web and the release note is in the Windows notes? Check the Outlook on the web What's new pages.
- Does it apply to calendar items as well as email, since the release note says "items"? Watch Microsoft's categories article for an update.

<!-- rationale
risk: Low. The feature is a faster way to apply the existing colour categories to a user's own mail; it reads nothing new and moves no data out of the mailbox.
cost: Low. Microsoft publishes no separate licence or charge for this feature; it comes with the Outlook a user is already licensed for, so the only cost is telling users it exists.
impact: Low. Only users who choose to pin a category to Favorites notice the change; Microsoft's categories article still documents the right-click Categorize route.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing; Governance guidance: At rollout / admin-path: In new Outlook for Windows, users can create categories under Settings > Accounts > Categories. | Found: Searched: new Outlook create category Settings Accounts Categories; "new Outlook" "Settings > Accounts > Categories" "create". Read categories guidance and Q&A 12646478: the former gives Categorize > New category; the latter supports Settings creation only in OWA. | Fix: Replace 'create and rename under Settings > Accounts > Categories' with 'create through Categorize > New category and rename under Settings > Accounts > Categories'. Replace the matching At rollout bullet with 'Point users to Microsoft's categories article for creating categories through Categorize > New category and renaming them under Settings > Accounts > Categories.'
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The gesture leaves the scope of data access unchanged and reads nothing beyond mail the user can already see. | Found: Searched: Outlook category Favorites data access permissions; Outlook categorize emails dragging Favorites category license price meter permission consent data access move message. Read roadmap, release notes, categories guidance and outlookCategory; none states this data-access guarantee. | Fix: Replace the Data exposure bullet with 'The roadmap describes a user dragging an email onto an existing category in Favorites to apply that category.' Remove 'it reads nothing new' from the risk rationale. Keep the low-risk rating as analysis.
- [unsupported, major] Governance guidance: At rollout / behaviour: Dragging a message onto a category pinned in Favorites does not move the message. | Found: Searched: Outlook dragging category Favorites move message; Outlook categorize emails dragging Favorites category license price meter permission consent data access move message. Read roadmap, release notes, categories guidance and Use Favorites in Outlook; none states that the message stays put. | Fix: Replace the first At rollout bullet with 'Tell help desk staff that dropping a message onto a category pinned under Favorites applies that category.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing / behaviour: Favorites is in the Outlook folder pane. | Found: In Outlook, **Favorites** can be found at the top of the folder pane; it includes shortcuts to folders you frequently use. | Fix: Add https://support.microsoft.com/office/add-or-remove-folders-in-favorites-8913f2d0-b167-48cc-8983-86fa9b0d945f to sources for the existing folder-pane statement. | Source: https://support.microsoft.com/office/add-or-remove-folders-in-favorites-8913f2d0-b167-48cc-8983-86fa9b0d945f
- [supported, minor] What's changing; Risk assessment: Data exposure; Governance controls / behaviour: Outlook categories are user-defined categories maintained in a user's master list. | Found: The user defines categories in a master list, and can apply one or more of these user-defined categories to an item. | Fix: Add https://learn.microsoft.com/graph/api/resources/outlookcategory?view=graph-rest-1.0 to sources for the existing master-category explanation. | Source: https://learn.microsoft.com/graph/api/resources/outlookcategory?view=graph-rest-1.0
- [supported, minor] controls[1].ui; What's changing; Governance guidance: At rollout; Governance controls / admin-path: Settings > Accounts > Categories reaches category management in new Outlook and Outlook on the web. | Found: Select **Settings**![](../media/settings.png) > **Accounts** > **Categories**. 2. In the **Categories** pane, select **Edit** | Fix: The path reaches the correct management page but stops before its documented rename control. Extend controls[1].ui.path and the matching rendered path to 'Settings > Accounts > Categories > Edit (next to the category)'. | Source: https://support.microsoft.com/office/use-categories-in-outlook-a0f709a4-9bd8-45d7-a2b3-b6f8c299e079
- [supported, minor] Why it matters; Governance guidance: Before rollout / behaviour: Categories can be managed for shared mailboxes. | Found: When a shared mailbox is added as an account, it appears in the Account selector for each of the settings that are supported for shared mailboxes such as Categories, Notifications, Rules, and Automatic Replies. | Fix: Add https://support.microsoft.com/office/manage-shared-mailbox-settings-in-new-outlook-f6929a97-4fc6-4a52-b77d-5e596c6322b4 to sources for the shared-mailbox category context. Keep this gesture's behavior in shared or delegated mailboxes as an open question. | Source: https://support.microsoft.com/office/manage-shared-mailbox-settings-in-new-outlook-f6929a97-4fc6-4a52-b77d-5e596c6322b4
- [supported, minor] Risk assessment: Change & support; Scope: Users / availability: Microsoft's categories guidance says IMAP accounts do not support categories. | Found: If you are using Outlook with an IMAP account, you cannot assign categories to an item. The IMAP email account type does not support categories. | Fix: Replace the IMAP statements in Risk assessment and Scope with 'Microsoft documentation disagrees on IMAP category support: the categories article says IMAP accounts do not support categories, but the new Outlook for Windows release notes for 8 August 2025 announce category support for Google, Yahoo, IMAP and POP accounts. Neither passage establishes support for this particular gesture on those accounts.' Cite the already-listed release notes alongside the categories article. | Source: https://support.microsoft.com/office/use-categories-in-outlook-a0f709a4-9bd8-45d7-a2b3-b6f8c299e079
- [supported, minor] Risk assessment: Change & support / availability: The categories article's IMAP exclusion means those items cannot be categorized using this gesture. | Found: If you are using Outlook with an IMAP account, you cannot assign categories to an item. | Fix: Remove 'so users with IMAP accounts added to Outlook cannot categorise those items this way either'. The already-cited release notes for 8 August 2025 say 'Category support for Google, Yahoo, IMAP, and POP accounts: extended support for categories in mail and calendar to more account types.' Use the documentation-disagreement replacement specified for the IMAP guidance claim instead of a definite gesture exclusion. | Source: https://support.microsoft.com/office/use-categories-in-outlook-a0f709a4-9bd8-45d7-a2b3-b6f8c299e079
- [unsupported, minor] rationale: risk / behaviour: The feature moves no data out of the mailbox. | Found: Searched: Outlook category Favorites data access permissions; Outlook categorize emails dragging Favorites category license price meter permission consent data access move message. Read roadmap, release notes, categories guidance and outlookCategory; none states this mailbox-boundary guarantee. | Fix: Remove 'and moves no data out of the mailbox' from the risk rationale. Use 'The roadmap describes a user dragging an email onto an existing category in Favorites to apply that category' as its factual explanation.
- [supported, minor] What's changing; Governance guidance: At rollout / admin-path: Categories can be created under Settings > Accounts > Categories in Outlook on the web. | Found: While in OWA for the shared mailbox: Settings > Accounts > Categories, create a temporary test category (e.g., “Shared Test”), save, then close/reopen the new Outlook and test again. | Fix: The changed Q&A still supports this route for OWA, but is not in sources and does not establish creation through this route in new Outlook for Windows. Prefer the already-cited categories article's route: 'On the ribbon, select Categorize > New category.' Apply the creation-route replacement specified for new Outlook. | Source: https://learn.microsoft.com/answers/a/12646478
-->
