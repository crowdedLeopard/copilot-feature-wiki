---
title: "Classic Outlook for Windows: visual refresh of icons, spacing and alignment, with a What's New dialog"
slug: "outlook-upcoming-visual-improvements-and-a-more-consistent-outlook-experience"
roadmapId: 574115
topic: "modern-work"
products: ["Outlook"]
summary: "Classic Outlook for Windows gets refreshed icons, spacing and alignment in mail and calendar, plus a What's New dialog. Microsoft documents no setting to turn the visuals off; tell users and decide whether to hide the dialog."
status: "in-development"
releasePhase: ["Current Channel"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Outlook licensing page says using the classic or new Outlook for Windows desktop app with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps. Nothing specific to this refresh is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["outlook","user-experience","cloud-update","group-policy","adoption"]
sources:
  - title: "What's New in classic Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/user-interface/whats-new-classic-outlook-windows"
    kind: "learn"
  - title: "Change the Microsoft 365 Apps update channel for devices in your organization"
    url: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    kind: "learn"
  - title: "Manage Microsoft 365 installation options in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365-apps/deploy/manage-software-download-settings-office-365"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 574115"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=574115"
    kind: "roadmap"
videos: []
related: ["group-policy","outlook-enhanced-user-interface-updates-for-iphone-and-ipad"]
controls:
  - governs: "Whether the What's New dialog opens automatically and the What's New ribbon button shows in classic Outlook"
    scope: "user"
    ui: null
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\Office\\16.0\\Outlook, DontShowWhatsNew (REG_DWORD) = 1"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/user-interface/whats-new-classic-outlook-windows"
    note: "Hides the dialog and button only; does not turn off the visual updates. The page says the Office ADMX templates and Group Policy Management Console can set it centrally, but names no policy."
  - governs: "Switch to turn off or defer the visual updates in classic Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
  - governs: "Which update channel, and so which Office builds, devices receive"
    scope: "other"
    ui:
      surface: "Group Policy (computer-scoped Group Policy Object)"
      path: "Computer Configuration > Policies > Administrative Templates > Microsoft Office 2016 (Machine) > Updates > Update Channel"
      docs: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    api:
      kind: "other"
      call: "setup.exe /configure yourconfigfile.xml"
      docs: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    note: "Office Deployment Tool: the configuration file's Updates element sets Channel, for example Channel=\"Current\". The ODT applies only where Cloud Update, Intune or Group Policy does not enforce the channel."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-08T23:04:12"
changes:
  - date: "2026-12-05"
    note: "New briefing: classic Outlook visual refresh, the What's New dialog and its DontShowWhatsNew registry value, and update channel controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 53
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f0a0baeda265e6a86195143b22cbc531"
---

## What's changing

Classic Outlook for Windows is getting a visual refresh. The roadmap item says the first updates focus on visual details such as icons, spacing and alignment, that users will see refinements to familiar mail and calendar surfaces, and that the changes are intended to improve clarity and consistency without changing how users perform their tasks.

Microsoft's Learn page [What's New in classic Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/user-interface/whats-new-classic-outlook-windows) says the updates start in November 2026 and will make the experience more consistent across versions of Outlook. Alongside them comes a **What's New** dialog that tells users about recent changes. It appears automatically, at most once per month, in Production on Current Channel; users can dismiss it and reopen it from the **What's New** button on the ribbon. Microsoft does not list which icons or screens change.

The roadmap record shows the item as **In development**, targeted for **November CY2026**, for Desktop on Current Channel in the Worldwide (Standard Multi-Tenant) cloud. The Learn page says the first changes and the What's New experience are expected in Beta in early November and in Production on Current Channel in late November. The roadmap status has not moved to rolling out, so the two sources differ on progress.

## Why it matters

This change arrives without an administrator doing anything. The Learn page says the registry setting it documents controls only the What's New experience and does not turn off the visual updates, and Microsoft Learn documents no other setting that does at the time of writing (December 2026). Users on Current Channel get the new icons and spacing as the builds reach them, and a dialog opens by itself to explain them.

The exposure is to support load, not data. Screenshots in internal guides, training decks and help desk scripts will stop matching what users see, and a pop-up that appears once a month can generate tickets. The update channel is the lever that decides when a device receives new builds, which makes a pilot group on Current Channel the practical way to see the change before most users do.

## Risk assessment

**Data exposure**
- No change described: the roadmap item and the Learn page describe icons, spacing, alignment and a What's New dialog, with no new data read or shared.

**Security & identity**
- No change described to sign-in, permissions or accounts.

**Autonomy & actions**
- No change: nothing in the sources describes the refresh taking actions on a user's behalf.

