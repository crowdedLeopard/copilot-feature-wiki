---
title: "Outlook: External tag on contact suggestions when addressing email in new Outlook for Windows"
slug: "outlook-external-tag-in-contact-suggestions"
roadmapId: 483488
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook for Windows marks external people with an \"External\" tag in the recipient suggestions shown while composing mail. Launched in 2025; there is no documented setting, so the only task is telling users what the tag means."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Part of new Outlook for Windows. Microsoft's licensing page says using the Outlook for Windows desktop app with a Microsoft 365 work address needs a plan that includes the desktop apps; frontline (F) licences are not supported. Nothing specific to the tag is published."
audiences: ["m365-admin","change-adoption","security"]
tags: ["outlook","new-outlook","exchange","user-experience","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 483488"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=483488"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (New) in Government Cloud Channels"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc"
    kind: "learn"
  - title: "Overview of the new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/overview-new-outlook-windows"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Get-ExternalInOutlook"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-externalinoutlook?view=exchange-ps"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-OrganizationConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps"
    kind: "learn"
  - title: "Whether received messages from external senders show the External icon (existing control) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps"
    kind: "learn"
  - title: "Whether senders are warned when they add an external recipient (External Recipients MailTip) (PowerShell)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips"
    kind: "learn"
videos: []
related: ["outlook-emails-marked-with-external-to-be-supported-as-rules-conditions"]
controls:
  - governs: "Whether the External tag appears in contact suggestions in new Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting is documented. The OWA mailbox policy and external sender identification cmdlets have no parameter for contact suggestions."
  - governs: "Whether received messages from external senders show the External icon (existing control)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-ExternalInOutlook -Enabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps"
    note: "Covers messages received from external senders; -AllowList exempts senders or domains. The reference does not mention contact suggestions. Takes 24 to 48 hours to show."
  - governs: "Whether senders are warned when they add an external recipient (External Recipients MailTip)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -MailTipsExternalRecipientsTipsEnabled $true"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips"
    note: "Off by default. A separate compose-time warning, not a control over the suggestion tag."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-03"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-02"
    note: "New briefing: External tag in new Outlook contact suggestions, with the GCC and GCC High release note and the related external-cue controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 50 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected after the independent check: removed unsupported claims that the tag reads no data, sends nothing and leaves sign-in, permissions and mail flow unchanged; impact raised to high; added the GCC scoping note from the release notes."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-05"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 46
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "372e691403c43eb4ca764e96ffb70da4"
---

## What's changing

When a user enters recipients in the email compose form of new Outlook for Windows, the dropdown of contact suggestions now shows an "External" tag beside people outside the organisation. The roadmap item describes it as a tag "added to contact suggestions that appear in the dropdown when entering contacts in the email compose form".

The roadmap and release note describe a label in the suggestion list. The release notes for new Outlook in Government Cloud Channels describe the tag in the same words as the roadmap and give no further detail: they do not say how Outlook decides that a contact is external, and Microsoft Learn documents no setting that turns the tag on or off at the time of writing (December 2026). New Outlook features are service-delivered through release rings rather than through client builds, so the tag reached users without an administrator doing anything.

The roadmap item is **Launched** (General Availability), with a target date of May CY2025, for Desktop in Worldwide (Standard Multi-Tenant). The two sources differ on clouds: the release notes for new Outlook in Government Cloud Channels list "External tag in contact suggestions" for **GCC and GCC High** in version 20250509011.10, under May 30, 2025, while the roadmap record lists Worldwide only. The release notes caution that new Outlook for Windows is scoped to GCC; GCC High and DoD labels may refer to Outlook on the web, so the GCC High label does not establish Windows-app availability.

## Why it matters

Picking the wrong suggestion from autocomplete is an easy way to send internal information outside the organisation. A visible External tag at the moment of choosing a recipient gives users a cue before the message is written, not only after it is sent. Expect it to complement, not replace, controls you already run, such as the External Recipients MailTip and Purview data loss prevention.

Because the tag arrived with no admin action and has no documented switch, there is nothing to configure. The practical work is communication: users who already see an External label on received mail (external sender identification) may assume the two are the same feature and are governed by the same allow list, which Microsoft has not documented.

## Risk assessment

**Data exposure**
- The documented change is an External tag on recipient suggestions. It may reduce mis-addressed mail; nothing Microsoft has published describes it as blocking or warning on send.

**Security & identity**
- How Outlook classifies a contact as external (for example, how domains your organisation treats as internal are handled) is not documented, so expect occasional mismatches between what users consider external and what the tag shows.

**Autonomy & actions**
- Microsoft describes the change as a tag on contact suggestions.

**Change & support**
- Users may ask why a partner or subsidiary contact shows as External, or why a contact does not. Microsoft documents no allow list or exception setting for this tag; the `AllowList` of external sender identification is documented for the External icon on received messages only.

## Cost and licensing

The tag is part of new Outlook for Windows. Microsoft's page *Understand licensing in new Outlook for Windows* says that using the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps, with one qualification: once an account licensed for the desktop apps is in the app, other accounts without that licence can be added. The same page says accounts with a Frontline licence cannot be added to new Outlook.

Microsoft documents no meter and publishes no separate licence or price for the tag. The only cost is the time to tell users and support staff what the tag means.

## Scope

- **Users:** people composing email in new Outlook for Windows with an account licensed for the desktop apps. The roadmap item names new Outlook for Windows only.
- **Platforms:** Desktop, as the roadmap record lists.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record; the Government Cloud Channels release notes list GCC and GCC High. The release notes caution that new Outlook for Windows is scoped to GCC; GCC High and DoD labels may refer to Outlook on the web, so the GCC High label does not establish Windows-app availability.
- **Rollout:** service-delivered through release rings; tenants or users enrolled in Targeted release get new functionality earlier.
- **Prerequisites:** none documented beyond using new Outlook for Windows.

## Governance guidance

### Before rollout
- Confirm whether your tenant uses external sender identification (`Get-ExternalInOutlook`), so support staff can explain which External label users are looking at.
- Check whether the External Recipients MailTip is on in your organisation, and decide whether you want both cues when users address external people.

### At rollout
- Tell new Outlook for Windows users that the External tag in recipient suggestions marks a person outside the organisation and that they should check it before sending.
- Brief the service desk that Microsoft documents no setting to hide the tag or to exempt partner domains from it.

### After rollout
- Collect reports of contacts that are tagged wrongly (for example subsidiaries or partner domains) and raise them with Microsoft support, since there is no documented exception list for the tag.
- Watch the new Outlook release notes and Message center for any setting that governs the tag.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the External tag appears in contact suggestions in new Outlook</strong><br><small>Tenant</small><br><small class="controls__note">No setting is documented. The OWA mailbox policy and external sender identification cmdlets have no parameter for contact suggestions.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether received messages from external senders show the External icon (existing control)</strong><br><small>Tenant</small><br><small class="controls__note">Covers messages received from external senders; -AllowList exempts senders or domains. The reference does not mention contact suggestions. Takes 24 to 48 hours to show.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ExternalInOutlook -Enabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether senders are warned when they add an external recipient (External Recipients MailTip)</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. A separate compose-time warning, not a control over the suggestion tag.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -MailTipsExternalRecipientsTipsEnabled $true</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting, PowerShell parameter or policy for the External tag in contact suggestions at the time of writing (December 2026); the first row records that gap. The other two rows are existing Exchange Online controls that put an External cue in front of users by other routes. `Set-ExternalInOutlook` governs the External icon on messages received from external senders, and its reference does not mention contact suggestions, so do not expect its `Enabled` or `AllowList` values to change the suggestion tag. The External Recipients MailTip is off by default and warns the sender when an external recipient is added. Running either cmdlet needs the Exchange permissions the cmdlet reference points to.

## Open questions

- How does new Outlook decide that a suggested contact is external: by accepted domains, by remote domains marked as internal, or by the directory? Watch the new Outlook release notes and Exchange Online documentation.
- Will Microsoft add an exception list or a switch for the suggestion tag, as it has for external sender identification? Watch Message center.
- Does the tag also apply in Outlook on the web, which provides new Outlook's experience, or only in new Outlook for Windows as the roadmap item states?
- Is the tag available in DoD, given that the roadmap lists Worldwide only and the Government Cloud Channels release notes list GCC and GCC High?

<!-- rationale
risk: Low. The tag is a visual label in the compose form's suggestion list, and it makes an external recipient easier to spot before sending.
cost: Low. The tag comes with new Outlook for Windows, which needs a plan that includes the Microsoft 365 desktop apps; no separate charge is published, so the only cost is a note to users.
impact: High. Everyone who writes mail in new Outlook for Windows sees the tag in the suggestion list; users of classic Outlook are not covered by this roadmap item.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls table / absence: No admin UI is documented for deciding whether received external messages show the External icon. | Found: If a tenant has enabled external tags in Outlook to help users identify content from external tenants, MTO group admins can now choose to suppress these tags for members of the multitenant organization. | Fix: Narrow controls[1].governs, including the rendered row, to 'Whether external sender identification is enabled tenant-wide (existing control)'. Keep ui null and add to the note: 'No UI is documented for tenant-wide enablement; Microsoft separately documents Outlook external-tag suppression for MTO members at https://learn.microsoft.com/microsoft-365/enterprise/manage-multitenant-org-settings#manage-outlook-external-tag-removal-for-mto-members.' Do not present that narrower suppression setting as a switch for contact suggestions. | Source: https://learn.microsoft.com/microsoft-365/enterprise/manage-multitenant-org-settings
- [unsupported, major] Why it matters / behaviour: The suggestion tag provides its cue before the message is written. | Found: Searched: "Outlook" "External tag" "contact suggestions"; Outlook contact suggestions external classification domains settings. Read release notes and Outlook overview: the tag appears while entering contacts, but neither places that before writing the message body. | Fix: Replace 'gives users a cue before the message is written, not only after it is sent' with 'gives users a cue while choosing a recipient, before sending'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / applicability: Purview data loss prevention is an existing control for email composed in new Outlook that the visual tag should complement rather than replace. | Found: New Outlook now supports data loss prevention (DLP) policy tips with commonly used predicates and exceptions, advanced classifiers, and override capabilities. | Fix: Add 'Data loss prevention policy tip reference for new Outlook for Windows' at https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook to sources for the existing-DLP-control statement. | Source: https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook
- [contradicted, minor] front matter: action; summary; Why it matters; Governance guidance / consistency: The action rating is none despite the briefing calling communication the practical task and asking administrators to decide whether to use both external-recipient cues. | Found: action: "none" ... The practical work is communication ... Check whether the External Recipients MailTip is on in your organisation, and decide whether you want both cues | Fix: Set action to 'prepare': the standard assigns prepare to an automatically arriving low-risk change that needs communication, whereas none is awareness only with nothing to configure or decide.
-->
