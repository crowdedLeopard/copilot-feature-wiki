---
title: "Outlook desktop: Create PDF from email that keeps the sensitivity label"
slug: "outlook-export-to-pdf-preserving-sensitivity-labels"
roadmapId: 561651
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook desktop is planned to gain File > Open & Export > Create PDF, keeping an email's sensitivity label. It matters where mandatory labelling blocks Print to PDF. No default or admin setting is stated."
status: "in-development"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Purview service description lists Manual Sensitivity Labeling as Included in its plan table, and says labelling including automatic labelling requires Microsoft 365 E5 or Information Protection and Governance. For Information Protection for Office 365 and AIP, a Standard/Plan 1 licence must also be assigned alongside a premium/Plan 2 licence. Nothing specific to this feature is published."
audiences: ["m365-admin","security","compliance","end-user"]
tags: ["outlook","sensitivity-labels","information-protection","purview"]
sources:
  - title: "Microsoft 365 Roadmap 561651"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561651"
    kind: "roadmap"
  - title: "Print to PDF is blocked if Mandatory Labeling is enabled"
    url: "https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78"
    kind: "docs"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "docs"
  - title: "Set-LabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    kind: "learn"
videos: []
related: ["sensitivity-labels","cloud-policy","outlook-microsoft-purview-label-inheritance-from-email-attachments"]
controls:
  - governs: "Mandatory labelling for email and documents, which makes Print to PDF unavailable for labelled content"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > policy > Edit Policy > Policy settings > Require users to apply a label to their email or documents"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    api:
      kind: "powershell"
      call: "Set-LabelPolicy -Identity <policy> -AdvancedSettings @{DisableMandatoryInOutlook=\"True\"}"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    note: "Set per label policy. Learn also describes a checkbox to clear it for email. This call exempts Outlook messages from mandatory labelling in Outlook apps that support the setting; it does not configure mandatory labelling for documents."
  - governs: "Office policy that turns off label and encryption handling when creating PDFs"
    scope: "user"
    ui:
      surface: "Group Policy"
      path: "User Configuration/Administrative Templates/Microsoft Office 2016/Microsoft Save As PDF and Save As XPS add-ins > Use the Sensitivity feature in Office to apply sensitivity labels to PDFs"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    api:
      kind: "other"
      call: "Registry value HKEY_CURRENT_USER\\software\\policies\\microsoft\\office\\16.0\\common\\fixedformat disablepdfprotection (DWORD) = 1"
      docs: "https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78"
    note: "Configure Use the Sensitivity feature in Office to apply sensitivity labels to PDFs as Disabled. Learn names Word, Excel and PowerPoint for the policy; Outlook Create PDF coverage is not stated."
  - governs: "Outlook Desktop printing to PDF without preserving the label or encryption"
    scope: "user"
    ui: null
    api:
      kind: "other"
      call: "Registry value HKEY_CURRENT_USER\\Software\\Microsoft\\Office\\16.0\\Outlook\\Preferences disablepdfprotectioninoutlook (DWORD) = 1"
      docs: "https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78"
    note: "Applies to Outlook Desktop only. Weakens protection: PDFs printed with it set do not keep the label or encryption."
confidence: "medium"
created: "2026-11-24"
updated: "2026-11-25"
roadmapModified: "2026-05-08T22:15:03"
changes:
  - date: "2026-11-24"
    note: "First briefing for roadmap item 561651: a label-preserving Create PDF in Outlook desktop, with the existing Print to PDF block and workarounds as context."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected the mandatory labelling path, added its Set-LabelPolicy call, narrowed the PDF policy surface to Group Policy, and reworded the claim about Outlook's Print to PDF limits to the support page's words."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected the licensing: added that a Standard/Plan 1 licence must also be assigned alongside a premium/Plan 2 licence for Information Protection for Office 365 and AIP."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-14"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 42
  unconfirmed: 1
  contradicted: 7
  attempts: 1
  hash: "721111251d6693ed5bd2265caea884f6"
---

## What's changing

The Microsoft 365 Roadmap item describes the ability to create PDFs from email messages in Outlook and preserve sensitivity labels, reached from File -> Open & Export -> Create PDF. The record lists the Desktop platform, the Current Channel and General Availability release phases, and the Worldwide (Standard Multi-Tenant) cloud.

The item sits beside a known gap. Microsoft's support page "Print to PDF is blocked if Mandatory Labeling is enabled" (last updated 26 August 2024) says Outlook Desktop blocks printing to PDF when mandatory labelling is enabled, from January 2024, and that Outlook Desktop did not support exporting files to PDF. Microsoft Learn says the same Print to PDF option is unavailable under mandatory labelling because printing removes the label. Word, Excel and PowerPoint for Windows can export to PDF with the label and its content markings. This briefing reads the roadmap item as Outlook gaining that kind of export, but the item does not say so.

