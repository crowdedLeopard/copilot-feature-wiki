---
title: "Outlook for iOS: recommended and automatic sensitivity labels when composing email"
slug: "outlook-add-support-for-recommended-labels-in-outlook-mobile-557253"
roadmapId: 557253
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS now recommends or applies the sensitivity labels admins have set up for auto-labeling when a draft contains sensitive information. Review those label conditions and tell iPhone and iPad users. Android is roadmap item 557254."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "prepare"
licensing:
  model: "per-user"
  notes: "Microsoft Learn lists client-side auto-labeling (Office apps) as included with Microsoft 365 E5, Microsoft 365 E5 Compliance, Microsoft 365 E5 Information Protection & Governance and Azure Information Protection Premium P2 (standalone). Manual labeling entitlement in E3 or Business Premium does not include it."
audiences: ["compliance","m365-admin","security","change-adoption"]
tags: ["outlook","ios","mobile","sensitivity-labels","auto-labeling","sensitive-information-types","information-protection","purview"]
sources:
  - title: "Outlook: Add support for Recommended Labels in Outlook mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557253"
    kind: "roadmap"
  - title: "Automatically apply a sensitivity label to Microsoft 365 data"
    url: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    kind: "learn"
  - title: "Minimum versions for sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-versions"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Sensitivity labeling and protection in Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/sensitive-labeling-and-protection-outlook-for-ios-android"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Get started with sensitivity labels"
    url: "https://learn.microsoft.com/purview/get-started-with-sensitivity-labels"
    kind: "learn"
  - title: "Default sensitivity labels and policies to protect your data"
    url: "https://learn.microsoft.com/purview/default-sensitivity-labels-policies"
    kind: "learn"
  - title: "Whether a label is applied automatically or recommended when email is composed, and on which conditions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    kind: "learn"
  - title: "Which users and groups receive the labels and their auto-labeling settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["sensitivity-labels","sensitive-information-types","encryption","microsoft-purview-compliance-portal-dlp-policy-tip-support-in-outlook-mobile-491016","classifiers"]
controls:
  - governs: "Whether a label is applied automatically or recommended when email is composed, and on which conditions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > label > Edit label > Auto-labeling for files and emails"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label> -Conditions <conditions>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    note: "Applies to client-side labeling in Word, Excel, PowerPoint and Outlook. The same page holds the option to recommend the label rather than apply it. The label scope must include Emails."
  - governs: "Which users and groups receive the labels and their auto-labeling settings"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-LabelPolicy -Identity <policy> -AddExchangeLocation <mailbox>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy?view=exchange-ps"
    note: "Publish label starts the Create policy configuration, in which users and groups are selected. Unpublished labels are not available in apps."
  - governs: "Separate switch for recommended and automatic labels in Outlook for iOS only"
    scope: "tenant"
    ui: null
    api: null
    note: "Outlook for iOS and Android app configuration documents a key for mandatory labeling only. Label conditions apply across Outlook clients."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-06"
    note: "New briefing: recommended and automatic sensitivity labels in Outlook for iOS, launched, with the Purview label controls and the gap in Learn's iOS version table."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-21"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 55
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "66db4eead6f332c72654264c6371c6ee"
---

## What's changing

Outlook for iOS can now recommend or automatically apply a sensitivity label while a user composes an email. The roadmap item states that this happens when the message contains sensitive information and the organisation's automatic or recommended labeling policies are enabled by admins. With a recommended label, the user sees a prompt to review and apply the suggested label. An automatic label is applied without the user doing anything.

This is the client-side half of Microsoft Purview auto-labeling. Microsoft Learn describes it as labeling done when users compose, reply to or forward email, using a label configured for auto-labeling for files and emails, and covering Word, Excel, PowerPoint and Outlook. Learn adds that in both the recommended and the automatic case the user decides whether to accept or reject the label. A label already applied with higher sensitivity is not replaced: automatic labeling does not apply to email that was manually labeled, and recommended labeling does not prompt where the email already has a higher-sensitivity label.

The roadmap record lists the item as **Launched**, with General Availability targeted for April CY2026, for the Worldwide (Standard Multi-Tenant) cloud on iOS. Microsoft lists the same feature for Android under roadmap item 557254, with the same status and date. The sources disagree: at the time of writing (December 2026) the Learn page **Minimum versions for sensitivity labels in Office apps** still lists Outlook on iOS as Not available for applying a sensitivity label to emails automatically, with sensitive info types or with trainable classifiers, and gives no minimum iOS version.

## Why it matters

