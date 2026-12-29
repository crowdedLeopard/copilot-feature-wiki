---
title: "Outlook for Android: shareable file links show the document name in meeting descriptions"
slug: "outlook-shareable-links-now-show-as-the-document-name-in-meeting-descriptions"
roadmapId: 559023
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Android now shows shareable file links in meeting descriptions as the document name and lets organisers change link permissions there. Launched; no admin switch is documented. Check your sharing defaults and tell Android users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Outlook for Android. Microsoft's Outlook for iOS and Android FAQ says commercial users require a Microsoft 365 or Office 365 subscription that includes the Office desktop applications, with smaller-screen use allowed on plans such as Office 365 E1 and Microsoft 365 Business Basic."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","android","mobile","sharing","onedrive","sharepoint"]
sources:
  - title: "Microsoft 365 Roadmap 559023"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559023"
    kind: "roadmap"
  - title: "Shareable links in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/email-management/shareable-links-functionality"
    kind: "learn"
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
videos: []
related: ["oversharing","outlook-keep-invitations-after-responding-in-outlook-mobile"]
controls:
  - governs: "Whether the document-name display and link-permission control can be turned off in Outlook for Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch or app configuration key for this feature at the time of writing (December 2026)."
  - governs: "Organisation-wide level of external sharing for SharePoint and OneDrive files"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > External sharing"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -SharingCapability ExistingExternalUserSharingOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    note: "SharePoint Administrator. Applies to the files links point to, not to Outlook itself. Sites can be set more restrictively, not more permissively."
  - governs: "Which sharing link type is selected by default when a user creates a link"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > File and folder links > Specific people"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -DefaultSharingLinkType Direct"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    note: "Direct sets the Specific people link. With None, the default is the widest scope other sharing settings permit. Not confirmed to govern the Android meeting-description control."
  - governs: "Which external domains users may share files with"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > More external sharing settings > Limit external sharing by domain"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -SharingDomainRestrictionMode AllowList -SharingAllowedDomainList \"<domains>\""
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    note: "Up to 5,000 domains. Microsoft Entra allowed or blocked domains also affect site sharing, and file and folder sharing when Azure B2B collaboration is enabled."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-06"
    note: "New briefing: document-name display and link-permission management for shareable links in Outlook for Android meeting descriptions, with the SharePoint sharing settings that govern linked files."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the Autonomy & actions bullet, and limited the document-name display in the Change & support bullet and impact rationale to Outlook for Android; the default link type path now ends at Specific people."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 48 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Cost rating changed from none to low, with the rationale now naming admin time as the identified cost; the impact rationale no longer limits who notices the change."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "5b07e9c75e33a5d73e476e8fce0d6c5a"
---

## What's changing

In Outlook for Android, a shareable link placed in a meeting description is now shown as the name of the document rather than as the raw URL. The roadmap item also states that users can manage the permissions on those links directly from the meeting description, which Microsoft describes as making file sharing more secure.

