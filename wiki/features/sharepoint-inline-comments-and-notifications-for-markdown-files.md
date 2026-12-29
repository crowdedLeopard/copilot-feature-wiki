---
title: "OneDrive and SharePoint: inline comments and notifications for Markdown files"
slug: "sharepoint-inline-comments-and-notifications-for-markdown-files"
roadmapId: 566202
topic: "modern-work"
products: ["OneDrive","SharePoint"]
summary: "Microsoft plans inline comments on Markdown files in OneDrive and SharePoint on the web, with notifications for mentions and activity. The default is not stated; check the tenant switches for file comments and OneDrive notifications."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The OneDrive service description describes OneDrive as storage provided for individual licensed users in an organisation. Nothing specific to Markdown comments, such as a separate plan or charge, is published at the time of writing (December 2026)."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","onedrive","comments","markdown","notifications"]
sources:
  - title: "SharePoint: Inline comments and notifications for Markdown files"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566202"
    kind: "roadmap"
  - title: "Turn on OneDrive file activity notifications"
    url: "https://learn.microsoft.com/sharepoint/turn-on-external-sharing-notifications"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
videos: []
related: ["onedrive-anchored-comments-in-the-pdf-viewer"]
controls:
  - governs: "Whether commenting on files is turned on for the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -CommentsOnFilesDisabled $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Online administrator. The reference says it disables or enables commenting on the files; whether it covers Markdown inline comments is not stated."
  - governs: "Whether OneDrive file activity notifications are sent to users"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Notifications > Allow notifications"
      docs: "https://learn.microsoft.com/sharepoint/turn-on-external-sharing-notifications"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -NotificationsInOneDriveForBusinessEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "The Notifications setting for OneDrive. Global or SharePoint admin. Whether Markdown comment notifications use this channel is not stated."
  - governs: "Whether mention emails include the surrounding document context"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AllowCommentsTextOnEmailEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Online administrator. Existing setting; whether Markdown comment mentions use this email is not stated."
  - governs: "Switch for Markdown inline comments separate from other file comments"
    scope: "tenant"
    ui: null
    api: null
    note: "No such setting is documented at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-06-17T23:15:06"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned inline comments and notifications for Markdown files, with the existing tenant switches for file comments and notifications."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 38 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 43
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "0429f945d6b4dfde5e837360b11182be"
---

## What's changing

Microsoft plans to let people leave inline comments on specific parts of a Markdown file stored in OneDrive or SharePoint, and to notify them when they are mentioned or when there is activity that needs their attention. The roadmap item lists the web as the only platform.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether it is on by default, whether it can be turned off separately, how comments are stored or which channels (email, mobile push, the web) carry the notifications.

The roadmap record lists the item as In development for General Availability, with a target of August CY2026, in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the record still shows In development, so treat the date as unreliable and watch Message center for a rollout notice.

## Why it matters

Markdown files are often technical documentation, runbooks and prompts kept next to other files in OneDrive and SharePoint. Comments turn them into review threads, and notifications send pointers to that content to the people mentioned. For a service owner this is mainly a support and communication question: who will start using it, and whether tenant settings already applied to file comments and notifications should also cover it.

Microsoft has not stated what happens on arrival. No source says existing behaviour of Markdown files changes until people use the new comments, so this is a capability to review rather than a deadline.

## Risk assessment

**Data exposure**
- Mention notifications can carry content: the Set-SPOTenant reference says that with `-AllowCommentsTextOnEmailEnabled` set to true, the email a user receives when mentioned includes the surrounding document context. Whether Markdown comment notifications use this email is not stated.

**Security & identity**
- No change described: the roadmap item names no new identity, permission or sharing behaviour.

**Autonomy & actions**
- No change: comments and notifications are made by people; nothing acts on its own.

**Change & support**
- Expect questions from teams that keep documentation in Markdown about where comments appear and why notifications arrive. If the tenant has turned off file comments with `-CommentsOnFilesDisabled`, users may ask why Markdown comments are missing or present; Microsoft has not said whether that switch covers this feature.

## Cost and licensing

- **Licence.** The [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) describes OneDrive as online storage provided for individual licensed users in an organisation. The roadmap item names no separate licence for Markdown comments, and no licence or plan specific to this feature is published at the time of writing (December 2026).
- **Meter.** No meter is documented for this feature.
- **Indirect costs.** Admin time to decide on the comment and notification settings below, and help-desk time when users first meet comments on Markdown files.

## Scope

- **Users:** people who open Markdown files in OneDrive and SharePoint on the web, per the roadmap item.
- **Platforms:** Web, as the record lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Roles:** the Set-SPOTenant reference says you must be a SharePoint Online administrator to run the cmdlet; the OneDrive notifications page says a global or SharePoint admin can turn off file activity notifications.
- **Rollout mechanics and prerequisites:** not yet published.

