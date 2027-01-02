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
  notes: "PowerPoint downloaded from the Mac App Store requires a Microsoft 365 or Office 365 subscription to activate; some plans, such as Office 365 E1 and Microsoft 365 Business Basic, do not include the downloadable apps. Other Office for Mac installations can also use volume licensing. Entitlement to this new pane in Office LTSC for Mac is not yet published."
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
  - title: "Configuring Microsoft AutoUpdate (MAU) for Organization Specific Updates"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/mau-configure-organization-specific-updates"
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
      surface: "PowerPoint for Mac"
      path: "Help > Check for Updates > Advanced... > Current Channel (Preview)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/insider/deploy/microsoft-autoupdate"
    api:
      kind: "other"
      call: "defaults write com.microsoft.autoupdate2 ChannelName -string Preview"
      docs: "https://learn.microsoft.com/microsoft-365-apps/mac/mau-configure-organization-specific-updates"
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
  - date: "2026-12-05"
    note: "Corrected the licensing statement (Mac App Store installs need a subscription; other installs can use volume licensing), the update channel row's starting app and terminal command, and update routes; removed unsupported placement and cross-platform claims."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 48
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "411b7f1453b983844e95d807b23332e3"
---

## What's changing

Microsoft plans to let PowerPoint for Mac users change slide size from a task pane, with the slides updating as the size changes. The roadmap item states that users will be able to choose common slide sizes, including new social media presets, or enter custom dimensions.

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
- The roadmap item lists only Mac; check whether help desk instructions need separate Mac and Windows steps when the pane arrives. Expect questions from mixed Mac and Windows teams.
- No admin setting to keep the previous experience is documented (see the controls table). The way to stage it is the Mac update channel: the Microsoft AutoUpdate (MAU) ChannelName preference defaults to Current, and Preview provides a preview of official releases.

## Cost and licensing

- **Licence:** the Deploy Office for Mac from the Mac App Store page states that Word, Excel, PowerPoint and Outlook downloaded from the Mac App Store require a Microsoft 365 (or Office 365) subscription to activate, and that some subscriptions, such as Office 365 E1 and Microsoft 365 Business Basic, don't include the downloadable Office apps. Other Office for Mac installations can also use volume licensing: the Overview of activation for Office for Mac page says that how Office for Mac is activated depends on whether the organisation has a Microsoft 365 plan or a volume licence agreement. Entitlement to this new pane in Office LTSC for Mac is not yet published.
- **Meter:** none is documented for this feature.
- **Specific to this feature:** Microsoft publishes no separate licence, add-on or price for the slide size task pane at the time of writing (December 2026).
- **Indirect costs:** updating help desk scripts and Mac training material, and any time spent checking resized branded templates.

## Scope

- **Platform:** Mac only, as the roadmap item lists it. Windows, the web and mobile are not on this item.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phases:** Preview and General Availability, per the record.
- **Users:** PowerPoint for Mac users on a Microsoft 365 or Office 365 subscription that includes the desktop apps.
- **Rollout mechanics:** Office for Mac apps installed from Microsoft's CDN receive updates through Microsoft AutoUpdate; apps installed from the Mac App Store are updated by the App Store. The Microsoft 365 Insider channels, Current Channel (Preview) and Beta Channel, give early access to features; Beta Channel isn't supported. Installations from the Mac App Store can use only Current Channel.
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
<tr><td data-label="Control"><strong>Which update channel Office for Mac apps, PowerPoint included, receive builds from</strong><br><small>User</small><br><small class="controls__note">Default Current. Accepted values include Current, Preview and Beta; Beta isn't supported. Decides when builds arrive, not whether this feature shows. Mac App Store installs use Current Channel only.</small></td><td data-label="Admin UI"><strong>PowerPoint for Mac</strong><br>Help › Check for Updates › Advanced... › Current Channel (Preview) <a href="https://learn.microsoft.com/microsoft-365-apps/insider/deploy/microsoft-autoupdate" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>defaults write com.microsoft.autoupdate2 ChannelName -string Preview</code> <a href="https://learn.microsoft.com/microsoft-365-apps/mac/mau-configure-organization-specific-updates" rel="noopener" class="controls__docs">Learn</a></td></tr>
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
cost: Low. Microsoft publishes no separate licence or meter for the task pane. PowerPoint downloaded from the Mac App Store requires a Microsoft 365 or Office 365 subscription to activate; other Office for Mac installations can also use volume licensing. The cost is help desk and guidance time.
impact: Low. The change concerns slide sizing for PowerPoint for Mac users; the roadmap lists Mac as its only platform. Microsoft has not stated when the pane appears.
-->

<!-- verifier-findings (2027-01-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] licensing.notes; Cost and licensing; Open questions / licensing: Whether the new pane reaches Office LTSC for Mac 2024 is not yet published and remains an open eligibility question. | Found: Keep in mind that Office LTSC for Mac 2024 and Office LTSC for Mac 2021 don't receive new features. If you want to get new Office features on an ongoing basis, you should consider upgrading to a Microsoft 365 plan that includes Office. | Fix: Replace the LTSC entitlement sentence in licensing.notes and Cost and licensing with 'Microsoft states that Office LTSC for Mac 2024 and Office LTSC for Mac 2021 do not receive new features.' Cite https://learn.microsoft.com/microsoft-365-apps/mac/overview. Remove the Open questions bullet asking whether this new feature reaches Office LTSC for Mac 2024. | Source: https://learn.microsoft.com/microsoft-365-apps/mac/overview
-->