Microsoft Learn does not yet describe this Android experience, so what follows about its behaviour is the roadmap's description. The closest documentation is Microsoft's [Shareable links in Outlook](https://learn.microsoft.com/microsoft-365-apps/outlook/email-management/shareable-links-functionality) page, which describes shareable links as links to files stored on OneDrive or SharePoint, shortened to the file name and carrying options to manage who can access them. That page does not mention Outlook for Android; its steps use desktop menus such as the **Message** tab and **File** > **Office Account**.

The roadmap item says the links "now automatically show as the document name", so the display change reaches Android users without any admin action. The item is **Launched**, in General Availability, with a target of April CY2026, for Android in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

The useful part for a service owner is the permission control, not the display. An organiser who adds a file link to a meeting on an Android phone can now change who the link works for without opening OneDrive or SharePoint, which puts a sharing decision into the invitation itself. The level of sharing available for OneDrive and SharePoint files is set by the organisation’s sharing settings, so the tenant’s external sharing level sets the widest access a link can grant, from a meeting description or anywhere else.

If nobody acts, Android users see document names instead of URLs and can adjust link permissions from the meeting. Expect a few support questions from users who copy a link out of a description and find a name instead of a URL.

## Risk assessment

**Data exposure**
- Organisers can change a link's permissions from the meeting description. The level of sharing available for OneDrive and SharePoint is set by the organisation's **External sharing** setting, and **Anyone with the link** is offered only when that setting is **Anyone**.
- On the desktop client covered by the Shareable links page, the **Recipients of this message** option is not available for a link added to a meeting invitation. Microsoft has not said which link options Outlook for Android offers in a meeting description.

**Security & identity**
- No change documented: the roadmap describes no new sign-in, identity or permission model.

**Autonomy & actions**
- The document-name display changes automatically; users can manage link permissions directly from the meeting description.

**Change & support**
- In Outlook for Android, shareable links in meeting descriptions show the document name instead of a URL, which may prompt questions from users who expect to copy the address.
- No admin switch for the feature is documented; see the controls table.

## Cost and licensing

**Licence.** The feature is part of Outlook for Android. Microsoft's [Outlook for iOS and Android in Exchange Online: FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (for example Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 or E5). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app on devices with integrated screens 10.1 inches diagonally or less.

**Meter.** Microsoft publishes no meter or separate charge for this feature.

**Indirect cost.** Admin time to review sharing defaults and a short note to Android users.

## Scope

- **Users:** people using Outlook for Android with a work or school account licensed for the app, who add shareable file links to meeting descriptions.
- **Platforms:** Android only, as the roadmap item lists it. The roadmap item does not list iOS, Windows, Mac or the web.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Roles:** the organisation-level sharing settings that govern linked files are changed by a SharePoint Administrator in the SharePoint admin center, or with `Set-SPOTenant`, which requires a SharePoint Online administrator.
- **Status:** Launched, General Availability, target April CY2026.

## Governance guidance

### Before rollout
- Check the organisation's external sharing level for SharePoint and OneDrive in the SharePoint admin center (Policies > Sharing > External sharing), since it sets the widest sharing an organiser can choose from a meeting description.
- Check the default link type under **File and folder links** on the same page, and set it to **Specific people** if new links should default to named people; Microsoft has not said whether Outlook for Android uses this default in meeting descriptions.
- Decide whether external sharing should be limited to partner domains with **Limit external sharing by domain**.

### At rollout
- Tell Outlook for Android users that file links in meeting descriptions now show the document name and that they can change who the link works for from the meeting, so they should check the link's permissions before inviting external attendees.
- Test on an Android device which link types and permission options the meeting-description control offers in your tenant, and record the result for the service desk.

### After rollout
- Add the change to service desk notes so questions about links showing as document names are answered quickly.
- Watch Message center and the Shareable links in Outlook page on Microsoft Learn for Android-specific documentation or a setting to manage the feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the document-name display and link-permission control can be turned off in Outlook for Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch or app configuration key for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Organisation-wide level of external sharing for SharePoint and OneDrive files</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator. Applies to the files links point to, not to Outlook itself. Sites can be set more restrictively, not more permissively.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › External sharing <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -SharingCapability ExistingExternalUserSharingOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which sharing link type is selected by default when a user creates a link</strong><br><small>Tenant</small><br><small class="controls__note">Direct sets the Specific people link. With None, the default is the widest scope other sharing settings permit. Not confirmed to govern the Android meeting-description control.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › File and folder links › Specific people <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -DefaultSharingLinkType Direct</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains users may share files with</strong><br><small>Tenant</small><br><small class="controls__note">Up to 5,000 domains. Microsoft Entra allowed or blocked domains also affect site sharing, and file and folder sharing when Azure B2B collaboration is enabled.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › More external sharing settings › Limit external sharing by domain <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -SharingDomainRestrictionMode AllowList -SharingAllowedDomainList &quot;&lt;domains&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for this feature in Outlook for Android at the time of writing (December 2026). The Shareable links in Outlook page answers "No" to whether the shareable links functionality can be turned off, and the general app configuration settings for Outlook for iOS and Android list no setting for shareable links. The controls that do apply sit on the files: the SharePoint and OneDrive organisation-level sharing settings, which a SharePoint Administrator changes in the SharePoint admin center. Each site has its own sharing setting, which must be at the same level as the organisation or more restrictive. `Set-SPOTenant -DefaultLinkPermission` also sets whether the default link permission is View or Edit (the default).

## Open questions

- Which link types and permission levels does the Outlook for Android control offer in a meeting description, and does it check whether attendees can open the link, as the desktop client does for email? Watch the Shareable links in Outlook page.
- Can administrators turn off the document-name display or the permission control in Outlook for Android, for example through an app configuration key? Watch the Outlook for iOS and Android app configuration page.
- Will the same behaviour come to Outlook for iOS? The roadmap item lists Android only; watch the Microsoft 365 Roadmap.
- Is a permission change made from a meeting description recorded in the audit log in the same way as a change made in OneDrive or SharePoint? Watch the Microsoft Purview audit documentation.

<!-- rationale
risk: Low. The display change is cosmetic, and shareable links point to OneDrive and SharePoint files, whose available sharing is set by the organisation’s SharePoint sharing settings.
cost: Low. The identified cost is admin time to review sharing defaults and inform Android users; Microsoft has not published a feature-specific charge or meter.
impact: Low. The change concerns shareable file links in Outlook for Android meeting descriptions, which now show the document name instead of a URL.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The low impact rating fits the assessment scale for this automatic change to default display behaviour. | Found: impact: "low"; defaultState: "on"; The roadmap item says the links "now automatically show as the document name", so the display change reaches Android users without any admin action. | Fix: Set impact to high under the assessment scale's 'change to default behaviour' definition. Replace the impact rationale with: 'High. The default display changes automatically for shareable file links in Outlook for Android meeting descriptions, showing document names instead of URLs.'
-->
