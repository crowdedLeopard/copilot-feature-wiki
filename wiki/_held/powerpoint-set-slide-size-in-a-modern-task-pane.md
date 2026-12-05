---
title: "PowerPoint for Mac: change slide size from a task pane with social media presets"
slug: "powerpoint-set-slide-size-in-a-modern-task-pane"
roadmapId: 573150
topic: "modern-work"
products: ["PowerPoint"]
summary: "PowerPoint for Mac users are to change slide size from a new task pane with common sizes, social media presets and custom dimensions. No admin setting is documented; tell Mac users and the help desk before it arrives."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "November CY2026"
previewDate: "October CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "PowerPoint for Mac needs a Microsoft 365 (or Office 365) subscription to activate, and some plans, such as Office 365 E1 and Microsoft 365 Business Basic, do not include the downloadable apps. Nothing licence-specific to the slide size task pane is published."
audiences: ["m365-admin","change-adoption"]
tags: ["powerpoint","macos","microsoft-365-apps","microsoft-autoupdate"]
sources:
  - title: "PowerPoint: Set slide size in a modern task pane"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573150"
    kind: "roadmap"
  - title: "Let Mac users choose Microsoft 365 Insider for themselves by using Microsoft AutoUpdate (MAU)"
    url: "https://learn.microsoft.com/microsoft-365-apps/insider/deploy/microsoft-autoupdate"
    kind: "learn"
  - title: "Provide Mac users with Microsoft 365 Insider by using a preference"
    url: "https://learn.microsoft.com/microsoft-365-apps/insider/deploy/preference"
    kind: "learn"
  - title: "Configuring Preferences for Microsoft AutoUpdate (MAU) in Microsoft 365 Enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/mau-preferences"
    kind: "learn"
  - title: "Compare Microsoft 365 Insider channels"
    url: "https://learn.microsoft.com/microsoft-365-apps/insider/compare-channels"
    kind: "learn"
  - title: "Deploy Office for Mac from the Mac App Store"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/deploy-mac-app-store"
    kind: "learn"
  - title: "Overview of activation for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/overview-of-activation-for-office-for-mac"
    kind: "learn"
  - title: "Release notes for Office for Mac"
    url: "https://learn.microsoft.com/officeupdates/release-notes-office-for-mac"
    kind: "learn"
  - title: "Set per-app preference for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/set-preference-per-app"
    kind: "learn"
  - title: "Deploy updates for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/deploy-updates-for-office-for-mac"
    kind: "learn"
videos: []
related: ["powerpoint-present-with-ease-using-a-modernized-presenter-view-577178","powerpoint-present-with-confidence-on-a-single-screen-in-slide-show"]
controls:
  - governs: "Which update channel Office for Mac apps, PowerPoint included, receive builds from"
    scope: "user"
    ui:
      surface: "Microsoft AutoUpdate (user's Mac)"
      path: "Help > Check for Updates > Advanced... > Current Channel (Preview)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/insider/deploy/microsoft-autoupdate"
    api:
      kind: "other"
      call: "com.microsoft.autoupdate2 ChannelName = Preview"
      docs: "https://learn.microsoft.com/microsoft-365-apps/mac/mau-preferences"
    note: "Default Current. Accepted values include Current, Preview and Beta; Beta isn't supported. Decides when builds arrive, not whether this feature shows. Mac App Store installs use Current Channel only."
  - governs: "Whether the slide size task pane is available in PowerPoint for Mac"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting, Cloud Policy setting or Mac preference for this feature is documented at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-19T23:15:15"
changes:
  - date: "2026-12-05"
    note: "First briefing for this roadmap item: a PowerPoint for Mac slide size task pane, with the Mac update channel controls that decide when early builds arrive."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 47 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 40
  unconfirmed: 3
  contradicted: 4
  attempts: 1
  hash: "1ce54e6401199f78229e1e6716ac749c"
---

## What's changing

Microsoft plans to let PowerPoint for Mac users change slide size from a task pane at the side of the window, with the slides updating as the size changes. The roadmap item states that users will be able to choose common slide sizes, including new social media presets, or enter custom dimensions.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said whether the task pane replaces the existing way of changing slide size, which presets it offers, or what happens to content on slides that are resized. The Office for Mac release notes do not list the feature at the time of writing (December 2026).

The roadmap item is **In development**, with a preview target of October CY2026 and a general availability target of November CY2026. Both target months have passed while the record still shows In development, so treat the dates as targets that have slipped rather than as a release that has happened.

## Why it matters

This is a change to how Mac users do a routine task, not a change to data or identity. The service-owner work is communication: help desk scripts, training material and screenshots that show the old way of changing slide size will go out of date for Mac users, and Mac and Windows users in the same team may describe different steps.

Microsoft has not stated whether the task pane appears for everyone on arrival. No source says existing presentations change, and resizing remains something a user chooses to do. Expect the first users to meet it on Macs that take early builds from Current Channel (Preview) or Beta Channel, if Microsoft ships the preview there.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes no new data the task pane reads, stores or sends.

