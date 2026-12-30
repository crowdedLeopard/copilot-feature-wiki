---
title: "Outlook for iOS and Android: custom MailTips set in Exchange Online"
slug: "outlook-custom-mailtips"
roadmapId: 582585
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android is planned to show the custom MailTips an organisation sets on recipients in Exchange Online. No new setting is announced; review existing MailTip text before the January CY2027 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Exchange Online service description lists MailTips among the Recipients features in its feature availability table. Microsoft has published no licence or charge specific to custom MailTips in Outlook for iOS and Android."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","exchange","mobile","ios","android","powershell","mailtips","gcc","gcc-high","dod"]
sources:
  - title: "Outlook: Custom MailTips"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582585"
    kind: "roadmap"
  - title: "MailTips in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips"
    kind: "learn"
  - title: "Configure custom MailTips for recipients in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-custom-mailtips"
    kind: "learn"
  - title: "Manage MailTips for organization relationships in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/manage-mailtips-for-organization-relationships"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Set-OrganizationConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps"
    kind: "learn"
  - title: "Supported Microsoft Exchange resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-exchange-resources"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Feature permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/permissions-exo/feature-permissions"
    kind: "learn"
videos: []
related: ["outlook-data-loss-prevention-dlp-policy-tips-and-override-for-outlook-mobile","microsoft-purview-compliance-portal-dlp-policy-tip-support-in-outlook-mobile-491016","outlook-external-tag-in-contact-suggestions"]
controls:
  - governs: "The custom MailTip text shown to senders who address a recipient"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Others > Manage mail tip"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-custom-mailtips"
    api:
      kind: "powershell"
      call: "Set-Mailbox <RecipientIdentity> -MailTip \"<MailTip text>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-custom-mailtips"
    note: "Other recipient types use Set-MailUser, Set-MailContact, Set-DistributionGroup or Set-DynamicDistributionGroup. Translations are set with -MailTipTranslations, in PowerShell only."
  - governs: "Whether MailTips are enabled for the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -MailTipsAllTipsEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps"
    note: "Default is $true. Switches MailTips as a whole, not custom MailTips or one client alone."
  - governs: "Whether custom MailTips appear in Outlook for iOS and Android separately from other clients"
    scope: "tenant"
    ui: null
    api: null
    note: "The app configuration settings document a key for the External Recipients MailTip only."
  - governs: "Which MailTips, custom MailTips included, are returned to senders in a partner organisation"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationRelationship <Identity> -MailTipsAccessLevel Limited"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/manage-mailtips-for-organization-relationships"
    note: "Limited returns Automatic Replies, Oversize Message, Restricted Recipient and Mailbox Full only. The page says this is done only in Exchange Online PowerShell."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: custom MailTips planned for Outlook for iOS and Android, with the Exchange Online settings that control MailTip text and reach."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 66 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "6efd68ced050d8dbdd2527e76100163d"
---

## What's changing

Microsoft plans to bring custom MailTips to Outlook for iOS and Android. A custom MailTip is a short message an administrator attaches to a recipient in Exchange Online (a mailbox, contact or group), which Outlook shows to anyone composing a message to that recipient. The roadmap item states that the messages "provide users with additional information about recipients while composing an email, helping them make informed decisions before sending."

Microsoft Learn does not describe the mobile behaviour yet, so what follows about it is the roadmap's description. At the time of writing (December 2026), the [MailTips in Exchange Online](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips) page lists Outlook for iOS and Android as a MailTips client, but gives Outlook and Outlook on the web as the only clients for the Custom MailTip. That table lists Outlook for iOS and Android for the Automatic Replies, External Recipients and Large Audience MailTips.

The item is **In development**, targeted for **January CY2027**, for General Availability on Android and iOS, in the Worldwide, GCC, GCC High and DoD clouds. Microsoft has not stated whether the tips appear in the apps without admin action.

## Why it matters

Custom MailTips are often used to warn senders about a recipient: a distribution group that is not for general use, a mailbox nobody monitors, a promised response time. Today those warnings reach desktop and web senders but not, by Learn's table, mobile ones. Once this lands, text written years ago for a desktop InfoBar will also appear on a phone screen, so stale or awkward wording becomes more visible.

