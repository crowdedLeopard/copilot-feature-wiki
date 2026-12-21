---
title: "Outlook for Android: recommended and automatic sensitivity labels while composing email"
slug: "outlook-add-support-for-recommended-labels-in-outlook-mobile"
roadmapId: 557254
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Android can recommend or automatically apply a sensitivity label to email containing sensitive information, using labels admins set up for auto-labelling (iOS is a separate roadmap item). Review those labels and tell Android users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Learn lists client-side auto-labelling (Office apps, Outlook included) as included with Microsoft 365 E5, Microsoft 365 E5 Compliance, Microsoft 365 E5 Information Protection & Governance and Azure Information Protection Premium P2. E3 and Business Premium manual labelling entitlement doesn't include it."
audiences: ["compliance","security","m365-admin","end-user"]
tags: ["outlook","android","mobile","sensitivity-labels","auto-labeling","information-protection","purview","sensitive-information-types"]
sources:
  - title: "Outlook: Add support for Recommended Labels in Outlook mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557254"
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
  - title: "Get started with sensitivity labels"
    url: "https://learn.microsoft.com/purview/get-started-with-sensitivity-labels"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Sensitivity labeling and protection in Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/sensitive-labeling-and-protection-outlook-for-ios-android"
    kind: "learn"
  - title: "Client-side sensitivity label conditions and recommendation settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    kind: "learn"
  - title: "Which users and mailboxes receive the labels, and so see recommendations (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["sensitivity-labels","outlook-data-loss-prevention-dlp-policy-tips-and-override-for-outlook-mobile","microsoft-purview-compliance-portal-dlp-policy-tip-support-in-outlook-mobile-491016","sensitive-information-types","classifiers"]
controls:
  - governs: "Client-side sensitivity label conditions and recommendation settings"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > label > Edit label > Auto-labeling for files and emails"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-Label -Identity <ComplianceRuleIdParameter> -Conditions <MultiValuedProperty>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    note: "Needs the label's Emails scope. The PowerShell call configures automatic-labelling conditions; the cited reference does not document using it to choose recommended versus automatic mode."
  - governs: "Which users and mailboxes receive the labels, and so see recommendations"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-LabelPolicy -Identity <PolicyIdParameter> -AddExchangeLocation <mailbox>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy?view=exchange-ps"
    note: "The Create policy configuration selects the labels and the users and groups. AddExchangeLocation adds mailboxes when ExchangeLocation isn't All. Allow 24 hours for changes."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-06"
    note: "New briefing for the Android roadmap item: recommended and automatic sensitivity labels in Outlook for Android, with the label and publishing-policy controls and the gap in Learn's version table."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 57 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: the Set-Label row now describes label conditions and notes the reference does not document choosing recommended versus automatic mode; removed unsupported 'no new data reach' and 'no change to sign-in' statements; completed the auto-labelling policies path."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-21"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 58
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "59b3e4c1b77f5d667c29a18876ec9ac3"
---

## What's changing

Outlook for Android is to recommend or automatically apply a sensitivity label while a user writes an email, when the message contains sensitive information and the organisation has enabled automatic or recommended labelling. The roadmap item states that a recommended label appears as a prompt for the user to review and apply, and that an automatic label is applied without the user doing anything.

This is the client-side form of auto-labelling that Microsoft Learn documents for Word, Excel, PowerPoint and Outlook: an administrator configures a sensitivity label on its **Auto-labeling for files and emails** page with sensitive info types or trainable classifiers, and the label is evaluated when users compose, reply to or forward email. Learn says this method supports recommending a label as well as applying one automatically, and that "in both cases, the user decides whether to accept or reject the label". A recommended label is not shown for content that already carries a label of higher sensitivity.

The roadmap item lists the feature as Launched for General Availability, with a target of April CY2026, for Android in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature for iOS under roadmap item 557253, with the same status and target. The sources disagree on availability: at the time of writing (December 2026), Learn's minimum-versions table for Outlook shows "Not available" for Outlook on Android against applying a sensitivity label to emails automatically, with both sensitive info types and trainable classifiers, and gives no minimum Android version.

## Why it matters

For organisations that already use recommended or automatic labels in Outlook on other platforms, this brings the same label decisions to email written on Android, so mobile mail is classified more like desktop and web mail. Android users will start to see label prompts, or labels they did not pick, and whatever the label does (content markings, encryption, restricted forwarding) follows. Outlook for iOS and Android doesn't encrypt in the app: Exchange Online applies a label's encryption after the message is sent.

