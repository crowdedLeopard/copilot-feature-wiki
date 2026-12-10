---
title: "Outlook: preview calendar events from .ics files before importing them"
slug: "outlook-ics-preview-experience"
roadmapId: 560534
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook users see the events in an .ics file before importing them, when dragging a file onto the calendar, uploading one or receiving one by email. No admin setting is documented; update user guidance."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's licensing page for new Outlook says using the desktop app with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps; Business Basic gives web and mobile Outlook. Nothing specific to the .ics preview is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","outlook-mailbox-policies"]
sources:
  - title: "Microsoft 365 Roadmap 560534"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560534"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "ICS file import fails"
    url: "https://learn.microsoft.com/troubleshoot/exchange/calendars/sharing/calendar-import-fails"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Whether users can use the Calendar in Outlook on the web and new Outlook for Windows (existing control) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Which Outlook on the web mailbox policy, and so which Calendar setting, applies to a mailbox (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
videos: []
related: ["outlook-save-calendar-events-as-ics"]
controls:
  - governs: "Whether users can import or preview events from .ics files"
    scope: "tenant"
    ui: null
    api: null
    note: "The Outlook on the web mailbox policy features and the Set-OwaMailboxPolicy parameters include no item described for .ics import."
  - governs: "Whether users can use the Calendar in Outlook on the web and new Outlook for Windows (existing control)"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Time management > Calendar"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <Policy Name> -CalendarEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Turns off the whole calendar for mailboxes under the policy, not .ics import alone. Applies to the mailboxes the policy is assigned to."
  - governs: "Which Outlook on the web mailbox policy, and so which Calendar setting, applies to a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-19T22:15:36"
changes:
  - date: "2026-12-10"
    note: "New briefing: preview of .ics events before import in Outlook, with the drag-and-drop case in the July 2026 release notes and no dedicated admin setting documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "45a26e153dda509cbde4c79fd59940a1"
---

## What's changing

Microsoft is adding a preview step when users import calendar events from .ics files (iCalendar files, the common format for exchanging calendar events) in Outlook: users see the events before they are added to the calendar. The roadmap item states that this covers three cases: dragging an .ics file onto the calendar, uploading one through the **Add calendar** flow, and an .ics file received by email. It tags the change for new Outlook for Windows.

Microsoft Learn has no guide to this feature at the time of writing (December 2026). The [release notes for Outlook for Windows (new)](https://learn.microsoft.com/officeupdates/release-notes-outlook-new) list, in the 17 July 2026 entry: "You can now preview .ics invitations when you drag and drop them onto the calendar." They do not list the upload or email cases up to their 4 December 2026 entry. Both sources describe something users can do when they choose to import a file, and Microsoft documents no admin setting for it.

Microsoft already documents importing .ics files in Outlook on the web. Its [troubleshooting article](https://learn.microsoft.com/troubleshoot/exchange/calendars/sharing/calendar-import-fails) says the service limits calendar files for import and subscription to 10 MB, that importing into a shared mailbox or a shared or delegated calendar isn't a supported scenario, and that a one-time import doesn't create ongoing synchronisation with the source.

The roadmap record lists the item as **Rolling out**, with a target of **May CY2026**, for General Availability in Worldwide (Standard Multi-Tenant) on the **Web** platform.

## Why it matters

For most tenants this is a small change to a task users already do by hand. The preview lets a user check which events a file holds, and their dates, before they land in the calendar, which matters most for files that arrive by email from outside the organisation.

If nobody acts, users meet the preview when they import a file in an Outlook that has it; Microsoft documents no admin setting to turn it off on its own. The 10 MB limit and the restriction on shared and delegated calendars are what help desks most need to know, since they explain failed imports that a preview does not fix.

## Risk assessment

**Data exposure**
- No new data route described: the roadmap describes events from a file being previewed and then imported into the calendar, an import Microsoft already documents for Outlook on the web.
- An .ics file received by email carries whatever events its sender wrote; the preview is the user's chance to check them before import. Microsoft documents no setting that governs .ics import on its own (first row of the table).

**Security & identity**
- No change described. Microsoft's troubleshooting article says you can't import into a shared mailbox or a shared or delegated calendar.

**Autonomy & actions**
- No change: the roadmap describes a user dragging, uploading or receiving a file and previewing the events before importing.

**Change & support**
- The preview adds a step to a familiar flow, so user guidance and help desk scripts that describe .ics import need a line about it.
- Imports of files over 10 MB, or into shared or delegated calendars, fail according to Microsoft's troubleshooting article; expect these to remain the common support cases.

## Cost and licensing

Microsoft's page [Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that to use the Outlook for Windows desktop app with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps, and that the Business Basic plan provides access through the web and mobile versions of Outlook. The same page says users with frontline licences are required to use the web and mobile versions of Outlook.

Microsoft publishes no separate licence, meter or charge for the .ics preview. The indirect cost is the time to update user guidance on importing calendar files.

## Scope

- **Users:** people who import .ics files in Outlook. The roadmap tags the change for new Outlook for Windows and lists the Web platform; the release notes for Outlook for Windows (new) list the drag-and-drop case.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists them. The release notes say Outlook for Windows (new) is currently not available in Azure Government.
- **Release phase:** General Availability, status Rolling out, target May CY2026.
- **Destinations and limits:** Microsoft's troubleshooting article says calendar files for import are limited to 10 MB and import into shared mailboxes or shared or delegated calendars isn't supported.
- **Roles:** Microsoft documents no admin role or setting for this feature. The pages on Outlook on the web mailbox policies point to the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online for the permissions their settings need.

## Governance guidance

### Before rollout
- Update user guidance on importing .ics files to show the preview step for drag and drop, **Add calendar** uploads and files received by email.
- Brief the help desk that Microsoft's troubleshooting article limits calendar files for import to 10 MB and does not support import into shared mailboxes or shared or delegated calendars.
- Check which Outlook on the web mailbox policy applies to any users who must not use the calendar; its **Calendar** feature turns off the whole calendar, not import alone.

### At rollout
- Test the drag-and-drop case in new Outlook for Windows with a small, valid .ics file and confirm the preview shows the events the file holds.
- Test the **Add calendar** upload and emailed-file cases before telling users they are available, since the release notes list only drag and drop.

### After rollout
- Watch the release notes for Outlook for Windows (new) for the upload and email cases.
- Work failed imports through the troubleshooting article's checks (file size, a valid file, a supported destination) before opening a support case.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can import or preview events from .ics files</strong><br><small>Tenant</small><br><small class="controls__note">The Outlook on the web mailbox policy features and the Set-OwaMailboxPolicy parameters include no item described for .ics import.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can use the Calendar in Outlook on the web and new Outlook for Windows (existing control)</strong><br><small>Group</small><br><small class="controls__note">Turns off the whole calendar for mailboxes under the policy, not .ics import alone. Applies to the mailboxes the policy is assigned to.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Time management › Calendar <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;Policy Name&gt; -CalendarEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy, and so which Calendar setting, applies to a mailbox</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or Exchange Online PowerShell parameter that governs importing or previewing .ics files at the time of writing (December 2026). The Set-OwaMailboxPolicy reference lists calendar parameters such as CalendarEnabled, InterestingCalendarsEnabled and PersonalAccountCalendarsEnabled, none of them described in terms of .ics files.

The **Calendar** feature of an Outlook on the web mailbox policy decides whether users can use the Calendar in Outlook on the web and the new Outlook for Windows at all. It is an existing control, not a control over import or preview. A policy's settings reach a user through the policy assigned to their mailbox (third row).

## Open questions

- When will the **Add calendar** upload and emailed-file cases reach users, given that the release notes for Outlook for Windows (new) list only drag and drop? Watch the release notes and Message center.
- Does the preview also reach Outlook on the web, as the roadmap's Web platform suggests, or only new Outlook for Windows?
- Do the 10 MB limit and the restriction on shared and delegated calendars apply to all three cases, including an .ics file opened from an email? Watch the troubleshooting article.
- Will Microsoft add an Outlook on the web mailbox policy setting for .ics import? Watch the Set-OwaMailboxPolicy reference.

<!-- rationale
risk: Low. Users preview events from a file before adding them to their calendar; Microsoft already documents .ics import in Outlook on the web, limited to 10 MB files and not supported for shared or delegated calendars.
cost: Low. Microsoft publishes no separate licence or meter for the preview; new Outlook for Windows needs a plan with the desktop Microsoft 365 apps, so the only cost is updating user guidance.
impact: Low. Only users who import .ics files meet the preview, and only when they choose to import one.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / command: Set-OwaMailboxPolicy -Identity <Policy Name> -CalendarEnabled $false disables Calendar for Exchange Online users of Outlook on the web and new Outlook. | Found: This parameter is functional only in on-premises Exchange. | Fix: Set controls[1].api to null and remove its rendered command. Append to the row note: 'Microsoft documentation conflicts: the Exchange Online policy-properties article shows CalendarEnabled, but the Set-OwaMailboxPolicy reference says this parameter is functional only in on-premises Exchange. Do not rely on it to disable Calendar in Exchange Online.' Keep both existing source links. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps#-calendarenabled
- [unsupported, major] Why it matters: first paragraph / behaviour: The preview specifically displays the dates of the events in the file. | Found: Searched: '"Outlook" "ICS" "preview"' and 'Outlook "ICS Preview experience" administration policy licensing'; read the roadmap description and July 17 release-note entry. They describe previewing events but do not identify the fields displayed. | Fix: Replace 'which events a file holds, and their dates' with 'which events a file holds'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / behaviour: ICS is the iCalendar file format used to exchange calendar information. | Found: Use the SaveAsICal method to save calendar information in an iCalendar (.ics) file for sharing a calendar as a URL, or use the ForwardAsICal method to create a MailItem for sharing a calendar as a payload. | Fix: Add https://learn.microsoft.com/office/vba/api/outlook.calendarsharing to sources for the explanation of the iCalendar (.ics) format. | Source: https://learn.microsoft.com/office/vba/api/outlook.calendarsharing
- [supported, minor] Scope: Clouds / availability: The Outlook release notes say new Outlook for Windows is not currently available in Azure Government. | Found: Outlook for Windows (new) is currently not available in Azure Government. Please check the roadmap for any future announcements. | Fix: Remove the sentence about Azure Government. Although the release notes say this, https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install#how-to-enable-new-outlook-for-windows-public-preview-in-dod-and-gcc-high documents a Public Preview for GCC High and DoD; the sources disagree on the product's availability. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
-->
