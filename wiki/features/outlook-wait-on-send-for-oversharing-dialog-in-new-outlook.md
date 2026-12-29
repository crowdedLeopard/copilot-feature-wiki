---
title: "Outlook: wait on send for the DLP oversharing dialog in new Outlook for Windows"
slug: "outlook-wait-on-send-for-oversharing-dialog-in-new-outlook"
roadmapId: 498920
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook for Windows can hold an email until Purview DLP has evaluated it, so the oversharing dialog appears before the mail leaves. It is off until an administrator turns it on with Set-OrganizationConfig."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Learn states the oversharing dialog in new Outlook is available for E5 users, and that oversharing pop-ups require a Microsoft 365 E5 subscription. The wait-on-send section names no separate licence."
audiences: ["m365-admin","compliance","security","change-adoption"]
tags: ["outlook","new-outlook","dlp","purview","exchange","sensitivity-labels","powershell","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 498920"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498920"
    kind: "roadmap"
  - title: "Data loss prevention policy tip reference for new Outlook for Windows"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook"
    kind: "learn"
  - title: "Get started with oversharing pop-ups in Outlook"
    url: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    kind: "learn"
  - title: "Set-OrganizationConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig"
    kind: "learn"
videos: []
related: ["outlook-customizable-oversharing-dialog-for-dlp-in-new-outlook","outlook-purview-dlp-wait-on-send-support-for-mac","outlook-purview-dlp-wait-on-send-support-for-outlook-mobile-apps","sensitivity-labels"]
controls:
  - governs: "Whether new Outlook holds mail for DLP evaluation before send, and how long before Send Anyway appears"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -DLPWaitOnSendEnabled $true -DLPWaitOnSendTimeout <seconds>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig"
    note: "Exchange Online. DLPWaitOnSendEnabled defaults to false; DLPWaitOnSendTimeout ranges 0 to 10,000 seconds, default 9999. At 9999 or more users cannot send before evaluation completes."
  - governs: "Whether a DLP rule shows its policy tip as a dialog before the user sends"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > + Create policy > Categories > Custom > Regulations > Custom > Exchange email > Define policy settings > Create or customize advanced DLP rules > Create rule > User notifications > Policy tips"
      docs: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity <Rule_name> -NotifyPolicyTipDisplayOption Dialog"
      docs: "https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook"
    note: "Under Policy tips, select Show the policy tip as a dialog for the end user before send (available for Exchange workload only). Needs a role group the guide lists, such as Compliance administrator."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-20T00:00:24"
changes:
  - date: "2026-12-07"
    note: "First briefing: wait on send in new Outlook for Windows, with the Set-OrganizationConfig parameters, their defaults and the DLP dialog rule setting."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 63
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "9eb2cc6594f9daac48874650a07d0c24"
---

## What's changing

New Outlook for Windows now supports wait on send for Microsoft Purview Data Loss Prevention (DLP) oversharing dialogs: Outlook can hold an email after the user selects Send until DLP has finished evaluating it for labelled or sensitive content. The roadmap item describes it as letting administrators block sending when DLP policy evaluation has not completed.

Learn describes how it behaves. Wait on send is set centrally through two Exchange Online parameters on `Set-OrganizationConfig`: `DLPWaitOnSendEnabled` (default false) and `DLPWaitOnSendTimeout` (0 to 10,000 seconds, default 9999). During evaluation a toast briefly tells the user that Outlook has not sent the email yet and is evaluating it; the toast dismisses itself while evaluation continues in the background, and the user can carry on working in new Outlook. The timeout is how long Outlook waits before offering an override, not when evaluation stops. At 0 the user sees **Send Anyway** in the message's infobar at once; at 9999 or more the user can never send without evaluation completing.

The oversharing dialog itself comes from a DLP rule: when enabled in a rule, it shows warning, override or block pop-ups to users sharing labelled or sensitive email. Its text can be the policy tip's default or a custom dialog (see [/features/outlook-customizable-oversharing-dialog-for-dlp-in-new-outlook/](/features/outlook-customizable-oversharing-dialog-for-dlp-in-new-outlook/)).

The roadmap item is Launched, with a target of December CY2025, release phase General Availability, platform Desktop, and the Worldwide (Standard Multi-Tenant) and GCC clouds listed.

## Why it matters

The roadmap item describes the purpose: letting administrators block sending when DLP evaluation has not completed. Turning it on makes the DLP rules you already run for Exchange take effect at the moment of sending in new Outlook, which matters most for rules that block or require justification for labelled mail to outside recipients.

The cost is user friction. The default timeout of 9999 seconds means that, once enabled, users cannot override a slow evaluation at all. Choose a timeout deliberately: a short one keeps mail moving but gives users **Send Anyway** when the check is slow. Nothing changes until an administrator sets `DLPWaitOnSendEnabled` to true.

## Risk assessment

**Data exposure**

- Left at its default (false), new Outlook does not run the pre-send DLP evaluation this setting enables. Set `DLPWaitOnSendEnabled` (controls table, row 1).
- Learn states that offline evaluation for DLP is not available for new Outlook. Confirm in a pilot what users offline experience when they send with wait on send enabled.
- Encrypted attachments and attached .msg and .eml messages cannot be scanned for content, so attachment conditions do not cover them.

**Security & identity**

- A low `DLPWaitOnSendTimeout` gives users **Send Anyway** before evaluation completes; at 0 it appears immediately. Use 9999 or more where a block must hold.
- DLP rules that block still apply: Learn says the message is blocked when block rules are met, regardless of how **Policy tips** is configured.

**Autonomy & actions**

- No change: the user still decides to send; the feature adds a check before the mail leaves.

**Change & support**

- Users see a toast and a held message. Learn notes, for the comparable Outlook for Microsoft 365 setting, that evaluation time varies with internet speed, content length and the number of policies, so expect help-desk calls about mail that seems stuck.

## Cost and licensing

**Licence.** The new Outlook policy tip reference states that the oversharing dialog is available in DLP for new Outlook for E5 users, and the oversharing pop-ups guide states that they require a Microsoft 365 E5 subscription. The same reference splits DLP conditions by licence: E3 and equivalent licences get sensitive information type and shared-from-Microsoft 365 conditions; sensitivity label, sender and recipient conditions need E5 and equivalent licences. The wait-on-send section names no separate licence.

**Meter.** Microsoft documents no meter or separate charge for wait on send at the time of writing (December 2026); it is switched on with Exchange Online PowerShell.

**Indirect costs.** Admin time to choose a timeout and pilot it, and user communication about the toast and held messages.

## Scope

- **Users:** new Outlook for Windows users whose mail falls under an Exchange-location DLP policy. Learn documents the oversharing dialog for E5 users.
- **Prerequisite:** connected experiences must be turned on for the DLP conditions in new Outlook to work.
- **Configuration:** `Set-OrganizationConfig` in Exchange Online PowerShell; the cmdlet reference says you need permissions assigned before you can run it. DLP policies are created by members of the Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator role groups.
- **Not covered:** classic Outlook for Microsoft 365 uses the *dlpwaitonsendtimeout* registry key instead. Outlook for Mac and mobile have their own roadmap items ([/features/outlook-purview-dlp-wait-on-send-support-for-mac/](/features/outlook-purview-dlp-wait-on-send-support-for-mac/)).
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant) and GCC; Desktop.

