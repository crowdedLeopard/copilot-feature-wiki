---
title: "Microsoft Defender for Office 365: alerts when a user clicks a malicious link in Microsoft Teams"
slug: "microsoft-defender-for-office-365-introducing-a-new-url-click-alert-in-teams-via-microsoft"
roadmapId: 557549
topic: "governance"
products: ["Microsoft Defender for Office 365"]
summary: "Defender for Office 365 Plan 2 and E5 tenants get High-severity alerts when a Safe Links-protected user clicks a malicious URL in Teams. Security teams should check Safe Links Teams coverage and alert recipients."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "March CY2026"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn lists the URL click alert policies as requiring E5/G5 or a Defender for Office 365 Plan 2 add-on subscription. Safe Links for Teams, which the alerts rely on, is a Defender for Office 365 Plan 1 feature."
audiences: ["security","m365-admin"]
tags: ["defender-for-office-365","teams","defender-xdr","threat-detection","safe-links","alert-policies"]
sources:
  - title: "Microsoft 365 Roadmap 557549"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557549"
    kind: "roadmap"
  - title: "Alert policies in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-xdr/alert-policies"
    kind: "learn"
  - title: "Safe Links in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/safe-links-about"
    kind: "learn"
  - title: "Set up Safe Links policies in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/safe-links-policies-configure"
    kind: "learn"
  - title: "Quickly configure Microsoft Teams protection in Microsoft Defender for Office 365"
    url: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-quick-configure"
    kind: "learn"
  - title: "Microsoft Defender for Office 365 support for Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-about"
    kind: "learn"
  - title: "Set-ProtectionAlert"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-protectionalert"
    kind: "docs"
  - title: "Whether Safe Links checks links users click in Teams, which the URL click alerts depend on (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-safelinkspolicy"
    kind: "learn"
videos: []
related: ["microsoft-defender-for-office-365-admins-can-hunt-on-calls-in-microsoft-teams","microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-defender-for-office-365-additional-actions-include-submit-allow-block-and-trigge","microsoft-defender-for-office-365-overview-dashboard"]
controls:
  - governs: "Whether Safe Links checks links users click in Teams, which the URL click alerts depend on"
    scope: "user"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Policies > Safe Links > policy > Protection settings > Edit protection settings > Teams"
      docs: "https://learn.microsoft.com/defender-office-365/mdo-support-teams-quick-configure"
    api:
      kind: "powershell"
      call: "Set-SafeLinksPolicy -Identity <PolicyName> -EnableSafeLinksForTeams $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-safelinkspolicy"
    note: "In the Teams section, select the On: Safe Links checks... setting. Set per policy; on in Built-in protection, but custom policies take precedence. Might take up to 24 hours to take effect."
  - governs: "Whether the built-in URL click alert policies are on, who is emailed and the daily notification limit"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Alert policy > policy"
      docs: "https://learn.microsoft.com/defender-xdr/alert-policies"
    api: null
    note: "Built-in policies can be turned off or on and given recipients and a daily limit; other settings can't be edited. Editing needs the Manage Alerts role."
  - governs: "Whether users can click through the Safe Links warning page to the original URL"
    scope: "user"
    ui:
      surface: "Microsoft Defender portal"
      path: "Email & collaboration > Policies & rules > Threat policies > Policies > Safe Links > policy > Protection settings > Edit protection settings > Click protection settings > Track user clicks > Let users click through to the original URL"
      docs: "https://learn.microsoft.com/defender-office-365/safe-links-policies-configure"
    api:
      kind: "powershell"
      call: "Set-SafeLinksPolicy -Identity <PolicyName> -AllowClickThrough $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-safelinkspolicy"
    note: "Decides whether users can continue past the warning page, which the clicked-through alert reports."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-06-12T22:00:47"
changes:
  - date: "2026-12-01"
    note: "New briefing on Defender for Office 365 URL click alerts for Microsoft Teams."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 49
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "27b787e1e2e5b6cf55e4cfc20da0c053"
---

## What's changing

Microsoft Defender for Office 365 raises an alert when a user clicks a malicious link in Microsoft Teams. The roadmap item describes a new URL click alert that notifies security teams when a user clicks a malicious link in Teams.

