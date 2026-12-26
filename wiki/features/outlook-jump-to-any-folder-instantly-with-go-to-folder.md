---
title: "Outlook: Go to Folder finds and opens any mail folder by name, with Ctrl+Y"
slug: "outlook-jump-to-any-folder-instantly-with-go-to-folder"
roadmapId: 559801
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows and Outlook on the web can type part of a folder's name to jump to it, using Ctrl+Y or the account's context menu. A per-user convenience with no documented admin setting; awareness only."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Uses the licence Outlook already needs: new Outlook for Windows requires a plan that includes the desktop Microsoft 365 apps, and Business Basic gives web and mobile Outlook. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["outlook","new-outlook","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 559801"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559801"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-MailboxMessageConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-instantly-find-rules-quick-steps-and-more-by-name","outlook-sort-your-subfolders-from-a-to-z","outlook-expand-or-collapse-all-accounts-at-once"]
controls:
  - governs: "Whether users can open Go to Folder in new Outlook and Outlook on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting, mailbox policy parameter or mailbox configuration parameter for Go to Folder at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-12T22:47:48"
changes:
  - date: "2026-12-08"
    note: "New briefing: Go to Folder (Ctrl+Y) lets users find a mail folder by name; launched, listed in the August 14, 2026 new Outlook release notes, with no documented admin setting."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 43
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a8040ca395905399acbd9f5287f1abff"
---

## What's changing

Users can search for any folder in their mailbox by name and go straight to it, instead of scrolling the folder pane. The roadmap item says the Go to Folder feature opens with **Ctrl+Y** or from the accounts context menu, and that typing a few letters of the folder name is enough to jump there.

Microsoft's release notes for new Outlook for Windows list the change under **August 14, 2026**: "You can now open the Go to Folder dialog with Ctrl+Y or from the mailbox context menu." The release notes call it the mailbox context menu where the roadmap says accounts context menu. Beyond that line, Microsoft Learn does not describe the feature, so what follows about its behaviour is the roadmap's description.

The roadmap item is **Launched**, General Availability, with a target of **May CY2026**, for the Worldwide (Standard Multi-Tenant) cloud on the Desktop and Web platforms, and is tagged for new Outlook for Windows. The release notes date the new Outlook for Windows release to August 14, 2026, later than the roadmap's May CY2026 target.

## Why it matters

This is a navigation shortcut, and it matters to a tenant mainly through support. Users with deep folder trees, or with several accounts in the folder pane, are the ones who ask the service desk where a folder went; Go to Folder gives them a way to find it by name. The release notes describe it as something a user opens with Ctrl+Y or from the context menu, so it is used only when a user chooses to.

Microsoft Learn documents no admin setting for Go to Folder at the time of writing (December 2026), so there is nothing to configure. The work is a line in user communications and a service desk note.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes finding and opening folders in the user's mailbox, not access to folders or mailboxes the user could not already open.

**Security & identity**
- No change described: neither the roadmap item nor the release notes mention sign-in, permissions or delegation.

**Autonomy & actions**
- No mail action is described: the dialog takes the user to a folder. Moving, deleting or sharing mail is not part of the description.

**Change & support**
- Microsoft has not said whether the search covers folders in shared or delegate mailboxes and other accounts added to Outlook, so expect questions from users who manage several mailboxes.
- Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026); see the controls table.

## Cost and licensing

No licence specific to this feature is published. It is part of Outlook, so it takes Outlook's own licensing. The page *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, "you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps", and that the Business Basic plan provides access through the web and mobile versions of Outlook.

That page publishes no meter or separate charge for this feature. The indirect cost is a line in user communications and a service desk note.

## Scope

- **Clients:** the release notes for new Outlook for Windows list the feature. The roadmap item lists the Desktop and Web platforms and is tagged for new Outlook for Windows; it does not mention classic Outlook for Windows, Outlook for Mac or Outlook mobile.
- **Users:** anyone using those clients who opens Go to Folder. The licensing page says users with a Microsoft 365 Frontline licence are required to use the web and mobile versions of Outlook, so for them the Web platform is the one that applies.
- **Roles:** Microsoft Learn documents no admin setting for the feature.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. The release notes page states that new Outlook for Windows is currently not available in Azure Government.
- **Status:** Launched, General Availability, target May CY2026; in the new Outlook for Windows release notes on August 14, 2026.

## Governance guidance

### Before rollout
- Add a line to the next Outlook tips communication telling users they can press Ctrl+Y, or use the account's context menu, to find a folder by name.

### At rollout
- Try Go to Folder on a pilot user's new Outlook for Windows and Outlook on the web, and note whether it lists folders from shared mailboxes and other accounts in the folder pane.
- Add Go to Folder to the service desk knowledge article on lost or misplaced folders, with what the pilot showed.

### After rollout
- Watch the new Outlook for Windows release notes and Message center for changes to Go to Folder, such as an admin setting or a change of shortcut.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can open Go to Folder in new Outlook and Outlook on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting, mailbox policy parameter or mailbox configuration parameter for Go to Folder at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for Go to Folder at the time of writing (December 2026). The *Policy Management in new Outlook for Windows* page says most mailbox policies apply to both Outlook on the web and new Outlook for Windows, but neither the Set-OwaMailboxPolicy reference nor the Set-MailboxMessageConfiguration reference has a parameter for Go to Folder or for its keyboard shortcut. If Microsoft adds a control, expect it in Message center.

## Open questions

- Does Go to Folder search folders in shared and delegate mailboxes and in every account added to new Outlook, or only the mailbox whose context menu opened it?
- Has Go to Folder reached Outlook on the web as well as new Outlook for Windows? The release notes cover only new Outlook for Windows; watch the roadmap item and Message center.
- Does the dialog include folders in the online archive mailbox?
- Will Microsoft add an admin setting for the dialog or its shortcut? Watch the policy management page for new Outlook.

<!-- rationale
risk: Low. Go to Folder is a way to reach folders in the user's mailbox faster; the roadmap item and release notes describe navigation, not new access to mail or folders.
cost: Low. Microsoft publishes no separate licence or meter for this feature; it comes with the licence Outlook already needs, and the only cost is a line in user and service desk communications.
impact: Low. Only users who press Ctrl+Y or open the account's context menu meet the change; it is an optional way to navigate, used by people with long folder lists.
-->
