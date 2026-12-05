---
title: "Outlook: use the External tag as a condition in inbox rules"
slug: "outlook-emails-marked-with-external-to-be-supported-as-rules-conditions"
roadmapId: 563806
topic: "modern-work"
products: ["Exchange","Outlook"]
summary: "Users can build inbox rules that act on mail carrying Outlook's External tag, including in new Outlook for Windows, Outlook on the web and Outlook for Mac. Launched; nothing to configure, but check external tagging is on."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Exchange Online service description lists inbox rules for Business Basic, Standard and Premium; Enterprise E1, E3, E5 and F3; and Exchange Online plans 1, 2 and Kiosk, subject to its caveats. Inbox rules don't work for mailboxes with a Microsoft 365 F1 licence. Nothing specific to the External condition is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["outlook","exchange","new-outlook","inbox-rules","powershell","admin-controls","gcc","gcc-high","dod"]
sources:
  - title: "Outlook: Emails marked with External to be supported as Rules conditions"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=563806"
    kind: "roadmap"
  - title: "Set-ExternalInOutlook"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps"
    kind: "learn"
  - title: "Get-ExternalInOutlook"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-externalinoutlook?view=exchange-ps"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Diagnose Outlook Inbox rules that aren't working"
    url: "https://learn.microsoft.com/troubleshoot/exchange/outlook-issues/resolve-inbox-rule-issues"
    kind: "learn"
  - title: "New-InboxRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-inboxrule?view=exchange-ps"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
videos: []
related: ["outlook-reply-with-a-template-in-rules","outlook-instantly-find-rules-quick-steps-and-more-by-name"]
controls:
  - governs: "Whether Outlook marks messages from external senders with the External tag the rule condition uses"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-ExternalInOutlook -Enabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps"
    note: "Exchange Online only. Existing control over the tag, not over the rule condition."
  - governs: "Which senders and domains never receive the External tag"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-ExternalInOutlook -AllowList <sender addresses or domains>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps"
    note: "Messages from these senders don't receive the External icon."
  - governs: "Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Applies to all inbox rules, not only the External condition. Policy changes might take up to 60 minutes."
  - governs: "Whether the External condition alone is offered in inbox rules"
    scope: "tenant"
    ui: null
    api: null
    note: "No per-condition setting is documented; the Inbox Rules setting above covers rules as a whole."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-07-15T22:55:27"
changes:
  - date: "2026-11-29"
    note: "New briefing: External tag as an inbox rule condition, with the external tagging cmdlets and the mailbox policy setting for inbox rules."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: default state now Not stated, unsupported claims about data access, actions and metering narrowed, licensing names the plans, and F1 qualified as Microsoft 365 F1."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 38 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: What's changing now cites the new Outlook Targeted Release notes, which describe inbox rule conditions for mail from outside the organisation, in place of saying Learn does not describe the condition."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-05"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 46
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "cf54edcbb01cb45f0306fdb272ceaa85"
---

## What's changing

