---
title: "Exchange Online: approve or reject moderated messages from Outlook for Mac, iOS and Android"
slug: "exchange-exchange-online-moderation-approval-requests-via-actionable-messages"
roadmapId: 492743
topic: "modern-work"
products: ["Exchange"]
summary: "Moderation approval requests become Actionable Messages, so moderators can approve or reject from Outlook for Mac, iOS and Android. Brief moderators and helpdesk: a Learn FAQ still says mobile approval is unsupported."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft states that Actionable Messages are available to all customer mailboxes on Exchange Online with a supported client. No licence specific to moderation by Actionable Messages is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["exchange","outlook","ios","android","macos","mobile","moderated-recipients","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 492743"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=492743"
    kind: "roadmap"
  - title: "Moderated recipients in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/moderated-recipients-exo"
    kind: "learn"
  - title: "Configure moderated recipients in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Actionable messages in Outlook and Office 365 Groups"
    url: "https://learn.microsoft.com/outlook/actionable-messages/"
    kind: "learn"
  - title: "Get started with actionable messages in Office 365"
    url: "https://learn.microsoft.com/outlook/actionable-messages/get-started"
    kind: "learn"
  - title: "Exchange Online limits"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits"
    kind: "learn"
  - title: "Mail flow rule actions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/mail-flow-rule-actions"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether messages sent to a group need a moderator's approval"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Groups > Distribution list > group > Settings > Edit Message approval > Require moderator approval for messages sent to this group"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo"
    api:
      kind: "powershell"
      call: "Set-DistributionGroup -Identity <Identity> -ModerationEnabled $true"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo"
    note: "The page says the steps are basically the same for distribution groups, dynamic distribution groups and mail-enabled security groups."
  - governs: "Which people are moderators who receive approval requests"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Groups > Distribution list > group > Settings > Edit Message approval > Group moderators"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo"
    api:
      kind: "powershell"
      call: "Set-DistributionGroup -Identity <Identity> -ModeratedBy <recipient1,recipient2...>"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo"
    note: "Up to 10 moderators per moderated recipient."
  - governs: "Moderation on mailboxes and other non-group recipients"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <Identity> -ModerationEnabled $true"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo"
    note: "Set-MailContact, Set-MailUser and Set-MailPublicFolder take the same moderation parameters."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:17:32"
changes:
  - date: "2026-12-08"
    note: "New briefing: moderation approval requests as Actionable Messages in Outlook for Mac, iOS and Android, with the moderation controls."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "7a0896c2ae497164aabd9b05af0864c2"
---

## What's changing

Exchange Online moderation approval requests are moving to Actionable Messages, so moderators can approve or reject a held message from Outlook for Mac, Outlook for iOS and Outlook for Android as well as Outlook for Windows. Moderation (requiring a moderator's approval before mail to a recipient is delivered) is unchanged in itself: today the moderator gets an approval request whose text includes buttons to approve or reject, with the original message attached, and the roadmap item states that approving or rejecting is not currently supported on Outlook for iOS, Android or Mac.

Microsoft Learn does not yet describe the Actionable Messages version of the approval request, so what follows about its behaviour is the roadmap's description. The roadmap item says moderators with mailboxes hosted in Exchange Online will be able to approve or reject from all the Microsoft email clients. Microsoft has not stated whether the new format is on by default or needs an admin step; the roadmap item names no admin action.

The sources disagree. The Outlook for iOS and Android FAQ on Microsoft Learn still answers that Outlook for iOS and Android does not support moderated message requests for approving or rejecting email, while the roadmap item is marked **Launched**, General Availability, with a target of March CY2026, for Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

Moderation stalls when moderators are away from a desktop. In Exchange Online an approval request expires after two days, and because expired messages are processed every seven days a held message can expire at any time between two and nine days; on expiry the sender gets an expiration message. Approving from a phone should shorten those delays for groups such as all-staff lists that a few people moderate.

The support load is the immediate effect. Moderators who were told mobile approval does not work, and helpdesk staff working from the Learn FAQ, will give conflicting answers. Because Microsoft has not stated whether the change reaches moderators without an admin step, check how approval requests arrive in your own tenant before telling people what to expect.

## Risk assessment

**Data exposure**
- The approval request carries the original message as an attachment. The roadmap describes a change in how the request is presented and acted on, not in who receives it; moderators remain those set on each recipient.

**Security & identity**
- No change described to who may approve: the moderator list (**Group moderators**, or `-ModeratedBy` in PowerShell) still decides it. Review that list, since the roadmap item says approvals can now be given from Outlook for Mac, iOS and Android as well.

**Autonomy & actions**
- No change: the roadmap item describes moderators approving or rejecting each message themselves.

**Change & support**
- The Outlook for iOS and Android FAQ on Learn still says mobile approval is unsupported, contradicting the roadmap item.
- Microsoft's Actionable Messages page says they are not supported in Outlook on the web in a browser on a mobile device, and may not render correctly in Outlook for Windows when header-only options are enabled in **Download Preferences** on the **Send / Receive** tab.

## Cost and licensing

Microsoft's Actionable Messages page states that Actionable Messages are available to all customer mailboxes on Exchange Online in Office 365 or Outlook.com with a supported client. Moderation itself is part of Exchange Online; the Exchange Online limits page sets a maximum of 10 moderators per moderated distribution group or transport rule.

No licence, meter or charge specific to moderation by Actionable Messages is published. The indirect cost is admin and helpdesk time to confirm the behaviour and brief moderators.

## Scope

- **Who:** moderators whose mailboxes are hosted in Exchange Online (roadmap item).
- **Clients:** Outlook for Windows, Outlook for Mac, Outlook for iOS and Outlook for Android, per the roadmap; platforms listed are Android, Desktop, iOS, Mac and Web.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Recipients:** groups can be set up for moderation in the Exchange admin center or PowerShell; other recipient types only through PowerShell.
- **Release:** General Availability, status Launched, target March CY2026.

## Governance guidance

### Before rollout
- Take stock of moderated groups in the Exchange admin center (Recipients > Groups > Distribution list) and note who moderates each, so you know who will see the new request.
- Check each moderated group's **Group moderators** list in the Exchange admin center and remove people who should no longer approve.
- Brief the helpdesk that the roadmap item reports mobile approval as launched, although the Learn FAQ for Outlook for iOS and Android still says otherwise.

### At rollout
- Send a test message to a moderated group and confirm the request shows Approve and Reject in Outlook for iOS, Android and Mac.
- Tell moderators they can act from the Outlook mobile apps, and that Outlook on the web in a phone browser does not support Actionable Messages.

### After rollout
- Watch for senders reporting expired moderation messages; fewer expiries is the expected benefit.
- Re-check the Outlook for iOS and Android FAQ and the moderated recipients pages for updated guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether messages sent to a group need a moderator's approval</strong><br><small>Group</small><br><small class="controls__note">The page says the steps are basically the same for distribution groups, dynamic distribution groups and mail-enabled security groups.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Groups › Distribution list › group › Settings › Edit Message approval › Require moderator approval for messages sent to this group <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DistributionGroup -Identity &lt;Identity&gt; -ModerationEnabled $true</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which people are moderators who receive approval requests</strong><br><small>Group</small><br><small class="controls__note">Up to 10 moderators per moderated recipient.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Groups › Distribution list › group › Settings › Edit Message approval › Group moderators <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DistributionGroup -Identity &lt;Identity&gt; -ModeratedBy &lt;recipient1,recipient2...&gt;</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Moderation on mailboxes and other non-group recipients</strong><br><small>User</small><br><small class="controls__note">Set-MailContact, Set-MailUser and Set-MailPublicFolder take the same moderation parameters.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;Identity&gt; -ModerationEnabled $true</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/configure-moderated-recipients-exo" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These controls set who moderates and what is moderated; none is specific to the Actionable Messages format. Microsoft Learn documents no setting that chooses between the old approval form and the Actionable Messages card at the time of writing (December 2026). The permissions needed are under the "Moderated Transport" entry in Feature permissions in Exchange Online. Mail flow rules can also send messages for approval with the **Forward the message for approval** action.

## Open questions

- Do approval requests raised by mail flow rules (**Forward the message for approval**) also arrive as Actionable Messages, or only those for moderated recipients? Watch the mail flow rules approval page.
- Does disabling Actionable Messages with Set-OrganizationConfig, which Microsoft says administrators can do, also remove the Approve and Reject card from moderation requests?
- When several moderators receive the same request, does the card update for the others once one moderator acts on a phone?
- When will the Outlook for iOS and Android FAQ be updated to match the launched roadmap item?

<!-- rationale
risk: Low. The change is to how existing approval requests are presented; who moderates and which messages need approval stay as set on each recipient.
cost: Low. Microsoft documents Actionable Messages as available to all Exchange Online mailboxes with a supported client; the only cost shown is admin and helpdesk time.
impact: Medium. Only people set as moderators on groups, mailboxes or other recipients notice, but for them the approval request looks and works differently.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Security & identity; rationale: impact / role: The Group moderators or -ModeratedBy list decides who may approve, and only people explicitly set as moderators notice the change. | Found: For distribution groups, if you set the ModerationEnabled parameter to the value $true, but you don't use this parameter to specify any moderators, the group owners that are specified by the ManagedBy parameter are responsible for approving messages sent to the group. | Fix: Replace the moderator-list assertion with 'The Group moderators list (-ModeratedBy) specifies moderators; for distribution groups with moderation enabled and no specified moderators, owners listed in -ManagedBy approve instead.' Cite https://learn.microsoft.com/powershell/module/exchangepowershell/set-distributiongroup. In the impact rationale, replace 'Only people set as moderators on groups, mailboxes or other recipients notice' with 'People responsible for moderating groups, mailboxes or other recipients notice, including distribution-group owners acting as fallback moderators'. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-distributiongroup
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: first paragraph / behaviour: An expiration message is sent to the sender when an unanswered moderation request expires. | Found: Ignore or delete the approval message An expiration message is sent to the sender. | Fix: Qualify 'on expiry the sender gets an expiration message' as 'on expiry an expiration message is normally sent to the sender; during heavy usage, some senders may not receive it', as stated at https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#moderation-limits. | Source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/moderated-recipients-exo/moderated-recipients-exo
-->
