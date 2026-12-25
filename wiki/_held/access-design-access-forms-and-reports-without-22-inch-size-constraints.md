---
title: "Access: design forms and reports wider than the former 22-inch limit"
slug: "access-design-access-forms-and-reports-without-22-inch-size-constraints"
roadmapId: 478926
topic: "modern-work"
products: ["Access"]
summary: "Access desktop no longer limits form and report designs to 22 inches, so designers can build wider layouts for large monitors. No admin switch is documented; check how mixed Access versions handle wider objects."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2026"
previewDate: "June CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Access is one of the apps in Microsoft 365 Apps, which is available through Office 365 plans. Microsoft publishes no licence, price or meter specific to this change."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["access","microsoft-365-apps","cloud-update","intune","user-experience"]
sources:
  - title: "Release notes for Current Channel (Preview) releases - Office release notes"
    url: "https://learn.microsoft.com/officeupdates/current-channel-preview"
    kind: "learn"
  - title: "Release notes for Current Channel releases - Office release notes"
    url: "https://learn.microsoft.com/officeupdates/current-channel"
    kind: "learn"
  - title: "Change the Microsoft 365 Apps update channel for devices in your organization"
    url: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    kind: "learn"
  - title: "About Microsoft 365 Apps in the enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps"
    kind: "learn"
  - title: "Report.Width property (Access)"
    url: "https://learn.microsoft.com/office/vba/api/access.report.width"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Access: Design Access forms and reports without 22-inch size constraints"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=478926"
    kind: "roadmap"
videos: []
related: ["access-zooming-for-continuous-forms-and-multiple-items-forms","access-enable-zoom-magnification-to-microsoft-access-for-forms-tables-queries","access-rounded-corners-on-access-form-controls","access-cascading-combo-and-list-boxes-with-linkmasterfields-linkchildfields"]
controls:
  - governs: "Whether designers can build forms and reports wider than 22 inches"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this at the time of writing (December 2026); the update channel below decides only when devices receive the build."
  - governs: "Which update channel a device's Microsoft 365 Apps, including Access, follow"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Configuration > new policy > Windows 10 and later > Settings catalog > Settings picker > Microsoft Office 2016 (Machine) > Updates > Update Channel"
      docs: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    api:
      kind: "other"
      call: "setup.exe /configure yourconfigfile.xml"
      docs: "https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels"
    note: "Office Deployment Tool: the configuration file's Updates element sets Channel (for example Channel=\"Current\"). Cloud Update and policy settings take precedence over it."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-22"
roadmapModified: "2026-06-23T23:15:39"
changes:
  - date: "2026-12-10"
    note: "New briefing: Access removes the 22-inch limit on form and report design, listed in Current Channel (Preview) Version 2605; no admin switch documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 40 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-22"
    note: "Corrected: removed the claim that Microsoft has not published which other channels' builds include the change, reworded the designer guidance on older builds as untested, and added the Settings picker step to the Intune path."
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-25"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 40
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "c2718274ed56322f1e74266f4406f7ee"
---

## What's changing

Access desktop removes the 22-inch size limit on forms and reports, so a database designer can lay out a form or report wider than before. Microsoft's description is short: "With the removal of the 22-inch limit, your apps can now take full advantage of today’s larger monitors. You can display more data, create flexible layouts, and deliver a better experience on wide and high-resolution screens."

The change appears as a feature update for Access in the release notes for Current Channel (Preview), in the Version 2605 entry dated May 07 (Build 20026.20038), under the title "Design Access forms and reports without 22-inch size constraints". Those notes mention no admin setting. Designers take advantage of the extra width by choosing to make a form or report wider; Microsoft does not describe any change to existing forms and reports. Microsoft Learn has no page for the feature beyond the release note, so what follows about its behaviour is the roadmap's and the release note's description.

The roadmap item lists the change as Rolling out, for General Availability, on Desktop, in the Worldwide (Standard Multi-Tenant) cloud, with a preview date and target date of June CY2026.

## Why it matters

For most tenants this is a design convenience, not a governance event: it changes what a designer can build, not what data Access reaches or who can open a database. The practical risk is compatibility. Access databases are often shared across desktops on different update channels and builds, and Microsoft has not said how a form or report wider than 22 inches behaves when opened in a build or Access Runtime installation that predates the change. A designer on a newer build could produce objects that colleagues on older builds cannot use as intended.

If nobody acts, designers on builds that include the change can build wider objects whenever they choose. The lever an administrator has is the update channel each device follows, which decides when Access installations receive new builds.

## Risk assessment

**Data exposure**
- No change: Microsoft describes only a larger design surface, and nothing about new data sources, sharing or storage.

**Security & identity**
- No change: the release note and roadmap describe no change to sign-in, permissions or trust settings.

**Autonomy & actions**
- No change: nothing acts on its own; a designer chooses to widen a form or report.

**Change & support**
- Wider forms and reports built on a newer build may be opened by users on older builds or Access Runtime; Microsoft has not described what they see, so expect support calls in organisations with mixed update channels until this is tested.
- Microsoft Learn documents no setting to turn the wider design surface off, so the only documented lever is the update channel that decides when devices receive the build.

## Cost and licensing