Outlook inbox rules gain a new condition: whether a message carries the External tag. The roadmap item states that the External tag on an email, set by the ExternalInOutlook feature (Exchange Online's external sender identification), will be usable as a condition in Outlook inbox rules, and that the change also makes it possible to create or modify these rules in new Outlook for Windows, Outlook on the web and Outlook for Mac.

Microsoft Learn's new Outlook Targeted Release notes describe support for conditions for messages that mention you or come from outside your organisation; the roadmap supplies the detail that this condition uses the External tag. The External tag itself is documented: the `Set-ExternalInOutlook` reference describes external sender identification as available in Outlook, Outlook for Mac, Outlook on the web and Outlook for iOS and Android, with an exception list of senders and domains whose messages don't receive the External icon.

Microsoft has not stated what happens on arrival; no source says existing mailbox behaviour changes. The roadmap item's status is Launched, with a target of June CY2026, for general availability. It lists the Android, Desktop, iOS, Mac and Web platforms, while the description names only new Outlook for Windows, Outlook on the web and Outlook for Mac for creating and modifying these rules.

## Why it matters

This gives users a reliable way to separate outside mail without the subject-line prefixes many organisations add with mail flow rules. The condition rests on the native External tag, so it is only as useful as the tenant's external sender identification: Microsoft documents that the feature can be enabled or disabled for the organisation, and that allow-listed senders and domains don't receive the External icon. Expect users to ask why a rule on External misses mail from a partner domain that is on that list.

Microsoft has not stated what happens on arrival; no source says existing mailbox behaviour changes. The real decision is whether external tagging is on and its allow list is current, because users will now build mail handling on top of it. Organisations that still tag external mail by subject text should note that Microsoft advises disabling those mail flow rules before enabling the native feature, to avoid duplication.

## Risk assessment

**Data exposure**
- The roadmap describes matching the External tag in inbox rules; Microsoft has not documented further data-access behaviour.

**Security & identity**
- Users may rely on the External tag to route or deprioritise outside mail. Senders on the `Set-ExternalInOutlook` allow list don't receive the External icon, so confirm whether rules on the External condition treat them as internal before widening that list.
- A rule that files or hides external mail could move phishing out of view as easily as newsletters; the Outlook on the web mailbox policy's **Inbox Rules** setting governs rule creation in Outlook on the web and new Outlook for Windows as a whole, with no separate switch for this condition.

**Autonomy & actions**
- Inbox rules process messages in the Inbox based on conditions and take actions, such as moving or deleting a message, that the user picks. The roadmap describes a new condition.

**Change & support**
- Helpdesk questions are likely where the tag and the rule disagree: tagging disabled for the organisation, allow-listed senders, or subject-prefix mail flow rules still in place alongside the native tag.

## Cost and licensing

The Exchange Online service description lists Inbox rules among the Recipients features under "Feature availability (including standalone plans)". The Exchange Online service description lists inbox rules for Business Basic, Standard and Premium; Enterprise E1, E3, E5 and F3; and Exchange Online plans 1, 2 and Kiosk, subject to the service description's caveats. Microsoft's troubleshooting guide for inbox rules states that inbox rules won't work for a mailbox that has a Microsoft 365 F1 licence. These pages publish no separate meter for inbox rules at the time of writing (November 2026), and nothing specific to the External condition is published.

Indirect cost is admin time: checking the external sender identification settings, reviewing any subject-prefix mail flow rules, and telling users the condition exists.

## Scope

- **Users:** mailbox owners who build inbox rules; the troubleshooting guide notes inbox rules don't work for mailboxes with a Microsoft 365 F1 licence.
- **Clients:** the roadmap description names new Outlook for Windows, Outlook on the web and Outlook for Mac for creating and modifying these rules; the record's platform list is Android, Desktop, iOS, Mac and Web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Prerequisite:** the External tag comes from external sender identification, which `Set-ExternalInOutlook` reports as available only in the cloud-based service.
- **Configuration:** changes to Outlook on the web mailbox policies might take up to 60 minutes to take effect.

## Governance guidance

### Before rollout
- Run `Get-ExternalInOutlook` to confirm whether external sender identification is enabled for the organisation and to see the current allow list.
- Review the `Set-ExternalInOutlook` allow list with the security team, since allow-listed senders and domains don't receive the External icon.

### At rollout
- Confirm the **Inbox Rules** setting in each Outlook web app policy matches who should build rules in Outlook on the web and new Outlook for Windows.
- Tell users the External condition exists and that mail from allow-listed senders is not tagged.

### After rollout
- Test a rule on the External condition in Outlook on the web and Outlook for Mac against mail from an external and an allow-listed sender.
- Revisit the allow list when partner domains change, because user rules now depend on it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook marks messages from external senders with the External tag the rule condition uses</strong><br><small>Tenant</small><br><small class="controls__note">Exchange Online only. Existing control over the tag, not over the rule condition.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ExternalInOutlook -Enabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which senders and domains never receive the External tag</strong><br><small>Tenant</small><br><small class="controls__note">Messages from these senders don't receive the External icon.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-ExternalInOutlook -AllowList &lt;sender addresses or domains&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules in Outlook on the web and new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Applies to all inbox rules, not only the External condition. Policy changes might take up to 60 minutes.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the External condition alone is offered in inbox rules</strong><br><small>Tenant</small><br><small class="controls__note">No per-condition setting is documented; the Inbox Rules setting above covers rules as a whole.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that offers or withholds the External condition on its own at the time of writing (November 2026); the Outlook on the web mailbox policy's **Inbox Rules** setting turns rule creation and editing on or off as a whole for Outlook on the web and new Outlook for Windows. The `Set-ExternalInOutlook` reference documents external sender identification through PowerShell and gives no admin centre path. Both cmdlets need Exchange permissions; the policy pages point to the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.

## Open questions

- Does a rule on the External condition match mail from senders on the `Set-ExternalInOutlook` allow list, which don't receive the External icon? Watch the Learn page for `Set-ExternalInOutlook`.
- Is the condition offered, or does it match anything, when external sender identification is disabled for the organisation?
- Can the External condition be set or read through `New-InboxRule` and `Get-InboxRule`, so administrators can audit which rules use it? Watch the New-InboxRule reference.
- Does the Outlook on the web mailbox policy's **Inbox Rules** setting also govern rule creation in Outlook for Mac, which the roadmap names alongside new Outlook for Windows and Outlook on the web?

<!-- rationale
risk: Low. The roadmap describes a new condition using the existing External tag.
cost: Low. Inbox rules are listed among Exchange Online features in the service description; the only cost shown is admin time to check external tagging and brief users.
impact: Low. Users who build a rule on the External condition notice it; the roadmap describes a new rule condition, not a change to existing rules.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; What's changing; Why it matters / default: The feature's arrival state is unknown and Microsoft has not stated what happens on arrival. | Found: Features in these notes roll out to all versions automatically. ... Inbox rules now support conditions for messages that mention you or come from outside your organization. | Fix: Set defaultState to 'user-opt-in', consistent with the schema for an available condition users choose to use after a search finds no separate admin switch. Replace both 'Microsoft has not stated what happens on arrival' sentences with 'The new Outlook Targeted Release notes say features in these notes roll out to all versions automatically and list the outside-organisation inbox rule condition as supported.' Retain the narrower statement that no source says existing mailbox behaviour changes. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted
- [unsupported, major] Why it matters: partner-domain rule outcome / behaviour: A rule on External misses mail from a partner domain on the external identification allow list. | Found: Searched: Outlook External tag inbox rules ExternalInOutlook allowlist rule matching default automatically admin disable condition. Read roadmap, release notes, ExternalInOutlook and New-InboxRule; icon suppression is stated, matching outcome is not. | Fix: Replace 'Expect users to ask why a rule on External misses mail from a partner domain that is on that list.' with 'Test whether a rule on External matches mail from an allow-listed partner domain before explaining that behaviour to users.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The EAC path is Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules. | Found: In the Details flyout that opens ... Features: Select Manage features. In the Edit features flyout that opens ... Information management. Create-policy page: Inbox Rules: If set to Enabled, a user can create and edit custom rules. | Fix: Use 'Roles > Outlook web app policies > policy > Details > Features > Manage features > Edit features > Information management > Inbox Rules' in controls[2].ui.path and the rendered table. The already-cited create-outlook-web-app-mailbox-policy page supplies the Inbox Rules setting under Information management. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties
-->
