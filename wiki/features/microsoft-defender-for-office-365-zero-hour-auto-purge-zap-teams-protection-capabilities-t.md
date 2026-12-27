---
title: "Defender for Office 365: zero-hour auto purge and admin quarantine for Teams messages in Plan 1"
slug: "microsoft-defender-for-office-365-zero-hour-auto-purge-zap-teams-protection-capabilities-t"
roadmapId: 529816
topic: "governance"
products: ["Microsoft Defender for Office 365","Microsoft Teams"]
summary: "Defender for Office 365 Plan 1 tenants get ZAP for Teams, on by default: malware and high confidence phishing in internal chats and channels is blocked and quarantined for admins. Security teams should check exclusions and release handling."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included in Microsoft Defender for Office 365 Plan 1 or Plan 2, whether included in a subscription such as Microsoft 365 E5 or purchased as an add-on. One Defender portal overview page still lists Microsoft Teams protection as Plan 2 only."
audiences: ["security","m365-admin","service-owner"]
tags: ["defender-for-office-365","teams","quarantine","threat-detection","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 529816"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529816"
    kind: "roadmap"
  - title: "Zero-hour auto purge (ZAP) in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/zero-hour-auto-purge"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 support for Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-about"
    kind: "learn"
  - title: "Manage quarantined messages and files as an admin"
    url: "https://learn.microsoft.com/defender-office-365/quarantine-admin-manage-messages-files"
    kind: "learn"
  - title: "Quickly configure Microsoft Teams protection in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-quick-configure"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-xdr/microsoft-365-security-center-mdo"
    kind: "learn"
  - title: "Set-TeamsProtectionPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-teamsprotectionpolicy"
    kind: "learn"
videos: []
related: ["microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-defender-for-office-365-admins-can-hunt-on-calls-in-microsoft-teams","microsoft-purview-data-security-investigations-introducing-new-purge-mitigation-action"]
controls:
  - governs: "Whether ZAP blocks and quarantines malware and high confidence phishing in Teams messages"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Microsoft Teams protection > Zero-hour auto purge (ZAP)"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-about"
    api:
      kind: "powershell"
      call: "Set-TeamsProtectionPolicy -Identity \"Teams Protection Policy\" -ZapEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-teamsprotectionpolicy"
    note: "On by default ($true). Exchange Online PowerShell. Needs Organization Management or Security Administrator permissions as listed on the quick configuration page."
  - governs: "Which quarantine policy applies to Teams messages ZAP quarantines as malware or high confidence phishing"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Microsoft Teams protection > Quarantine policies"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-about"
    api:
      kind: "powershell"
      call: "Set-TeamsProtectionPolicy -Identity \"Teams Protection Policy\" -MalwareQuarantineTag \"<QuarantinePolicyName>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-teamsprotectionpolicy"
    note: "Use -HighConfidencePhishQuarantineTag for phishing. Default is AdminOnlyAccessPolicy; Microsoft says quarantined Teams messages are currently available only to admins."
  - governs: "Which recipients (users, groups or domains) are excluded from ZAP for Teams"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Settings > Email & collaboration > Microsoft Teams protection > Exclude these participants"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-about"
    api:
      kind: "powershell"
      call: "Set-TeamsProtectionPolicyRule -Identity \"Teams Protection Policy Rule\" -ExceptIfSentToMemberOf <GroupEmailAddresses>"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-about"
    note: "No rule exists by default; create it first with New-TeamsProtectionPolicyRule. Exclusions apply to recipients, not senders."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-03-05T00:15:18"
changes:
  - date: "2026-12-01"
    note: "New briefing: ZAP for Teams and admin quarantine in Defender for Office 365 Plan 1, on by default, with its toggle, quarantine policy and exclusion controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 58
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "ab6c44b7789aaf5cdf09e37021c0cba4"
---

## What's changing

Zero-hour auto purge (ZAP), which retroactively removes malicious messages after delivery, now protects Microsoft Teams messages in tenants licensed for Defender for Office 365 Plan 1, together with admin quarantine for the messages it removes. Microsoft's Teams protection page lists **Zero-hour auto purge (ZAP) for Teams** and **Teams messages in quarantine (admin-managed)** as Plan 1 and Plan 2 features.

ZAP for Teams acts on internal messages in Teams chats identified as malware or high confidence phishing, and on messages in standard channels (internal only) and shared channels (internal and external). It is not available in private channels, and external chat messages are not supported. When it blocks a message, the message is blocked for everyone in the chat; Microsoft says the initial block happens right after delivery, but ZAP occurs up to 48 hours after delivery. Blocked messages are quarantined for 30 days and then permanently removed.

The setting is on by default: the `ZapEnabled` parameter reference says `$true` "is the default", and the quarantine page says "This feature is enabled by default." Quarantined Teams messages currently use the AdminOnlyAccess quarantine policy, so users cannot see them and get no quarantine notification.

The roadmap item is **Launched**, General Availability, with a target of January CY2026, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS, Mac and Web. Microsoft Learn says ZAP for Teams is not currently available in Microsoft 365 GCC, GCC High or DoD.

## Why it matters

For a Plan 1 tenant this is a change to Teams behaviour that arrives without an administrator doing anything. A message can disappear from a chat for every participant up to 48 hours after people have read it, and the sender and recipients cannot retrieve it themselves. Expect helpdesk calls about vanished messages, and expect the security team to own every release decision, because Microsoft states that only admins can currently view and manage messages quarantined by ZAP for Teams.

The benefit is real: a phishing link or malware file posted in an internal chat, for example from a compromised account, is pulled from every participant's view. The decisions to take now are which recipients, if any, to exclude, who reviews the **Teams messages** quarantine tab, and how users are told what a blocked message means.

## Risk assessment

**Data exposure**
- Quarantined Teams messages are held for 30 days and are visible to admins in the Microsoft Defender portal; decide which security roles may read them, since they are copies of internal chat content.

**Security & identity**
- Exclusions apply to recipients, not senders, and use OR logic. ZAP takes no action only when every recipient in a chat is excluded, so excluding a group narrows protection for chats made up entirely of that group.
- External messages in chats and standard channels, and all private channel messages, are outside ZAP for Teams today, so a phishing message in those places is not removed by this feature.

**Autonomy & actions**
- ZAP blocks and quarantines without a person approving each action, for malware and high confidence phishing verdicts. The control is the **Zero-hour auto purge (ZAP)** toggle on the **Microsoft Teams protection** page or `Set-TeamsProtectionPolicy -ZapEnabled`.

**Change & support**
- A false positive removes a legitimate message for the whole chat until an admin releases it. Microsoft says users can't access quarantined Teams messages while the AdminOnlyAccess policy is used.
- Microsoft allows up to 30 minutes for a new or updated policy to apply, so changes to the toggle or exclusions are not instant.

## Cost and licensing

**Licence.** The ZAP page states that ZAP for Microsoft Teams is available in Defender for Office 365 Plan 1 or Plan 2 (included or purchased as an add-on), and that ZAP for Teams protection requires Plan 1 or Plan 2 licences. The quarantine page says quarantine in Microsoft Teams is available only in organisations with Plan 1 or Plan 2 (add-on licences or included in subscriptions like Microsoft 365 E5).

**Where sources disagree.** The Microsoft Defender portal overview page for Defender for Office 365 still lists **Microsoft Teams protection** as "Defender for Office 365 Plan 2 only". The Teams protection page and the ZAP page, which describe this feature, give Plan 1 or Plan 2.

**Indirect cost.** Admin time to review the **Teams messages** quarantine tab and handle user queries about blocked messages.

## Scope

- **Licences:** organisations with Defender for Office 365 Plan 1 or Plan 2.
- **Messages covered:** internal chat messages; standard channels (internal messages); shared channels (internal and external messages). Private channels and external chat messages are not covered at the time of writing (December 2026).
- **Verdicts:** malware and high confidence phishing.
- **Roles:** the quick configuration page lists membership in the **Organization Management** or **Security Administrator** role groups in Email & collaboration permissions plus **Organization Management** in Exchange Online permissions, or the Microsoft Entra **Security Administrator** role; with Defender XDR Unified RBAC active, **Authorization and settings/Security settings/Core Security settings (manage)**.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). Microsoft Learn says ZAP for Teams isn't currently available in GCC, GCC High or DoD.
- **Platforms:** Android, Desktop, iOS, Mac and Web, per the roadmap item.