Access is one of the apps in Microsoft 365 Apps: the "About Microsoft 365 Apps in the enterprise" page says Microsoft 365 Apps "is available through Office 365 plans" and includes Access. This change is published as a feature update to the Access desktop app in the Current Channel (Preview) release notes, and Microsoft publishes no separate licence, price or meter for it.

Indirect costs are testing time for shared databases across the update channels in use, and designer and helpdesk time if wider objects cause problems for users on older builds.

## Scope

- **Users:** Access desktop users whose installation is on a build that includes the change; in practice, the designers who build forms and reports, and the people who use their databases.
- **Platforms and clouds:** Desktop, Worldwide (Standard Multi-Tenant), as the roadmap item lists them.
- **Rollout:** the Current Channel (Preview) release notes list the change in Version 2605 (Build 20026.20038). Those notes say Microsoft often rolls out features to Current Channel (Preview) over a period of time. The Current Channel release notes list no matching feature entry at the time of writing (December 2026).
- **Prerequisites:** none are published beyond running a build that includes the change.

## Governance guidance

### Before rollout
- Inventory which update channels and builds your Access installations use, including any Access Runtime installations, through the update channel policy you manage them with.
- Identify shared Access databases whose users sit on different channels or builds.
- Test a form or report wider than 22 inches, built on a pilot device that has the change, by opening it on an older build and on Access Runtime.

### At rollout
- Tell Access designers that compatibility of wider forms and reports with older builds is not yet documented and should be tested before sharing wider objects.
- Align the update channel for designers and users of the same shared database, using the Update Channel setting in the Intune settings catalog or your existing channel management method.

### After rollout
- Watch helpdesk tickets for layout problems in shared Access databases after designers start building wider objects.
- Check the Current Channel and Monthly Enterprise Channel release notes for the version that includes the change before moving more devices.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether designers can build forms and reports wider than 22 inches</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this at the time of writing (December 2026); the update channel below decides only when devices receive the build.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which update channel a device's Microsoft 365 Apps, including Access, follow</strong><br><small class="controls__note">Office Deployment Tool: the configuration file's Updates element sets Channel (for example Channel=&quot;Current&quot;). Cloud Update and policy settings take precedence over it.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Configuration › new policy › Windows 10 and later › Settings catalog › Settings picker › Microsoft Office 2016 (Machine) › Updates › Update Channel <a href="https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>setup.exe /configure yourconfigfile.xml</code> <a href="https://learn.microsoft.com/microsoft-365-apps/updates/change-update-channels" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or device setting that turns the wider design surface on or off at the time of writing (December 2026). The update channel decides when a device receives new Microsoft 365 Apps builds; Access Runtime installations on the same device move with it. Microsoft recommends Cloud Update profile assignments in the Microsoft 365 Apps admin center for changing channels. Channel settings follow a precedence order: Cloud Update first, then policy settings (Intune or Group Policy), then the Office Deployment Tool, so an Office Deployment Tool channel takes effect only where no higher-precedence method enforces one.

## Open questions

- What do users on an older Access build or on Access Runtime see when they open a form or report designed wider than 22 inches? Watch the Access release notes and Microsoft Learn.
- What is the new maximum width for forms and reports? The release note states only that the 22-inch limit is removed.
- Which Current Channel and Monthly Enterprise Channel versions include the change? Watch the release notes for each channel.
- Does the change also apply to Access Runtime installations? Microsoft has not said.

<!-- rationale
risk: Low. The change widens the design surface for forms and reports in Access desktop; Microsoft describes no new data access, sharing or automated action.
cost: Low. It ships as a feature update to the Access desktop app in Microsoft 365 Apps, and no separate licence or charge is published; the only cost shown is admin and support time.
impact: Low. Only Access database designers who choose to build wider forms or reports, and the people who use those databases, will notice.
-->

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Access databases are often shared across desktops on different update channels and builds. | Found: Searched: Access shared databases different update channels builds. Read change-update-channels and search excerpts from overview-update-channels; they establish channel management and build differences, not how commonly shared Access databases span channels or builds. | Fix: Replace 'Access databases are often shared across desktops on different update channels and builds, and Microsoft has not said' with 'For databases shared across different update channels or builds, Microsoft has not said'.
- [unsupported, major] Why it matters / behaviour: The change does not change what data Access reaches. | Found: Searched: Access 22 inch forms reports larger monitors data access permissions unchanged security. Read the roadmap and Current Channel (Preview) and Beta Channel entries; they describe wider layouts, not an explicit guarantee that data access remains unchanged. | Fix: Replace 'it changes what a designer can build, not what data Access reaches or who can open a database' with 'Microsoft describes a wider design surface and no change to data access or database permissions'. This reports the scope of the published description rather than guaranteeing unchanged behaviour.
- [unsupported, major] Why it matters / behaviour: The change does not change who can open a database. | Found: Searched: Access 22 inch forms reports larger monitors data access permissions unchanged security. Read the roadmap and Current Channel (Preview) and Beta Channel entries; no passage states that database access permissions are unchanged. | Fix: Replace 'it changes what a designer can build, not what data Access reaches or who can open a database' with 'Microsoft describes a wider design surface and no change to data access or database permissions'. Apply this replacement once for both unsupported assurances.
-->