**Change & support**
- The What's New dialog opens automatically, at most once per month, on Current Channel. Hide it with the `DontShowWhatsNew` registry value if your own communications cover the change.
- Changed icons and alignment make existing screenshots and step-by-step guides out of date; there is no documented way to keep the old look.
- Microsoft does not list which surfaces change, so check guides against a pilot device rather than waiting for a list.

## Cost and licensing

**Licence.** Microsoft's [Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) page says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. The refresh comes with classic Outlook; no separate licence or price for it is published.

**Meter.** None is documented for this change.

**Indirect costs.** Help desk time for questions about the new look, and the work of refreshing screenshots in training material and internal guides.

## Scope

- **Who:** users of classic Outlook for Windows (Desktop), on Current Channel according to the roadmap record. The Learn page also names Beta (early November) before Production on Current Channel (late November).
- **Other channels:** Microsoft has not stated when the refresh reaches Monthly Enterprise Channel or Semi-Annual Enterprise Channel.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Out of scope:** the roadmap item names classic Outlook for Windows only; new Outlook, Outlook on the web, Mac and mobile are not mentioned.

## Governance guidance

### Before rollout
- Check which update channel your classic Outlook devices use, and place a small pilot group on Current Channel (Group Policy **Update Channel** setting) so they see the refresh first.
- Decide whether users should see the automatic What's New dialog; if your own announcement covers the change, plan to set `DontShowWhatsNew` to 1 under `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook`.
- Tell help desk staff that new icons and spacing in classic Outlook are expected and that there is no documented setting to restore the old look.

### At rollout
- Deploy the `DontShowWhatsNew` value to the users who should not see the dialog, if you chose to hide it.
- Compare pilot devices with your Outlook training material and internal guides, and replace screenshots that no longer match.

### After rollout
- Watch help desk tickets that mention Outlook icons, layout or the What's New pop-up, and point users to the **What's New** ribbon button where it is still shown.
- Recheck the Learn page and the roadmap item for later waves of visual updates, since the roadmap calls these the first updates.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the What's New dialog opens automatically and the What's New ribbon button shows in classic Outlook</strong><br><small>User</small><br><small class="controls__note">Hides the dialog and button only; does not turn off the visual updates. The page says the Office ADMX templates and Group Policy Management Console can set it centrally, but names no policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook, DontShowWhatsNew (REG_DWORD) = 1</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/user-interface/whats-new-classic-outlook-windows" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch to turn off or defer the visual updates in classic Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which update channel, and so which Office builds, devices receive</strong><br><small class="controls__note">Office Deployment Tool: the configuration file's Updates element sets Channel, for example Channel=&quot;Current&quot;. The ODT applies only where Cloud Update, Intune or Group Policy does not enforce the channel.</small></td><td data-label="Admin UI"><strong>Group Policy (computer-scoped Group Policy Object)</strong><br>Computer Configuration › Policies › Administrative Templates › Microsoft Office 2016 (Machine) › Updates › Update Channel <a href="https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>setup.exe /configure yourconfigfile.xml</code> <a href="https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off the visual updates at the time of writing (December 2026); the one setting the Learn page documents for this change hides the What's New dialog and its ribbon button. The Learn page says that setting can also be managed centrally by adding the Office Administrative Template files (ADMX/ADML) to the Group Policy Central Store and configuring the policy in the Group Policy Management Console, but it does not name the policy.

The update channel decides when a device receives new Office builds; it does not switch this refresh off. Group Policy and the Office Deployment Tool are two of several methods: [Change the Microsoft 365 Apps update channel](https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels) also covers Cloud Update (which Microsoft recommends), Microsoft Intune, Windows Autopatch, Configuration Manager and the Microsoft 365 admin center, and lists which method takes precedence.

## Open questions

- When will the refresh reach Monthly Enterprise Channel and Semi-Annual Enterprise Channel devices? Watch the [What's New in classic Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/user-interface/whats-new-classic-outlook-windows) page.
- Which mail and calendar surfaces change in the first wave, and what do the later waves cover? Watch Message center and the roadmap item.
- What is the name of the Group Policy setting in the Office ADMX templates that sets `DontShowWhatsNew`, and is it also available in Cloud Policy?
- Will Microsoft offer any setting to defer or turn off the visual updates for classic Outlook?

<!-- rationale
risk: Low. The change is visual: the roadmap item says it improves clarity and consistency without changing how users perform their tasks, and no new data access is described.
cost: Low. Classic Outlook needs a plan that includes the desktop Microsoft 365 apps, and nothing separate is published for this refresh; the cost is help desk time and updated training material.
impact: Medium. Classic Outlook users on Current Channel see changed icons and layout and a What's New dialog that opens by itself; the roadmap lists Current Channel only.
-->