Microsoft Learn's alert policies page documents this through two built-in (System) alert policies, both High severity: **A potentially malicious URL click was detected** and **A user clicked through to a potentially malicious URL**. For each it states: "This alert is also available in Microsoft Teams scenarios. An alert is generated if a user clicks on a link protected by Safe Links in a Teams chat." Clicks on links in Teams channels also trigger alerts, but some message metadata might not be included. The first policy also checks for clicks in the 48 hours before a URL's verdict is identified as malicious; the second fires when a user overrides the Safe Links warning page and continues to the URL.

Built-in alert policies are turned on by default, and the alerts appear on the **Alerts** page in the Microsoft Defender portal. They depend on Safe Links protection for Teams applying to the user who clicks.

The roadmap record lists the item as Launched, with preview in February CY2026 and general availability targeted for March CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS, Mac and Web.

## Why it matters

With these policies on by default, a High-severity alert reaches the Alerts page, and the inbox of anyone on the policy's notification list, for each qualifying click in Teams. Expect more alerts in tenants with heavy external Teams chat, and expect them to need manual triage: Microsoft states that automated investigation and response (AIR) isn't currently available for the Teams case, although the same policies trigger AIR in Defender for Office 365 Plan 2 for email.

The alerts are only as complete as Safe Links coverage. Safe Links checks Teams links only for users in an active Safe Links policy with Teams protection turned on, so a user under a custom policy with that setting off falls outside the condition these alerts describe. Coverage of Safe Links policies is the main thing to check.

## Risk assessment

**Data exposure**
- No change to where data goes: the alerts report click events inside the Defender portal. Which roles can see them is decided by alert category; the alert policies page lists Security Administrator and Security Reader among the roles that can view Threat management alerts.

**Security & identity**
- Gaps in Safe Links Teams coverage become gaps in alerting. Custom Safe Links policies take precedence over the Built-in protection preset security policy, so a custom policy with the **Teams** setting off removes Teams time-of-click checking, and with it these alerts, for its users.
- Where a policy allows **Let users click through to the original URL**, users can continue past the warning page; the clicked-through alert then reports it, but the setting decides whether the visit goes ahead.

**Autonomy & actions**
- No automatic action on the Teams case: Microsoft's alert descriptions say "Currently, AIR isn't available for this alert" for Teams scenarios. Response is manual.

**Change & support**
- New High-severity alerts can raise the security team's queue and email volume. For built-in policies an administrator can set recipients and a daily notification limit, or turn the policy off; the other settings can't be edited.

## Cost and licensing

- **Licence:** the alert policies page lists both URL click alert policies as requiring "E5/G5 or Defender for Office 365 Plan 2 add-on subscription". Safe Links for Microsoft Teams, which the alerts rely on, is listed among the Defender for Office 365 Plan 1 Teams protection features on the Defender for Office 365 support for Teams page.
- **Indirect costs:** analyst time to triage alerts manually while AIR is unavailable for Teams, and admin time to review Safe Links policies and notification recipients.

## Scope

- **Who is covered:** users in an active Safe Links policy with Teams protection on, in tenants with E5/G5 or a Defender for Office 365 Plan 2 add-on. The Built-in protection preset security policy has Teams integration on.
- **Surfaces:** Teams chats; Teams channels also trigger alerts, with some message metadata possibly missing. Microsoft Learn says Safe Links protection for Teams is supported in the Teams desktop, web and mobile (Android and iOS) apps.
- **Roles:** creating and editing alert policies needs the Manage Alerts role; viewing them needs View-Only Manage Alerts. Creating or modifying Safe Links policies needs membership in the Organization Management or Security Administrator role groups in Email & collaboration RBAC and Organization Management in Exchange Online RBAC.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Timing:** the Safe Links Teams setting might take up to 24 hours to take effect, and changes to an alert policy can take up to 24 hours to sync.

## Governance guidance

