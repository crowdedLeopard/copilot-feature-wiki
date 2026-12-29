---
title: "Outlook: Mail Merge (Advanced) sends personalised individual emails in new Outlook for Windows and Outlook on the web"
slug: "outlook-mail-merge-advanced-on-outlook-on-the-web-and-new-outlook-for-windows"
roadmapId: 423047
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans Mail Merge (Advanced) in new Outlook for Windows and Outlook on the web, letting users send each recipient their own email with personalised fields. No admin switch is documented; Exchange Online sending limits apply."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "September CY2026"
previewDate: "August CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Exchange Online service description lists Outlook on the web as available in every plan in its table; its Outlook for Windows row shows No for F3 and Kiosk. Nothing specific to Mail Merge (Advanced) is published at the time of writing (December 2026)."
audiences: ["m365-admin","security","change-adoption"]
tags: ["outlook","new-outlook","exchange","sending-limits"]
sources:
  - title: "Microsoft 365 Roadmap 423047"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=423047"
    kind: "roadmap"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Overview of the new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/overview-new-outlook-windows"
    kind: "learn"
  - title: "Exchange Online limits"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Troubleshoot outbound sending limits and blocked users in Exchange Online"
    url: "https://learn.microsoft.com/defender-office-365/outbound-spam-sending-limits-troubleshoot"
    kind: "learn"
  - title: "Configure outbound spam policies for cloud mailboxes"
    url: "https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Maximum total recipients a sender can send to per day, below the service default (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-new-cloud-policy-controls"]
controls:
  - governs: "Whether users can use Mail Merge (Advanced) in Outlook on the web and new Outlook for Windows"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or mailbox policy parameter for mail merge at the time of writing (December 2026)."
  - governs: "Maximum total recipients a sender can send to per day, below the service default"
    scope: "user"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Policies > Anti-spam > Create policy > Outbound > Protection settings > Message limits > Set a daily message limit"
      docs: "https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure"
    api:
      kind: "powershell"
      call: "Set-HostedOutboundSpamFilterPolicy -Identity Default -RecipientLimitPerDay 1000"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps"
    note: "Applies to senders in the policy's scope, not to mail merge alone. Valid value 0 to 10000; 0 uses service defaults. Hourly external and internal limits sit beside it."
  - governs: "What happens to a sender who reaches an outbound message limit"
    scope: "user"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Policies > Anti-spam > Create policy > Outbound > Protection settings > Restriction placed on users who reach the message limit"
      docs: "https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure"
    api:
      kind: "powershell"
      call: "Set-HostedOutboundSpamFilterPolicy -Identity Default -ActionWhenThresholdReached BlockUser"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps"
    note: "The default action restricts the user from sending until the following day (UTC)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-05-29T22:30:02"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned Mail Merge (Advanced) in new Outlook and Outlook on the web, with the Exchange Online sending limits and outbound spam policy controls that bound it."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 51 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "8f4737d1095040c67ce4d8b3b869d0a0"
---

## What's changing

Microsoft plans to extend mail merge in new Outlook for Windows and Outlook on the web. The roadmap item states that Mail Merge (Basic) will be improved so that fields are replaced by values per email address: each recipient receives their own email with only their own address in the recipient list, and the message can be personalised with content such as their name.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated where the personalised values come from, how many recipients one merge can address, or whether the feature is on for users when it arrives.

The roadmap item is **In development**, with a preview target of August CY2026 and a general availability target of September CY2026, for Worldwide (Standard Multi-Tenant) on Desktop and Web, through Targeted Release and General Availability. Both target months have passed while the status still reads In development, so treat the dates as slipped and watch the roadmap item for a new target.

## Why it matters

Mail merge turns a user's own mailbox into a small bulk-sending tool. Because each recipient gets a separate message, a merge to 800 people is 800 recipients against that user's Exchange Online sending limits, which Microsoft applies per user to all outbound and internal messages: 10,000 recipients per day and 30 messages per minute. A user who runs a large merge can therefore exhaust their daily allowance and, under the default outbound spam policy action, be restricted from sending until the following day.

Microsoft has not stated whether the feature is available to users on arrival. Expect support calls from staff who adopt it for newsletters or event invitations, and expect the same capability to make a compromised account's phishing more convincing, since each message can carry the recipient's name. The Exchange Online limits page itself advises that customers who need to send legitimate bulk commercial email should use third-party providers that specialise in it.

## Risk assessment