## Governance guidance

### Before rollout

- Identify the Exchange DLP rules that should stop mail before it leaves, and set their policy tips to show as a dialog before send in the Microsoft Purview portal.
- Decide the `DLPWaitOnSendTimeout` value: 9999 or more where users must never bypass evaluation, a lower value where some delay is acceptable and **Send Anyway** is tolerable.
- Run the DLP policy in test mode with **Show policy tips while in simulation mode** to see who would meet the dialog.

### At rollout

- Run `Set-OrganizationConfig -DLPWaitOnSendEnabled $true -DLPWaitOnSendTimeout <seconds>` in Exchange Online PowerShell.
- Tell new Outlook users what the evaluation toast means and that a held message is still being checked.

### After rollout

- Track help-desk reports of held mail and adjust `DLPWaitOnSendTimeout` if waits are too long.
- Re-test the dialog rules from row 2 with a pilot user after any change to the timeout.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether new Outlook holds mail for DLP evaluation before send, and how long before Send Anyway appears</strong><br><small>Tenant</small><br><small class="controls__note">Exchange Online. DLPWaitOnSendEnabled defaults to false; DLPWaitOnSendTimeout ranges 0 to 10,000 seconds, default 9999. At 9999 or more users cannot send before evaluation completes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -DLPWaitOnSendEnabled $true -DLPWaitOnSendTimeout &lt;seconds&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a DLP rule shows its policy tip as a dialog before the user sends</strong><br><small>Tenant</small><br><small class="controls__note">Under Policy tips, select Show the policy tip as a dialog for the end user before send (available for Exchange workload only). Needs a role group the guide lists, such as Compliance administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Categories › Custom › Regulations › Custom › Exchange email › Define policy settings › Create or customize advanced DLP rules › Create rule › User notifications › Policy tips <a href="https://learn.microsoft.com/purview/dlp-osp-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &lt;Rule_name&gt; -NotifyPolicyTipDisplayOption Dialog</code> <a href="https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Learn says the new Outlook wait-to-send experience is controlled solely through the Exchange parameters in row 1; Microsoft Learn documents no admin centre setting for it at the time of writing (December 2026). The Group Policy setting **Specify wait time to evaluate sensitive content** governs classic Outlook for Microsoft 365, not new Outlook. Wait on send only holds mail; whether a dialog appears and what it allows (warn, justify, block) is decided by the DLP rule in row 2.