### Before rollout
- Check every custom Safe Links policy for the **Teams** setting under **Protection settings**, because custom policies take precedence over Built-in protection.
- Decide whether users may click through Safe Links warnings, and set **Let users click through to the original URL** in each policy accordingly.
- Confirm that the tenant holds E5/G5 or Defender for Office 365 Plan 2 for the users you expect to be covered.

### At rollout
- Open the two URL click alert policies under **Alert policy** and set notification recipients and a daily notification limit for the security team.
- Confirm that analysts hold a role that can view Threat management alerts, such as Security Reader or Security Administrator.
- Write a manual triage step for Teams URL click alerts, since AIR does not run on them.

### After rollout
- Review alert volume on the **Alerts** page after the first weeks and adjust recipients or the daily limit.
- Recheck Safe Links Teams coverage whenever a new custom Safe Links policy is created.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Safe Links checks links users click in Teams, which the URL click alerts depend on</strong><br><small>User</small><br><small class="controls__note">In the Teams section, select the On: Safe Links checks... setting. Set per policy; on in Built-in protection, but custom policies take precedence. Might take up to 24 hours to take effect.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Policies › Safe Links › policy › Protection settings › Edit protection settings › Teams <a href="https://learn.microsoft.com/defender-office-365/mdo-support-teams-quick-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SafeLinksPolicy -Identity &lt;PolicyName&gt; -EnableSafeLinksForTeams $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-safelinkspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the built-in URL click alert policies are on, who is emailed and the daily notification limit</strong><br><small>Tenant</small><br><small class="controls__note">Built-in policies can be turned off or on and given recipients and a daily limit; other settings can't be edited. Editing needs the Manage Alerts role.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Alert policy › policy <a href="https://learn.microsoft.com/defender-xdr/alert-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can click through the Safe Links warning page to the original URL</strong><br><small>User</small><br><small class="controls__note">Decides whether users can continue past the warning page, which the clicked-through alert reports.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Email &amp; collaboration › Policies &amp; rules › Threat policies › Policies › Safe Links › policy › Protection settings › Edit protection settings › Click protection settings › Track user clicks › Let users click through to the original URL <a href="https://learn.microsoft.com/defender-office-365/safe-links-policies-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SafeLinksPolicy -Identity &lt;PolicyName&gt; -AllowClickThrough $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-safelinkspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The URL click alerts are built-in policies: in the portal an administrator can turn them off or on, set recipients and set a daily notification limit; the other settings can't be edited. The **Set-ProtectionAlert** reference states the cmdlet can't edit default alert policies.
- The alerts cover clicks on links protected by Safe Links, so the Safe Links rows decide coverage.
- Creating and editing alert policies needs the Manage Alerts role; Safe Links policies need Organization Management or Security Administrator in Email & collaboration RBAC plus Organization Management in Exchange Online RBAC.

## Open questions

- Which of the two built-in URL click alert policies does the roadmap item refer to, or will a separate Teams-specific policy appear on the Alert policies page? Watch the alert policies page.
- When will automated investigation and response (AIR) run on Teams URL click alerts? Watch the alert policies page and Message center.
- Which message metadata is missing from alerts for clicks in Teams channels?
- Will the Teams alerts reach US Government clouds, which the roadmap record does not list? Watch the roadmap item.

