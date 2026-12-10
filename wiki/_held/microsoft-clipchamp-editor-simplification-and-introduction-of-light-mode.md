---
title: "Microsoft Clipchamp: simplified video editor layout and a light mode option"
slug: "microsoft-clipchamp-editor-simplification-and-introduction-of-light-mode"
roadmapId: 476490
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "Microsoft plans a simplified Clipchamp editor with more room on the stage, plus a choice of Light or Dark scheme. It affects people who edit video in Clipchamp. No admin setting is documented; refresh user guidance."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Clipchamp Standard is included with Microsoft 365 E3, E5, Business Standard, Business Premium and Office 365 E3, E5, Business Standard, Business Premium (Clipchamp service description). Nothing specific to this change is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["clipchamp","user-experience","adoption","licensing"]
sources:
  - title: "Microsoft 365 Roadmap item 476490"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=476490"
    kind: "roadmap"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Current features and upcoming roadmap for Clipchamp in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/features-clipchamp"
    kind: "learn"
  - title: "Clipchamp FAQ"
    url: "https://learn.microsoft.com/clipchamp/faq"
    kind: "learn"
  - title: "Product names and service plan identifiers for licensing"
    url: "https://learn.microsoft.com/entra/identity/users/licensing-service-plan-reference"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-camera-update","microsoft-clipchamp-new-text-and-shape-animations-in-the-video-editor","microsoft-clipchamp-updated-clipchamp-video-start-page","licensing"]
controls:
  - governs: "Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > user or group > apps and services"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId \"<UPN>\" -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    note: "Removes Clipchamp as a whole, not only this change. $addLicenses carries the SkuId and DisabledPlans. License or User Administrator in the admin center."
  - governs: "Organisation-wide setting for the editor layout or its Light or Dark scheme"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such Clipchamp setting at the time of writing (December 2026); the roadmap describes the scheme as each person's choice."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2025-01-24T00:00:21"
changes:
  - date: "2026-12-10"
    note: "New briefing: planned Clipchamp editor simplification and light mode, with Clipchamp licence inclusion and the service plan control that decides who has the editor."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 35 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 35
  confirmed: 34
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "f67b63534e29344ac870d2f9fb45b01d"
---

## What's changing

Microsoft plans to simplify the editing experience in the Microsoft Clipchamp video editor and give people more space on the stage, according to the roadmap item. The same item introduces light mode: people will be able to choose whether they view the Clipchamp editor in a Light or Dark scheme.

Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description. The roadmap does not list which panels, menus or buttons move or are removed, which scheme is shown before a user chooses, or whether the simplified layout replaces the current one for every user on arrival.

The roadmap item is marked **In development**, with a target of February CY2025, release phase General Availability, for the Desktop and Web platforms and the Worldwide (Standard Multi-Tenant) cloud. That target has passed while the record still shows In development; the record was last modified on 24 January 2025, so check Message center for a rollout notice before planning around a date.

## Why it matters

This is a change users see rather than one administrators configure. The editor is part of Clipchamp, which Microsoft's service description says is included in several Microsoft 365 and Office 365 plans, so in many tenants anyone who edits video could meet the new layout. Microsoft has not stated whether the simplified editor reaches users automatically or which colour scheme is shown first; no source says that what Clipchamp can access or share will change.

The practical effect is on support and training. Internal guides, screenshots and recorded walkthroughs that show the current editor layout may stop matching what users see, and help desks should expect "where has this button gone" questions when the layout changes. Light mode is described as an option each person chooses, so it changes nothing for a user until they pick it.

## Risk assessment

**Data exposure**
- No change described: the roadmap item changes the editor's layout and colour scheme, not where projects are stored. Microsoft documents that Clipchamp video projects are stored on OneDrive or SharePoint, where existing sharing and retention settings apply.

**Security & identity**
- No change described: the item adds no sign-in, permission or connection.

**Autonomy & actions**
- No change described: the roadmap item mentions no automated action.

**Change & support**
- Users who know the current editor will find a simplified layout with more stage space. Microsoft Learn does not list what moves, so update internal guides by checking the editor in your own tenant once the change appears.
- Light mode is described as an option people choose between Light and Dark. Microsoft Learn documents no admin setting to fix the scheme for the organisation at the time of writing (December 2026).

