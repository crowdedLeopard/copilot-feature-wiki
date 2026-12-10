---
title: "PowerPoint on desktop: reference an email with Work IQ when creating a presentation with Edit with Copilot"
slug: "m365-copilot-reference-an-email-with-work-iq-when-using-edit-with-copilot-in-powerp-555888"
roadmapId: 555888
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Launched for desktop: Copilot in PowerPoint can build a presentation from an email the user names in a prompt, using Work IQ. No feature-specific tenant switch is documented; licence assignment and Purview DLP decide what it can use."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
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
tags: ["m365-copilot","powerpoint","work-iq","outlook","dlp","sensitivity-labels","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 555888"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555888"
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
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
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
related: ["m365-copilot-reference-an-email-with-work-iq-when-using-edit-with-copilot-in-powerp-555886","m365-copilot-reference-an-email-with-work-iq-when-using-edit-with-copilot-in-powerpoint-to","m365-copilot-reference-a-teams-meeting-or-chat-when-creating-a-presentation-with-ag-555884","work-iq","sensitivity-labels"]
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
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > Content contains > Sensitivity labels"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Add a rule with Content contains > Sensitivity labels. The policy is created first with New-DLPCompliancePolicy -EnforcementPlanes @(\"CopilotExperiences\"). Set the action to Prevent Copilot and Cowork from processing content."
  - governs: "Tenant switch for referencing an email in Copilot in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this capability is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-12-05"
roadmapModified: "2026-08-21T22:00:23"
changes:
  - date: "2026-11-30"
    note: "First briefing for the Desktop roadmap item; Microsoft also lists the feature as Mac (555886) and Web (555891), and the release notes cover Windows and Mac."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the controls notes: licence assignment governs Microsoft 365 Copilot (Premium), not all Copilot access, since Basic users have Copilot in PowerPoint; removed an unsupported checklist step on labelling mail."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the no-switch wording to 'no feature-specific tenant switch' and added that Microsoft describes turning Work IQ on or off, which stops grounding in emails; the overview gives no admin path or API for it."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the external-email DLP note: the preview condition applies to Microsoft 365 Copilot and Copilot Chat, including email reasoning experiences; removed the open question on it; extended the DLP path to the Sensitivity labels condition."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the Basic entitlement statement: Microsoft's service description lists Edit with Copilot in PowerPoint as a Premium feature requiring a Microsoft 365 Copilot license; removed the open question on Basic users."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-10"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 65
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "9e370d031d0be820d6c7b8c6fe4afce0"
---

## What's changing

Users of Copilot in PowerPoint on desktop can reference an email when they create a presentation with Edit with Copilot, and Copilot uses that email through Work IQ, which Microsoft describes as an intelligence layer that enables agents to reason over organisational data, content and tools. The roadmap item states: "You can now reference an email with Work IQ when using Edit with Copilot in PowerPoint to create a presentation."

The [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) describe the capability in the August 25, 2026 update, marked for Windows and Mac and listing roadmap ID 555888. The user opens PowerPoint, opens the Copilot pane, enters a prompt that references an email, which can be identified "by its subject, the senders, and time frame or date it was sent", and then reviews the slides where Copilot used the email information. Microsoft Learn has no other page for the capability at the time of writing (November 2026).

This roadmap item covers the Desktop platform. Microsoft lists the same feature under two further roadmap items: 555886 for Mac and 555891 for Web. All three are Launched, General Availability, with a March CY2026 target, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Email becomes source material for slides. A thread a user can read can be turned into a deck that is then shared with a wider audience than the original message. Microsoft's Purview DLP page says all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt, so the feature gives no new access; it makes existing access easier to repackage.

Users choose to use it by referencing an email in a prompt, and Microsoft Learn documents no admin setting specific to it at the time of writing (November 2026). The controls that matter are the ones already in place: who holds a Microsoft Copilot licence, and whether a Microsoft Purview DLP policy keeps emails with particular sensitivity labels out of Copilot's processing. Microsoft also describes turning Work IQ on or off: when off, Copilot responses are not grounded in Microsoft Graph and Work IQ and are not enriched with work-specific context such as emails. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) does not give a tenant admin path or API for that control.

## Risk assessment

**Data exposure**
- A referenced email's content is used to build slides. Copilot works in the security context of the user, so the exposure is onward sharing: content from a private thread can end up in a deck circulated more widely.
- Microsoft Purview DLP can stop Copilot processing files and emails that carry chosen sensitivity labels; Microsoft lists this for Copilot in Word, Excel, and PowerPoint, and for emails sent on or after January 1, 2025. Emails without a label that the policy names are not covered by that rule.

**Security & identity**
- No new identity or permission model is described. The Purview DLP page says all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt.

**Autonomy & actions**
- The release notes describe Copilot producing slides that the user then reviews. No Microsoft page describes the feature acting outside the presentation.

**Change & support**
- Expect questions about which email Copilot used. The release notes tell users to reference an email by its subject, senders and time frame or date, so precise prompts are the practical guidance to give.
- Where a DLP label rule applies, expect users to ask why an email was not used; the DLP page says identified items still appear in the citations of the response while their content is not used.

## Cost and licensing

The [License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options) page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education subscription plans. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) lists grounding responses in organisational data, including emails, through Microsoft Graph and Work IQ under Microsoft 365 Copilot (Premium), the add-on licensed experience. The same page says Microsoft 365 Copilot (Basic) users, who don't have the add-on licence, can use Copilot in Word, Excel, PowerPoint, and OneNote; [Microsoft's service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) lists Edit with Copilot in PowerPoint as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot license.

