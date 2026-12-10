---
title: "OneDrive on the web: send new shortcuts to a dedicated Shortcuts folder"
slug: "onedrive-new-shortcuts-folder-option-when-adding-shortcuts"
roadmapId: 565028
topic: "modern-work"
products: ["OneDrive"]
summary: "When users add a shortcut in OneDrive on the web they can now send it to an automatically created Shortcuts folder instead of the root of My files. It is a user choice; no admin action is needed unless you want to turn shortcuts off entirely."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Part of OneDrive, which Microsoft's OneDrive service description says is included in Microsoft 365 and Office 365 plans and SharePoint plans, with web features in every plan. Nothing specific to the Shortcuts folder is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["onedrive","sharepoint","sync-app","user-experience","powershell","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 565028"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565028"
    kind: "roadmap"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Recommended sync app configuration"
    url: "https://learn.microsoft.com/sharepoint/ideal-state-configuration"
    kind: "learn"
  - title: "Sync in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-sync"
    kind: "learn"
  - title: "You can't sync a shared folder that's set as a shortcut in OneDrive sync app"
    url: "https://learn.microsoft.com/troubleshoot/sharepoint/sync/cannot-sync-shortcut-folder"
    kind: "learn"
videos: []
related: ["onedrive-upcoming-change-to-shared-folder-experience-in-microsoft-onedrive"]
controls:
  - governs: "Whether users can add shortcuts to shared folders in their OneDrive (Add shortcut to My files)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -DisableAddShortcutsToOneDrive $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Removes the whole option, so also the Shortcuts folder destination; folders already added stay on users' computers. Requires a SharePoint Online administrator."
  - governs: "Whether the Shortcuts folder destination is offered while shortcuts stay available"
    scope: "tenant"
    ui: null
    api: null
    note: "No separate switch documented at the time of writing (December 2026); the only lever is turning shortcuts off entirely."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-12-10"
    note: "New briefing: Shortcuts folder destination in OneDrive on the web, with the tenant switch that turns off shortcuts altogether."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 34 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 33
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "bd792fbed0ea192d25f4b7a9fd0d8eb4"
---

## What's changing

OneDrive on the web gains a second destination for shortcuts: when a user adds a shortcut to a shared file or folder, they can send it to a dedicated "Shortcuts" folder instead of the root of their OneDrive. Microsoft Learn does not describe this folder yet, so what follows about its behaviour is the roadmap item's description.

The roadmap item states that the folder is created automatically the first time a user chooses it, and that it is marked with a distinct colour and a building icon. The roadmap says it behaves like any other folder: users can move it, rename it, share it or remove it. The roadmap presents the destination as a choice each user makes when adding a shortcut.

The shortcut itself is the existing **Add shortcut to My files** feature, which places a link to a shared folder or SharePoint library folder in the user's OneDrive. Microsoft's sync guidance recommends shortcuts over the library **Sync** button because they work across all of a user's devices.

The roadmap record lists the item as Launched, General Availability, with a target of July CY2026, for OneDrive on the web in Worldwide, GCC, GCC High and DoD.

## Why it matters

This is a tidiness change for users who add many shortcuts: it keeps them out of the root of My files. The roadmap describes no new access to content. What changes for the service desk is where shortcuts may now sit, and that users can rename, move or delete the folder that holds them.

If nobody acts, the option appears for users when they add a shortcut on the web and is used only by those who pick it. The one tenant control Microsoft documents is a PowerShell switch that removes the **Add shortcut to My files** option altogether; there is no documented way to keep shortcuts while hiding only the new Shortcuts folder destination.

## Risk assessment

**Data exposure**
- The roadmap describes the folder as holding the shortcuts a user chooses to add, and describes no new access to content. The roadmap says the folder can be shared like any other folder; what a recipient of a shared Shortcuts folder can open is worth testing before users are told it is safe to share (see Open questions).

**Security & identity**
- No change described: the roadmap places the folder in the user's own OneDrive and mentions no new permission or sign-in.

**Autonomy & actions**
- No change: the roadmap says the folder is created the first time a user chooses it as a shortcut destination.

**Change & support**
- Shortcuts may now sit one level down instead of at the root of My files, and the folder can be renamed or removed, so expect "my shortcut has gone" calls. Microsoft's troubleshooting article also says a SharePoint library cannot be both synced and added as a shortcut, which users moving to shortcuts may run into.

## Cost and licensing