The roadmap ties this to labels administrators have already configured, so nothing changes in a tenant with no label set for auto-labeling. Where labels are configured, the conditions written for Outlook on desktop and the web now reach mail written on iPhones and iPads, with no separate mobile switch documented. Tenants that accepted Microsoft's default labels may have one already: the default client-side auto-labeling configuration recommends a label when credit card numbers are detected.

The practical effect is on labels that carry protection. An automatically applied label with encryption now classifies and protects mail sent from iOS. Learn states that for Outlook for iOS and Android, encryption happens in Exchange Online transport after the message is sent, not in the app. Expect questions from mobile users about new prompts, and check that conditions tuned on desktop do not produce false prompts on short mobile replies.

## Risk assessment

**Data exposure**
- The change narrows exposure rather than widening it: a label configured for auto-labeling now classifies, and where configured protects, sensitive email written on iOS. The control is the label's **Auto-labeling for files and emails** page.
- A user can still dismiss a recommendation, and Learn says the user decides whether to accept or reject an automatic label too, so unlabeled sensitive mail remains possible.

**Security & identity**
- No change to identity. Labels require the mailbox to be hosted in Exchange Online, and encryption for mail sent from Outlook for iOS is applied by Exchange Online transport after sending.

**Autonomy & actions**
- An automatic label can add the label's encryption and content markings to a message without the user choosing them. Which labels do this is set per label in the Microsoft Purview portal.

**Change & support**
- iOS users see new prompts. Learn warns that auto-labeling for Office apps might not trigger if mandatory labeling is also used, which can make behaviour look inconsistent between users.
- Learn's minimum versions table lists no iOS version for this capability at the time of writing, so helpdesk staff have no published build number to check against.

## Cost and licensing

**Licence.** The Learn page *Automatically apply a sensitivity label to Microsoft 365 data* lists client-side auto-labeling (Office apps) as included with Microsoft 365 E5, Microsoft 365 E5 Compliance, Microsoft 365 E5 Information Protection & Governance and Azure Information Protection Premium P2 (standalone). The same page states that with E3 or Business Premium, manual labeling entitlement does not include automatic labeling. *Get started with sensitivity labels* describes these as per-user subscriptions whose requirements depend on the features used.

**Indirect costs.** Admin time to review label conditions for mobile use, testing on iOS devices, and communication to iPhone and iPad users. A licence or price specific to Outlook mobile is not yet published.

## Scope

- **Platform:** iOS (Outlook for iPhone and iPad). Android is roadmap item 557254.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Mailboxes:** hosted in Exchange Online; Learn states sensitivity labels are not supported for mailboxes hosted on-premises in Outlook for iOS and Android.
- **Labels:** the label's scope must include **Emails** to auto-label email, and the label must be published in a label policy to reach users.
- **Users:** those in scope of the label policy and licensed for client-side auto-labeling, as set out under cost.
- **Minimum app version:** not yet published; Learn's versions table lists Outlook on iOS as Not available for this capability at the time of writing.

## Governance guidance

### Before rollout
- List the sensitivity labels with the **Emails** scope that have conditions on the **Auto-labeling for files and emails** page, and note which apply automatically and which only recommend.
- Check whether the tenant uses Microsoft's default labels, whose default client-side auto-labeling recommends a label when credit card numbers are detected.
- Check which auto-applied labels add encryption, and confirm with a test send from iOS that intended recipients can open the result.
- Confirm that the users in the label policy's scope hold one of the licences that include client-side auto-labeling.

### At rollout
- Tell iPhone and iPad users that Outlook may now suggest or apply a label while they write, and what each label means.
- Test on a current Outlook for iOS build with a draft that meets a label's conditions, since Learn publishes no minimum iOS version yet.
- Test users whose label policy also requires a label, because Learn warns auto-labeling for Office apps might not trigger with mandatory labeling.

### After rollout
- Collect reports of false or missing recommendations from iOS users and compare them with each label's conditions.
- Refine conditions by changing the instance count and match accuracy on the **Auto-labeling for files and emails** page, allowing up to 24 hours for label changes to reach apps.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a label is applied automatically or recommended when email is composed, and on which conditions</strong><br><small>Tenant</small><br><small class="controls__note">Applies to client-side labeling in Word, Excel, PowerPoint and Outlook. The same page holds the option to recommend the label rather than apply it. The label scope must include Emails.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › label › Edit label › Auto-labeling for files and emails <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label&gt; -Conditions &lt;conditions&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups receive the labels and their auto-labeling settings</strong><br><small>Group</small><br><small class="controls__note">Publish label starts the Create policy configuration, in which users and groups are selected. Unpublished labels are not available in apps.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-LabelPolicy -Identity &lt;policy&gt; -AddExchangeLocation &lt;mailbox&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for recommended and automatic labels in Outlook for iOS only</strong><br><small>Tenant</small><br><small class="controls__note">Outlook for iOS and Android app configuration documents a key for mandatory labeling only. Label conditions apply across Outlook clients.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The controls are the existing Microsoft Purview label settings; Learn describes client-side auto-labeling as covering Outlook, and the roadmap item ties the iOS behaviour to those policies. Editing a published label needs no republishing, but Learn says to allow up to 24 hours for changes to replicate to all apps and services.