**Data exposure**
- Personalised fields put recipient data into each message. Microsoft has not described where the merge values are read from (contacts, a file, another source), so the data a merge can draw on is not yet known.
- Each recipient sees only their own address, which removes the accidental exposure of a long To or Cc list.

**Security & identity**
- A compromised mailbox could send personalised messages one recipient at a time. Outbound spam policies (Microsoft Defender portal) set hourly and daily recipient limits per sender, and the default alert policy **User restricted from sending email** notifies admins when a user is restricted.

**Autonomy & actions**
- No change: the roadmap describes a user-initiated send, with nothing sent without the user starting the merge.

**Change & support**
- Large merges can hit the 10,000-recipient daily limit; the mailbox then cannot send until the count over the past 24 hours drops below it, which stops all of that user's sending, not only the merge.
- The tenant external recipient rate limit caps external recipients per organisation per day, so heavy merge use to external lists draws on a shared allowance.
- Microsoft Learn documents no admin setting to turn the feature off at the time of writing (December 2026).

## Cost and licensing

**Licence.** The Exchange Online service description lists Outlook on the web (footnotes 1 and 10) as available in every plan in its feature table, from Microsoft 365 Business Basic to Exchange Online Kiosk. The table's separate row for Outlook for Windows shows No for Microsoft 365 F3 & Office 365 F3 and for Exchange Online Kiosk, and does not say which row covers new Outlook for Windows. Microsoft has published no licence specific to Mail Merge (Advanced).

**Meter.** None is documented for this feature at the time of writing.

**Limits that act as a ceiling on use.** The recipient rate limit (10,000 recipients per day) and message rate limit (30 messages per minute) are, in Microsoft's words, hard limits that can't be increased. Outbound spam policies can set lower per-sender limits (see the controls table).

**Indirect costs.** Admin time to review outbound spam policy limits, and communication to teams that send bulk mail. A licence for any third-party bulk-mail service is outside this feature.

## Scope

- **Clients:** new Outlook for Windows and Outlook on the web, per the roadmap item. Classic Outlook for Windows is not named.
- **Clouds:** Worldwide (Standard Multi-Tenant) only on the roadmap item.
- **Rollout:** Targeted Release then General Availability. Microsoft's overview of new Outlook says tenants or individual users can opt in to early access to features by enrolling in Targeted release.
- **Sending limits:** Exchange Online applies its sending limits per user to all outbound and internal messages.
- **Prerequisites and roles:** not stated for this feature.

## Governance guidance

### Before rollout
- Check the daily message limit in the default outbound spam policy and any custom policies in the Microsoft Defender portal, and set lower limits for groups that should not send in bulk.
- Decide the action for senders who reach a limit (**Restriction placed on users who reach the message limit**); the default restricts sending until the following day.
- Identify teams that send newsletters or invitations to large lists, and tell them about the 10,000-recipients-per-day limit before they try a large merge.

### At rollout
- Watch the roadmap item and Message center for the general availability date and any admin setting announced with it.
- Pilot a merge with a Targeted release user and confirm whether each recipient's message is kept as a separate item in Sent Items.

### After rollout
- Review the **Restricted users** list in the Microsoft Defender portal for users blocked after large merges.
- Direct recurring bulk senders to a dedicated mailing service, as the Exchange Online limits page advises for legitimate bulk commercial email.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Mail Merge (Advanced) in Outlook on the web and new Outlook for Windows</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or mailbox policy parameter for mail merge at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Maximum total recipients a sender can send to per day, below the service default</strong><br><small>User</small><br><small class="controls__note">Applies to senders in the policy's scope, not to mail merge alone. Valid value 0 to 10000; 0 uses service defaults. Hourly external and internal limits sit beside it.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Policies › Anti-spam › Create policy › Outbound › Protection settings › Message limits › Set a daily message limit <a href="https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-HostedOutboundSpamFilterPolicy -Identity Default -RecipientLimitPerDay 1000</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>What happens to a sender who reaches an outbound message limit</strong><br><small>User</small><br><small class="controls__note">The default action restricts the user from sending until the following day (UTC).</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Policies › Anti-spam › Create policy › Outbound › Protection settings › Restriction placed on users who reach the message limit <a href="https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-HostedOutboundSpamFilterPolicy -Identity Default -ActionWhenThresholdReached BlockUser</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-hostedoutboundspamfilterpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Outbound spam policies apply to the senders in each policy's scope (users, groups and domains chosen in the policy) and limit recipients for outbound email from Exchange Online mailboxes; they are not specific to mail merge. A daily message limit of 0 means the service defaults apply. The service-level recipient rate limit and message rate limit cannot be raised. Most Outlook on the web mailbox policies apply to both Outlook on the web and new Outlook for Windows; the Set-OwaMailboxPolicy reference has no parameter for mail merge at the time of writing (December 2026).

