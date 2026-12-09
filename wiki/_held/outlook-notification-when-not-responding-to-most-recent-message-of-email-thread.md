---
title: "Outlook: notification when replying to a message that is not the latest in the conversation"
slug: "outlook-notification-when-not-responding-to-most-recent-message-of-email-thread"
roadmapId: 567316
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web and Outlook for Windows will show a notification when a user replies to an older message in an email conversation. A user-facing cue with no documented admin setting; the task is telling users and the help desk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Covered by the licence Outlook already needs: Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, and Business Basic gives the web and mobile versions of Outlook. Microsoft publishes no licence or meter specific to this feature."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","new-outlook","notifications","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 567316"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567316"
    kind: "roadmap"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
  - title: "Set-MailboxMessageConfiguration (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration"
    kind: "learn"
videos: []
related: ["outlook-external-tag-in-contact-suggestions"]
controls:
  - governs: "Whether Outlook shows the notification when a user replies to a message that is not the latest in its conversation"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this notification at the time of writing (December 2026), in the Outlook on the web mailbox policy or the per-mailbox message settings."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned notification in Outlook on the web and Outlook for Windows when replying to an older message in a conversation; no admin setting documented."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 31 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 31
  confirmed: 29
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "42f544cc1b3da1703303116419418ef3"
---

## What's changing

When a user replies to a message in an email conversation and that message is not the latest one in the conversation, Outlook will show a notification saying so. The roadmap item names Outlook for Windows and Outlook on the web, carries the #newoutlookforwindows hashtag, and says the aim is to help users be more confident they are replying to the right message.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. The item does not say what the notification looks like, whether it links to the newer message, whether it is shown to every user on arrival, or whether users or administrators can switch it off.

The roadmap lists the item as In development, in General Availability, with a target date of August CY2026, for Worldwide (Standard Multi-Tenant). That target has passed while the status still reads In development, so treat the date as a target only. The record lists Web as the only platform, although its description also names Outlook for Windows.

## Why it matters

This is a guard against a common email mistake: answering an earlier message in a thread after someone has already replied, so that the reply repeats, contradicts or misses what was said since. The roadmap describes no change to what Outlook reads, who can see mail or how messages are sent, so there is nothing new to secure. The practical effect is a new prompt during replies and some questions from users about what it means.

Microsoft has not stated whether the notification reaches all users on arrival or needs anyone to turn it on. The roadmap describes it as something Outlook "will now display", so plan on users of Outlook on the web and the new Outlook for Windows seeing it, and brief the help desk before it does.

## Risk assessment

**Data exposure**
- No change described: the notification concerns messages already in the conversation. The roadmap describes no change to who can read mail or what is shared.

**Security & identity**
- No change described: the item names no new sign-in, permission or account.

**Autonomy & actions**
- No change described: the item describes a notification, not any automatic redirect, block or change to the reply.

**Change & support**
- Users see a new notification when replying to an older message. Microsoft Learn documents no setting to turn it off (see the controls table), so support staff have no documented setting to revert it, and questions are best answered by explaining what it means and how to find the newer message in the conversation.

## Cost and licensing

**Licence.** The feature sits inside Outlook, so it is covered by the licence Outlook already needs. Microsoft's page *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, a plan that includes the desktop versions of the Microsoft 365 apps is needed, and that the Business Basic plan gives access to the web and mobile versions of Outlook.

**Meter.** Microsoft publishes no meter, price or separate licence for this feature at the time of writing (December 2026).

**Indirect cost.** Time to add a line to user communications and to brief the help desk.

## Scope

- **Users:** people who reply to email conversations in Outlook on the web or Outlook for Windows. Microsoft's licensing page says users with Microsoft 365 frontline licences are required to use the web and mobile versions of Outlook, so for them only the web part of this change applies.
- **Clients:** the description names Outlook for Windows and web and carries the #newoutlookforwindows hashtag; the record's platform list gives Web only. Mac and mobile are not listed.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Roles:** none; Microsoft Learn documents no admin setting for this notification.
- **Rollout:** In development, General Availability, target August CY2026.

## Governance guidance

### Before rollout
- Brief the service desk that Outlook will flag replies to a message that is not the latest in its conversation, and that the right response is to open the newer message before replying.
- Prepare a short user note explaining the notification, for whichever of your Outlook clients receive it.

### At rollout
- Test in a pilot mailbox in Outlook on the web and the new Outlook for Windows: reply to an older message in a conversation that has a newer reply, and record what the notification shows and whether it links to the newer message.
- Check whether users on classic Outlook for Windows also see the change, since the record lists Web only and the description says "Outlook for Windows".

### After rollout
- Watch Message center for a post on this item that states the default or adds a setting, and check the Set-OwaMailboxPolicy and Set-MailboxMessageConfiguration references for a parameter that controls the notification.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook shows the notification when a user replies to a message that is not the latest in its conversation</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this notification at the time of writing (December 2026), in the Outlook on the web mailbox policy or the per-mailbox message settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, policy or per-mailbox setting for this notification at the time of writing (December 2026). Outlook on the web mailbox policies, which control features available in Outlook on the web and the new Outlook for Windows, list no parameter for it. The per-mailbox Outlook on the web settings set with Set-MailboxMessageConfiguration, which include conversations, list none for it either. If a setting is added later, expect it in one of those two places.

## Open questions

- Does "Outlook for Windows" in this item mean the new Outlook for Windows only, or classic Outlook too? The record lists Web as the only platform. Watch the roadmap item and Message center.
- Is the notification shown to every user on arrival, and can a user or an administrator turn it off? Watch Message center and the Set-OwaMailboxPolicy reference.
- Does the notification link to the newer message, and does it take account of newer messages stored in other folders? Watch for a Microsoft Support article on replying in conversations.
- With the August CY2026 target passed and the status still In development, when will it roll out? Watch the roadmap item for a revised date.

<!-- rationale
risk: Low. The roadmap describes a notice shown while a user replies, with no new data access, sharing or automatic action; it only flags that a newer message exists in the conversation.
cost: Low. It comes with the licence users already need for Outlook; the only cost the sources show is the time to brief users and the help desk. No licence or meter specific to this feature is published.
impact: Medium. Users of Outlook on the web and Outlook for Windows see it whenever they reply to a message that is not the latest in its conversation.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: Microsoft Learn does not describe this feature yet / absence: Microsoft Learn does not describe this feature yet as of December 2026. | Found: The banner means Outlook has found a newer message in the same conversation. Replies you weren't included in shouldn't trigger it, since Outlook can only detect messages that are in your mailbox. | Fix: Replace the sentence with: 'No Microsoft Learn product-documentation article for this feature was found at the time of writing (December 2026), so the behaviour described below follows the roadmap.' The December 1, 2026 answer at https://learn.microsoft.com/answers/a/13073066 is by a Microsoft External Staff Moderator and describes the banner, but is a forum answer rather than a product-documentation article. | Source: https://learn.microsoft.com/answers/a/13073066
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The medium impact rating fits the rationale describing a notification for users across Outlook on the web and Outlook for Windows. | Found: impact: "medium"; impact: Medium. Users of Outlook on the web and Outlook for Windows see it whenever they reply to a message that is not the latest in its conversation. | Fix: Set impact to 'high' and replace the rationale with: 'High. The roadmap describes a reply notification across Outlook on the web and Outlook for Windows, rather than a change limited to administrators or a specific business role.' The standard defines high impact as most users or a change to default behaviour.
-->