## Governance guidance

### Before rollout
- Check the tenant's current value of `CommentsOnFilesDisabled` and `AllowCommentsTextOnEmailEnabled` with the SharePoint Online Management Shell, so you know what applies to file comments and mention emails today.
- Decide whether mention emails should include the surrounding document context, and set `-AllowCommentsTextOnEmailEnabled` accordingly.
- Confirm in SharePoint admin center > Settings > Notifications whether **Allow notifications** is selected for OneDrive.

### At rollout
- Watch Message center for a post on this item that states the default and the rollout window.
- Tell teams that keep documentation in Markdown that inline comments and mention notifications are coming to OneDrive and SharePoint on the web.

### After rollout
- Test whether `-CommentsOnFilesDisabled $true` hides comments on Markdown files, if your tenant relies on it.
- Check which channels deliver Markdown comment notifications and whether the OneDrive **Allow notifications** setting governs them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether commenting on files is turned on for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online administrator. The reference says it disables or enables commenting on the files; whether it covers Markdown inline comments is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -CommentsOnFilesDisabled $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether OneDrive file activity notifications are sent to users</strong><br><small>Tenant</small><br><small class="controls__note">The Notifications setting for OneDrive. Global or SharePoint admin. Whether Markdown comment notifications use this channel is not stated.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Notifications › Allow notifications <a href="https://learn.microsoft.com/sharepoint/turn-on-external-sharing-notifications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -NotificationsInOneDriveForBusinessEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether mention emails include the surrounding document context</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online administrator. Existing setting; whether Markdown comment mentions use this email is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AllowCommentsTextOnEmailEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for Markdown inline comments separate from other file comments</strong><br><small>Tenant</small><br><small class="controls__note">No such setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

These are existing tenant settings. Microsoft Learn documents no setting specific to Markdown files or their inline comments at the time of writing (December 2026). The Set-SPOTenant reference describes `-CommentsOnFilesDisabled` as disabling or enabling commenting functionality on the files, without naming file types, and documents it only as a PowerShell parameter. The OneDrive **Allow notifications** setting covers notifications sent to the Office mobile apps and the OneDrive sync app; its page says it currently covers files shared with users and will later cover @mentions in comments. If notifications are allowed, users can turn them off app by app.

## Open questions

- Is the feature on by default when it rolls out, and is there a switch to turn off Markdown comments without turning off comments on other files? Watch Message center.
- Does `Set-SPOTenant -CommentsOnFilesDisabled $true` also remove inline comments from Markdown files?
- Which channels carry the notifications (email, Office mobile app, OneDrive sync app), and does `-AllowCommentsTextOnEmailEnabled` govern whether Markdown text appears in mention emails?
- Will adding, editing and deleting Markdown comments be recorded in the Microsoft Purview audit log, and under which activities?
- With the August CY2026 target passed, when will rollout start?

<!-- rationale
risk: Low. The roadmap item adds comments and notifications on Markdown files, and the tenant already has documented PowerShell switches for file comments, OneDrive notifications and comment text in mention emails.
cost: Low. The only cost the sources show is admin and support time. No licence or charge specific to Markdown comments is published; the feature sits inside OneDrive and SharePoint.
impact: Medium. People who keep Markdown files in OneDrive and SharePoint, such as technical writers and engineering teams, notice new comments and notifications; other users are unaffected.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Comments and notifications are made by people and nothing acts on its own. | Found: Searched: SharePoint OneDrive Markdown inline comments notifications autonomous automatic actions users. Read roadmap and OneDrive notifications page; neither establishes that nothing acts on its own or that people create the notifications. | Fix: Replace the bullet with: 'No autonomous actions are described in the roadmap item; it describes users leaving comments and receiving notifications.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Risk assessment: Change & support; Governance controls; Open questions / applicability: The file-comment control is documented generally, with coverage of Markdown inline comments described as unconfirmed. | Found: Disables or enables commenting functionality on the files. PARAMVALUE: True | False | Fix: Replace controls[0].note and its rendered copy with: 'SharePoint Online administrator. The reference describes this tenant setting as disabling or enabling commenting functionality on files.' Replace the matching prose caveat with that documented general reach; retain questions and advice about testing Markdown inline-comment behaviour. | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: The licensing model is included in the existing product entitlement. | Found: OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can also be purchased as a standalone plan. | Fix: Keep licensing.model as included. Add to licensing.notes and the Licence bullet: 'OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can also be purchased as a standalone plan.' Retain the narrower statement that no feature-specific licensing is published. | Source: https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description
-->