## Cost and licensing

Microsoft's Clipchamp service description states that "Clipchamp Standard is included for users subscribed to" Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard. It adds that a premium add-on is available for those users and that both Standard and Premium are also sold as stand-alone subscriptions. The service description's feature table does not list the editor layout or light mode as separate features.

The roadmap item mentions no new charge, and Microsoft publishes no price or meter specific to this change. The indirect cost is the time to refresh user guides, screenshots and training material for the new layout.

## Scope

- **Users:** people with Clipchamp who edit video in the Clipchamp editor. Clipchamp Standard comes with the Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium plans listed in the service description.
- **Platforms:** Desktop and Web, as the roadmap record lists.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. No US Government cloud is listed on the item.
- **Rollout:** target February CY2025, status In development.
- **Prerequisites:** the roadmap item states none.

## Governance guidance

### Before rollout
- Check which users hold the Microsoft Clipchamp service plan (Microsoft 365 admin center > Billing > Licenses), so you know who will see the new editor.
- List internal guides, screenshots and training videos that show the Clipchamp editor layout, and assign an owner to update them.
- Watch Message center for a Clipchamp notice about the editor change, since the roadmap target has passed without a status change.

### At rollout
- Open the editor in a test account and record which controls have moved, before updating help-desk scripts.
- Tell video creators that a Light or Dark scheme can be chosen in the editor, as the roadmap describes.

### After rollout
- Replace outdated editor screenshots in internal guides and training material.
- Review help-desk tickets about the Clipchamp editor for a few weeks to spot steps that users cannot find in the new layout.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users have the Microsoft Clipchamp service plan, and so the Clipchamp editor</strong><br><small>User</small><br><small class="controls__note">Removes Clipchamp as a whole, not only this change. $addLicenses carries the SkuId and DisabledPlans. License or User Administrator in the admin center.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › user or group › apps and services <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &quot;&lt;UPN&gt;&quot; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Organisation-wide setting for the editor layout or its Light or Dark scheme</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such Clipchamp setting at the time of writing (December 2026); the roadmap describes the scheme as each person's choice.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Clipchamp setting for the editor layout or its colour scheme at the time of writing (December 2026). The control in the table decides whether a user has the Microsoft Clipchamp service plan at all; removing it removes Clipchamp, not just this change. Assigning licences and changing a user's apps and services needs at least the License or User Administrator role. In PowerShell, DisabledPlans in -AddLicenses overwrites the user's existing disabled plans, so merge the current list first.

## Open questions

- Does the simplified editor replace the current layout for every user automatically, or is there a period when both are available? Watch Message center and the Clipchamp roadmap entry.
- Which scheme does the editor show before a user chooses Light or Dark, and does it follow the operating system or browser setting?
- Which editor panels, menus or buttons move or are removed in the simplified layout?
- When will the change reach tenants, given the February CY2025 target has passed and the item is still In development?

<!-- rationale
risk: Low. The roadmap item describes a layout change and a colour scheme choice in the editor; it mentions no new data access, sharing or automated action.
cost: Low. Clipchamp Standard is included with Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium; the only cost the sources show is the time to update guides and training.
impact: Medium. People who edit video in the Clipchamp editor will notice the changed layout; others in the tenant are not affected.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: final sentence / default: Light mode changes nothing for a user until they pick it. | Found: Searched: 'Clipchamp editor light dark mode default system theme simplified layout automatic rollout' and '"Clipchamp" "light mode"'; read the roadmap and Learn Clipchamp features, FAQ and service description. A choice is stated, but no initial scheme or unchanged-until-chosen guarantee. | Fix: Replace the final sentence of Why it matters with: "Light mode is described as an option each person chooses." Remove the unsupported conclusion that it changes nothing until selected; retain defaultState: unknown.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / applicability: Existing retention settings apply to Clipchamp projects stored in OneDrive or SharePoint. | Found: Video files and editing projects you own are stored in your OneDrive/SharePoint and can get managed like any other file type. ... You get all the core management capabilities that other file types in Microsoft 365 have, such as archiving and versions, eDiscovery, Legal Hold, Retention policies | Fix: Add https://learn.microsoft.com/clipchamp/ to sources to support the statement that existing retention settings apply to editing projects. | Source: https://learn.microsoft.com/clipchamp/
-->