## Open questions

- Will Mail Merge (Advanced) be on for all users at general availability, and will Microsoft add an Outlook on the web mailbox policy setting to turn it off? Watch Message center and the Set-OwaMailboxPolicy reference.
- Where do the personalised field values come from (contacts, an uploaded file, a spreadsheet), and is any file stored in the user's mailbox or OneDrive?
- Is there a maximum number of recipients per merge beyond the Exchange Online sending limits?
- Do merged messages appear as separate items in Sent Items and message trace, so that admins can audit a merge?
- What is the new general availability target, now that September CY2026 has passed with the item still In development?

<!-- rationale
risk: Medium. Any user could send personalised one-to-one mail to large lists from their own mailbox; Exchange Online sending limits and outbound spam policies bound the volume, but no switch for the feature itself is documented.
cost: Low. No separate licence or meter is published for Mail Merge (Advanced); the known cost is admin time to review sending limits and brief users who send bulk mail.
impact: Medium. Users who send the same message to many people, such as communications, HR and event teams, are the ones who will notice and use it.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The roadmap establishes that nothing is sent without the user starting the merge. | Found: Searched: "mail merge" "new Outlook" "automatically"; Outlook "Mail Merge (Advanced)" default enabled admin disable. Read roadmap, Outlook overview and policy management; none states how an advanced merge is initiated or guarantees no automatic sending. | Fix: Remove 'No change: the roadmap describes a user-initiated send, with nothing sent without the user starting the merge.' The roadmap describes personalisation and recipient separation, not the initiation of sending.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: releasePhase; What's changing; Scope: Rollout / record: The release phases are Targeted Release and General Availability, described in Scope as one following the other. | Found: "releasePhase": ["General Availability", "Targeted Release"] | Fix: Replace 'Rollout: Targeted Release then General Availability.' with 'Release phases: Targeted Release and General Availability.' The record lists phases without specifying their sequence.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Microsoft Defender portal creation-wizard path reaches Set a daily message limit. | Found: On the **Protection settings** page, configure the following settings: - **Message limits** section: The settings in this section configure the limits for outbound email messages from **Exchange Online** mailboxes: | Fix: Use 'Email & collaboration > Policies & rules > Threat policies > Policies > Anti-spam > Create policy > Outbound > Name your policy > Users, groups, and domains > Protection settings > Message limits > Set a daily message limit' in controls[1].ui.path and the matching table cell. The omitted pages collect the name and sender scope. | Source: https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The printed Microsoft Defender portal creation-wizard path reaches Restriction placed on users who reach the message limit. | Found: **Restriction placed on users who reach the message limit**: Select an action from the dropdown list when any of the limits in the **Protection settings** section are exceeded. | Fix: Use 'Email & collaboration > Policies & rules > Threat policies > Policies > Anti-spam > Create policy > Outbound > Name your policy > Users, groups, and domains > Protection settings > Restriction placed on users who reach the message limit' in controls[2].ui.path and the matching table cell. The omitted pages collect the name and sender scope. | Source: https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure
- [supported, minor] Governance guidance: After rollout / admin-path: Administrators can review blocked senders on the Restricted users list in Microsoft Defender. | Found: the user is added to **Restricted users**https://security.microsoft.com/restrictedusers in the Microsoft Defender portal | Fix: Replace 'Restricted users' with 'Restricted entities' in the After rollout bullet. The other cited page, https://learn.microsoft.com/defender-office-365/outbound-spam-sending-limits-troubleshoot, calls the same https://security.microsoft.com/restrictedusers destination 'Restricted entities'. | Source: https://learn.microsoft.com/defender-office-365/outbound-spam-policies-configure
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The blocked-sender monitoring surface recommended by the checklist is represented in the controls table. | Found: Checklist: 'Review the Restricted users list in the Microsoft Defender portal for users blocked after large merges.' The table contains only the feature-switch gap, daily recipient limit and threshold-action rows. | Fix: Remove the After rollout bullet beginning 'Review the Restricted users list' to reconcile the checklist with the existing table without adding control rows.
-->