Outlook for iOS and Android has one labeling key in its app configuration settings, **com.microsoft.outlook.Mail.LouderMandatoryLabelEnabled**, which moves the mandatory-label prompt from send to the start of composing. It governs mandatory labeling, not recommended or automatic labels; how it interacts with the mandatory-labeling timing issue on iOS is not documented.

## Open questions

- When will Learn's minimum versions table give an Outlook for iOS version for applying a sensitivity label to emails automatically? Watch *Minimum versions for sensitivity labels in Office apps*.
- Does Outlook for iOS evaluate trainable classifier conditions, or only sensitive info types?
- Can an iOS user remove or reject an automatically applied label, as Learn describes for Office apps, and is that recorded in the audit log?
- Does the mandatory-labeling timing issue that can stop auto-labeling in Office apps affect Outlook for iOS, with or without the Louder Mandatory labeling key?
- Does Outlook for iOS show the custom policy tip text set on the label?

<!-- rationale
risk: Low. Outlook for iOS applies or suggests only labels that administrators have already configured for auto-labeling, so it stays inside the organisation's existing labeling design.
cost: Low. The cost is admin time and user communication. The client-side auto-labeling it extends is included with Microsoft 365 E5, E5 Compliance, E5 Information Protection & Governance or Azure Information Protection Premium P2, not with E3 or Business Premium.
impact: Medium. iPhone and iPad users in tenants with labels set for automatic or recommended labeling see new prompts or labels on the email they write.
-->

<!-- verifier-findings (2026-12-21, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState / default: The default is admin-opt-in, meaning nobody can use the capability until an administrator enables or configures it. | Found: The default labels and policies are now automatically created for new customers who have an eligible license for Microsoft Purview. ... The default client-side auto-labeling configuration automatically recommends users apply a sensitivity label | Fix: Set defaultState to unknown: the roadmap states a policy prerequisite, not a universal manual opt-in default. Replace 'Tenants that accepted Microsoft's default labels may have one already' with 'Microsoft says default labels and policies are automatically created for eligible new customers; existing customers can activate them.' Keep the documented credit-card recommendation behavior. | Source: https://learn.microsoft.com/purview/default-sensitivity-labels-policies
- [unsupported, major] Risk assessment: Security & identity / behaviour: The change makes no change to identity. | Found: Searched: Outlook mobile recommended sensitivity labels identity authentication changes. Opened Sensitivity labeling and protection in Outlook for iOS and Android and Manage sensitivity labels in Office apps; neither states that this change has no identity effect. | Fix: Remove 'No change to identity.' Retain the supported mailbox-hosting and transport-encryption statements.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Scope / record: Android support is recorded separately as roadmap item 557254. | Found: "id": 557254; "title": "Outlook: Add support for Recommended Labels in Outlook mobile"; "platforms": ["Android"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=557254 to sources for the Android item and its status and target date.
- [supported, minor] controls[1].ui; controls[1].note; Governance controls table / admin-path: Microsoft Purview portal > Solutions > Information Protection > Publishing policies > Publish label opens the configuration that selects labels and recipients. | Found: On the Label policies page, select Publish label to start the Create policy configuration. | Fix: Keep the correct path and expand its note to: 'Publish label opens Create policy. On Choose sensitivity labels to publish, select the Choose sensitivity labels to publish link, select labels, and select Add. Choose administrative units on Assign admin units if applicable, then follow the prompts to select users and groups and complete the policy.' | Source: https://learn.microsoft.com/purview/create-sensitivity-labels
- [contradicted, minor] Governance guidance: Before rollout and At rollout / consistency: Every control the governance checklist asks administrators to inspect has a corresponding controls-table row. | Found: Checklist: 'Check which auto-applied labels add encryption' and 'Test users whose label policy also requires a label'. Table: auto-labeling conditions, publishing recipients, and an undocumented iOS-only switch; no encryption or mandatory-labeling control. | Fix: Do not add rows. Replace the encryption checklist bullet with 'Confirm with a test send from iOS that intended recipients can open messages carrying the expected label.' Replace the mandatory-labeling checklist bullet with 'Test missing or delayed auto-labeling prompts on iOS.'
-->
