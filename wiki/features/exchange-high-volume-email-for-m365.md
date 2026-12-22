---
title: "Exchange Online: High Volume Email for internal mail from applications and devices"
slug: "exchange-high-volume-email-for-m365"
roadmapId: 382633
topic: "modern-work"
products: ["Exchange"]
summary: "High Volume Email (HVE) lets applications and devices send bulk internal email through dedicated HVE accounts, billed per recipient through Microsoft 365 pay-as-you-go. Nothing sends until an admin creates an account and assigns a billing policy."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: []
targetDate: "March CY2026"
previewDate: "April CY2024"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft Learn says HVE uses Microsoft 365 pay-as-you-go billing linked to an Azure subscription, at $0.000042 per expanded delivered recipient, and that HVE accounts do not require Microsoft 365 licences."
audiences: ["m365-admin","finops","security","service-owner"]
tags: ["exchange","high-volume-email","pay-as-you-go","usage-based-billing"]
sources:
  - title: "Manage High Volume Email for Microsoft 365"
    url: "https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365"
    kind: "learn"
  - title: "OAuth authentication for high volume emails for Microsoft 365"
    url: "https://learn.microsoft.com/exchange/mail-flow-best-practices/oauth-high-volume-mails-m365"
    kind: "learn"
  - title: "Add-HVEAppAccess"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-hveappaccess?view=exchange-ps"
    kind: "learn"
  - title: "Create a budget for pay-as-you-go billing in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-budget"
    kind: "learn"
  - title: "Set up and manage pay-as-you-go billing in the Billing node of the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 382633"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=382633"
    kind: "roadmap"
videos: []
related: ["exchange-enable-high-volume-email-hve-for-external-recipients"]
controls:
  - governs: "Which HVE accounts exist and can be used to send high-volume internal mail"
    scope: "tenant"
    ui:
      surface: "Exchange admin center"
      path: "Mail flow > High Volume Email > Add an HVE account"
      docs: "https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365"
    api:
      kind: "powershell"
      call: "New-MailUser -HVEAccount -Name <name> -PrimarySmtpAddress <email address>"
      docs: "https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365"
    note: "Up to 100 HVE accounts per tenant. Remove an account with Remove-MailUser -Identity <HVE account>."
  - governs: "Which billing policy an HVE account uses, and so whether it can send"
    scope: "other"
    ui:
      surface: "Exchange admin center"
      path: "Mail flow > High Volume Email > HVE account > Billing policies"
      docs: "https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365"
    api:
      kind: "powershell"
      call: "Set-HVEAccountBillingPolicy -Identity <HVE account> -BillingPolicyId <billing policy GUID>"
      docs: "https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365"
    note: "Per HVE account. -BillingPolicyId $null removes the policy, after which the account cannot send. Get-BillingPolicy -ResourceType HVE lists usable policies."
  - governs: "Which Microsoft Entra applications may authenticate to an HVE account with OAuth"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Add-HVEAppAccess -Identity <HVE account email address> -AppIds <service principal object ID>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-hveappaccess?view=exchange-ps"
    note: "Up to 10 applications per HVE account; changes can take up to 5 minutes. OAuth only: does not affect basic authentication with a password."
  - governs: "Whether the High Volume Email service is connected to a pay-as-you-go billing policy"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Pay-as-you-go > Services > service > Billing policies > Connection status > Connected"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node"
    api: null
    note: "Microsoft's documented way to stop pay-as-you-go billing. HVE accounts on a disconnected policy show Not active and cannot send."
  - governs: "Spending budget and alert thresholds on the billing policy that pays for HVE"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Billing & usage > Billing policies > policy > Budget > Settings > Set limits for this billing policy"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-budget"
    api: null
    note: "Alerts only: reaching 100% of the budget does not stop the service or billing. Set per billing policy, covering every service on it."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-20T22:45:53"
changes:
  - date: "2026-12-11"
    note: "New briefing: High Volume Email for internal application mail, with per-recipient pay-as-you-go pricing, account, billing and OAuth controls."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-22"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 90
  confirmed: 89
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "03cedfda5e92710401c256885d93e937"
---

## What's changing

High Volume Email (HVE) is an Exchange Online service for sending large volumes of internal email from applications and devices, such as line-of-business systems, payroll and HR notifications, monitoring alerts and printers. Microsoft Learn says it lets them do this 'without affecting user mailboxes or overall service health', using dedicated HVE accounts rather than user or shared mailboxes.

