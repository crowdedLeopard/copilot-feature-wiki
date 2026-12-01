---
title: "Outlook mobile: Purview DLP policy tips and override for iOS and Android"
slug: "outlook-data-loss-prevention-dlp-policy-tips-and-override-for-outlook-mobile"
roadmapId: 496146
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android can show Purview DLP policy tips and override choices. Learn says the tip UI is off by default; an admin enables it per user or group in the Microsoft 365 Apps admin center. Existing DLP rules decide what users see."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "per-user"
  notes: "The Purview service description requires one of several E5-tier licences for each scoped user for advanced DLP policy tips in Outlook for Microsoft 365. The mobile page says the oversharing dialog needs 'the necessary licenses' without naming them."
audiences: ["compliance","security","m365-admin","end-user"]
tags: ["dlp","outlook","mobile","purview","cloud-policy","ios","exchange"]
sources:
  - title: "Microsoft 365 Roadmap 496146"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496146"
    kind: "roadmap"
  - title: "Data loss prevention policy tip reference for Outlook for Android, iOS, and macOS"
    url: "https://learn.microsoft.com/purview/dlp-outlook-mobile-policy-tip-ref"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Get started with oversharing pop-ups in Outlook"
    url: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    kind: "learn"
  - title: "Data loss prevention policy tip reference for new Outlook for Windows"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
videos: []
related: ["microsoft-purview-compliance-portal-dlp-policy-tip-support-in-outlook-mobile-491016","outlook-purview-dlp-wait-on-send-support-for-outlook-mobile-apps","outlook-data-loss-prevention-dlp-policy-tips-and-override-in-outlook-for-mac","cloud-policy","sensitive-information-types"]
controls:
  - governs: "Whether DLP policy tips appear in Outlook for Android, iOS and macOS, and for which users or groups"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Enable Purview Data Loss Prevention (DLP) policy tips in Outlook"
      docs: "https://learn.microsoft.com/purview/dlp-outlook-mobile-policy-tip-ref"
    api: null
    note: "Default is Disabled. Roles: Office Apps Administrator, Security Administrator or Global Administrator. Wizard steps are on the Cloud Policy overview page."
  - governs: "Whether a DLP rule's policy tip shows as a dialog (oversharing pop-up) before send"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Custom > Custom > Exchange email > Create or customize advanced DLP rules > Create rule > User notifications > Policy tips > Show the policy tip as a dialog for the end user before send"
      docs: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity <rule name> -NotifyPolicyTipDisplayOption Dialog"
      docs: "https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook"
    note: "Custom is chosen in the Categories, then Regulations, list. Full label adds (available for Exchange workload only). Set per DLP rule; User notifications must be On."
  - governs: "Whether senders may override a DLP rule on email, and whether a justification is required"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Custom > Custom > Exchange email > Create or customize advanced DLP rules > Create rule > User notifications > Allow override from M365 services"
      docs: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    api:
      kind: "powershell"
      call: "New-DlpComplianceRule -Name <DLP Rule Name> -Policy <DLP Policy Name> -NotifyAllowOverride WithJustification"
      docs: "https://learn.microsoft.com/purview/dlp-osp-get-started"
    note: "WithJustification shows justification options; WithoutJustification does not. Set per DLP rule."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-05-04T23:00:45"
changes:
  - date: "2026-12-01"
    note: "New briefing: DLP policy tips and override in Outlook for iOS and Android, off by default and enabled per group through Cloud Policy."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "806710916b01eb804a3c01312ae80d3a"
---

## What's changing

Outlook for iOS and Android can show Microsoft Purview data loss prevention (DLP) policy tips, the warning a sender sees while composing an email that matches a DLP rule, and can let the sender override the rule where the rule allows it. Microsoft Learn's policy tip reference for Outlook for Android, iOS and macOS says these clients support policy tips 'with commonly used predicates and exceptions, advanced classifiers, and override capabilities'.