The roadmap item ties the behaviour to automatic or recommended labelling that administrators have enabled, so a tenant without labels configured for auto-labelling of email sees no change. Because Learn's version table still lists the capability as not available on Android, confirm the behaviour on a current Outlook for Android build before telling users what to expect, and treat client-side labels as guidance rather than enforcement, since users can reject them.

## Risk assessment

**Data exposure**
- The feature checks the message being written against conditions an administrator set on the label (sensitive info types or trainable classifiers). Where a label applies encryption or markings, mobile email gains protection it lacked when unlabelled.
- Users can reject a recommended or automatic client-side label, so sensitive mail can still leave unlabelled. Service-side auto-labelling policies label email processed by Exchange Online without the user interacting.

**Security & identity**
- Where an applied label encrypts, Exchange Online applies the encryption after send, not the Android app.

**Autonomy & actions**
- An automatic label is applied without user action, according to the roadmap item. A label that restricts forwarding or encrypts changes what recipients can do with the message; the label's **Auto-labeling for files and emails** setting decides whether it is recommended or applied (row 1).

**Change & support**
- Android users start to see label prompts while writing email; expect questions about unexpected labels.
- Learn warns that auto-labelling for Office apps might not trigger if mandatory labelling is also used. Test that combination on Android if both are configured.

## Cost and licensing

**Licence.** The Learn page *Automatically apply a sensitivity label to Microsoft 365 data* lists client-side auto-labelling (the Office apps surface, Outlook included) as included with Microsoft 365 E5, Microsoft 365 E5 Compliance, Microsoft 365 E5 Information Protection & Governance and Azure Information Protection Premium P2 (standalone). The same page says that with E3 or Business Premium, the manual labelling entitlement doesn't include automatic labelling. The *Microsoft Purview service description* says end users need the appropriate licences to use Information Protection functionality in their client applications, as does the administrator who configures it.

**Service-side labelling is licensed separately.** The auto-labelling page says client-only entitlements don't establish service-side entitlement, so adding Exchange auto-labelling policies as a backstop needs its own check against the feature matrix.

**Indirect costs.** Admin time to review label conditions and test on Android, and communication to Android users.

## Scope

- **Users:** Outlook for Android users in a label publishing policy that includes a label configured for auto-labelling with the **Emails** scope, and licensed for client-side auto-labelling (see Cost and licensing).
- **Accounts:** Learn says sensitivity labelling in Outlook for iOS and Android is supported with Microsoft 365 or Office 365 accounts using the native Microsoft sync technology.
- **Roles:** Learn lists the Information Protection, Information Protection Admins, Information Protection Analysts, Information Protection Investigators and Information Protection Readers role groups for staff who create labels, or a role group with the Sensitivity Label Administrator role. These permissions aren't needed to apply labels.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant), Android, as the record lists. iOS is roadmap item 557253.
- **Versions:** Learn's minimum-versions table lists no Outlook on Android version for automatic email labelling at the time of writing (December 2026).
- **Timing:** Learn says to allow 24 hours for label and label policy changes to propagate.

## Governance guidance

### Before rollout
- List the labels whose **Auto-labeling for files and emails** setting covers email, and note whether each recommends or applies automatically (row 1).
- Check which mailboxes are in the publishing policies that publish those labels (row 2); they are the Android users who will see prompts.
- Confirm those users hold a licence that includes client-side auto-labelling: Microsoft 365 E5, E5 Compliance, E5 Information Protection & Governance or AIP Premium P2.
- Test with a pilot mailbox on a current Outlook for Android build, since Learn's version table still lists the capability as not available on Android.

### At rollout
- Customise the recommended-label prompt text on each label so users can see it comes from your organisation, as Learn suggests.
- Tell Android users that a label may be suggested or applied as they write, and what each label does to the message.
- Allow 24 hours after any label or publishing policy change before troubleshooting.

### After rollout
- Collect help-desk reports of unexpected or rejected labels on Android and refine the label's conditions, such as instance count and match accuracy (row 1).
- Recheck Learn's minimum-versions page for an Outlook on Android entry and update user guidance when it appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Client-side sensitivity label conditions and recommendation settings</strong><br><small>Tenant</small><br><small class="controls__note">Needs the label's Emails scope. The PowerShell call configures automatic-labelling conditions; the cited reference does not document using it to choose recommended versus automatic mode.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › label › Edit label › Auto-labeling for files and emails <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;ComplianceRuleIdParameter&gt; -Conditions &lt;MultiValuedProperty&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and mailboxes receive the labels, and so see recommendations</strong><br><small>User</small><br><small class="controls__note">The Create policy configuration selects the labels and the users and groups. AddExchangeLocation adds mailboxes when ExchangeLocation isn't All. Allow 24 hours for changes.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-LabelPolicy -Identity &lt;PolicyIdParameter&gt; -AddExchangeLocation &lt;mailbox&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Neither control is specific to Android: the auto-labelling setting lives on the label, and the publishing policy decides which users see the label in their apps that support sensitivity labels. A label has to include the **Emails** scope before it can be auto-applied to email. Recommended labels are not shown for email that already has a label of higher sensitivity.