**Security & identity**
- No change described: the item names no new sign-in, permission or connection.

**Autonomy & actions**
- No change: resizing is started by the user. Microsoft has not said whether picking a new size rescales existing slide content or asks first, so template owners should check that before resized branded decks circulate.

**Change & support**
- The slide size steps differ between Mac and other platforms once this lands, because the roadmap item lists only Mac. Expect questions from mixed Mac and Windows teams.
- No admin setting to keep the previous experience is documented (see the controls table). The way to stage it is the Mac update channel: the Microsoft AutoUpdate (MAU) ChannelName preference defaults to Current, and Preview provides a preview of official releases.

## Cost and licensing

- **Licence:** the Deploy Office for Mac from the Mac App Store page states that Word, Excel, PowerPoint and Outlook require a Microsoft 365 (or Office 365) subscription to activate, and that some subscriptions, such as Office 365 E1 and Microsoft 365 Business Basic, don't include the downloadable Office apps. The Overview of activation for Office for Mac page says a user who has not been assigned a licence can't activate and use Office on their Mac. The task pane is a feature of PowerPoint for Mac, so it falls under that requirement.
- **Meter:** none is documented for this feature.
- **Specific to this feature:** Microsoft publishes no separate licence, add-on or price for the slide size task pane at the time of writing (December 2026).
- **Indirect costs:** updating help desk scripts and Mac training material, and any time spent checking resized branded templates.

## Scope

- **Platform:** Mac only, as the roadmap item lists it. Windows, the web and mobile are not on this item.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phases:** Preview and General Availability, per the record.
- **Users:** PowerPoint for Mac users on a Microsoft 365 or Office 365 subscription that includes the desktop apps.
- **Rollout mechanics:** Office for Mac updates arrive through Microsoft AutoUpdate. The Microsoft 365 Insider channels, Current Channel (Preview) and Beta Channel, give early access to features; Beta Channel isn't supported. Installations from the Mac App Store can use only Current Channel.
- **Roles:** no admin role is named for this feature, because no admin setting is documented for it.

## Governance guidance

### Before rollout
- Check which Macs take early builds by reviewing the ChannelName value in your MAU configuration profiles; Macs set to Preview or Beta are where preview features appear first.
- Set ChannelName to Preview for a small group of presentation-heavy users, such as communications or design staff, so they can confirm whether the slide size task pane is in the preview and report back.
- Brief the help desk that PowerPoint for Mac users may change slide size from a task pane with social media presets, and that this roadmap item does not cover Windows or the web.

### At rollout
- Watch the Office for Mac release notes for the slide size task pane and record the version that carries it for help desk use.
- Ask template owners to resize a copy of a branded template with the new pane and confirm what happens to existing layouts before users do it on live decks.

### After rollout
- Update Mac-specific training material and screenshots that show how to change slide size.
- Review help desk tickets about slide size from Mac users and add the common answers to your knowledge base.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which update channel Office for Mac apps, PowerPoint included, receive builds from</strong><br><small>User</small><br><small class="controls__note">Default Current. Accepted values include Current, Preview and Beta; Beta isn't supported. Decides when builds arrive, not whether this feature shows. Mac App Store installs use Current Channel only.</small></td><td data-label="Admin UI"><strong>Microsoft AutoUpdate (user's Mac)</strong><br>Help › Check for Updates › Advanced... › Current Channel (Preview) <a href="https://learn.microsoft.com/microsoft-365-apps/insider/deploy/microsoft-autoupdate" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>com.microsoft.autoupdate2 ChannelName = Preview</code> <a href="https://learn.microsoft.com/microsoft-365-apps/mac/mau-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the slide size task pane is available in PowerPoint for Mac</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting, Cloud Policy setting or Mac preference for this feature is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting in Microsoft Learn turns the slide size task pane on or off at the time of writing (December 2026); the controls table records that gap. The update channel row decides when a Mac receives new builds, not whether this feature appears in them. The ChannelName key is CFPreferences-compatible and can be set through Mac management software such as Jamf Pro. The same MAU page documents DisableInsiderCheckbox, which when set to TRUE disables the pull-down users would otherwise use to pick Beta or Preview themselves. Installations from the Mac App Store stay on Current Channel.

## Open questions