The tip UI is off by default. Learn says it is turned off 'to allow for administrators to test and perform user training prior to deployment', and that to show it an administrator must enable the policy *Enable Purview Data Loss Prevention (DLP) policy tips in Outlook* in the Microsoft 365 Apps admin center, under Customization and Policy Management, targeted to individuals or groups. The same page describes an oversharing dialog for Outlook for Android and iOS: when enabled in a DLP rule, it shows popups for warning, override or block actions. The default dialog uses the policy tip's text and, when applicable, a noncustomizable set of justification options to override the policy; a customised dialog can set its own title, body and justification options. The page also says Outlook for Android and iOS does not yet support DLP Wait-to-Send.

The roadmap record gives status Launched, release phase General Availability and a target date of May CY2026, for Worldwide (Standard Multi-Tenant), on Android and iOS. The roadmap says the update aligns DLP behaviour across Outlook clients. See also the briefing on roadmap item 491016, [Purview DLP policy tips in Outlook mobile](/features/microsoft-purview-compliance-portal-dlp-policy-tip-support-in-outlook-mobile-491016/).

## Why it matters

This is a capability to switch on deliberately, not a change that lands on its own: because the tip UI is off by default, mobile senders see nothing new until an administrator enables the Cloud Policy setting for them. Once it is on, a rule that warns, asks for a justification or blocks on Outlook desktop can explain itself on a phone too, which is where many messages are sent.

The decisions sit with the DLP rule owner: whether a rule shows a dialog, and whether senders may override it with or without a justification. Those choices already exist in Purview; this item makes them visible on Android and iOS. The gap to plan around is Wait-to-Send, which mobile does not yet support.

## Risk assessment

**Data exposure**
- Enabling tips changes what the sender is told, not what the rule enforces. Microsoft's oversharing pop-ups page says that if the block rules in the DLP policy are met, the message is blocked regardless of how **Policy tips** is configured.
- An override choice lets a sender send content the rule would otherwise stop. Check each Exchange rule's **Allow override from M365 services** option before mobile users see the dialog (override row in the controls table).

**Security & identity**
- The Cloud Policy setting is managed by the Office Apps Administrator, Security Administrator or Global Administrator roles. Learn says policies apply only to user objects that are in Microsoft Entra ID and have a supported licence, so users outside the targeted groups do not get the setting.

**Autonomy & actions**
- No change: the feature shows a tip or dialog to the person composing the email; actions come from the existing DLP rule.

**Change & support**
- Expect helpdesk questions from mobile users who meet a tip or justification prompt for the first time. Learn says the UI is off by default so administrators can test and train users first.
- Outlook for Android and iOS does not yet support DLP Wait-to-Send, so a tenant relying on wait-on-send in other clients will see different send behaviour on mobile.

## Cost and licensing

No separate price or meter for policy tips in Outlook mobile is published at the time of writing (December 2026).

- **Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) says that advanced DLP policy tip support in Outlook for Microsoft 365 (additional DLP conditions, advanced classifiers, oversharing dialog) requires, for each scoped user, one of: Microsoft 365 E5/A5/G5; Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW; or Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. Microsoft's oversharing pop-ups page says the pop-ups require a Microsoft 365 E5 subscription.
- **Mobile specifically.** The Android and iOS reference says the oversharing dialog is available 'when used with the necessary licenses and configuration' and does not name them.
- **Cloud Policy.** Learn says Cloud Policy supports most Microsoft 365 subscription plans that include Microsoft 365 Apps, and to check licensing documentation for specific requirements.
- **Indirect cost.** Administrator time to pilot the setting and review rule override options, and user communication.

## Scope

- **Users:** those targeted by a Cloud Policy configuration that enables the setting: all users or specific Microsoft Entra groups, which may be nested up to three levels deep.
- **Roles:** Cloud Policy is managed by Office Apps Administrator (recommended), Security Administrator or Global Administrator. DLP policies are created by members of the role groups listed on the oversharing pop-ups page: Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator.
- **Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant), Android and iOS. The Learn reference covers Android, iOS and macOS together.
- **Rollout:** the record says Launched (General Availability). Learn describes an administrator-enabled setting, not a staged rollout.
- **Out of scope:** DLP Wait-to-Send is not yet supported in Outlook for Android and iOS.

