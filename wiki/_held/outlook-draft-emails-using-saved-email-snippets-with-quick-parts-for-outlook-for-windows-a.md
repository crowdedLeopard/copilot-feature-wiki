---
title: "Outlook: Quick Parts for saving and reusing email snippets in new Outlook for Windows and Outlook on the web"
slug: "outlook-draft-emails-using-saved-email-snippets-with-quick-parts-for-outlook-for-windows-a"
roadmapId: 532733
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows and Outlook on the web can save blocks of email content as Quick Parts and reinsert them when composing. Nothing for administrators to switch; tell users and the help desk."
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
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 32
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "330812597bd67ec4c5ec4f3bd7dfda66"
---

## What's changing

Quick Parts let a user save a block of email content and insert it again when writing a new message. The roadmap item describes them as "saved email snippets that can be reused when composing new messages", for new Outlook for Windows and Outlook on the web.

The release notes for new Outlook for Windows list the feature on June 26, 2026 ("You can now save and reuse blocks of content for your emails with Quick Parts") and, on August 7, 2026, a further change: "You can now access Quick Parts from the context menu while composing a message." Microsoft Learn has no page of its own for Quick Parts in new Outlook, so what follows about behaviour rests on the roadmap description and those release notes.

The roadmap item is **Rolling out**, General Availability, for Worldwide (Standard Multi-Tenant), on Desktop and Web, with a target of February CY2026. The new Outlook release notes date the feature June 26, 2026, later than the roadmap target. No Message center post was supplied with this item.

## Why it matters

For service owners this is mainly a support and adoption change: reusable text blocks in the compose window of new Outlook for Windows and Outlook on the web. Expect questions from users who built up Quick Parts in classic Outlook and want to know whether they carry over, which Microsoft has not documented.

The feature is a tool each user chooses to use. Microsoft Learn documents no Outlook on the web mailbox policy setting for Quick Parts at the time of writing (December 2026), so administrators have no documented switch to turn it on or off. Plan communication, not configuration.

## Risk assessment

**Data exposure**
- A user can save any text they type, including customer details or internal figures, as a Quick Part and insert it into later messages to any recipient. The risk is reuse of stale or wrong content in messages the user sends; Microsoft documents no setting specific to Quick Parts to limit what is saved.

**Security & identity**
- No change: the sources describe no new sign-in, permission or connection for Quick Parts.

**Autonomy & actions**
- No change: Quick Parts insert saved content when the user picks it; the sources describe nothing sent or inserted without the user.

**Change & support**
- Microsoft Learn documents no mailbox policy setting for Quick Parts at the time of writing (December 2026), so there is no documented way to hide the option for a group of users who find it confusing.
- Users coming from classic Outlook may expect their existing Quick Parts to appear; whether they do is not documented.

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
- **Roles:** no admin role is involved; Microsoft documents no admin setting for Quick Parts.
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

- Do Quick Parts created in classic Outlook for Windows carry over to new Outlook for Windows and Outlook on the web? Watch the new Outlook release notes.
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
- [contradicted, blocker] Why it matters; Risk assessment: Change & support; Open questions: classic Outlook carry-over / absence: Microsoft has not documented whether Quick Parts created in classic Outlook carry over to new Outlook. | Found: You may not see your Quick Parts because Classic Outlook stores them locally and they don't automatically sync to the new Outlook | Fix: Narrow both assertions to 'The cited release notes do not explain whether Quick Parts created in classic Outlook carry over.' Replace the first Open questions bullet with 'The cited release notes do not describe migration of classic Outlook Quick Parts.' This avoids claiming Microsoft has published no answer when an external staff moderator on Microsoft Q&A has addressed automatic sync. | Source: https://learn.microsoft.com/answers/a/12482056
- [unsupported, blocker] summary / absence: There is nothing for administrators to switch. | Found: Searched: "Quick Parts" "new Outlook" policy disable Set-OwaMailboxPolicy; "Quick Parts" "Cloud Policy". Read cmdlet reference, EAC feature list and Policy Management; these establish no documented feature-specific switch, not that none exists. | Fix: Replace 'Nothing for administrators to switch; tell users and the help desk.' with 'No Quick Parts-specific admin switch is documented at the time of writing (December 2026); tell users and the help desk.'
- [unsupported, blocker] Scope: Roles / role: No admin role is involved. | Found: Searched: "Quick Parts" "new Outlook" "administrator role". Read new Outlook release notes, Policy Management and EAC mailbox-policy documentation; none states that no administrative role is involved in this feature. | Fix: Replace the Roles bullet with '**Roles:** no Quick Parts-specific admin setting or required admin role is documented at the time of writing (December 2026).'
- [unsupported, major] Risk assessment: Data exposure / behaviour: A user can save any text they type, including customer details or internal figures, as a Quick Part. | Found: Searched: "Quick Parts" "new Outlook" "saved" "restriction"; "Quick Parts" "new Outlook" "save" "text". Read roadmap and new Outlook release notes: they say blocks of content, not unrestricted saving of any typed text. | Fix: Replace 'A user can save any text they type, including customer details or internal figures, as a Quick Part' with 'A user can save blocks of email content as Quick Parts'. Keep sensitive or stale content as a risk to consider, not a documented unrestricted capability.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Saved Quick Parts can be inserted into later messages to any recipient. | Found: Searched: "Quick Parts" "new Outlook" "recipient" "limit". Read roadmap and new Outlook release notes; reuse when composing is stated, but unrestricted recipient applicability is not. | Fix: Replace 'and insert it into later messages to any recipient' with 'and reuse them when composing new messages'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Change & support; Governance guidance: classic Outlook users / behaviour: Classic Outlook users can already have saved Quick Parts. | Found: The Quick Parts feature in Outlook provides building blocks, reusable pieces of content or other email message parts that are stored in galleries. | Fix: Add https://support.microsoft.com/en-us/outlook/create-reuseable-text-blocks-for-email-messages to sources for the existing classic Outlook capability; do not apply its classic Outlook procedures to new Outlook. | Source: https://support.microsoft.com/en-us/outlook/create-reuseable-text-blocks-for-email-messages
-->