An HVE account is a mail-enabled user with no mailbox: it cannot receive email, so replies go to a Reply-To address if one is set on the account. Applications connect to the HVE SMTP endpoint (smtp.hve.mx.microsoft, recommended; smtp-hve.office365.com 'will be deprecated in the future') on port 587 with TLS, and sign in with the HVE account's password (basic authentication) or an OAuth token. The published limits are no recipient or message rate limit, up to 100 HVE accounts per tenant, up to 50 recipients per message, a 10 MB maximum message size, and internal recipients within the tenant only. HVE accounts cannot be used for external delivery.

Nothing sends until an administrator creates an HVE account and assigns it a pay-as-you-go billing policy: 'Without an assigned billing policy, an HVE account cannot send email.'

The roadmap item is **Launched**, with a preview date of April CY2024 and a general availability target of March CY2026, for Worldwide (Standard Multi-Tenant). Sending to external recipients is a separate, later roadmap item: see [/features/exchange-enable-high-volume-email-hve-for-external-recipients/](/features/exchange-enable-high-volume-email-hve-for-external-recipients/).

## Why it matters

HVE gives a supported route for application mail that would otherwise run through licensed user or shared mailboxes, SMTP client submission or SMTP relay, and moves its cost from licences to a per-recipient meter on an Azure subscription. That makes it a FinOps decision as much as a mail-flow one: there is no rate limit, recipients are counted after distribution list expansion, and the pay-as-you-go budget only raises alerts.

It is also a new class of sending identity. An HVE account can use a password even in tenants that have turned off SMTP AUTH for users, and its mail to internal mailboxes bypasses antispam. If nobody acts, nothing changes: no HVE account exists until an admin creates one. Once accounts exist, the credentials and the list of applications allowed to use them are what stand between a compromised application and mass internal mail on the organisation's bill.

## Risk assessment

**Data exposure**
- HVE sends only to internal recipients within the tenant, so it does not move data outside the organisation. Message content is whatever the sending application puts in it; existing Exchange Online controls on internal mail are not described as changing.

**Security & identity**
- HVE accounts accept basic authentication with a password and still authenticate when SMTPClientAuthenticationDisabled is True in TransportConfig, because HVE uses a dedicated endpoint. A leaked HVE password can therefore send internal mail in a tenant that has otherwise turned off SMTP AUTH. Security Defaults in Microsoft Entra ID disable basic authentication, leaving OAuth only.
- With OAuth, by default any application with valid OAuth credentials and the required Exchange Online permissions can authenticate to HVE. The allowed applications list per HVE account (Add-HVEAppAccess) narrows this, but it does not affect basic authentication.
- Mail from HVE to Microsoft 365 mailboxes bypasses antispam, as SMTP client submission does. Internal phishing sent through a compromised HVE account would not be filtered there.

**Autonomy & actions**
- No change: HVE sends what an application submits; it takes no action of its own.

**Change & support**
- HVE accounts cannot be added to distribution lists or mail-enabled security groups, and cannot receive mail, so applications that expect replies need a Reply-To address set on the account.
- Applications configured with smtp-hve.office365.com will need moving to smtp.hve.mx.microsoft before that endpoint is deprecated; Microsoft gives no date.
- An HVE account whose billing policy is deleted, disconnected or linked to an inactive subscription shows **Not active** and stops sending, which will surface as application mail failures.

## Cost and licensing

**Licence.** The HVE page says 'HVE accounts do not require Microsoft 365 licenses' and advises not to assign licences to them.

**Meter.** HVE uses Microsoft 365 pay-as-you-go billing, charged to the Azure subscription named in the billing policy. The published rate is $0.000042 per recipient ($42 per one million recipients), counting expanded delivered email recipients. Sending to one distribution list is billed for every member after expansion. Each HVE account takes one billing policy; one policy can serve several HVE accounts.

**Budgets.** A pay-as-you-go billing policy can carry a budget with email alerts, set at billing policy level only and applying to every service and user under the policy. The budget page states: 'Reaching 100% of your budget doesn't stop the service or billing.' The documented way to stop billing is to disconnect the service from the billing policy (controls table), which also leaves HVE accounts on that policy unable to send. Removing an account's billing policy stops that account sending.

**Indirect costs.** Setting up Microsoft 365 pay-as-you-go billing and an Azure subscription, registering Microsoft Entra applications for OAuth, and reconfiguring each sending application or device.

Sources: [Manage High Volume Email for Microsoft 365](https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365) and [Create a budget for pay-as-you-go billing](https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-budget).

## Scope

