---
title: "Outlook for Mac: calendar items in the online archive mailbox"
slug: "outlook-calendar-support-in-online-archive"
roadmapId: 410249
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let Outlook for Mac work with calendar items in a user's online archive mailbox. It affects Mac users who have an archive. No admin action is documented, and Microsoft has not stated the default."
status: "in-development"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "June CY2027"
previewDate: "May CY2027"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The archive mailbox is included in plans such as Exchange Online Plan 2, Microsoft 365 E3 and E5, and is the Exchange Online Archiving add-on for plans such as Exchange Online Plan 1 and Microsoft 365 Business Standard. Nothing specific to this feature is published."
audiences: ["m365-admin","compliance","end-user"]
tags: ["outlook","outlook-calendar","archive-mailboxes","macos","exchange","retention","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 410249"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=410249"
    kind: "roadmap"
  - title: "Archive, Client, and Compliance & Security feature details"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/archive-client-and-compliance-&-security-feature-details"
    kind: "learn"
  - title: "Can't see the Calendar folder of an online archive mailbox by using Microsoft Outlook Web App"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-365/purview/archive-mailboxes/cannot-see-calendar-folder"
    kind: "learn"
  - title: "Default folders that support Retention Policy Tags in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/default-folders"
    kind: "learn"
  - title: "Retention tags and retention policies in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/retention-tags-and-policies"
    kind: "learn"
  - title: "Default Retention Policy in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/default-retention-policy"
    kind: "learn"
  - title: "Exchange Online Archiving service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-archiving-service-description/exchange-online-archiving-service-description"
    kind: "learn"
  - title: "Exchange Online limits"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits"
    kind: "learn"
  - title: "Customize an archive and deletion policy for mailboxes in your organization"
    url: "https://learn.microsoft.com/purview/set-up-an-archive-and-deletion-policy-for-mailboxes"
    kind: "learn"
  - title: "Set preferences for Outlook for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/preferences-outlook"
    kind: "learn"
  - title: "Whether a mailbox has an archive mailbox (Exchange admin center)"
    url: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    kind: "learn"
  - title: "Which retention policy, and so which move-to-archive tag, applies to a mailbox (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy"
    kind: "learn"
videos: []
related: ["archive-mailboxes","outlook-remember-your-online-archive-folder-pane-state","outlook-purview-data-loss-prevention-support-for-calendar-events-in-outlook-for-mac"]
controls:
  - governs: "Outlook for Mac switch for calendar items in the online archive"
    scope: "user"
    ui: null
    api: null
    note: "The Outlook for Mac preferences page lists no online archive preference at the time of writing (December 2026)."
  - governs: "Whether a mailbox has an archive mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Others > Mailbox archive > Manage mailbox archive > Mailbox archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    api:
      kind: "powershell"
      call: "Enable-Mailbox -Identity <username> -Archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    note: "Needs the Mail Recipients role. Disable-Mailbox -Archive turns it off; contents are deleted 30 days after disabling."
  - governs: "Which retention policy, and so which move-to-archive tag, applies to a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox > Retention policy > Manage mailbox policies > Retention policy"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy"
    api:
      kind: "powershell"
      call: "Set-Mailbox <MailboxIdentity> -RetentionPolicy <PolicyName>"
      docs: "https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy"
    note: "A default policy tag in the policy also applies to the Calendar folder, so it decides whether calendar items move to the archive."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-05-26T23:00:59"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned calendar support in the online archive for Outlook for Mac, with today's Mac limitation and the archive and retention policy controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 55
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "ea572c09305e592a53a02f6198426ec8"
---

## What's changing

Microsoft plans to add calendar support to the online archive in Outlook for Mac. The roadmap item's description reads, in full, "Add calendar support in Online Archive", and lists Mac as its only platform. Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description, and the rest of this section is today's documented behaviour.

Today, the Exchange Online Archiving client page lists Outlook for Mac as "Supported for use with Exchange Online Archiving", with a footnote: you can't use Outlook for Mac to move or copy folders, calendar items, contacts, tasks or notes to the archive, or view them in the archive mailbox, if the items were previously moved there by any other version of Outlook (such as Outlook 2016 for Windows). Separately, Microsoft's troubleshooting article states that the Calendar folder of an online archive can't be seen in Outlook Web App, that this is by design, and that the workaround is to use the Outlook client.

Calendar items reach an archive without anyone moving them by hand. In Exchange Online the Default MRM Policy is applied automatically to new mailboxes; its **Default 2 years move to archive** tag is a default policy tag with a retention age of 730 days, and Microsoft states that a default policy tag also applies to the **Calendar** and **Tasks** default folders, which may result in items being moved to the archive.

The item is **In development**, with a preview target of May CY2027 and a general availability target of June CY2027, in Current Channel. These are Microsoft's targets. Microsoft has not stated whether the capability is on when it arrives, or whether it covers viewing only or also moving calendar items into the archive.

## Why it matters

Mac users in tenants that archive mail often have years of older meetings in the archive, put there by the default two-year move-to-archive tag or by colleagues using Outlook for Windows. The documented limit means Outlook for Mac does not show at least some of those items today, which surfaces as tickets about missing meeting history. This feature is the fix for that gap, so for most tenants it removes a support problem rather than adding a risk.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes for anyone who is not using Outlook for Mac, and nothing about the archive itself, its licensing or its retention policies is described as changing. The decision for administrators is small: confirm at preview which archived calendar items Mac users will see, and tell them.

## Risk assessment

**Data exposure**
- The roadmap describes Outlook for Mac reaching calendar items in the user's own archive mailbox. Microsoft has not described any change to who can open an archive; treat delegate and shared-mailbox access to archived calendars on Mac as something to confirm at preview.

**Security & identity**
- No change is described: the feature is a client capability on an archive mailbox that already exists.

**Autonomy & actions**
- Server-side moves are unchanged: the Default MRM Policy's default policy tag already moves Calendar folder items to the archive after 730 days. The roadmap does not say whether Mac users will also be able to move calendar items into the archive themselves.

**Change & support**
- Mac users may find a calendar in their archive for the first time. In estates that mix Outlook for Windows and Mac, items moved by Windows users are the ones the current footnote says Mac can't view, so confirm at preview whether those now appear before updating helpdesk guidance.

## Cost and licensing

**Licence.** The feature works on the archive mailbox, whose entitlement the Exchange Online Archiving service description sets out. Plans that already include archiving include Exchange Online Plan 2, Microsoft 365 Business Premium, Microsoft 365 E3 and E5, and Office 365 E3 and E5. For plans such as Exchange Online Plan 1, Microsoft 365 Business Basic, Microsoft 365 Business Standard, Office 365 E1 and Microsoft 365 F3, archiving is the Exchange Online Archiving add-on.

**Meter and price.** The roadmap item and the Exchange Online Archiving service description publish no separate price or meter for this feature.

**Storage.** Each user initially receives 100 GB of storage in the archive mailbox; with auto-expanding archiving turned on, storage is added incrementally up to 1.5 TB (Exchange Online limits). Showing calendar items on Mac does not change these figures.

**Indirect costs.** Admin time to pilot the preview on Mac and to update user guidance.

**Not yet published.** Whether any Outlook for Mac version or licence condition specific to this feature applies.

## Scope

- **Users:** Outlook for Mac users whose mailbox has an archive mailbox.
- **Platforms:** Mac, as the roadmap record lists. Microsoft's troubleshooting article documents the archive's Calendar folder as not visible in Outlook Web App by design; this roadmap item does not cover the web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists.
- **Release:** Current Channel, General Availability; preview targeted for May CY2027 and release for June CY2027.
- **Roles:** enabling or disabling an archive mailbox needs the Mail Recipients role in Exchange Online, which by default is assigned to the Recipient Management and Organization Management role groups.
- **Prerequisite:** an archive mailbox, enabled per mailbox.

## Governance guidance

### Before rollout
- Check the **Archive status** column in Exchange admin center > Recipients > Mailboxes to see which mailboxes have an archive, and match them against your Outlook for Mac users.
- Check which retention policy those mailboxes carry (Get-Mailbox or the mailbox's **Retention policy** section) and whether its default policy tag moves items to the archive, since that tag also applies to the Calendar folder.
- Decide whether calendar items should keep moving to the archive after two years, and change the mailbox's retention policy if not.

### At rollout
- Test the preview, targeted for May CY2027, on a Current Channel Mac with an archive that holds calendar items moved by retention and by Outlook for Windows.
- Tell Mac users where archived meetings will appear, and whether they can move items into the archive from Mac.

### After rollout
- Update helpdesk guidance that today sends Mac users to another Outlook client for archived calendar items.
- Watch Message center and the Exchange Online Archiving client page for a revised Outlook for Mac footnote.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Outlook for Mac switch for calendar items in the online archive</strong><br><small>User</small><br><small class="controls__note">The Outlook for Mac preferences page lists no online archive preference at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a mailbox has an archive mailbox</strong><br><small>User</small><br><small class="controls__note">Needs the Mail Recipients role. Disable-Mailbox -Archive turns it off; contents are deleted 30 days after disabling.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Others › Mailbox archive › Manage mailbox archive › Mailbox archive <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-Mailbox -Identity &lt;username&gt; -Archive</code> <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which retention policy, and so which move-to-archive tag, applies to a mailbox</strong><br><small>User</small><br><small class="controls__note">A default policy tag in the policy also applies to the Calendar folder, so it decides whether calendar items move to the archive.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox › Retention policy › Manage mailbox policies › Retention policy <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox &lt;MailboxIdentity&gt; -RetentionPolicy &lt;PolicyName&gt;</code> <a href="https://learn.microsoft.com/exchange/security-and-compliance/messaging-records-management/apply-retention-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No Outlook for Mac preference governs the online archive: the Outlook for Mac preferences page lists none at the time of writing (December 2026). The controls that decide what Mac users will see are on the Exchange side: whether a mailbox has an archive, and which retention policy moves items into it.

A mailbox can have only one MRM retention policy at a time, and the Default MRM Policy is applied automatically to new Exchange Online mailboxes. Enabling or disabling an archive needs the Mail Recipients role. After an archive is disabled it can be reconnected within 30 days; after that its contents are permanently deleted, so do not disable archives to hide calendar items.

## Open questions

- Will Outlook for Mac show calendar items that Outlook for Windows moved into the archive, which the current footnote excludes, as well as those moved by the Default MRM Policy? Watch the Exchange Online Archiving client page.
- Will Mac users be able to move or copy calendar items into the archive, or only view them?
- Will the capability be on for every Current Channel user when it ships, and will Microsoft add an Outlook for Mac preference to hide it? Watch Message center and the Outlook for Mac preferences page.
- Which Outlook for Mac version will first include it? Watch the release notes for Office for Mac.
- Will delegates and shared-mailbox users see archived calendar items on Mac?

<!-- rationale
risk: Low. The roadmap describes Outlook for Mac reaching calendar items in the user's own archive mailbox; which mailboxes have an archive and what moves into it stay set by existing Exchange Online archive and retention policy settings.
cost: Low. No licence or price specific to this feature is published; the archive mailbox it relies on comes with plans such as Exchange Online Plan 2 and Microsoft 365 E3, or as the Exchange Online Archiving add-on for plans such as Exchange Online Plan 1.
impact: Low. Noticed by Outlook for Mac users whose archive mailbox holds calendar items, for example items moved there by the default two-year move-to-archive tag.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Storage / cost: Each user initially receives 100 GB of archive mailbox storage. | Found: The mailbox type and the user's subscription license determine the amount of mailbox storage available. ... Exchange Online Plan 1 ... Archive mailboxes ... 50 GB | Fix: Replace the first storage sentence with: 'Archive capacity depends on the user's licence: the Exchange Online limits table lists 50 GB for Exchange Online Plan 1, Microsoft 365 Business Basic and Standard, and Office 365 E1; for Exchange Online Plan 2 it lists an initial 100 GB, expandable to 1.5 TB when auto-expanding archiving is enabled.' Keep the citation to https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits
- [unsupported, blocker] Cost and licensing: Storage / cost: Showing calendar items on Mac does not change archive storage figures. | Found: Searched: Outlook Mac online archive calendar support release notes license version requirements; Outlook Mac "calendar" "online archive" "price" license. Read roadmap, client-feature page, archive service description and Exchange Online limits; none states the planned feature's effect on quotas. | Fix: Remove 'Showing calendar items on Mac does not change these figures.' The roadmap does not specify the planned feature's storage terms.
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: Server-side moves and the existing archive and retention-policy settings will remain unchanged by the planned feature. | Found: Searched: Outlook Mac online archive calendar support 410249 default enable disable preference PowerShell; "410249" calendar archive. Read roadmap, client-feature page and retention documentation; they describe plans and today's controls, not a guarantee of unchanged future processing. | Fix: Replace 'Server-side moves are unchanged:' with 'Today's documented server-side behaviour is:'. In the risk rationale replace 'which mailboxes have an archive and what moves into it stay set by existing Exchange Online archive and retention policy settings' with 'today, existing Exchange Online archive and retention policy settings determine which mailboxes have an archive and what moves into it'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: Archive entitlement is mixed: some plans include it and the service description lists an Exchange Online Archiving add-on for other plans. | Found: Cloud-based archive and in-place hold as an add-on for the following plans ... Note that the following plans already include archiving and don't require Exchange Online Archiving as an add-on | Fix: Keep model mixed. After the add-on plan list, add: 'The service description lists these add-on plans, but the Exchange Online limits table also lists a 50 GB archive for Exchange Online Plan 1, Microsoft 365 Business Basic and Standard, and Office 365 E1.' Cite https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#mailbox-storage-limits. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-archiving-service-description/exchange-online-archiving-service-description
-->
