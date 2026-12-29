---
title: "Outlook: clearer all-day and Out of Office conflicts in the Mail calendar preview"
slug: "outlook-all-day-events-to-show-up-more-clearly-in-the-mail-module-calendar-preview"
roadmapId: 567888
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web and Outlook for Windows make it easier to see when a meeting invitation clashes with Out of Office time or a Busy all-day event. A display change; no admin setting is documented, so the task is telling users and the help desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Web"]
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
tags: ["outlook","user-experience","gcc"]
sources:
  - title: "Microsoft 365 Roadmap item 567888"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567888"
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
  - title: "Set-MailboxCalendarConfiguration (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration"
    kind: "learn"
videos: []
related: ["outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments","outlook-teammates-calendars-in-left-nav-in-calendar","outlook-insert-signature-into-calendar-events"]
controls:
  - governs: "Whether the clearer all-day and Out of Office conflict display appears in the Mail calendar preview"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this display at the time of writing (December 2026), in the Outlook on the web mailbox policy or the per-mailbox calendar settings."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-29T23:01:00"
changes:
  - date: "2026-12-07"
    note: "New briefing: launched display change for all-day and Out of Office clashes in the Mail calendar preview; no admin setting documented."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 39
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "26aef6e1cc52aac7478a7491cfd9ea27"
---

## What's changing

Outlook on the web and Outlook for Windows will make it easier to tell when a meeting invitation you receive conflicts with Out of Office time or a Busy all-day event already in your calendar. The roadmap item names the place this shows as the Calendar Preview in the Mail module, and says all-day events will show up more clearly there.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. The item does not say how the preview will look, whether the change appears for every user automatically, or whether users or administrators can switch it off. It also says "Outlook for Windows" without saying whether that means classic Outlook, the new Outlook for Windows, or both.

The roadmap lists the item as Launched, in General Availability, with a target date of August CY2026, on Desktop and Web, for Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

This is a display change aimed at one everyday mistake: accepting a meeting that falls on a day the recipient has already booked as leave or as a Busy all-day block. The roadmap describes no change to what data Outlook reads, who can see a calendar or how invitations are answered, so there is nothing to secure. The practical effect is fewer clashes accepted by accident, and some questions from users who notice that the preview looks different.

Microsoft has not stated whether the change reaches all users on arrival or needs anyone to turn it on. With the item marked Launched, plan on users of Outlook on the web and Outlook for Windows seeing it, and brief the help desk so they can explain it.

## Risk assessment

**Data exposure**
- No change described: the roadmap item is about how a clash with the recipient's Out of Office time or Busy all-day events is shown when an invitation arrives. It describes no change to who can see calendar details.

**Security & identity**
- No change described: the item names no new sign-in, permission or account.

**Autonomy & actions**
- No change described: the item describes how a conflict is displayed, not any automatic reply, decline or booking.

**Change & support**
- Users see a changed Calendar Preview in Mail on the web and on Windows. Microsoft Learn documents no setting to switch the new display off (see the controls table), so support staff have no documented setting to revert it, and questions are best answered with an explanation of what the preview now shows.

## Cost and licensing

**Licence.** The feature sits inside Outlook, so it is covered by the licence Outlook already needs. Microsoft's page *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, a plan that includes the desktop versions of the Microsoft 365 apps is needed, and that the Business Basic plan gives access to the web and mobile versions of Outlook.

**Meter.** Microsoft publishes no meter, price or separate licence for this feature at the time of writing (December 2026).

**Indirect cost.** Time to add a line to user communications and to brief the help desk.

## Scope

- **Users:** people who receive meeting invitations in Outlook on the web or Outlook for Windows. Microsoft's licensing page says users with Microsoft 365 frontline licences are required to use the web and mobile versions of Outlook, so for them only the web part of this change applies.
- **Clients:** the roadmap names Outlook Web and Outlook for Windows (platforms Desktop and Web). It does not say whether Outlook for Windows means classic Outlook, the new Outlook for Windows or both, and it does not list Mac or mobile.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Roles:** none; Microsoft Learn documents no admin setting for this display.
- **Rollout:** marked Launched, General Availability, target August CY2026.

## Governance guidance

### Before rollout
- Open a test mailbox in Outlook on the web and in Outlook for Windows, book an Out of Office all-day event, send it a clashing invitation and note how the Calendar Preview in Mail shows the conflict.
- Brief the service desk with what the test showed, so they can answer "why does the preview look different" without escalating.

### At rollout
- Add one line to user communications saying that Outlook now shows more clearly when an invitation clashes with Out of Office time or a Busy all-day event.
- Check whether your users on classic Outlook and on the new Outlook for Windows both see the change, since the roadmap says only "Outlook for Windows".

### After rollout
- Watch Message center for a post on this item that states the default or adds a setting, and check the Set-OwaMailboxPolicy reference for a parameter that turns the display off.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the clearer all-day and Out of Office conflict display appears in the Mail calendar preview</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this display at the time of writing (December 2026), in the Outlook on the web mailbox policy or the per-mailbox calendar settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, policy or per-mailbox setting for this display at the time of writing (December 2026). Outlook on the web mailbox policies, which control features available in Outlook on the web and the new Outlook for Windows, list no parameter for the Calendar Preview in Mail, and neither do the per-mailbox calendar settings set with Set-MailboxCalendarConfiguration. If a setting is added later, expect it in one of those two places.

## Open questions

- Does "Outlook for Windows" in this item mean classic Outlook, the new Outlook for Windows, or both? Watch the roadmap item and Message center.
- Is the clearer display on for every user on arrival, and can a user or an administrator turn it off? Watch Message center and the Set-OwaMailboxPolicy reference.
- What exactly does the Calendar Preview in Mail now show for a clash with Out of Office time or a Busy all-day event? Watch for a Microsoft Support article on the Outlook calendar preview.
- Will Outlook for Mac or Outlook mobile get the same change? The record lists only Desktop and Web.

<!-- rationale
risk: Low. The roadmap describes a change to how conflicts are shown when an invitation arrives, with no new data access, sharing or automatic action.
cost: Low. It comes with the licence users already need for Outlook; the only cost the sources show is the time to brief users and the help desk. No feature-specific licence or meter is published.
impact: Medium. Users of Outlook on the web and Outlook for Windows notice it when an invitation clashes with their Out of Office time or a Busy all-day event.
-->
