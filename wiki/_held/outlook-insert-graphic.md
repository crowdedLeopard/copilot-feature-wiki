---
title: "Outlook: Graphics panel for emoji, stock photos and stickers in new Outlook for Windows and Outlook on the web"
slug: "outlook-insert-graphic"
roadmapId: 495467
topic: "modern-work"
products: ["Outlook"]
summary: "A Graphics button on the Insert tab lets users search for emoji, stock photos and stickers and drop them into an email. Microsoft documents no admin switch for it; plan user guidance rather than configuration."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with new Outlook for Windows and Outlook on the web. New Outlook for Windows with a work account needs a plan that includes the desktop Microsoft 365 apps; Microsoft publishes no licence or charge specific to the Graphics panel."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","new-outlook","emoji","cloud-policy","gcc"]
sources:
  - title: "Outlook: Insert Graphic"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495467"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
videos: []
related: ["outlook-new-cloud-policy-controls","cloud-policy","outlook-block-external-images-settings-update","outlook-right-click-to-customize-the-classic-ribbon"]
controls:
  - governs: "Whether users see the Graphics button and panel when composing mail"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Exchange admin center, Cloud Policy or PowerShell setting for this panel at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-04-06T23:15:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: Graphics panel for emoji, stock photos and stickers, rolling out; no admin setting documented."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-18"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 44
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "981c75a39ee13baa55c784bf2217235b"
---

## What's changing

When users compose a message in new Outlook for Windows or Outlook on the web, a new **Graphics** button appears on the **Insert** ribbon tab. According to the roadmap item, it opens a panel where users can search a large selection of emoji, stock photos and stickers, and the item they select is inserted into the message.

Microsoft Learn has no page for this feature yet. The one mention is in the new Outlook for Windows release notes for 27 February 2026: "A new content picker pane lets you insert images, stickers, and emojis when composing a message." Those release notes cover new Outlook for Windows only. What follows about Outlook on the web is the roadmap's description.

Microsoft Learn documents no admin setting for the panel at the time of writing (December 2026), so it is there for each user to use or ignore. The roadmap item is **Rolling out** for General Availability, with a target of April CY2026, in the Worldwide (Standard Multi-Tenant) and GCC clouds, on Desktop and Web. The release-note entry is dated earlier than the roadmap target.

## Why it matters

This is a convenience feature, but it puts stock photos and stickers one click from the body of any email, including mail to customers and partners. Organisations with brand or external communication rules should decide what they tell users about the panel, because Microsoft documents no setting to switch it off. Nobody has to act for the button to appear. If nobody acts, users find it on their own and use it as they see fit.

The helpdesk is the other group that notices. Users will ask where the button came from and whether it is coming to other Outlook apps. The roadmap item names only new Outlook for Windows and Outlook on the web.

## Risk assessment

**Data exposure**
- Selected emoji, photos and stickers become part of the message and go wherever the message goes. Microsoft has not described which service supplies the stock photos and stickers or where users' search terms are sent.
- Microsoft's [Connected experiences in Office](https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences) page describes experiences that "search and download online content including templates, images" as a category admins can control, but its list does not include Outlook's Graphics panel. Whether those privacy controls cover the panel is not documented.

**Security & identity**
- No change described: Microsoft has not described any new permission, sign-in or identity for the panel.

**Autonomy & actions**
- No change: according to the roadmap item, content is inserted only when the user selects it.

**Change & support**
- A new button on the Insert tab of every compose window in new Outlook for Windows and Outlook on the web. Expect questions about where it came from.
- Microsoft Learn documents no mailbox-policy or tenant setting to hide the button at the time of writing (December 2026), so a request to remove it cannot be met through a documented control.

## Cost and licensing

- **Licence.** The panel is part of new Outlook for Windows and Outlook on the web. Microsoft's [licensing page for new Outlook](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) states that using the Outlook for Windows desktop app (classic or new) with a Microsoft 365 work address needs a plan that includes the desktop versions of the Microsoft 365 apps. It says the Business Basic plan gives access through the web and mobile versions of Outlook.
- **Meter.** Microsoft publishes no meter or charge for the Graphics panel.
- **Indirect costs.** Time to update email guidance and helpdesk notes.
- **Not yet published.** A licence statement specific to the Graphics panel.

