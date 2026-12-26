---
title: "Outlook: redesigned Global Address List window in new Outlook for Windows and Outlook on the web"
slug: "outlook-global-address-list-redesign"
roadmapId: 498897
topic: "modern-work"
products: ["Outlook"]
summary: "The address book users open from To, Cc or Bcc gets a new design that shows more contact details in search results. Launched; no admin setting is involved, but help desks should expect questions."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft states that using any version of Outlook with a work or school mailbox needs the correct Microsoft 365 or Office 365 licence. No licence or charge specific to the address book redesign is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["outlook","new-outlook","exchange","global-address-list","accessibility","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 498897"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498897"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Address book policies in Exchange Online"
    url: "https://learn.microsoft.com/exchange/address-books/address-book-policies/address-book-policies"
    kind: "learn"
  - title: "Enable or disable user access to Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Manage updates in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/manage-updates-new-outlook-windows"
    kind: "learn"
  - title: "User Address Book Attributes"
    url: "https://learn.microsoft.com/windows/win32/ad/address-book-properties"
    kind: "learn"
  - title: "Whether a user mailbox appears in the Global Address List and other address lists (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/address-books/address-lists/manage-address-lists"
    kind: "learn"
  - title: "Which GAL and address lists a mailbox user sees (address book policy) (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/address-books/address-book-policies/assign-an-address-book-policy-to-mail-users"
    kind: "learn"
videos: []
related: ["outlook-contact-improvements-on-outlook-mobile"]
controls:
  - governs: "Whether users see the redesigned address book or the previous design"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the address book design at the time of writing (December 2026)."
  - governs: "Whether a user mailbox appears in the Global Address List and other address lists"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > General > Hide from global address list (GAL) > Manage hide from GAL"
      docs: "https://learn.microsoft.com/exchange/address-books/address-lists/manage-address-lists"
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <RecipientIdentity> -HiddenFromAddressListsEnabled $true"
      docs: "https://learn.microsoft.com/exchange/address-books/address-lists/manage-address-lists"
    note: "Slide the toggle to On in the flyout. Groups, resources and contacts have their own locations on the same page. Hidden recipients still receive mail."
  - governs: "Which GAL and address lists a mailbox user sees (address book policy)"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox > Manage mailbox policies > Address book policy"
      docs: "https://learn.microsoft.com/exchange/address-books/address-book-policies/assign-an-address-book-policy-to-mail-users"
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <MailboxIdentity> -AddressBookPolicy <ABPIdentity>"
      docs: "https://learn.microsoft.com/exchange/address-books/address-book-policies/assign-an-address-book-policy-to-mail-users"
    note: "Mailboxes without an address book policy see the GAL for the entire organisation."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-12"
    note: "New briefing: launched address book redesign, with the Exchange Online controls that decide who appears in the GAL."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected the default state to on, since Microsoft says new Outlook release-note features roll out automatically; removed an unsupported statement about recipient findability, raised impact to high and added two sources."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 49
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9362a8fedcdb7026e2e1e4abbc9f137e"
---

## What's changing

The Global Address List (GAL), the organisation-wide address book users open with the **To**, **Cc** and **Bcc** buttons when writing an email, has a new design. The roadmap item states that the redesign makes the window easier to navigate, shows more contact information in the search results list, improves accessibility and refreshes its appearance. The item is tagged for new Outlook for Windows and lists Desktop and Web as platforms.

Microsoft Learn does not describe the new design beyond one-line release notes, so what follows about its behaviour is the roadmap's description. The Targeted Release notes for new Outlook for Windows list "Address book experience updates" on 10 October 2025 (click **To** while adding recipients for easier searching and viewing contact details). The Standard Release notes list "Global Address List: Refresh of the user experience" under 12 December 2025, version 20251205004.10. Microsoft has not stated which contact fields the new results list shows.

The roadmap record gives the status as Launched, General Availability, with a target of October CY2025, for the Worldwide (Standard Multi-Tenant) cloud. For new Outlook for Windows, Microsoft says features listed in its release notes roll out to all versions automatically; no redesign-specific control to restore the previous address book is documented.

## Why it matters

This is a change to a window users already have, so the main effect is on support rather than on data or spend. Users who search the address book will see a different layout and, per the roadmap item, more contact information in the results list; expect "where has the address book gone" and "why can I see this field" calls. For new Outlook for Windows, Microsoft says features listed in its release notes roll out to all versions automatically; no redesign-specific control to restore the previous address book is documented. No source says the content of the address list changes.

The second point is visibility. Who appears in the GAL is governed by the hide-from-GAL setting on each recipient and by address book policies, which Microsoft documents for Outlook and Outlook on the web. A redesign that shows more detail per result is a good moment to check that sensitive recipients are hidden and that directory details such as titles and phone numbers are correct.

## Risk assessment

**Data exposure**
- The roadmap item states that more contact information is shown in the search results list. Which fields is not documented. Hiding a recipient from address lists (Exchange admin center, see the controls table) removes them from every address list and GAL.
- Address book policies give segmented groups of users their own GAL in Outlook and Outlook on the web; users without one see the GAL for the entire organisation.

**Security & identity**
- No change described: the roadmap item describes a navigation, accessibility and appearance redesign of an existing window, with no new sign-in or permission mentioned.

**Autonomy & actions**
- No change described: the roadmap item describes the window as reached from the To, Cc and Bcc buttons in the email compose form.

**Change & support**
- Users see a new layout in a window they use daily. Microsoft documents no setting to keep the previous design, so plan on communication.
- The roadmap item states accessibility improvements; users of assistive technology may need to relearn the window.

## Cost and licensing

- **Licence:** Microsoft's page on enabling new Outlook for Windows states that to use any version of Outlook with a work or school mailbox you need the correct Microsoft 365 or Office 365 licence ([Enable or disable user access to Outlook for Windows](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook)). The redesign is part of the existing address book in Outlook.
- **Meter:** no meter is documented for this feature at the time of writing (December 2026).
- **Indirect costs:** help desk time and user communication.
- **Not yet published:** a licence or charge specific to the redesign.

## Scope

- **Users:** people who open the address book from **To**, **Cc** or **Bcc** in new Outlook for Windows and Outlook on the web (platforms Desktop and Web on the roadmap record).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. Other clouds are not listed on the item.
- **Rollout:** listed in the Targeted Release notes on 10 October 2025 and in the Standard Release notes on 12 December 2025 (version 20251205004.10).
- **Prerequisites:** an Exchange Online mailbox with the correct Microsoft 365 or Office 365 licence.
- **Roles:** no role is involved in the redesign itself. Hiding recipients and assigning address book policies are done in the Exchange admin center or Exchange Online PowerShell.

## Governance guidance

### Before rollout
- Check which mailboxes, groups and contacts should not be findable and confirm they are hidden from the GAL in the Exchange admin center.
- Review directory attributes that show in the address book, such as job titles and phone numbers, with the team that owns them.
- Confirm whether users who need a segmented GAL have an address book policy assigned.

### At rollout
- Tell users that the address book opened from To, Cc and Bcc has a new layout and shows more contact details in search results.
- Brief the help desk and accessibility champions on the change so they can answer layout questions.

### After rollout
- Watch help desk tickets for questions about fields shown in address book results and correct the directory data behind them.
- Check the new Outlook for Windows release notes for further address book changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the redesigned address book or the previous design</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the address book design at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a user mailbox appears in the Global Address List and other address lists</strong><br><small>User</small><br><small class="controls__note">Slide the toggle to On in the flyout. Groups, resources and contacts have their own locations on the same page. Hidden recipients still receive mail.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › General › Hide from global address list (GAL) › Manage hide from GAL <a href="https://learn.microsoft.com/exchange/address-books/address-lists/manage-address-lists" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;RecipientIdentity&gt; -HiddenFromAddressListsEnabled $true</code> <a href="https://learn.microsoft.com/exchange/address-books/address-lists/manage-address-lists" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which GAL and address lists a mailbox user sees (address book policy)</strong><br><small>User</small><br><small class="controls__note">Mailboxes without an address book policy see the GAL for the entire organisation.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox › Manage mailbox policies › Address book policy <a href="https://learn.microsoft.com/exchange/address-books/address-book-policies/assign-an-address-book-policy-to-mail-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;MailboxIdentity&gt; -AddressBookPolicy &lt;ABPIdentity&gt;</code> <a href="https://learn.microsoft.com/exchange/address-books/address-book-policies/assign-an-address-book-policy-to-mail-users" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting to turn the redesign off or keep the previous design at the time of writing (December 2026). The two rows below are existing Exchange Online controls over what the address book contains; they do not change how the window looks.

Hiding a recipient removes them from all address lists and GALs but does not stop them receiving mail. Address book policies take effect when a user restarts or reconnects their email client. The address book policy page notes that the Address List role isn't assigned to any role group by default and must be added to a role group for cmdlets or features that require it.

## Open questions

- Which contact fields does the redesigned results list show, and do they follow the same directory attributes as the contact card? Watch the new Outlook for Windows release notes and Message center.
- Does the redesign apply to classic Outlook for Windows, or only to new Outlook for Windows and Outlook on the web?
- Can users or administrators return to the previous address book design?
- What accessibility improvements were made, and are they documented for users of screen readers?

<!-- rationale
risk: Low. The roadmap item describes a visual redesign of an existing window; Exchange Online hide-from-GAL settings and address book policies govern who appears in the GAL in Outlook and Outlook on the web.
cost: Low. Using Outlook with a work mailbox needs the correct Microsoft 365 or Office 365 licence; Microsoft publishes no separate licence or charge for the redesign, so the cost is help desk and communication time.
impact: High. Noticed by anyone who picks recipients from the address book in new Outlook for Windows or Outlook on the web; administrators see no new setting.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The mailbox-hiding path is Exchange admin center > Recipients > Mailboxes > mailbox > General > Hide from global address list (GAL) > Manage hide from GAL. | Found: User mailboxes: On the General tab, select Manage hide from GAL in the Hide from global address list (GAL) section. In the Hide from address list flyout that opens, slide the toggle to On, and then select Save. | Fix: Complete controls[1].ui.path and its rendered counterpart as 'Recipients > Mailboxes > mailbox > General > Hide from global address list (GAL) > Manage hide from GAL > Hide from address list > On', as documented at https://learn.microsoft.com/exchange/address-books/address-lists/manage-address-lists. | Source: https://learn.microsoft.com/exchange/address-books/address-lists/manage-address-lists
- [supported, minor] Scope: Prerequisites / availability: An Exchange Online mailbox is the organisational account prerequisite for this new Outlook experience. | Found: The new Outlook for Windows supports the following account types: Microsoft 365 work and school accounts (Exchange Online) ... On-premises Exchange accounts aren't supported. | Fix: Add 'Supported accounts in new Outlook for Windows' at https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types to sources for the Exchange Online mailbox prerequisite. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types
-->