Microsoft Learn does not describe Create PDF in Outlook at the time of writing (November 2026), so what follows about its behaviour is the roadmap's one-sentence description. Whether encryption from the label carries into the PDF, which Outlook versions get it, and which desktop clients are meant are not stated.

The roadmap status is In development with a target of July CY2026. That month has passed as of 24 November 2026 and the record shows no launch; treat the date as a target that has not been met.

## Why it matters

Microsoft's August 2024 support page says Outlook Desktop cannot print PDFs with the label applied and does not support exporting files to PDF. The documented workaround is a registry key that prints to PDF without preserving the label or encryption, which weakens the protection you applied. A route that keeps the label would let you stop relying on that workaround.

Microsoft has not stated what happens on arrival, so base planning on no source saying that existing behaviour changes. Expect help-desk questions from users who find the new menu entry and from users who still see the blocked Print to PDF message.

## Risk assessment

**Data exposure**
- A PDF created with the existing Print to PDF route, or with the Outlook registry key `disablepdfprotectioninoutlook`, does not keep the label or encryption, so labelled content can leave Outlook as an unlabelled file. The new export is described as preserving the label; the roadmap does not say how encryption is handled.
- Microsoft Learn states Outlook doesn't currently support PDF attachments inheriting encryption from a labelled message, so confirm how an encrypted label behaves in a created PDF before relying on it.

**Security & identity**
- No change documented: the roadmap item names no new permission, connection or identity. For PDFs from Word, Excel and PowerPoint, Microsoft Learn says encrypted PDFs can be opened with Microsoft Edge on Windows or Mac.

**Autonomy & actions**
- No change documented: the item describes a user-initiated menu action, File -> Open & Export -> Create PDF.

**Change & support**
- Where the registry key `disablepdfprotectioninoutlook` is deployed, users can already print labelled email to PDF without the label. Decide whether to keep it once a label-preserving route exists.
- The Office policy `disablepdfprotection` disables label handling for both Print to PDF and export in Office applications, according to the support page. Whether it also affects the new Outlook Create PDF is not stated.

## Cost and licensing

No separate meter is documented for this feature at the time of writing. The Microsoft Purview service description lists Manual Sensitivity Labeling as Included in the plans in its table (Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium, OneDrive for Business Plan 2, Enterprise Mobility + Security E3/E5, Office 365 E5/A5/E3/A3, and Azure Information Protection Plan 1 and 2). The same page says that sensitivity labelling, including automatic or policy-based labelling, requires a Microsoft 365 E5 licence or Microsoft 365 Information Protection and Governance.

For Information Protection for Office 365 and AIP, a Standard/Plan 1 licence must also be assigned alongside a premium/Plan 2 licence for users to access sensitivity labelling.

A licence or price specific to Create PDF in Outlook is not yet published. Indirect cost is admin time to review the mandatory labelling policy and any registry workaround, and user communication.

## Scope

The roadmap record lists the Outlook product, the Desktop platform, the Current Channel and General Availability release phases, and the Worldwide (Standard Multi-Tenant) cloud. It lists no other clouds; the record does not say the feature is unavailable elsewhere.

The record does not say whether it targets Outlook for Windows, Outlook for Mac or new Outlook, and no minimum Outlook build is stated. Learn documents that the existing Print to PDF block applies to Outlook Desktop and that it is tied to mandatory labelling in a sensitivity label policy.

## Governance guidance

### Before rollout
- Check whether your sensitivity label policies require users to apply a label to their email, using the mandatory labelling row in the controls table; that setting is what makes Print to PDF unavailable for labelled email.
- Find out whether the Outlook registry value `disablepdfprotectioninoutlook` or the Office policy `disablepdfprotection` is deployed in your tenant, because either lets labelled content reach a PDF without its label.
- Ask your Outlook for Windows desktop users whether they save labelled email as PDF today, so you know who to tell.

### At rollout
- Watch Message center and the Microsoft 365 Roadmap item 561651 for the move from In development to rolling out; the target is July CY2026 and has passed.
- Test Create PDF on a pilot device with a labelled email and an email whose label applies encryption, and open the result in a label-aware PDF reader.

