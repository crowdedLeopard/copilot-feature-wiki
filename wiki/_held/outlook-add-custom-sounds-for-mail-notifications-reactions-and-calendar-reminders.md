---
title: "Outlook: custom sounds for mail notifications, mail reactions and calendar reminders in new Outlook for Windows"
slug: "outlook-add-custom-sounds-for-mail-notifications-reactions-and-calendar-reminders"
roadmapId: 491019
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can add their own sound for mail notifications, mail reactions and calendar reminders in Notification settings. It is a personal setting with no documented admin switch; brief the service desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's licensing page for new Outlook for Windows says using the desktop app with an organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps. Nothing specific to custom sounds is published."
audiences: ["m365-admin","end-user"]
tags: ["new-outlook","outlook","notifications","personal-settings","outlook-calendar","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 491019"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=491019"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/troubleshoot/outlook/installation/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Get-MailboxCalendarConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Whether a sound plays when a calendar reminder is due, per mailbox (existing setting) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-mailbox-policies","outlook-improved-handling-of-disallowed-and-failed-email-reactions"]
controls:
  - governs: "Whether users may add custom notification sounds in new Outlook for Windows"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this at the time of writing (December 2026)."
  - governs: "Whether a sound plays when a calendar reminder is due, per mailbox (existing setting)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxCalendarConfiguration -Identity <MailboxIdParameter> -ReminderSoundEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    note: "Organization Management or Recipient Management role group. Users can also change it themselves; Microsoft does not say whether it silences a custom reminder sound."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-07-08T23:15:08"
changes:
  - date: "2026-12-12"
    note: "New briefing: custom notification sounds in new Outlook for Windows, with the per-mailbox reminder-sound setting and the absence of an admin switch."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 36
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "be83e6c445a2685e2a92e39a09e89297"
---

## What's changing

New Outlook for Windows lets each user pick a custom sound for three kinds of alert: new mail notifications, reactions to their mail, and calendar reminders. Microsoft's release notes describe it in one line: "In your Notification settings, add a custom sound for your mail notifications, mail reactions, and calendar reminders."

The setting sits in the user's own Notification settings, so it is something each person chooses to use. Microsoft Learn does not describe the feature beyond that line: which audio files are accepted, where the chosen file is kept and whether it follows the user to another device are not yet documented.

The roadmap item lists the feature as Rolling out, General Availability, for Desktop, in the Worldwide (Standard Multi-Tenant) and GCC clouds, with a target of June CY2025. The release notes for the Targeted Release ring of new Outlook for Windows list it under July 11, 2025 (version 20250704003.06), a month after the roadmap's target.

## Why it matters

For a service owner this is a personalisation change, not a governance one. The sound is each user's own choice in Notification settings, and the release note describes no new permission or connection. The practical effect is on the service desk: users who change their sounds and then miss a reminder, or who hear an unfamiliar sound on a colleague's machine, will ask why.

The one interaction worth knowing about is with reminder sounds that administrators already set by script. Exchange Online keeps a per-mailbox reminder-sound preference (ReminderSoundEnabled), and Microsoft Learn does not say whether turning it off also silences a custom reminder sound. If your organisation relies on that setting, test it before assuming it still applies.

## Risk assessment

**Data exposure**
- The user supplies the audio for a custom sound. Microsoft Learn does not document where that file is stored or whether it syncs across devices, so treat it as unknown rather than assume it stays on the device.

**Security & identity**
- No change: the release note describes a setting inside the user's own Notification settings and describes no new sign-in, permission or account.

**Autonomy & actions**
- No change: the feature chooses which sound plays; the release note describes no action on messages or events.

**Change & support**
- Users who change sounds may miss reminders or not recognise them, and the service desk will need to know the setting exists to help. Microsoft Learn documents no administrator switch for custom sounds at the time of writing (December 2026), so support is by guidance, not by policy.
- An administrator-set ReminderSoundEnabled value of $false on a mailbox may or may not silence a custom reminder sound; Microsoft has not said.

## Cost and licensing

- **Licence:** the licensing page for new Outlook for Windows (Understand licensing in new Outlook for Windows) says that to use the desktop app with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. Custom sounds are a setting within that app.
- **Meter:** Microsoft publishes no separate licence, price or meter for custom sounds.
- **Indirect cost:** service desk time for users who change sounds and then ask why alerts sound different or seem to be missing.

