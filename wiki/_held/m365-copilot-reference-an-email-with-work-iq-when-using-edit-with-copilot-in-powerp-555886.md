---
title: "PowerPoint for Mac: reference an email with Work IQ when creating a presentation with Edit with Copilot"
slug: "m365-copilot-reference-an-email-with-work-iq-when-using-edit-with-copilot-in-powerp-555886"
roadmapId: 555886
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Launched for Mac: Copilot in PowerPoint can build a presentation from an email the user names in a prompt, using Work IQ. Microsoft documents no switch for it; mailbox permissions and Purview DLP set what it can use."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. The Microsoft Copilot overview lists grounding in emails through Work IQ under Microsoft 365 Copilot (Premium); no licence rule specific to this feature is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["m365-copilot","powerpoint","work-iq","macos","outlook","dlp","sensitivity-labels","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 555886"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555886"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Considerations to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot-considerations"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which sensitivity-labelled emails and files Copilot may not process (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-reference-an-email-with-work-iq-when-using-edit-with-copilot-in-powerpoint-to","m365-copilot-reference-a-teams-meeting-or-chat-when-creating-a-presentation-with-agent-mod","m365-copilot-create-presentations-with-work-iq-using-agent-mode-in-powerpoint-555872","work-iq","sensitivity-labels"]
controls:
  - governs: "Which users hold a Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "General licence assignment, not a switch for this feature."
  - governs: "Which sensitivity-labelled emails and files Copilot may not process"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Add a rule with Content contains > Sensitivity labels and the action Prevent Copilot and Cowork from processing content. The policy is created first with New-DLPCompliancePolicy -EnforcementPlanes @(\"CopilotExperiences\")."
  - governs: "Tenant switch for referencing an email in Copilot in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this capability is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-10-08T23:04:12"
changes:
  - date: "2026-11-29"
    note: "First briefing for the Mac roadmap item; Microsoft also lists the feature as Desktop (555888) and Web (555891), and the release notes cover Windows and Mac."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected Why it matters: labelled encrypted content without the EXTRACT usage right is also kept from Copilot summaries, not only content under a DLP policy."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 69
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "144cc034447b2b2a80ae6b1c3a6a91bb"
---

## What's changing

Users of Copilot in PowerPoint for Mac can reference an email when they create a presentation with Edit with Copilot, and Copilot uses that email through Work IQ, which Microsoft describes as an intelligence layer that lets agents reason over organisational data, content and tools. The roadmap item states: "You can now reference an email with Work IQ when using Edit with Copilot in PowerPoint to create a presentation."

Microsoft's [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) describe the capability in the August 25, 2026 update, marked for Windows and Mac and listing roadmap ID 555888. The user opens PowerPoint, opens the Copilot pane, enters a prompt that references an email, which can be identified "by its subject, the senders, and time frame or date it was sent", and then reviews the slides where Copilot used the email information. Microsoft Learn has no other page for the capability at the time of writing (November 2026).

This roadmap item covers the Mac platform. Microsoft lists the same feature under two further roadmap items: 555888 for Desktop and 555891 for Web. All three are Launched, General Availability, with a March CY2026 target, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Email becomes source material for slides. A thread a user can read can be turned into a deck that is then shared with a wider audience than the original message. Microsoft's privacy page says Copilot only surfaces organisational data to which individual users have at least view permissions, so the feature gives no new access; it makes existing access easier to repackage.

Users choose to use it by referencing an email in a prompt, and Microsoft Learn documents no admin setting specific to it at the time of writing (November 2026). The controls that matter are the ones already in place: who holds a Microsoft Copilot licence, and whether a Microsoft Purview DLP policy keeps emails with particular sensitivity labels out of Copilot's processing. A label-based DLP policy is not the only restriction: for labelled encrypted content, VIEW without EXTRACT lets a user read the content but prevents Copilot from summarising it ([Considerations to manage Microsoft 365 Copilot for security and compliance](https://learn.microsoft.com/purview/ai-m365-copilot-considerations)).

## Risk assessment

**Data exposure**
- A referenced email's content is used to build slides. Copilot only surfaces data the user has at least view permissions to, so the exposure is onward sharing: content from a private thread can end up in a deck circulated more widely.
- Microsoft Purview DLP can stop Copilot processing files and emails that carry chosen sensitivity labels; Microsoft lists this for Copilot in Word, Excel, and PowerPoint, and for emails sent on or after January 1, 2025. Unlabelled email is not covered by that rule.

**Security & identity**
- No new identity or permission model is described. The Purview DLP page says all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt.

**Autonomy & actions**
- The release notes describe Copilot producing slides that the user then reviews. No Microsoft page describes the feature acting outside the presentation.

**Change & support**
- Expect questions about which email Copilot used. The release notes tell users to reference an email by its subject, senders and time frame or date, so precise prompts are the practical guidance to give.
- Where a DLP label rule applies, expect users to ask why an email was not used; the DLP page says identified items can still appear in citations while their content is not used.

## Cost and licensing

**Licence.** Microsoft's licensing page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans ([License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)).

The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) separates Microsoft 365 Copilot (Basic), for users without the add-on licence who have Copilot capabilities inside apps, from Microsoft 365 Copilot (Premium), the full add-on licensed experience, which adds grounding in organisational data, emails included, through Microsoft Graph and Work IQ. The page says Work IQ is included with Premium. Because this feature reaches an email through Work IQ, plan on it being part of the Premium experience; Microsoft has not published a licence statement for this feature on its own.