## Open questions

- Does new Outlook hold every outgoing message while `DLPWaitOnSendEnabled` is true, or only messages that DLP policies may match? Watch the new Outlook policy tip reference.
- Can wait on send be scoped to some users or groups rather than the whole organisation? Learn documents only the Set-OrganizationConfig parameters.
- What happens to mail sent while new Outlook is offline when wait on send is on? Watch the same Learn page.
- Is the override after the timeout recorded anywhere an administrator can review it?

<!-- rationale
risk: Low. DLPWaitOnSendEnabled defaults to false, so nothing changes until an administrator enables it; left off, new Outlook does not hold mail for DLP evaluation before it is sent.
cost: Low. Learn documents the oversharing dialog in new Outlook for E5 users; for a tenant that already holds E5 the cost is the time to set the timeout, pilot it and brief users.
impact: Medium. Once enabled, new Outlook users who send mail that DLP evaluates see a toast while it is checked, and with the default timeout cannot send until evaluation completes.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; What's changing; Governance guidance; Governance controls / behaviour: DLPWaitOnSendTimeout accepts values from 0 to 10,000 seconds. | Found: Feature guide: Integer: range 0–10,000 seconds. Cmdlet reference: A valid value is an integer from 0 to 9999. The default value is 9999. | Fix: Qualify the timeout range in controls[0].note and the prose: 'Microsoft's documentation differs: the new Outlook guide lists 0 to 10,000 seconds and a no-override threshold of 9999 or more; the Set-OrganizationConfig reference lists 0 to 9999 seconds. Use 9999 where evaluation must complete.' Replace recommendations to configure '9999 or more' with '9999'. Retain https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook and https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig. | Source: https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook
- [supported, minor] controls[1].ui; Governance controls / admin-path: The printed Microsoft Purview portal route reaches Policy tips for configuring the pre-send dialog. | Found: Select Full directory under Admin units. Set the User notifications toggle to On. Select Policy tips > Show the policy tip as a dialog for the end user before send (available for Exchange workload only). | Fix: Replace controls[1].ui.path and the rendered route with 'Data loss prevention > Policies > + Create policy > Categories > Custom > Regulations > Custom > Admin units > Full directory > Exchange email > Define policy settings > Create or customize advanced DLP rules > Create rule > User notifications > Policy tips > Show the policy tip as a dialog for the end user before send (available for Exchange workload only)'. Add to controls[1].note: 'Set User notifications to On.' The printed steps are correct; the omitted administrative scope selection and final option complete the route. | Source: https://learn.microsoft.com/purview/dlp-osp-get-started
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The governance checklist's simulation-mode control is represented in the controls table. | Found: Checklist: Run the DLP policy in test mode with Show policy tips while in simulation mode. Controls table: only the organization wait-on-send parameters and the rule dialog-display setting. | Fix: Remove the Before rollout bullet 'Run the DLP policy in test mode with Show policy tips while in simulation mode to see who would meet the dialog.' It names a separate control without a table row; do not add a row during correction.
-->