**Licence.** The feature is part of OneDrive on the web. The [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan, and its feature table marks web features as available in every plan type. Nothing specific to the Shortcuts folder is published there.

**Meter.** No meter or charge is published for this feature.

**Indirect costs.** Service desk time for users who lose track of shortcuts after renaming or removing the folder, and a short note to users.

## Scope

- **Users:** anyone who adds shortcuts in OneDrive on the web. The roadmap record lists only the Web platform, so the sync app and mobile apps are not named for this change.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Release:** General Availability, status Launched, target July CY2026.
- **Roles:** turning the underlying shortcut feature off takes `Set-SPOTenant`, which the reference says requires a SharePoint Online administrator.
- **Prerequisites:** the roadmap offers the destination when a user adds a shortcut, so it depends on the **Add shortcut to My files** option being available in the tenant.

## Governance guidance

### Before rollout
- Confirm whether your tenant has run `Set-SPOTenant -DisableAddShortcutsToOneDrive $true`; if it has, users do not have the **Add shortcut to My files** option from which the roadmap says this destination is chosen.
- Decide whether shortcuts to shared folders should stay available; if they should not, a SharePoint Online administrator runs `Set-SPOTenant -DisableAddShortcutsToOneDrive $true`, accepting that it removes the whole option and not only the Shortcuts folder.

### At rollout
- Tell users who add shortcuts on the web that they can now send them to a Shortcuts folder, and that renaming or deleting that folder affects the shortcuts inside it.
- Brief the service desk on the folder's appearance (distinct colour, building icon) so it can find shortcuts users report as missing.

### After rollout
- Test sharing a Shortcuts folder with a colleague who lacks access to one of its targets, and update user guidance with what they see.
- Remind users who both sync libraries and add shortcuts that Microsoft documents the same library cannot be used both ways.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can add shortcuts to shared folders in their OneDrive (Add shortcut to My files)</strong><br><small>Tenant</small><br><small class="controls__note">Removes the whole option, so also the Shortcuts folder destination; folders already added stay on users' computers. Requires a SharePoint Online administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -DisableAddShortcutsToOneDrive $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Shortcuts folder destination is offered while shortcuts stay available</strong><br><small>Tenant</small><br><small class="controls__note">No separate switch documented at the time of writing (December 2026); the only lever is turning shortcuts off entirely.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The only documented tenant control is the `Set-SPOTenant` switch, and it acts on the whole **Add shortcut to My files** option: the reference says that when it is set to `$true` the option is removed and folders already added remain on users' computers. It does not distinguish the root of My files from the new Shortcuts folder destination. Microsoft Learn documents no SharePoint admin center setting for shortcuts at the time of writing (December 2026). Running `Set-SPOTenant` requires a SharePoint Online administrator.

## Open questions

- What does a colleague see when a user shares their Shortcuts folder: the shortcuts, the target content, or nothing they lack access to? Watch the OneDrive support pages on shortcuts.
- Will Microsoft add a tenant setting that hides only the Shortcuts folder destination while keeping shortcuts? Watch Message center and the `Set-SPOTenant` reference.
- If a user renames or deletes the Shortcuts folder, does the next shortcut recreate a new "Shortcuts" folder or go to the renamed one?
- Will the Shortcuts folder destination reach the OneDrive sync app and mobile apps, which the roadmap record does not list?

<!-- rationale
risk: Low. The option only changes where a user's own shortcut is placed in their OneDrive; it is a choice each user makes, and the roadmap describes nothing new that it can read or share.
cost: Low. It is part of OneDrive on the web, which OneDrive's service description lists in every plan; no separate licence or meter is published, so the only cost is service desk and communication time.
impact: Low. Only users who add shortcuts on the web see the extra destination, and nothing moves unless they pick it.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].note; What's changing; Scope: Prerequisites; Governance guidance: Before rollout / applicability: The new destination is part of the existing Add shortcut to My files feature, so disabling that option also disables the Shortcuts folder destination. | Found: Searched: '"DisableAddShortcutsToOneDrive" "Shortcuts"', '"Shortcuts" "folder" "Set-SPOTenant" destination Microsoft Graph'. Opened Set-SPOTenant and Add shortcuts support: neither identifies the new destination; support explicitly excludes individual files from Add shortcut to My files. | Fix: Describe the existing control without asserting its effect on the new destination. Replace controls[0].note with 'Disables the existing Add shortcut to My files option; folders already added remain on users' computers. Requires a SharePoint Online administrator. Microsoft has not documented its effect on the new Shortcuts folder destination.' Replace the third paragraph's opening sentence in What's changing with 'For existing shared-folder shortcuts, Add shortcut to My files adds a shortcut to the user's OneDrive.' Remove Scope's Prerequisites bullet and the assertions in both Before rollout bullets that this command removes the new destination. In the summary, replace 'no admin action is needed unless you want to turn shortcuts off entirely' with 'the roadmap describes an optional destination'. In controls[1].note, remove '; the only lever is turning shortcuts off entirely'. Keep the existing command and its documented shared-folder behaviour, but remove any remaining assertion that it is confirmed to disable this new destination.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: existing shortcut background / behaviour: The existing Add shortcut to My files feature adds shared folders or SharePoint library folders to the user's OneDrive. | Found: When someone shares a folder in Microsoft OneDrive, SharePoint, or Teams, you can add a shortcut to the shared folder in your OneDrive to easily find and work with the files. | Fix: Add 'Add shortcuts to shared folders in OneDrive' to sources: https://support.microsoft.com/office/add-shortcuts-to-shared-folders-in-onedrive-for-work-or-school-d66b1347-99b7-4470-9360-ffc048d35a33. | Source: https://support.microsoft.com/office/add-shortcuts-to-shared-folders-in-onedrive-for-work-or-school-d66b1347-99b7-4470-9360-ffc048d35a33
-->
