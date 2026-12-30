---
title: "Outlook on the web: redesigned People Hub with multi-column contacts, duplicate linking and profile enrichment"
slug: "outlook-new-and-improved-people-hub-on-web"
roadmapId: 537282
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web gets a redesigned People Hub that links duplicate contacts and adds organisational profile details. Listed as Launched. No admin switch for the new design is documented; tell users and the helpdesk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Outlook on the web is one of the apps users connect to Exchange Online with, and Exchange is included with Microsoft 365 Business and enterprise subscriptions. Microsoft publishes nothing on licensing specific to the People Hub."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["outlook","exchange","outlook-web-app-mailbox-policy","user-profiles","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 537282"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537282"
    kind: "roadmap"
  - title: "Manage your contacts in People hub"
    url: "https://learn.microsoft.com/training/modules/manage-people-new-outlook-windows/4-manage-contacts-people-hub"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Exchange Online"
    url: "https://learn.microsoft.com/exchange/exchange-online"
    kind: "learn"
  - title: "Whether Contacts is available in Outlook on the web (existing control, not specific to the People Hub) (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Whether Contacts is available in Outlook on the web (existing control, not specific to the People Hub) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Which Outlook on the web mailbox policy a mailbox gets (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
videos: []
related: ["user-profiles","outlook-new-cloud-policy-controls","outlook-delimiter-setting-admin-policy"]
controls:
  - governs: "Tenant-wide switch for the new People Hub in Outlook on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the new design, duplicate linking or profile enrichment at the time of writing (December 2026)."
  - governs: "Whether Contacts is available in Outlook on the web (existing control, not specific to the People Hub)"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Details > Features > Manage features > Edit features > Communication management > Contacts"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <MailboxPolicyIdParameter> -ContactsEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Removes Contacts entirely, not just the new design. The cmdlet reference says ContactsEnabled is functional only in on-premises Exchange."
  - governs: "Which Outlook on the web mailbox policy a mailbox gets"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "A mailbox has one Outlook on the web mailbox policy; OwaMailboxPolicy-Default applies to all user mailboxes unless another is assigned."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-11"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-12-10"
    note: "New briefing: redesigned People Hub in Outlook on the web, with the existing Contacts policy control and its conflicting Exchange Online documentation."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 48 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the launch wording to the roadmap's current status and target, narrowed the risk rationale, and gave the full Exchange admin center path to the Contacts policy setting."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 51
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "e019e7317a8747dbe532e8e060d0ed9b"
---

## What's changing

Outlook on the web is getting a new People Hub, the page where users find and manage their contacts. The roadmap item states that it delivers a multi-column contacts layout with fast search and a streamlined interface, gives a unified view of each person, automatically links duplicate entries, and enriches contacts with organisational profile information where available.

Microsoft Learn does not describe the People Hub in Outlook on the web at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft Learn training does describe a People Hub in new Outlook for Windows, a different client: there it "automatically merges duplicate entries, enriches profiles with organizational data", shows contacts with "autohidden duplicates", and also displays contacts from PST files. Treat that as an indication of the design, not as documentation of the web version.

Microsoft has not stated whether the new People Hub replaces the existing People page for everyone or can be switched off, and no Message Center post was supplied with this item. The roadmap record lists the item as Launched, with a target of May CY2026, for General Availability and Targeted Release, on the Web platform, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This is a change to a page users already rely on, so the main effect is on support rather than on data or spend. Users who keep personal contacts will see duplicates linked into one entry and contact cards carrying organisational profile details. Expect questions such as "where did my second contact for this person go?" and "why does this contact show a job title I never entered?".

Microsoft has not stated what happens on arrival or whether users can return to the previous view. The roadmap currently lists the item as Launched, with a target of May CY2026, so users in the Worldwide cloud may already have it. The practical step is to brief the helpdesk on duplicate linking and profile enrichment, and to know where the existing Contacts control in Outlook on the web mailbox policies sits and what its documentation says about Exchange Online.

## Risk assessment

**Data exposure**
- The roadmap says contacts are enriched with organisational profile information "where available". Microsoft has not described which profile fields appear or where they come from, so confirm what the enrichment shows before telling users it only reflects existing directory data.

**Security & identity**
- No change described: the roadmap describes no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- Duplicate entries are linked automatically, according to the roadmap. Microsoft has not said whether linking changes or merges the stored contact items or only how they are displayed; confirm before users clean up contacts they believe were lost.

**Change & support**
- A redesigned layout and automatic linking will generate helpdesk questions. No admin switch for the new People Hub is documented, so communication is the main control.
- The Contacts option in Outlook on the web mailbox policies is documented in the Exchange admin centre as controlling Contacts in Outlook on the web and new Outlook for Windows, while the cmdlet reference says the matching ContactsEnabled parameter is functional only in on-premises Exchange. Test it on a pilot mailbox before relying on it.

## Cost and licensing

**Licence.** Outlook on the web is one of the apps users connect to Exchange Online with, and Microsoft's Exchange Online page states that Exchange is included when you sign up for Microsoft 365 Business or Microsoft 365 for enterprise subscriptions. The People Hub is a page inside Outlook on the web, so it comes with the licence that gives a user Outlook on the web. Microsoft publishes nothing on licensing specific to the People Hub.

