---
title: "Outlook: Quick Parts for saving and reusing email snippets in new Outlook for Windows and Outlook on the web"
slug: "outlook-draft-emails-using-saved-email-snippets-with-quick-parts-for-outlook-for-windows-a"
roadmapId: 532733
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows and Outlook on the web can save blocks of email content as Quick Parts and reinsert them when composing. No Quick Parts-specific admin switch is documented at the time of writing (December 2026); tell users and the help desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Comes with the Outlook a user is already licensed for: new Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives web and mobile Outlook. Microsoft publishes nothing specific to Quick Parts."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","new-outlook","outlook-mailbox-policies"]
sources:
  - title: "Outlook: Draft emails using saved email snippets with Quick Parts for Outlook for Windows and web"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=532733"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Manage updates in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/manage-updates-new-outlook-windows"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "My quick part templates are missing in outlook"
    url: "https://learn.microsoft.com/answers/questions/5695105/my-quick-part-templates-are-missing-in-outlook"
    kind: "docs"
videos: []
related: ["outlook-mailbox-policies","outlook-new-cloud-policy-controls"]
controls:
  - governs: "Whether users can use Quick Parts in new Outlook for Windows and Outlook on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "No mailbox policy setting or Set-OwaMailboxPolicy parameter for Quick Parts is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-06T23:15:32"
changes:
  - date: "2026-12-11"
    note: "New briefing: Quick Parts in new Outlook for Windows and Outlook on the web, with release-note dates and the absence of an admin setting."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: classic Outlook carry-over now cites a Microsoft Q&A answer saying they don't automatically sync; summary and Roles narrowed to what is documented; Data exposure reworded to the release notes' terms."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 40
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "2a9f68d4e0f6f8627a7ffddeda03820a"
---

## What's changing

Quick Parts let a user save a block of email content and insert it again when writing a new message. The roadmap item describes them as "saved email snippets that can be reused when composing new messages", for new Outlook for Windows and Outlook on the web.

The release notes for new Outlook for Windows list the feature on June 26, 2026 ("You can now save and reuse blocks of content for your emails with Quick Parts") and, on August 7, 2026, a further change: "You can now access Quick Parts from the context menu while composing a message." Microsoft Learn has no page of its own for Quick Parts in new Outlook, so what follows about behaviour rests on the roadmap description and those release notes.

The roadmap item is **Rolling out**, General Availability, for Worldwide (Standard Multi-Tenant), on Desktop and Web, with a target of February CY2026. The new Outlook release notes date the feature June 26, 2026, later than the roadmap target. No Message center post was supplied with this item.

## Why it matters