## Scope

- **Apps:** new Outlook for Windows and Outlook on the web, when composing a message. The roadmap item does not mention classic Outlook for Windows, Outlook for Mac or Outlook mobile.
- **Users:** anyone composing mail in those apps. Microsoft's licensing page says users with Frontline licences cannot add their accounts to new Outlook and must use the web and mobile versions, so they would meet the panel, if at all, in Outlook on the web.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** Desktop and Web.
- **Rollout:** status Rolling out, General Availability, target April CY2026. The new Outlook for Windows release notes list the content picker pane on 27 February 2026.

## Governance guidance

### Before rollout
- Open the Insert tab in new Outlook for Windows and in Outlook on the web on a pilot mailbox to see whether the Graphics button has reached your tenant.
- Decide what your email and brand guidance says about stock photos and stickers in external mail, since Microsoft documents no setting to hide the panel.
- Brief the helpdesk that the button is part of the product and that Microsoft Learn documents no admin setting to remove it.

### At rollout
- Tell users where the button is (Insert > Graphics) and what it offers: emoji, stock photos and stickers.
- Publish any guidance on using inserted images in mail to customers and partners alongside the announcement.

### After rollout
- Watch the [new Outlook for Windows release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-new) and Message center for changes to the panel or a new admin setting.
- Recheck the [Connected experiences in Office](https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences) list for an entry covering the panel before relying on privacy controls to manage it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the Graphics button and panel when composing mail</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Exchange admin center, Cloud Policy or PowerShell setting for this panel at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The [Set-OwaMailboxPolicy](https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps) and [Set-OrganizationConfig](https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps) references, and the [policy management page for new Outlook](https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management), list no setting for emoji, stickers, stock images or the Graphics panel at the time of writing (December 2026).

The policy management page says connected experiences in new Outlook for Windows should be managed with [Cloud Policy](/concepts/cloud-policy/). The [Connected experiences in Office](https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences) page does not list the Graphics panel among the experiences those policies cover. Microsoft has not documented whether turning off connected experiences that download online content removes or limits the panel.

## Open questions

- Which service supplies the stock photos and stickers, and where are users' search terms sent? Watch the new Outlook release notes and Message center.
- Is the Graphics panel treated as a connected experience that downloads online content, so that the Cloud Policy privacy settings turn it off? Watch the Connected experiences in Office page.
- Will Microsoft add an Outlook on the web mailbox-policy parameter to hide the Graphics button? Watch the Set-OwaMailboxPolicy reference.
- What usage terms apply to the stock photos when they are sent in mail outside the organisation?

<!-- rationale
risk: Low. The panel only inserts content a user picks into a message they are writing; it reads no mailbox data, though Microsoft has not said which service supplies the images or receives the searches.
cost: Low. It comes with new Outlook for Windows and Outlook on the web under the licence those apps already need; no separate licence or meter for the panel is published, so the cost is user communication.
impact: Medium. Everyone who composes mail in new Outlook for Windows or Outlook on the web gets a new button on the Insert tab, but nothing changes for a user until they choose to use it.
-->

<!-- verifier-findings (2026-12-18, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: The standard new Outlook for Windows release-note entry is Microsoft Learn's only mention of this feature. | Found: # Release notes for Outlook for Windows (new) Targeted Release ## February 27, 2026 1. A new content picker pane lets you insert images, stickers, and emojis when composing a message. | Fix: Replace 'The one mention is in the new Outlook for Windows release notes for 27 February 2026:' with 'The new Outlook for Windows release notes for 27 February 2026 say:'. Keep the existing quote and citation. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted#february-27,-2026
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The Graphics panel reads no mailbox data. | Found: Searched: '"Outlook" "content picker" "mailbox" "permissions"' and 'Outlook Graphics content picker stock photos stickers provider search terms data processing'; read release notes and policy management. Neither states the panel's mailbox-access boundaries. | Fix: Replace the risk rationale with: 'Low. The panel only inserts content a user picks into a message they are writing, though Microsoft has not said which service supplies the images or receives the searches.'
-->