## Governance guidance

### Before rollout
- List the DLP policies scoped to Exchange email and note which rules show a dialog and which allow overrides (dialog and override rows in the controls table).
- Confirm the pilot users hold one of the licences the Purview service description lists for advanced policy tips, since the mobile page names none.
- Choose a pilot group and create a Cloud Policy configuration scoped to it in the Microsoft 365 Apps admin center (Cloud Policy row), signed in as Office Apps Administrator.
- Brief pilot users on what the tip and any justification dialog will ask of them on their phone.

### At rollout
- Enable *Enable Purview Data Loss Prevention (DLP) policy tips in Outlook* for the pilot group only.
- Send test messages from Outlook for iOS and Android that match your real rules and check the warning, override and block dialogs.
- Set **Allow override from M365 services** off on any rule whose block senders must not bypass.

### After rollout
- Widen the Cloud Policy configuration to further groups once pilot feedback is in, using **Reorder priority** if groups overlap with other configurations.
- Track roadmap and Message center announcements for Wait-to-Send support in Outlook for Android and iOS.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether DLP policy tips appear in Outlook for Android, iOS and macOS, and for which users or groups</strong><br><small>Group</small><br><small class="controls__note">Default is Disabled. Roles: Office Apps Administrator, Security Administrator or Global Administrator. Wizard steps are on the Cloud Policy overview page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Enable Purview Data Loss Prevention (DLP) policy tips in Outlook <a href="https://learn.microsoft.com/purview/dlp-outlook-mobile-policy-tip-ref" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a DLP rule's policy tip shows as a dialog (oversharing pop-up) before send</strong><br><small class="controls__note">Custom is chosen in the Categories, then Regulations, list. Full label adds (available for Exchange workload only). Set per DLP rule; User notifications must be On.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Custom › Custom › Exchange email › Create or customize advanced DLP rules › Create rule › User notifications › Policy tips › Show the policy tip as a dialog for the end user before send <a href="https://learn.microsoft.com/purview/dlp-osp-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &lt;rule name&gt; -NotifyPolicyTipDisplayOption Dialog</code> <a href="https://learn.microsoft.com/purview/dlp-policy-reference-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether senders may override a DLP rule on email, and whether a justification is required</strong><br><small class="controls__note">WithJustification shows justification options; WithoutJustification does not. Set per DLP rule.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Custom › Custom › Exchange email › Create or customize advanced DLP rules › Create rule › User notifications › Allow override from M365 services <a href="https://learn.microsoft.com/purview/dlp-osp-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpComplianceRule -Name &lt;DLP Rule Name&gt; -Policy &lt;DLP Policy Name&gt; -NotifyAllowOverride WithJustification</code> <a href="https://learn.microsoft.com/purview/dlp-osp-get-started" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Cloud Policy setting decides whether the tip UI appears on a user's Outlook for Android, iOS or macOS; the DLP rule decides what the tip says, whether it shows as a dialog and whether senders can override. Both have to be set for a mobile user to see an override prompt. Learn says a user in several groups with conflicting Cloud Policy settings gets the configuration with the highest priority, and that Cloud Policy settings apply only to user objects. Microsoft Learn documents no PowerShell or Graph equivalent for Cloud Policy configurations at the time of writing (December 2026). The DLP rule paths come from Microsoft's oversharing pop-ups walkthrough for Outlook; the mobile reference says the oversharing dialog is enabled in a DLP rule.

## Open questions

- Does the oversharing dialog on Android and iOS also depend on the Cloud Policy tip setting, or does a rule set to show a dialog reach mobile users without it? Watch the Learn policy tip reference for Outlook for Android, iOS and macOS.
- Which licences does Microsoft require for policy tips and the oversharing dialog in Outlook mobile specifically, given that the mobile page says only 'the necessary licenses'?
- When will Outlook for Android and iOS support DLP Wait-to-Send? Watch the Microsoft 365 Roadmap and Message center.
- Does Microsoft plan an API or PowerShell route for Cloud Policy configurations such as this setting?