For service owners this is mainly a support and adoption change: reusable text blocks in the compose window of new Outlook for Windows and Outlook on the web. Expect questions from users who built up Quick Parts in classic Outlook and want to know whether they carry over. The new Outlook release notes do not explain this; an [answer on Microsoft Q&A](https://learn.microsoft.com/answers/questions/5695105/my-quick-part-templates-are-missing-in-outlook) from a Microsoft external staff moderator says that "Classic Outlook stores them locally and they don’t automatically sync to the new Outlook".

The feature is a tool each user chooses to use. Microsoft Learn documents no Outlook on the web mailbox policy setting for Quick Parts at the time of writing (December 2026), so administrators have no documented switch to turn it on or off. Plan communication, not configuration.

## Risk assessment

**Data exposure**
- A user can save blocks of email content as Quick Parts and reuse them when composing new messages. The risk is reuse of stale or wrong content in messages the user sends; Microsoft documents no setting specific to Quick Parts to limit what is saved.

**Security & identity**
- No change: the sources describe no new sign-in, permission or connection for Quick Parts.

**Autonomy & actions**
- No change: Quick Parts insert saved content when the user picks it; the sources describe nothing sent or inserted without the user.

**Change & support**
- Microsoft Learn documents no mailbox policy setting for Quick Parts at the time of writing (December 2026), so there is no documented way to hide the option for a group of users who find it confusing.
- Users coming from classic Outlook may expect their existing Quick Parts to appear; the Microsoft Q&A answer cited above says Quick Parts stored by classic Outlook don't automatically sync to the new Outlook.

## Cost and licensing

**Licence.** Quick Parts come with the Outlook a user already has. The page *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app (classic or new) with an organisational address, "you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps", and that Business Basic "provides access to productivity tools through the web and mobile versions of Outlook and Microsoft 365". Users with frontline licences are required to use the web and mobile versions of Outlook.

**Meter.** No meter is documented for this feature.

**Indirect costs.** Help-desk time and user communication.

**Not yet published.** Microsoft publishes no licence, plan or price specific to Quick Parts.

## Scope

- **Users:** users of new Outlook for Windows and Outlook on the web, under the licensing above. Frontline licence holders use the web and mobile versions of Outlook.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Platforms:** Desktop and Web, per the roadmap item.
- **Rollout:** in new Outlook, Microsoft's update guidance says new features become available first in Targeted Release for 30 days and then roll out to Standard Release (General Availability).
- **Roles:** no Quick Parts-specific admin setting or required admin role is documented at the time of writing (December 2026).
- **Out of scope:** classic Outlook for Windows, Outlook for Mac and mobile are not named on the roadmap item.

## Governance guidance

### Before rollout
- Tell the help desk that Quick Parts are in new Outlook for Windows (release notes of June 26, 2026) and can be opened from the context menu while composing (August 7, 2026).
- Test in a Targeted Release mailbox whether Quick Parts created in classic Outlook appear in new Outlook, and record the answer for support scripts.
- Add a line to email-handling guidance on what staff should not store in reusable snippets, such as customer data that changes per message.

### At rollout
- Mention Quick Parts in new Outlook adoption material for users moving from classic Outlook.
- Answer requests to disable the feature by explaining that Microsoft documents no mailbox policy setting for it at the time of writing.

### After rollout
- Check the new Outlook release notes and the Set-OwaMailboxPolicy reference for any Quick Parts setting before the next policy review.
- Log help-desk tickets about Quick Parts to judge whether further user guidance is needed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Quick Parts in new Outlook for Windows and Outlook on the web</strong><br><small>Tenant</small><br><small class="controls__note">No mailbox policy setting or Set-OwaMailboxPolicy parameter for Quick Parts is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Outlook on the web mailbox policies, applied with Set-OwaMailboxPolicy or in the Exchange admin center, govern many features of Outlook on the web and new Outlook for Windows, but the cmdlet's syntax lists no Quick Parts parameter at the time of writing (December 2026). Users decide whether to create and use Quick Parts. See the [mailbox policies concept page](/concepts/outlook-mailbox-policies/) for what those policies do control.

## Open questions

- Is there a supported way to bring Quick Parts created in classic Outlook for Windows into new Outlook for Windows and Outlook on the web? The new Outlook release notes do not describe migration of classic Outlook Quick Parts; watch them.
- Where are Quick Parts stored, and are they covered by mailbox retention and eDiscovery search?
- Will Microsoft add an Outlook on the web mailbox policy setting or Cloud Policy setting for Quick Parts? Watch the Set-OwaMailboxPolicy reference and Message center.
- Can an organisation supply shared Quick Parts to all users, or are they per user?

<!-- rationale
risk: Low. Quick Parts are snippets a user saves and reuses in their own email drafts, and each user chooses whether to use them; the sources describe no new sharing or automated sending.
cost: Low. Microsoft publishes no separate licence or charge for Quick Parts; the known cost is help-desk and communication time. Users need a plan that includes the version of Outlook they use.
impact: Low. A new option in the compose window that users notice when they choose to use it; no source says existing messages or settings change.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: notes / command: Outlook on the web mailbox policies are applied with Set-OwaMailboxPolicy. | Found: Use Exchange Online PowerShell to apply an Outlook on the web mailbox policy to a mailbox Individual mailboxes: Use the following syntax: Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy "<Policy Name>" | Fix: Replace 'applied with Set-OwaMailboxPolicy' with 'configured with Set-OwaMailboxPolicy'. The cited reference https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps says this cmdlet configures existing policies, not mailbox assignments. No new command or control row is needed. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: notes / behaviour: Mailbox policies can be applied in the Exchange admin center. | Found: You use the Exchange admin center (EAC) or Exchange Online PowerShell to apply Outlook on the web mailbox policies to one or more mailboxes or to remove the policy assignments from mailboxes. | Fix: If retaining the statement about applying policies in the Exchange admin center, cite https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy. Alternatively, change 'applied' to 'configured' as in the cmdlet correction; the existing creation/configuration sources then suffice. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
-->