## Governance guidance

### Before rollout
- Confirm the tenant holds Defender for Office 365 Plan 1 or Plan 2, so the security team knows ZAP for Teams applies.
- Check the **Zero-hour auto purge (ZAP)** toggle in Microsoft Defender portal > Settings > Email & collaboration > Microsoft Teams protection, or run `Get-TeamsProtectionPolicy`, and record the decision to keep it on.
- Decide whether any recipients need exclusion under **Exclude these participants**, remembering ZAP still acts unless every recipient in a chat is excluded.

### At rollout
- Assign the security analysts who will review quarantined Teams messages to the role groups the quick configuration page lists.
- Tell the service desk that a message removed from a chat for all participants may be a ZAP block, and route those calls to the security team.
- Set the quarantine policies for **Malware** and **High confidence phishing** under **Quarantine policies**, noting Microsoft's statement that the AdminOnlyAccess quarantine policy is currently used.

### After rollout
- Review the **Teams messages** tab at Email & collaboration > Review > Quarantine before the 30-day hold removes messages permanently.
- Release false positives promptly and report them to Microsoft through the false positive submission process.
- Recheck exclusions in the Teams protection policy rule with `Get-TeamsProtectionPolicyRule` after group or domain changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether ZAP blocks and quarantines malware and high confidence phishing in Teams messages</strong><br><small>Tenant</small><br><small class="controls__note">On by default ($true). Exchange Online PowerShell. Needs Organization Management or Security Administrator permissions as listed on the quick configuration page.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Microsoft Teams protection › Zero-hour auto purge (ZAP) <a href="https://learn.microsoft.com/defender-office-365/mdo-support-teams-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-TeamsProtectionPolicy -Identity &quot;Teams Protection Policy&quot; -ZapEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-teamsprotectionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which quarantine policy applies to Teams messages ZAP quarantines as malware or high confidence phishing</strong><br><small>Tenant</small><br><small class="controls__note">Use -HighConfidencePhishQuarantineTag for phishing. Default is AdminOnlyAccessPolicy; Microsoft says quarantined Teams messages are currently available only to admins.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Microsoft Teams protection › Quarantine policies <a href="https://learn.microsoft.com/defender-office-365/mdo-support-teams-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-TeamsProtectionPolicy -Identity &quot;Teams Protection Policy&quot; -MalwareQuarantineTag &quot;&lt;QuarantinePolicyName&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-teamsprotectionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which recipients (users, groups or domains) are excluded from ZAP for Teams</strong><br><small>Tenant</small><br><small class="controls__note">No rule exists by default; create it first with New-TeamsProtectionPolicyRule. Exclusions apply to recipients, not senders.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Settings › Email &amp; collaboration › Microsoft Teams protection › Exclude these participants <a href="https://learn.microsoft.com/defender-office-365/mdo-support-teams-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-TeamsProtectionPolicyRule -Identity &quot;Teams Protection Policy Rule&quot; -ExceptIfSentToMemberOf &lt;GroupEmailAddresses&gt;</code> <a href="https://learn.microsoft.com/defender-office-365/mdo-support-teams-about" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All three controls sit in one tenant-wide Teams protection policy, named Teams Protection Policy; Microsoft says there is only one per organisation and it cannot be removed. Exclusions live in a separate Teams protection policy rule, which does not exist by default: create it once with `New-TeamsProtectionPolicyRule`, then change it with `Set-TeamsProtectionPolicyRule`. Changes can take up to 30 minutes to apply. Whatever policy is selected there, Microsoft notes quarantined Teams messages are available only to admins and users receive no notifications.