Microsoft has not stated what happens on arrival. No source says any existing setting changes; the work for administrators is to review the tips already set, and to tell help desks that mobile users may start seeing them.

## Risk assessment

**Data exposure**
- No change in what is read: the tip is text an administrator stored on the recipient, and Exchange Online already returns it to desktop and web senders.
- Custom MailTips can also reach senders in a partner organisation through an organisation relationship. Exchange Online documents that `-MailTipsAccessLevel Limited` returns only the Automatic Replies, Oversize Message, Restricted Recipient and Mailbox Full MailTips, which leaves custom MailTips out (row 4).

**Security & identity**
- No change: no new permission or identity is described for this feature.

**Autonomy & actions**
- No change: a MailTip informs the sender and does not stop the message.

**Change & support**
- Exchange Online limits a MailTip to 175 displayed characters and adds HTML tags itself; additional HTML tags are not supported. How the mobile apps lay the text out is not yet documented.
- Custom MailTips are not displayed when the sender is not allowed to send to the recipient, and the MailTips of individual members are not evaluated when a message is addressed to a distribution group, so users may ask why a tip shows for one address and not another.

## Cost and licensing

The [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) lists MailTips among the Recipients features in its feature availability table, which covers standalone plans. Microsoft has published no licence, meter or charge specific to custom MailTips in Outlook for iOS and Android.

The cost that can be seen is admin time: reviewing existing custom MailTips and their translations, and briefing the help desk.

## Scope