Learn lists the Information Protection role groups, or a role group with the Sensitivity Label Administrator role, for creating and configuring labels. The PowerShell cmdlets run in Security & Compliance PowerShell.

Service-side auto-labelling policies, configured in the Microsoft Purview portal under **Solutions > Information Protection > Policies > Auto-labeling policies**, label email processed by Exchange Online without depending on the app version, but Learn says they don't support recommended labelling and are licensed separately from client-side labelling.

## Open questions

- When will Learn's minimum-versions table list an Outlook on Android version for automatic and recommended email labelling, given the roadmap shows the item as Launched? Watch *Minimum versions for sensitivity labels in Office apps*.
- Does Outlook for Android support both sensitive info types and trainable classifiers as label conditions, as Outlook for Windows does?
- Does the documented timing issue between auto-labelling and mandatory labelling affect Outlook for Android?
- Can Android users see which content triggered a recommendation, as the **Show sensitive content** option does in desktop Word?
- Is there an Outlook for iOS and Android app configuration key that turns this behaviour off for some users? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. The feature uses sensitivity labels and conditions that administrators have already configured, and Learn says users decide whether to accept or reject a client-side label.
cost: Low. Client-side auto-labelling is included with Microsoft 365 E5, E5 Compliance, E5 Information Protection & Governance and AIP Premium P2; the cost an organisation already licensed for it bears is testing and user communication.
impact: Medium. Android users in organisations that use recommended or automatic labels start to see label prompts or labels applied to the email they write.
-->

<!-- verifier-findings (2026-12-21, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure, first bullet / behaviour: This Android feature checks the message using sensitive information types or trainable classifiers configured on the label. | Found: Searched: Outlook Android recommended automatic sensitivity labels sensitive information types trainable classifiers 557254. Read auto-labeling, minimum-versions and mobile-labeling pages; label-editor options are documented, but Android engine support is not confirmed. | Fix: Replace the first sentence of the first Data exposure bullet with 'The roadmap says the feature recommends or automatically applies a label when the message contains sensitive information and administrators have enabled automatic or recommended labelling.' Keep the Android condition-type question open.
- [contradicted, blocker] Cost and licensing: Licence; front matter: licensing.notes; Governance guidance: Before rollout / licensing: The licensing guidance presents holding a listed Premium/Plan 2 entitlement as sufficient without the corresponding Standard/Plan 1 assignment qualification. | Found: A standard/Plan 1 license must be assigned in addition to the premium/P2 license for users to have access to sensitivity labeling for Information Protection for Office 365 and AIP, even if the premium licenses/Plan 2 are assigned. | Fix: Add to licensing.notes and the Licence paragraph: 'The corresponding Standard/Plan 1 licence must also be assigned alongside Premium/Plan 2; for example, AIP P2 users must also have AIP P1 assigned.' Append 'and have the corresponding Standard/Plan 1 licence assigned alongside Premium/Plan 2' to the Before rollout licence check. The cited Microsoft Purview service description states this prerequisite. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Scope / record: The corresponding iOS capability is tracked separately under roadmap item 557253. | Found: "id": 557253; "title": "Outlook: Add support for Recommended Labels in Outlook mobile"; "platforms": ["iOS"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=557253 to sources with title 'Outlook: Add support for Recommended Labels in Outlook mobile' and kind 'roadmap'.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Microsoft Purview portal > Solutions > Information Protection > Publishing policies > Publish label opens label publishing-policy configuration. | Found: Solutions > Information Protection > Publishing policies. ... select Publish label to start the Create policy configuration. ... On the Choose sensitivity labels to publish page, select the Choose sensitivity labels to publish link. | Fix: Extend controls[1].ui.path and the matching table path to 'Solutions > Information Protection > Publishing policies > Publish label > Choose sensitivity labels to publish > Choose sensitivity labels to publish'. Keep the note explaining that the configuration selects labels and users and groups. | Source: https://learn.microsoft.com/purview/create-sensitivity-labels
-->