- **Who sends:** applications and devices using HVE accounts the admin creates, up to 100 per tenant. HVE accounts are not user mailboxes and need no licence.
- **Recipients:** internal recipients within the tenant only.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Microsoft Learn says HVE is supported in Microsoft 365 Worldwide (standard multi-tenant) and that support for other clouds is under evaluation.
- **Prerequisites:** Microsoft 365 pay-as-you-go billing set up for the tenant with an Azure subscription, a billing policy connected to the High Volume Email service in the Microsoft 365 admin center, and, for OAuth, a Microsoft Entra application registration (the OAuth page starts as at least a Cloud Application Administrator) with the Office 365 Exchange Online Mail.Send permission.
- **Out of scope:** external delivery, receiving mail, and membership of distribution lists or mail-enabled security groups.

## Governance guidance

### Before rollout
- Decide which applications and devices move to HVE, and assign one HVE account per application or environment so each can be billed, restricted and switched off on its own.
- Set up Microsoft 365 pay-as-you-go billing, create a billing policy on the Azure subscription that should carry HVE, and set a budget with alert thresholds on it, knowing alerts do not stop billing.
- Choose OAuth over passwords for each application, register its Microsoft Entra application with Mail.Send, and note its Enterprise application object ID for the allowed applications list.
- Check whether Security Defaults are enabled in Microsoft Entra ID, since they leave HVE with OAuth only.

### At rollout
- Create each HVE account in the Exchange admin center under Mail flow > High Volume Email, or with New-MailUser -HVEAccount, and assign its billing policy.
- Add each OAuth application to its HVE account's allowed applications with Add-HVEAppAccess, up to 10 per account.
- Set a Reply-To address with Set-HVEAccountSettings for any account whose messages invite replies.
- Point applications at smtp.hve.mx.microsoft on port 587 with TLS, not the endpoint Microsoft says will be deprecated.

### After rollout
- Watch recipient and message volume per HVE account in the Exchange admin center High Volume Email report, and spending on the billing policy's Budget tab or in Microsoft Cost Management.
- Check the Account status column on the High Volume Email page for accounts showing Not active after billing changes.
- Remove the billing policy from, or delete, any HVE account whose application is retired, so its credentials can no longer send on the organisation's bill.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which HVE accounts exist and can be used to send high-volume internal mail</strong><br><small>Tenant</small><br><small class="controls__note">Up to 100 HVE accounts per tenant. Remove an account with Remove-MailUser -Identity &lt;HVE account&gt;.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Mail flow › High Volume Email › Add an HVE account <a href="https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-MailUser -HVEAccount -Name &lt;name&gt; -PrimarySmtpAddress &lt;email address&gt;</code> <a href="https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which billing policy an HVE account uses, and so whether it can send</strong><br><small class="controls__note">Per HVE account. -BillingPolicyId $null removes the policy, after which the account cannot send. Get-BillingPolicy -ResourceType HVE lists usable policies.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Mail flow › High Volume Email › HVE account › Billing policies <a href="https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-HVEAccountBillingPolicy -Identity &lt;HVE account&gt; -BillingPolicyId &lt;billing policy GUID&gt;</code> <a href="https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft Entra applications may authenticate to an HVE account with OAuth</strong><br><small class="controls__note">Up to 10 applications per HVE account; changes can take up to 5 minutes. OAuth only: does not affect basic authentication with a password.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-HVEAppAccess -Identity &lt;HVE account email address&gt; -AppIds &lt;service principal object ID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-hveappaccess?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the High Volume Email service is connected to a pay-as-you-go billing policy</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's documented way to stop pay-as-you-go billing. HVE accounts on a disconnected policy show Not active and cannot send.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Pay-as-you-go › Services › service › Billing policies › Connection status › Connected <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Spending budget and alert thresholds on the billing policy that pays for HVE</strong><br><small class="controls__note">Alerts only: reaching 100% of the budget does not stop the service or billing. Set per billing policy, covering every service on it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Billing &amp; usage › Billing policies › policy › Budget › Settings › Set limits for this billing policy <a href="https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-budget" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Allowed applications cover OAuth only.** An HVE account with a password can still send by basic authentication whatever its allowed applications list says. The HVE page says you can apply custom authentication policies specifically to HVE accounts; Security Defaults in Microsoft Entra ID turn basic authentication off altogether. With no allowed applications configured, no application-level restriction is enforced.
- **SMTPClientAuthenticationDisabled does not apply.** HVE accounts authenticate even when it is set to True in TransportConfig.
- **Billing is the off switch.** An account with no valid billing policy cannot send, so removing an account's billing policy stops that account, and disconnecting the High Volume Email service from a billing policy stops billing for every account on it. The budget raises alerts only.
- **Mail.Send scope.** The OAuth page says the Mail.Send application permission, configured as it describes, lets the application send only from HVE account mail users unless Exchange application access controls authorise it for others.
- The usage report is at Exchange admin center > Reports > Mail flow > Mail flow reports > High Volume Email, by recipient or message volume, per account or for the tenant.