No meter or charge specific to this feature is published at the time of writing (November 2026). The overview describes the Work IQ API as a distinct usage-based billing offering for custom apps, agents and integrations, separate from Work IQ included with Microsoft 365 Copilot (Premium). Indirect cost is user guidance and any DLP policy work.

## Scope

- **Users:** people using Copilot in PowerPoint on desktop; the release notes mark the capability for Windows and Mac.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Desktop for this item; Mac (555886) and Web (555891) are separate roadmap items.
- **Roles:** the Purview DLP page lists roles that can create or edit a DLP policy for the Copilot location, including Microsoft Entra AI Admin and Purview Compliance Administrator.
- **Content:** emails the user can access; DLP label rules cover emails sent on or after January 1, 2025.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft Copilot licence in the Microsoft 365 admin center, since the overview lists email grounding through Work IQ under Microsoft 365 Copilot (Premium).
- Identify the sensitivity labels whose emails should never feed slides.
- Create a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location with a Content contains > Sensitivity labels rule for those labels.

### At rollout
- Tell PowerPoint users to reference emails by subject, sender and date, as the release notes describe, and to review slides before sharing.
- Explain to the service desk that an email under a DLP label rule can appear in citations while its content is not used.

### After rollout
- Test with a labelled email that a deck built in PowerPoint on desktop cites it without using its content.
- Revisit the label list when new confidential mail categories appear.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">General licence assignment, not a switch for this feature.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which sensitivity-labelled emails and files Copilot may not process</strong><br><small>Tenant</small><br><small class="controls__note">Add a rule with Content contains &gt; Sensitivity labels. The policy is created first with New-DLPCompliancePolicy -EnforcementPlanes @(&quot;CopilotExperiences&quot;). Set the action to Prevent Copilot and Cowork from processing content.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › Content contains › Sensitivity labels <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant switch for referencing an email in Copilot in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this capability is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Neither row is a switch for this capability. Licence assignment governs entitlement to Microsoft 365 Copilot (Premium), not all Copilot access: Microsoft 365 Copilot (Basic) users can use Copilot in Word, Excel, PowerPoint and OneNote without the Copilot add-on licence. The DLP label rule decides which labelled emails and files Copilot may not process across Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel, and PowerPoint. Creating or editing a DLP policy for the Copilot location needs one of the roles the Purview DLP page lists, such as Microsoft Entra AI Admin or Purview Data Security AI Admin. The same page describes a preview DLP condition, Email is received from > External users, that excludes external email from grounding; it applies to Microsoft 365 Copilot and Copilot Chat, including email summarization and reasoning experiences that use email data.

## Open questions

- Will Microsoft add an admin setting to turn email referencing off in PowerPoint without removing Copilot? Watch Message center and the Copilot settings page.
- Does the presentation record which email it was built from, for later review? Watch the release notes.

<!-- rationale
risk: Medium. Email content a user can already read can be turned into slides and shared more widely; Purview DLP can keep labelled emails out of Copilot, but no feature-specific tenant switch is documented.
cost: Medium. Microsoft lists grounding in emails through Work IQ under Microsoft 365 Copilot (Premium), the add-on licensed experience; no charge specific to this feature is published.
impact: Medium. Licensed users who build decks in PowerPoint on desktop notice it, and only when they reference an email in a prompt.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout; controls[1]; Cost and licensing / licensing: The instruction to configure the Copilot sensitivity-label DLP control omits the required E5 tenant licensing qualification. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: Content contains > Sensitivity labels | Fix: Add before the instruction to create the DLP policy: "Your tenant must have an E5 license to configure the Content contains > Sensitivity labels control for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location." Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