**Meter.** The roadmap item and Microsoft Learn describe no meter or charge for this feature.

**Indirect costs.** Helpdesk time for questions about linked duplicates and enriched contact cards, and time to update any internal guides that show the old People page.

## Scope

- **Users:** people who use People in Outlook on the web, according to the roadmap item.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Platform:** Web.
- **Release phase:** General Availability and Targeted Release; status Launched, target May CY2026.
- **Policy reach:** every Exchange Online organisation has a default Outlook on the web mailbox policy, OwaMailboxPolicy-Default, applied to all user mailboxes, and Microsoft states that all mailbox policies set for Outlook on the web also affect new Outlook for Windows.
- **Roles:** the permissions needed to manage these policies are listed under "Outlook on the web mailbox policies" in the Feature permissions in Exchange Online article.

## Governance guidance

### Before rollout
- Check which Outlook on the web mailbox policy each group of mailboxes has, in the Exchange admin center under Recipients > Mailboxes, so you know which policy a pilot change would touch.
- Brief the helpdesk that the People Hub links duplicate contacts and adds organisational profile details, and agree a standard answer for users who think a contact has gone.
- Update internal guides and screenshots that show the old People page in Outlook on the web.

### At rollout
- Open People in Outlook on the web on a test mailbox with known duplicate contacts and record how linking appears and which profile fields are shown.
- Test the Contacts option of an Outlook on the web mailbox policy on a pilot mailbox before using it, because its Exchange Online behaviour is documented inconsistently.

### After rollout
- Track helpdesk tickets about missing or merged contacts in the weeks after users first see the new People Hub.
- Watch Message center and the roadmap item for an admin control or documentation for the People Hub in Outlook on the web.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the new People Hub in Outlook on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the new design, duplicate linking or profile enrichment at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Contacts is available in Outlook on the web (existing control, not specific to the People Hub)</strong><br><small>User</small><br><small class="controls__note">Removes Contacts entirely, not just the new design. The cmdlet reference says ContactsEnabled is functional only in on-premises Exchange.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Details › Features › Manage features › Edit features › Communication management › Contacts <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;MailboxPolicyIdParameter&gt; -ContactsEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy a mailbox gets</strong><br><small>User</small><br><small class="controls__note">A mailbox has one Outlook on the web mailbox policy; OwaMailboxPolicy-Default applies to all user mailboxes unless another is assigned.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Details › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches the new People Hub on or off, or that turns off duplicate linking or profile enrichment, at the time of writing (December 2026). The nearest existing control is the Contacts option in Outlook on the web mailbox policies, which removes Contacts altogether rather than choosing between the old and new design. Its Exchange admin center page says it applies to Outlook on the web and new Outlook for Windows; the Set-OwaMailboxPolicy reference says ContactsEnabled is functional only in on-premises Exchange. A mailbox can have only one Outlook on the web mailbox policy, so a pilot needs its own policy assigned to the pilot mailboxes. The permissions for both tasks are in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Open questions

- Does the new People Hub replace the old People page for every user, or can users or administrators switch back? Watch Message center and the roadmap item.
- Does automatic duplicate linking change or merge the stored contact items, or only how they are displayed?
- Which organisational profile fields enrich a contact, and does profile card configuration in the Microsoft 365 admin center change what appears?
- Does the Contacts option in Outlook on the web mailbox policies take effect in Exchange Online, given that the ContactsEnabled reference says it is functional only on premises?

<!-- rationale
risk: Low. The roadmap describes a redesign of the existing contacts page, and no source describes new data access.
cost: Low. Outlook on the web comes with Exchange Online, which is included in Microsoft 365 Business and enterprise subscriptions; the only cost the sources show is helpdesk and communication time.
impact: Medium. Users who open People in Outlook on the web to find or manage contacts see a new layout with duplicates linked; mail and calendar are not part of this change.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing, second paragraph / absence: Microsoft Learn does not describe the People Hub in Outlook on the web at the time of writing. | Found: Also, the People Hub in Outlook on the web now requires a search criteria to display any users. Users automatically get a corresponding message when they navigate to view an address list. | Fix: Replace the first sentence of the second paragraph with: "The web redesign's multi-column contacts layout, duplicate linking and profile enrichment described here are taken from the roadmap item." This removes the blanket documentation-absence claim without adding an unrelated address-list change. | Source: https://learn.microsoft.com/exchange/address-books/address-lists/address-lists#view-address-lists-in-outlook-and-outlook-on-the-web
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui / admin-path: The mailbox-policy assignment path is Recipients > Mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy. | Found: In the Details flyout that opens, select Manage email apps settings under Email apps & mobile devices section. ... In the Manage settings for email apps flyout that opens ... Outlook web app mailbox policy box. | Fix: Include the omitted page/flyout headings in controls[2].ui.path and its rendered table path: "Recipients > Mailboxes > Manage mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Manage settings for email apps > Outlook web app mailbox policy". The cited assignment page supplies this route; no selectable intermediate step is wrong or missing. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
-->