## Open questions

- Which Exchange Online role is needed to create HVE accounts, assign billing policies and manage allowed applications? Check the cmdlet permissions guidance on the Exchange PowerShell reference.
- When will the smtp-hve.office365.com endpoint stop working? Watch Message center and the HVE Learn page.
- Will HVE come to GCC, GCC High or DoD? Learn says support for other clouds is under evaluation.
- Will Microsoft publish an API or PowerShell for pay-as-you-go budgets and service connections, so HVE spending controls can be scripted? Watch the Microsoft 365 pay-as-you-go pages.

<!-- rationale
risk: Medium. Nothing sends until an admin sets up an HVE account with a billing policy, but once it does, HVE mail to internal mailboxes bypasses antispam, password sign-in works even where SMTP AUTH is disabled, and a budget does not stop billing.
cost: Variable. HVE is billed through Microsoft 365 pay-as-you-go to an Azure subscription at $0.000042 per delivered recipient, counted after distribution list expansion; HVE accounts need no Microsoft 365 licence.
impact: Low. Exchange admins, the owners of the sending applications and whoever pays the Azure subscription notice it; recipients get the same kind of internal notifications they get today.
-->

<!-- verifier-findings (2026-12-22, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; cost; Cost and licensing; rationale: cost / licensing: HVE has a consumption licensing model and variable metered cost. | Found: | High Volume Email | Number of expanded delivered email recipients | $0.000042 per one recipient (equivalent to $42 per one million recipients) | | Fix: Keep consumption and variable. Add: 'The HVE management page documents pay-as-you-go billing; the ACS retirement comparison instead labels HVE's commercial model "Microsoft 365 / Exchange Online licensing".' Cite https://learn.microsoft.com/azure/communication-services/acs-retirement-and-breaking-changes-guide alongside the HVE page to disclose that documentation mismatch. | Source: https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The account billing control is at Exchange admin center > Mail flow > High Volume Email > HVE account > Billing policies. | Found: The Billing policies tab shows the current billing policy assignment for the HVE account. | Fix: The path reaches the correct tab but stops before its assignment control. Keep the path and append to controls[1].note: 'On the Billing policies tab, select a different policy from the drop-down menu and confirm with Update.' | Source: https://learn.microsoft.com/exchange/mail-flow-best-practices/high-volume-mails-m365
- [supported, minor] controls[4].ui; Governance controls table / admin-path: The cited budget page gives Microsoft 365 admin center > Copilot > Billing & usage > Billing policies > policy > Budget > Settings > Set limits for this billing policy. | Found: Go to Copilot > Billing & usage. On the Billing policies tab, select the policy you want to manage. In the policy panel, select the Budget tab. | Fix: The cited budget article supports this route, but the HVE-specific Billing-node article gives a different route and checkbox. Replace controls[4].ui.path with 'Billing > Pay-as-you-go > policy > Budget > Settings > Set a budget for this policy' and docs with https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-setup-billing-node. Note: 'The separate budget article still gives Copilot > Billing & usage and Set limits for this billing policy.' | Source: https://learn.microsoft.com/microsoft-365/commerce/services/pay-as-you-go-budget
- [supported, minor] What's changing: external recipients / record: External HVE sending is a separate, later roadmap item. | Found: "id": 581778, "title": "Exchange: Enable High Volume Email (HVE) for External Recipients", "status": "In development", "targetDate": "March CY2027", "previewDate": "December CY2026" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=581778 to sources for the statement about the separate external-sending roadmap item; the linked wiki briefing is not primary evidence.
- [contradicted, minor] Governance guidance; Governance controls table / consistency: Every control the governance checklist asks readers to configure or check is represented in the controls table. | Found: Checklist: 'Check whether Security Defaults are enabled'; 'Set a Reply-To address'; 'Watch recipient and message volume'. Table: accounts, account billing, allowed OAuth apps, service billing connections and budgets. | Fix: Flag that checking Security Defaults, registering an application and granting Mail.Send, creating a billing policy, setting Reply-To and reviewing the HVE usage report have no corresponding controls-table rows. Do not add rows as part of this correction.
-->