**Meter.** The overview separates Work IQ included with Premium from the Work IQ API, a usage-based billing offering for custom apps, agents and integrations. No meter is documented for this feature.

**Indirect cost.** The DLP control in the table needs the right Purview licence: the [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists DLP to restrict Copilot from processing files and emails as included in Microsoft 365 E5/A5 and Office 365 E5/A5, among others, and not included in Microsoft 365 E3 or the Business plans. Admin time goes on checking licence assignment and briefing presentation authors.

## Scope

- **Platform:** Mac, for this roadmap item. Desktop (555888) and Web (555891) are separate roadmap items.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Status:** Launched, General Availability, target March CY2026. The release notes list the capability for Windows and Mac in the August 25, 2026 update.
- **Users:** people using Copilot in PowerPoint for Mac who reference an email they can already open.
- **Roles:** creating or editing a DLP policy for the Copilot location needs one of the roles the Purview page lists, such as Microsoft Entra AI Admin, Purview Data Security AI Admin or Purview Compliance Administrator.

## Governance guidance

### Before rollout
- Check who holds a Microsoft Copilot licence in the Microsoft 365 admin center, since the overview page places grounding in emails through Work IQ in the Premium, add-on licensed experience.
- Decide which sensitivity labels mark email that Copilot should not use, and whether your Purview licences include DLP to restrict Copilot from processing files and emails.
- Decide whether decks built from email need a review step before they are shared outside the team.

### At rollout
- Create a DLP policy in the Microsoft Purview portal with the Microsoft Copilot, Copilot Chat, and Copilot Cowork location and a Content contains > Sensitivity labels rule, running it in simulation mode first.
- Tell PowerPoint for Mac users that they can reference an email in a Copilot prompt by its subject, senders and time frame or date.
- Ask authors to read email-derived slides for content that should stay with the original recipients before sharing the deck.

### After rollout
- Review DLP alerts for the Copilot location to see which labelled emails were excluded.
- Track help-desk questions about the wrong email being used or an email being left out.
- Re-check the Microsoft 365 Copilot release notes and Message center for an admin setting for this capability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">General licence assignment, not a switch for this feature.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which sensitivity-labelled emails and files Copilot may not process</strong><br><small>Tenant</small><br><small class="controls__note">Add a rule with Content contains &gt; Sensitivity labels and the action Prevent Copilot and Cowork from processing content. The policy is created first with New-DLPCompliancePolicy -EnforcementPlanes @(&quot;CopilotExperiences&quot;).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant switch for referencing an email in Copilot in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this capability is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The licence row is a general control: it decides who has Microsoft Copilot, not whether this capability is on. The DLP row is the data boundary: Microsoft lists blocking sensitivity-labelled files and emails for Copilot in Word, Excel, and PowerPoint, and the rule covers emails sent on or after January 1, 2025. The Purview page says the location is only available in the Custom policy template, that selecting it disables all other locations for that policy, and that updates can take up to four hours to reach Copilot. The same location offers an Email is received from > External users rule (preview), which the page says applies to Microsoft 365 Copilot and Copilot Chat; it does not name Copilot in PowerPoint for that rule. Microsoft Learn documents no setting, in the Microsoft 365 admin center or in the Microsoft Graph Copilot admin settings, that turns referencing an email in Copilot in PowerPoint on or off at the time of writing (November 2026).

## Open questions

- Can users with Microsoft 365 Copilot (Basic), who have Copilot in PowerPoint without the add-on licence, reference an email on Mac, or is it limited to Premium? Watch the Microsoft Copilot overview and the release notes.
- Does the external-email DLP rule (preview) also exclude external emails referenced from Copilot in PowerPoint? Watch the Purview DLP for Microsoft 365 Copilot page.
- Does a sensitivity label on a referenced email carry over to the presentation Copilot creates? Watch the Microsoft Purview guidance for Copilot.
- Does the Work IQ on or off choice described on the Microsoft Copilot overview also stop Copilot in PowerPoint referencing an email?

<!-- rationale
risk: Medium. Email content becomes slide material that can be shared beyond the original recipients; Copilot only surfaces data the user can already view, and a Purview DLP policy can keep sensitivity-labelled emails out of Copilot's processing.
cost: Medium. Microsoft Copilot comes with Microsoft 365 E7 or as an add-on, and Microsoft's overview places grounding in emails through Work IQ in the add-on licensed (Premium) experience. No licence statement specific to this feature is published.
impact: Medium. Presentation authors on PowerPoint for Mac notice it when they choose to reference an email in a Copilot prompt; nobody else sees a change.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: external-email DLP coverage / absence: Whether external-email DLP excludes external emails referenced by Copilot in PowerPoint remains undocumented. | Found: It applies to Microsoft 365 Copilot and Copilot Chat, including email summarization and reasoning experiences that use email data. ... Copilot excludes that email from grounding, summarization, and citation. | Fix: Remove the Open questions bullet 'Does the external-email DLP rule (preview) also exclude external emails referenced from Copilot in PowerPoint? Watch the Purview DLP for Microsoft 365 Copilot page.' The updated cited page explicitly covers email reasoning experiences that use email data; this feature is such an experience. Retain the preview qualification. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Purview route reaches the Microsoft Copilot, Copilot Chat, and Copilot Cowork DLP policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Replace the first sentence of controls[1].note and its rendered counterpart with: 'The route ends at the policy location. To exclude labelled items, add a rule with Content contains > Sensitivity labels and the action Prevent Copilot and Cowork from processing content.' Keep the policy-creation sentence. See https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Governance controls / behaviour: The external-email rule section does not explicitly name Copilot in PowerPoint. | Found: It applies to Microsoft 365 Copilot and Copilot Chat, including email summarization and reasoning experiences that use email data. | Fix: Replace 'it does not name Copilot in PowerPoint for that rule' with 'its documented reach includes email summarization and reasoning experiences that use email data' at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. The missing individual app name no longer explains a coverage gap. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs readers to review DLP alerts, but no controls-table row covers the monitoring control. | Found: 'Review DLP alerts for the Copilot location to see which labelled emails were excluded.' The table lists licence assignment, sensitivity-label processing restrictions and a feature-specific tenant-switch gap, not alert monitoring. | Fix: Remove the After rollout bullet 'Review DLP alerts for the Copilot location to see which labelled emails were excluded.' It names a monitoring control with no controls-table row; do not add a row in this correction.
-->