### After rollout
- Review whether the registry workaround is still needed once users have a label-preserving route, and remove it only after the pilot confirms the label stays on the PDF.
- Update the user guidance that tells people to avoid Print to PDF for labelled email.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Mandatory labelling for email and documents, which makes Print to PDF unavailable for labelled content</strong><br><small>Tenant</small><br><small class="controls__note">Set per label policy. Learn also describes a checkbox to clear it for email. This call exempts Outlook messages from mandatory labelling in Outlook apps that support the setting; it does not configure mandatory labelling for documents.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › policy › Edit Policy › Policy settings › Require users to apply a label to their email or documents <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-LabelPolicy -Identity &lt;policy&gt; -AdvancedSettings @{DisableMandatoryInOutlook=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Office policy that turns off label and encryption handling when creating PDFs</strong><br><small>User</small><br><small class="controls__note">Configure Use the Sensitivity feature in Office to apply sensitivity labels to PDFs as Disabled. Learn names Word, Excel and PowerPoint for the policy; Outlook Create PDF coverage is not stated.</small></td><td data-label="Admin UI"><strong>Group Policy</strong><br>User Configuration/Administrative Templates/Microsoft Office 2016/Microsoft Save As PDF and Save As XPS add-ins › Use the Sensitivity feature in Office to apply sensitivity labels to PDFs <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value HKEY_CURRENT_USER\software\policies\microsoft\office\16.0\common\fixedformat disablepdfprotection (DWORD) = 1</code> <a href="https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Outlook Desktop printing to PDF without preserving the label or encryption</strong><br><small>User</small><br><small class="controls__note">Applies to Outlook Desktop only. Weakens protection: PDFs printed with it set do not keep the label or encryption.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Preferences disablepdfprotectioninoutlook (DWORD) = 1</code> <a href="https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Mandatory labelling is set in the label policy. Microsoft Learn documents the registry value and the Office policy as separate mechanisms from the label policy: the label policy setting makes Print to PDF unavailable, the registry values change how PDF creation treats labels.

The Office policy page for the Sensitivity feature setting names Word, Excel and PowerPoint. The support page says the registry key disables saving with labels for Print to PDF and export in the Office applications. Whether either governs the new Outlook Create PDF is not stated. Microsoft Learn documents no administrator setting for Create PDF itself at the time of writing (November 2026).

## Open questions

- Does Create PDF in Outlook carry encryption from the label into the PDF, given that Learn says Outlook doesn't currently support PDF attachments inheriting encryption from a labelled message? Watch the Learn page on sensitivity labels in Office apps.
- Which Outlook clients and minimum builds get Create PDF, and when? The roadmap target of July CY2026 has passed with the status still In development; watch the roadmap item and Message center.
- Will an administrator setting control Create PDF, or does it follow the existing PDF policy settings and mandatory labelling?
- Is the default on arrival on or off, and is any licence beyond the sensitivity labelling licences needed?

<!-- rationale
risk: Low. The roadmap describes an export that preserves the label, so it stays inside existing label boundaries; the exposure that remains is the existing registry workaround that prints to PDF without the label.
cost: Low. The only cost the sources show is admin and user-communication time; Microsoft has published no licence or price specific to this feature.
impact: Medium. People who save labelled email as PDF in Outlook for Windows desktop notice it, most of all in tenants with mandatory labelling, where Print to PDF is blocked.
-->

<!-- verifier-findings (2026-12-14, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Why it matters / date: The cited support article was last updated on 26 August 2024. | Found: Last Updated: December 8, 2026 | Fix: Replace the article's last-updated date with '8 December 2026' and replace 'Microsoft's August 2024 support page' with 'Microsoft's support page, updated 8 December 2026'. Its current title is 'Sensitivity labels are not preserved when printing email to PDF in classic Outlook'. | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
- [unsupported, blocker] What's changing / date: Microsoft's cited support article states that the Outlook Desktop Print to PDF block began in January 2024. | Found: Searched: site:support.microsoft.com "Mandatory Labeling" "January 2024". Opened the cited support article and Office-apps documentation; neither states that date. Search returned a community Q&A repeating it, not the original Microsoft passage. | Fix: Remove 'from January 2024'. Retain the documented statement that mandatory labeling blocks printing a labeled email to an unlabeled PDF.
- [contradicted, blocker] Why it matters; What's changing / behaviour: The cited support page says Outlook Desktop does not support exporting files to PDF. | Found: Classic Outlook now supports Export to PDF, which preserves the sensitivity label applied to the email. The registry workarounds below are no longer needed when you use this functionality. | Fix: Replace the claim that Outlook cannot export PDFs, and the framing of export as only a future workaround, with: 'Microsoft's support article now documents label-preserving Export to PDF in classic Outlook and says the previous registry workarounds are no longer needed when using it.' | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
- [contradicted, blocker] What's changing; Scope; Open questions / absence: Which desktop Outlook client supports Create PDF is not stated. | Found: Classic Outlook now supports Export to PDF, which preserves the sensitivity label applied to the email. | Fix: Replace the broad unknown-client statement with: 'The roadmap lists only Desktop; Microsoft's support article documents label-preserving PDF export in classic Outlook.' Remove the open question asking which client gets it, without claiming availability or exclusion for other clients. | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
- [contradicted, blocker] What's changing; Scope; Open questions / absence: No Outlook versions or minimum builds are stated for label-preserving PDF export. | Found: This functionality is available in the following versions and builds: Current Channel: Version 2607 (Build 20228.20110) Monthly Enterprise Channel: Version 2609 (Build 16.0.20430.20180) | Fix: Replace the no-build statement with: 'Microsoft's support article lists Current Channel Version 2607 (Build 20228.20110) and Monthly Enterprise Channel Version 2609 (Build 16.0.20430.20180).' Remove the corresponding minimum-build open question; keep the roadmap's releasePhase field unchanged. | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
- [contradicted, blocker] summary; What's changing; Governance guidance: At rollout; Open questions / availability: The passed roadmap target should be treated as unmet, with availability still awaiting a roadmap status change. | Found: STATUS: FIXED Classic Outlook now supports Export to PDF, which preserves the sensitivity label applied to the email. | Fix: Replace 'treat the date as a target that has not been met' and the future-only availability framing with: 'The supplied roadmap still says In development with a July CY2026 target, but Microsoft's support article, updated 8 December 2026, now documents this functionality as available in classic Outlook.' Replace the advice to wait for a roadmap status change with 'Check the deployed classic Outlook build against the versions listed in Microsoft's support article before piloting Create PDF.' | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
- [contradicted, blocker] front matter: defaultState; summary; Why it matters; Open questions / default: The feature's default state is unknown because Microsoft has not described what users can do on arrival. | Found: You can also use the export flow without first attempting to print: 1. Select or open the email. 2. Select File > Open & Export > Create PDF. 3. Choose a file name and location, then save the PDF. | Fix: Set defaultState to 'user-opt-in'. Replace the broad unknown-arrival/default statements with: 'On the classic Outlook versions listed in Microsoft's support article, users choose File > Open & Export > Create PDF to export an email.' Searches for a Create PDF default or administrator enablement switch, including Exchange mailbox-policy references, found no feature-specific switch; remove the corresponding on-or-off open question. | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
- [contradicted, blocker] Risk assessment: Change & support; Governance controls / absence: Whether the Office-wide disablepdfprotection policy affects the new Outlook PDF export is not stated. | Found: This setting disables sensitivity label protection for PDFs across Office applications. It affects both printing to PDF and exporting to PDF, including from applications such as Word and Excel. | Fix: Remove 'Whether it also affects the new Outlook Create PDF is not stated' and 'Whether either governs the new Outlook Create PDF is not stated'. Replace them with: 'Microsoft's updated support article describes disablepdfprotection as an Office-wide setting that disables sensitivity label protection for PDFs and affects both printing and exporting.' Do not extend the Outlook-specific printing workaround to export. | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; Open questions / behaviour: The Office-apps documentation says Outlook does not currently support PDF attachments inheriting encryption from a labeled message. | Found: Outlook doesn't currently support PDF attachments inheriting encryption from a labeled message. | Fix: Keep the attribution but add: 'Separately, the Message encryption FAQ documents server-side encryption of PDF attachments when enabled in Exchange Online; attachment encryption is not Create PDF export.' Cite https://learn.microsoft.com/purview/ome-faq, which says 'When you send an email, the Office 365 service encrypts PDF file attachments'. | Source: https://learn.microsoft.com/purview/sensitivity-labels-office-apps
- [supported, minor] front matter: licensing.model and licensing.notes; Cost and licensing / licensing: The feature is included within the surrounding product's licensing rather than having a published separate entitlement. | Found: To use the Outlook for Windows desktop app (either the classic or new version) with a Microsoft 365 organizational email address, you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps. | Fix: Retain licensing.model as 'included'. Add the cited Outlook licensing-options URL to sources and add to licensing.notes and Cost and licensing: 'For Outlook for Windows desktop with a Microsoft 365 organizational email address, a plan that includes the desktop versions of Microsoft 365 apps is required.' Retain the narrower feature-specific licensing gap. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
- [supported, minor] controls[1].note; Governance controls table / applicability: The correctly documented general Office PDF policy is described as not confirmed to cover Outlook Create PDF. | Found: This setting disables sensitivity label protection for PDFs across Office applications. It affects both printing to PDF and exporting to PDF, including from applications such as Word and Excel. | Fix: Replace the control-note caveat 'Outlook Create PDF coverage is not stated' with the support article's stated reach: 'The Office-wide registry policy disables sensitivity label protection for PDFs across Office applications and affects both printing to PDF and exporting to PDF.' Keep the Group Policy page's named applications and its Disabled instruction. | Source: https://support.microsoft.com/en-us/office/print-to-pdf-is-blocked-if-mandatory-labeling-is-enabled-328c575c-9db9-4879-953b-a5e176f61e78
-->