- Does the task pane replace the existing way to change slide size on Mac, or sit beside it? Watch the PowerPoint for Mac release notes.
- When a user picks a social media preset or custom size, are existing slides rescaled automatically or does PowerPoint ask first?
- Will Microsoft add a preference or Cloud Policy setting to keep the previous slide size experience? Watch the Office for Mac preference pages.
- Does the feature reach Office LTSC for Mac 2024, or only Microsoft 365 subscriptions?
- With both target months passed, which Office for Mac version will carry the general release? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. The roadmap item describes a new way to change an existing presentation setting in PowerPoint for Mac, and describes no new data access, sharing or automated action.
cost: Low. Microsoft publishes no separate licence or meter for the task pane; PowerPoint for Mac already needs a Microsoft 365 or Office 365 subscription with the desktop apps. The cost is help desk and guidance time.
impact: Low. Only PowerPoint for Mac users who change slide size will meet the task pane; the roadmap item lists Mac as its only platform.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing / behaviour: This task pane is located at the side of the window. | Found: Searched: PowerPoint Mac slide size modern task pane social media presets default resizing rollout; "PowerPoint" "slide size" "task pane". Read roadmap and Mac release notes; search describes add-in panes, not this feature's placement. | Fix: Remove 'at the side of the window' from the opening sentence; the roadmap documents a task pane without specifying its placement.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: PowerPoint for Mac requires a Microsoft 365 or Office 365 subscription to activate, regardless of installation source. | Found: How you activate Office for Mac depends on whether your organization has a Microsoft 365 plan or has a volume license agreement. | Fix: Replace the blanket requirement in licensing notes, Cost and licensing and the cost rationale with: 'PowerPoint downloaded from the Mac App Store requires a Microsoft 365 or Office 365 subscription to activate. Other Office for Mac installations can also use volume licensing. Entitlement to this new pane in Office LTSC for Mac is not yet published.' Cite https://learn.microsoft.com/microsoft-365-apps/mac/deploy-mac-app-store and https://learn.microsoft.com/microsoft-365-apps/mac/overview-of-activation-for-office-for-mac. | Source: https://learn.microsoft.com/microsoft-365-apps/mac/overview-of-activation-for-office-for-mac
- [contradicted, blocker] controls[0].ui; Governance controls table / admin-path: In Microsoft AutoUpdate, follow Help > Check for Updates > Advanced... > Current Channel (Preview). | Found: Open any app, such as Word, and then select Check for Updates on the Help menu. In the Microsoft AutoUpdate dialog that appears, select Advanced... | Fix: Set controls[0].ui.surface to 'PowerPoint for Mac' and retain path 'Help > Check for Updates > Advanced... > Current Channel (Preview)'. This route starts in an Office app and then opens Microsoft AutoUpdate, not in Microsoft AutoUpdate's own Help menu. Keep the existing docs URL and update the rendered table. | Source: https://learn.microsoft.com/microsoft-365-apps/insider/deploy/microsoft-autoupdate
- [contradicted, blocker] controls[0].api; Governance controls table / command: The automation call to select Preview is com.microsoft.autoupdate2 ChannelName = Preview. | Found: You can also use the following terminal commands to achieve the same goal on a single device: defaults write com.microsoft.autoupdate2 ChannelName -string Custom | Fix: Replace controls[0].api.call with 'defaults write com.microsoft.autoupdate2 ChannelName -string Preview' and controls[0].api.docs with 'https://learn.microsoft.com/microsoft-365-apps/mac/mau-configure-organization-specific-updates'. Add that page to sources. The command syntax is documented there; Preview is an accepted ChannelName value on the already cited MAU preferences page. Update the rendered table. | Source: https://learn.microsoft.com/microsoft-365-apps/mac/mau-configure-organization-specific-updates
- [contradicted, blocker] Scope: Rollout mechanics / behaviour: Office for Mac updates arrive through Microsoft AutoUpdate without an installation-source exception. | Found: When Office apps are deployed through the Mac App Store, it's the sole responsibility of the App Store to keep those apps up to date. Conversely, apps deployed from Microsoft's CDN are updated through the Microsoft AutoUpdate (MAU) tool. | Fix: Replace 'Office for Mac updates arrive through Microsoft AutoUpdate' with 'Office for Mac apps installed from Microsoft's CDN receive updates through Microsoft AutoUpdate; apps installed from the Mac App Store are updated by the App Store.' Cite https://learn.microsoft.com/microsoft-365-apps/mac/deploy-mac-app-store. | Source: https://learn.microsoft.com/microsoft-365-apps/mac/deploy-mac-app-store
- [unsupported, major] Risk assessment: Change & support / behaviour: Slide size steps will differ between Mac and other platforms once this feature lands. | Found: Searched: PowerPoint Mac slide size modern task pane social media presets default resizing rollout; "PowerPoint" "slide size" "task pane". Read roadmap and Mac release notes; Mac listing states scope, not that other platforms retain different steps. | Fix: Replace 'The slide size steps differ between Mac and other platforms once this lands, because the roadmap item lists only Mac' with 'The roadmap item lists only Mac; check whether help desk instructions need separate Mac and Windows steps when the pane arrives.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Only Mac users who change slide size will encounter the pane. | Found: Searched: PowerPoint Mac slide size modern task pane social media presets default resizing rollout; "PowerPoint" "slide size" "task pane". Read roadmap and Mac release notes; neither specifies when the pane appears or excludes other users from seeing it. | Fix: Replace the impact rationale with 'Low. The change concerns slide sizing for PowerPoint for Mac users; the roadmap lists Mac as its only platform. Microsoft has not stated when the pane appears.'
-->