## Open questions

- When will users be able to see quarantined Teams messages or request their release? Microsoft says it is "actively working to update quarantine policy configurations"; watch the quarantine admin page.
- When will ZAP for Teams cover external messages in chats and standard channels, and private channels? Watch the ZAP Learn page.
- When will ZAP for Teams reach GCC, GCC High and DoD tenants? Watch Message center and the ZAP page.
- Will Microsoft update the Defender portal overview page that still lists Microsoft Teams protection as Plan 2 only, so licensing reviews have one answer?

<!-- rationale
risk: Medium. ZAP for Teams is on by default and blocks a flagged message for everyone in the chat, and only admins can release it, so false positives become SecOps tickets; the toggle, exclusions and quarantine policy cover it.
cost: Low. Microsoft lists ZAP for Teams under Defender for Office 365 Plan 1 or Plan 2, so tenants holding either pay nothing new; the cost is admin time reviewing quarantined Teams messages.
impact: Medium. Security operations staff handle the quarantine; users notice only when a message they sent or received in an internal chat or channel is blocked.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; controls[1].note; Governance controls; Open questions; rationale: risk / behaviour: Currently only admins can view and manage quarantined Teams messages; users cannot access or retrieve them under AdminOnlyAccess. | Found: Currently, the quarantine policy for Teams is set to AdminOnlyAccess, which means users can't access quarantined Teams messages. / When a user requests the release of a quarantined Teams message ... an admin can approve or deny the request. | Fix: After the admin-only statement add: 'The same quarantine page also documents user release requests that admins can approve or deny, so its user-access guidance is inconsistent.' Replace the first Open questions bullet with: 'When will Microsoft reconcile its AdminOnlyAccess note with its documented Teams release-request workflow?' See https://learn.microsoft.com/defender-office-365/quarantine-admin-manage-messages-files#approve-or-deny-release-requests-from-users-for-quarantined-teams-messages. | Source: https://learn.microsoft.com/defender-office-365/quarantine-admin-manage-messages-files
- [supported, minor] controls[1].ui; rendered controls table; Governance guidance: At rollout / admin-path: Quarantine policies are configured at Microsoft Defender portal > Settings > Email & collaboration > Microsoft Teams protection > Quarantine policies. | Found: Quarantine policies section: You can select the existing quarantine policy to use for messages that are quarantined by ZAP for Teams protection as Malware or High confidence phishing. | Fix: Set controls[1].ui.path and its rendered equivalent to 'Settings > Email & collaboration > Microsoft Teams protection > Quarantine policies > Malware or High confidence phishing'. The current path stops in the correct section before its verdict-specific selectors. See https://learn.microsoft.com/defender-office-365/mdo-support-teams-about. | Source: https://learn.microsoft.com/defender-office-365/mdo-support-teams-about
- [supported, minor] controls[2].ui; rendered controls table; Governance guidance: Before rollout / admin-path: Recipient exclusions are at Microsoft Defender portal > Settings > Email & collaboration > Microsoft Teams protection > Exclude these participants. | Found: Exclude these participants section: Specify the Users, Groups, or Domains to exclude from ZAP for Teams protection. | Fix: Set controls[2].ui.path and its rendered equivalent to 'Settings > Email & collaboration > Microsoft Teams protection > Exclude these participants > Users, Groups, or Domains'. The current path stops in the correct section before its selectors. See https://learn.microsoft.com/defender-office-365/mdo-support-teams-about. | Source: https://learn.microsoft.com/defender-office-365/mdo-support-teams-about
- [supported, minor] controls[2].note; rendered controls table; Governance controls / default: No Teams protection policy rule exists by default, so it must be created before changing exclusions. | Found: By default, there's no Teams protection policy rule, because there are no default exceptions for ZAP for Teams. / By default, there's a Teams protection policy rule named Teams Protection Policy Rule in an organization | Fix: Replace the no-rule/create-first wording in the row note, rendered table and Governance controls with: 'Microsoft documentation disagrees about whether a Teams protection policy rule exists by default. Check Get-TeamsProtectionPolicyRule; use New-TeamsProtectionPolicyRule only if no rule is returned, otherwise use Set-TeamsProtectionPolicyRule.' See https://learn.microsoft.com/defender-office-365/mdo-support-teams-about. | Source: https://learn.microsoft.com/defender-office-365/mdo-support-teams-about
- [contradicted, minor] Governance guidance: At rollout and After rollout; Governance controls / consistency: The checklist directs admins to assign roles and review, release and submit quarantined messages, but those controls have no table rows. | Found: Assign the security analysts ... Review the Teams messages tab ... Release false positives promptly and report them to Microsoft ... Table: Whether ZAP blocks ... Which quarantine policy ... Which recipients ... are excluded | Fix: Remove the 'Assign the security analysts' checklist bullet and the 'Review the Teams messages tab' and 'Release false positives promptly' checklist bullets, which have no corresponding controls rows. Keep the explanatory prose about security-team handling; do not add rows.
-->