<!-- rationale
risk: Low. Learn documents the policy tip UI as off by default on Outlook for iOS and Android, so nothing reaches users until an admin enables the Cloud Policy setting, and DLP rules still enforce whatever tips are shown.
cost: Low. No separate price or meter is published for mobile tips; the known cost is admin and pilot time. Microsoft lists E5-tier licences per scoped user for advanced policy tips in Outlook for Microsoft 365, and the mobile page names no licence.
impact: Low. Only the users or groups an admin targets with the setting see tips, and then only when they compose email that matches a DLP rule.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls; Open questions / consistency: Both the Cloud Policy setting and the DLP rule must be set for a mobile override prompt, although the page later treats the Cloud Policy dependency as unknown. | Found: Both have to be set for a mobile user to see an override prompt. Does the oversharing dialog on Android and iOS also depend on the Cloud Policy tip setting, or does a rule set to show a dialog reach mobile users without it? | Fix: Remove 'Both have to be set for a mobile user to see an override prompt.' Keep the narrower documented statements about enabling policy tip UI through Cloud Policy and enabling oversharing in a DLP rule, and retain the existing open question about their interaction. The mobile reference states those controls separately, not that explicit dependency: https://learn.microsoft.com/purview/dlp-outlook-mobile-policy-tip-ref.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Cloud Policy setting is reached through Customization > Policy Management > Create > Choose the scope > Configure Settings > Enable Purview Data Loss Prevention (DLP) policy tips in Outlook. | Found: Under Customization, select Policy Management. On the Policy configurations page, select Create. On the Start with the basics page, enter a name (required) and a description (optional), then select Next. | Fix: Complete the path in front matter and the table to 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > specific groups > Add Groups > Configure Settings > Enable Purview Data Loss Prevention (DLP) policy tips in Outlook'. The scope selection targets the pilot group; naming fields and Next buttons can remain omitted. Both https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy and the mobile reference are already cited. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The displayed Purview creation path reaches the setting that shows a policy tip as a dialog before send. | Found: Select Full directory under Admin units. Select only the Exchange email location. On the Define policy settings page, select Create or customize advanced DLP rules. | Fix: Complete the front matter and table path to 'Data loss prevention > Policies > Create policy > Custom > Custom > Admin units > Full directory > Exchange email > Define policy settings > Create or customize advanced DLP rules > Create rule > User notifications > Policy tips > Show the policy tip as a dialog for the end user before send (available for Exchange workload only)'. The omitted administrative scope selection and wizard heading are documented at https://learn.microsoft.com/purview/dlp-osp-get-started; they do not invalidate the printed steps. | Source: https://learn.microsoft.com/purview/dlp-osp-get-started
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The displayed Purview creation path reaches Allow override from M365 services. | Found: Set the User notifications toggle to On. Select Policy tips > Show the policy tip as a dialog for the end user before send (available for Exchange workload only). If already selected, uncheck the Allow override from M365 services option. | Fix: Complete the front matter and table path to 'Data loss prevention > Policies > Create policy > Custom > Custom > Admin units > Full directory > Exchange email > Define policy settings > Create or customize advanced DLP rules > Create rule > User notifications > Allow override from M365 services', using https://learn.microsoft.com/purview/dlp-osp-get-started. The added scope selection and heading complete an otherwise supported route. | Source: https://learn.microsoft.com/purview/dlp-osp-get-started
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist instructs readers to use Reorder priority, but the controls table has no priority-management row. | Found: using Reorder priority if groups overlap with other configurations. The controls table covers policy tip enablement, dialog display and overrides, not configuration priority. | Fix: The After rollout instruction to use Reorder priority has no corresponding controls row. Remove 'using Reorder priority if groups overlap with other configurations' from that checklist bullet; retain the independently documented explanation of priority in Governance controls.
-->