<!-- rationale
risk: Low. The change adds detection: the alerts report clicks that Safe Links already checks, and no automated response runs on them, because Microsoft states AIR isn't currently available for the Teams case.
cost: Low. The URL click alert policies require E5/G5 or a Defender for Office 365 Plan 2 add-on subscription; for tenants that hold it, the cost is security operations time triaging the new alerts.
impact: Low. Only the security team notices: new High-severity alerts appear on the Defender portal Alerts page and in any notification emails. Teams users see no new screen.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: first sentence / behaviour: For each qualifying click in Teams, an email reaches everyone on the policy notification list. | Found: You can set up the policy so that email notifications are sent (or not sent) to a list of users when an alert is triggered. [...] once the maximum number of notifications is reached, no more notifications are sent for the alert during that day. | Fix: Replace the first sentence of Why it matters with: 'With these policies on by default, generated High-severity alerts appear on the Alerts page. Email notifications go to the configured recipients if enabled, subject to the daily notification limit.' See https://learn.microsoft.com/defender-xdr/alert-policies. | Source: https://learn.microsoft.com/defender-xdr/alert-policies
- [unsupported, major] Risk assessment: Data exposure / behaviour: The change does not alter where data goes. | Found: Searched: 'Microsoft Teams URL click alerts data storage processing user experience new screen automated response'; 'Teams URL click data alert'. Opened alert-policies, safe-links-about and mdo-support-teams-about; none establishes unchanged data routing. | Fix: Remove 'No change to where data goes:' and retain the supported statement 'The alerts report click events inside the Defender portal.' The cited alert policies page establishes where alerts are displayed, not that data flows are unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Defender portal path through Safe Links, policy, Protection settings and Edit protection settings reaches the Teams protection setting. | Found: select **Edit protection settings** at the bottom of the **Protection settings** section. In the **URL & click protection settings** flyout that opens, select the check box in the **Teams** section | Fix: The automatic pre-check's missing navigation labels are supplied by the already-cited https://learn.microsoft.com/defender-office-365/safe-links-policies-configure. Complete controls[0].ui.path and its table copy as 'Email & collaboration > Policies & rules > Threat policies > Policies > Safe Links > policy > Protection settings > Edit protection settings > URL & click protection settings > Teams > On: Safe Links checks a list of known, malicious links when users click links in Microsoft Teams. URLs are not rewritten'. The omitted flyout heading and final setting do not invalidate the printed route. | Source: https://learn.microsoft.com/defender-office-365/mdo-support-teams-quick-configure
- [supported, minor] controls[1].note; Scope: Roles; Governance controls / role: Creating and editing alert policies requires the Manage Alerts role. | Found: You have to be assigned the Manage Alerts role to create and edit alert policies. | Fix: Keep the cited page's requirement attributed to that page and cite https://learn.microsoft.com/defender-office-365/alert-policies-defender-portal for its different permissions guidance: 'The XDR alert policies article lists Manage Alerts for creating and editing policies; the Defender for Office 365 article also documents Organization Management or Security Administrator role-group membership for Threat management policies, and Detection tuning (manage) under activated Unified RBAC.' | Source: https://learn.microsoft.com/defender-xdr/alert-policies
- [supported, minor] Scope: Roles / role: Viewing alert policies requires View-Only Manage Alerts. | Found: You have to be assigned the View-Only Manage Alerts role to view alert policies in the Microsoft Defender portal. | Fix: Attribute this requirement and cite the differing guidance: 'The XDR alert policies article lists View-Only Manage Alerts to view policies; https://learn.microsoft.com/defender-office-365/alert-policies-defender-portal lists Security data basics (read) for read-only access to the Alert policies page under activated Unified RBAC.' | Source: https://learn.microsoft.com/defender-xdr/alert-policies
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Safe Links policy editing path reaches Let users click through to the original URL under Click protection settings and Track user clicks. | Found: **Track user clicks**: Leave this option selected to enable the tracking user clicks on URLs. If you select this option, the following options are available: - **Let users click through to the original URL** | Fix: The already-cited https://learn.microsoft.com/defender-office-365/mdo-support-teams-quick-configure supplies Edit protection settings, confirming the automatic pre-check is not a wrong-path finding. Add the omitted flyout heading in controls[2].ui.path and its table copy: 'Email & collaboration > Policies & rules > Threat policies > Policies > Safe Links > policy > Protection settings > Edit protection settings > URL & click protection settings > Click protection settings > Track user clicks > Let users click through to the original URL'. | Source: https://learn.microsoft.com/defender-office-365/safe-links-policies-configure
- [unsupported, minor] rationale: impact / behaviour: Teams users see no new screen. | Found: Searched: 'Microsoft Teams URL click alerts data storage processing user experience new screen automated response'; 'Teams URL click user screen'. Opened alert-policies, safe-links-about and mdo-support-teams-about; no passage states this change adds no user screen. | Fix: Remove 'Teams users see no new screen.' from the impact rationale. Keep the supported description of alerts appearing in the Defender portal and notification emails.
-->