## Scope

- **Users:** people using new Outlook for Windows; the roadmap item lists the Desktop platform only.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap item lists them.
- **Rollout:** the roadmap status is Rolling out with a June CY2025 target; the Targeted Release notes list it under July 11, 2025.
- **Who configures it:** each user, in their own Notification settings.
- **Admin roles:** none is documented for this feature. For the existing per-mailbox reminder-sound setting, the Set-MailboxCalendarConfiguration reference names the Organization Management and Recipient Management role groups.

## Governance guidance

### Before rollout
- Tell service desk staff that users of new Outlook for Windows can set their own sounds for mail notifications, mail reactions and calendar reminders in Notification settings, so they check that setting first when a user reports a missing or odd alert.
- Take stock of any mailboxes where reminder sounds were turned off with Set-MailboxCalendarConfiguration -ReminderSoundEnabled, for example for shared or front-desk mailboxes.

### At rollout
- Test in one mailbox whether setting ReminderSoundEnabled to $false silences a custom reminder sound in new Outlook for Windows, before relying on it for mailboxes that must stay quiet.

### After rollout
- Watch the new Outlook for Windows release notes and the Outlook on the web mailbox policy reference for any administrator setting for custom notification sounds.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users may add custom notification sounds in new Outlook for Windows</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a sound plays when a calendar reminder is due, per mailbox (existing setting)</strong><br><small>User</small><br><small class="controls__note">Organization Management or Recipient Management role group. Users can also change it themselves; Microsoft does not say whether it silences a custom reminder sound.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxCalendarConfiguration -Identity &lt;MailboxIdParameter&gt; -ReminderSoundEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or mailbox policy setting for custom notification sounds at the time of writing (December 2026); the Policy Management page for new Outlook for Windows lists none. The per-mailbox ReminderSoundEnabled setting is an existing calendar preference, which users can also change in their own settings, and Microsoft does not say how it interacts with a custom sound. The broader Reminders and notifications feature of an Outlook on the web mailbox policy (see [Create a mailbox policy](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy)) decides whether users receive new email notifications and task and calendar reminders at all; it is not a control over sounds. See [/concepts/outlook-mailbox-policies/](/concepts/outlook-mailbox-policies/).

## Open questions

- Which audio file types and sizes can users add, and where is the chosen file kept: on the device or with the mailbox? Watch the new Outlook for Windows release notes and Microsoft Support articles.
- Does setting ReminderSoundEnabled to $false on a mailbox silence a custom reminder sound in new Outlook for Windows?
- Will Microsoft add an Outlook on the web mailbox policy setting to allow or block custom notification sounds? Watch the Set-OwaMailboxPolicy reference.
- Does the feature reach Outlook on the web as well as new Outlook for Windows? The roadmap item lists Desktop only.

<!-- rationale
risk: Low. It is a personal sound choice in each user's Notification settings; Microsoft describes no new data access, permission or action on mail or calendar items.
cost: Low. New Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps; no separate licence or meter is published for custom sounds, so the only known cost is service desk time.
impact: Low. Only users who choose to add a custom sound hear any difference; administrators and the service desk may field questions about it.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment; Governance controls; Open questions; controls[1].note / absence: Microsoft has not said whether the existing ReminderSoundEnabled setting silences a custom calendar reminder sound in new Outlook. | Found: The ReminderSoundEnabled parameter specifies whether a sound is played along with the reminder. Valid values are: $true: A sound is played with the reminder. This value is the default. $false: No sound is played with the reminder. | Fix: Replace the repeated claims that reminder-sound control may not apply with: 'Microsoft maps ReminderSoundEnabled to calendar reminders in new Outlook for Windows. The parameter controls whether a sound plays with the reminder; $false means no sound is played.' The mapping is at https://learn.microsoft.com/troubleshoot/outlook/installation/map-classic-outlook-policies-to-new-outlook and the value is documented at https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps. Remove the corresponding Open questions bullet. In controls[1].note and the rendered table note, retain the role and user-setting statements but replace the final uncertainty clause with '$false means no sound is played with the reminder.' Pilot advice may remain as advice, not as a claim that the documented control's reach is unknown. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps
-->