- **Users:** senders using Outlook for iOS and Android with Exchange Online mailboxes, per the roadmap item.
- **Recipients:** any recipient with a custom MailTip. The Learn page says custom MailTips can be created "for all types of recipients".
- **Who configures it:** the custom MailTips page refers to a "MailTips" entry on the [Feature permissions in Exchange Online](https://learn.microsoft.com/exchange/permissions-exo/feature-permissions) page; at the time of writing that page has no entry by that name, and its Recipients entry lists Organization Management and Recipient Management.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android and iOS.
- **Rollout:** targeted for January CY2027; rollout mechanics are not yet published.

## Governance guidance

### Before rollout
- Review the recipients that carry a custom MailTip (row 1) and check the text still holds, because the roadmap item plans to show it to mobile senders too.
- Shorten or rewrite tips that rely on layout, keeping within the 175 displayed characters Exchange Online allows.
- Check the organisation relationships whose `MailTipsAccessLevel` returns custom MailTips to a partner, and set `Limited` where partners should not see them.
- Brief the help desk that Outlook for iOS and Android users may start seeing recipient notes while composing.

### At rollout
- Compose a test message in Outlook for iOS and Android to a recipient with a custom MailTip, and confirm the tip appears as written.
- Confirm whether the apps show the MailTip translation that matches the device or app language, if you set translations.

### After rollout
- Update the MailTip on the recipient (row 1) when a group's purpose or a mailbox's service level changes, since the same text would also appear in the mobile apps.
- Watch the Learn MailTips page for Outlook for iOS and Android to be added to the Custom MailTip's availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>The custom MailTip text shown to senders who address a recipient</strong><br><small>User</small><br><small class="controls__note">Other recipient types use Set-MailUser, Set-MailContact, Set-DistributionGroup or Set-DynamicDistributionGroup. Translations are set with -MailTipTranslations, in PowerShell only.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Others › Manage mail tip <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-custom-mailtips" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox &lt;RecipientIdentity&gt; -MailTip &quot;&lt;MailTip text&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-custom-mailtips" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether MailTips are enabled for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Default is $true. Switches MailTips as a whole, not custom MailTips or one client alone.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -MailTipsAllTipsEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether custom MailTips appear in Outlook for iOS and Android separately from other clients</strong><br><small>Tenant</small><br><small class="controls__note">The app configuration settings document a key for the External Recipients MailTip only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which MailTips, custom MailTips included, are returned to senders in a partner organisation</strong><br><small class="controls__note">Limited returns Automatic Replies, Oversize Message, Restricted Recipient and Mailbox Full only. The page says this is done only in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationRelationship &lt;Identity&gt; -MailTipsAccessLevel Limited</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/manage-mailtips-for-organization-relationships" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The custom MailTip is set on each recipient, and the same text serves every client that shows custom MailTips; Microsoft Learn documents no setting that keeps custom MailTips off Outlook for iOS and Android while leaving them on elsewhere at the time of writing (December 2026). The Outlook for iOS and Android app configuration settings include a key for the External Recipients MailTip only.

`MailTipsAllTipsEnabled` switches MailTips as a whole for the organisation, so it is not a way to turn off custom MailTips alone. The Exchange admin center steps on the custom MailTips page cover the Mailboxes, Resources and Contacts tabs; on the Contacts tab the option is under **General** > **Manage mail tip**. Translations can be set only in Exchange Online PowerShell.

## Open questions

- Will custom MailTips appear in Outlook for iOS and Android automatically once the apps update, or does an administrator have to enable them? Watch Message center and the MailTips in Exchange Online page.
- Will the apps show the MailTip translation that matches the app or device language, as Outlook on the web does?
- Will Outlook for iOS and Android show custom MailTips for hybrid mailboxes on Exchange Server, as it does for the External Recipients MailTip with Hybrid Modern Authentication?
- Will an app configuration key be added to turn custom MailTips off in the mobile apps, as one exists for the External Recipients MailTip?
- Which role group does Microsoft name for managing MailTips in Exchange Online, given that the Feature permissions page has no MailTips entry?

<!-- rationale
risk: Low. Mobile senders would see text administrators already wrote on recipients and that Outlook and Outlook on the web already show; nothing new is read or sent.
cost: Low. The Exchange Online service description lists MailTips among its features; the only cost shown is admin time to review MailTip text. Nothing specific to the mobile apps is published.
impact: Medium. Outlook for iOS and Android users who address a recipient that carries a custom MailTip would see it; tenants with few custom MailTips will notice little.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: A MailTip does not stop the message. | Found: Searched: Outlook custom MailTips do not prevent sending message; "MailTips" "do not" "prevent" "sending". Read MailTips in Exchange Online, custom MailTips procedure and returned Exchange 2013, Graph and DLP excerpts; no explicit universal no-blocking statement found. | Fix: Replace the Autonomy & actions bullet with 'MailTips are informative messages displayed to users while they compose a message.' This is stated at https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].note; Governance controls table; Risk assessment: Data exposure / behaviour: The cited procedure says Limited returns only Automatic Replies, Oversize Message, Restricted Recipient and Mailbox Full. | Found: This example configures the organizational relationship so that only the Automatic Replies, Oversize Message, Restricted Recipient, and Mailbox Full MailTips are returned. | Fix: Replace that enumerated list in controls[3].note, the rendered note and the Data exposure bullet with 'Limited excludes custom MailTips.' The cited procedure supports its list, but https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips-over-organization-relationships lists Mailbox Full as unavailable with Limited and External Recipients as available. Both pages support the narrower replacement. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/manage-mailtips-for-organization-relationships
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The mailbox setting is at Exchange admin center > Recipients > Mailboxes > mailbox > Others > Manage mail tip. | Found: go to Recipients > Mailboxes. Select any of the following recipient tabs based on the recipient type: - Mailboxes - Resources - Contacts On the chosen tab, select the recipient you want to modify. In the User mailbox details flyout that opens, go to Others > Manage mail tip. | Fix: Set controls[0].ui.path and the rendered path to 'Recipients > Mailboxes > Mailboxes > mailbox > Others > Manage mail tip', including the recipient-list tab documented at https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-custom-mailtips. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-custom-mailtips
- [supported, minor] controls[3].api; Governance controls table; Governance guidance: Before rollout / command: Set-OrganizationRelationship <Identity> -MailTipsAccessLevel Limited controls the MailTips returned through a partner organization relationship. | Found: For each organizational relationship, you can determine which set of MailTips are returned to senders in the other organization. Set-OrganizationRelationship "Contoso Online" -MailTipsAccessLevel Limited | Fix: Qualify controls[3].note and the rendered note with 'This command configures existing organization relationships; Microsoft 365 Cross-Tenant Access Policies for MailTips sharing are rolling out and may not yet have reached your tenant.' Cite https://learn.microsoft.com/exchange/sharing/migrate-to-m365-xtap, which describes the replacement mechanism and its rollout. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/manage-mailtips-for-organization-relationships
-->
