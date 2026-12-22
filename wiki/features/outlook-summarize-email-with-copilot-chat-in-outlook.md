---
title: "Outlook for iOS and Android: summarise an email and its attachments with Copilot chat"
slug: "outlook-summarize-email-with-copilot-chat-in-outlook"
roadmapId: 503316
topic: "modern-work"
products: ["Outlook"]
summary: "Users of Outlook for iOS and Android with a Microsoft 365 Copilot licence and Copilot Chat pinned can summarise email and attachments in Copilot chat. Rollout to desktop, Mac and web is cancelled. No admin action is required."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with the Microsoft 365 Copilot licence, per the roadmap item. Microsoft's licence options page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["outlook","copilot-chat","m365-copilot","mobile","ios","android","dlp","sensitivity-labels","auditing"]
sources:
  - title: "Pin Microsoft Copilot Chat in the Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    kind: "learn"
  - title: "Update copilotPolicySetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 503316"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503316"
    kind: "roadmap"
  - title: "Which users hold a Microsoft 365 Copilot licence, and so are entitled to the feature (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, and so are entitled to the feature (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-summarize-email-with-copilot-chat-in-outlook","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","outlook-copilot-chat-sheet-ux-update-for-mobile","sensitivity-labels","auditing"]
controls:
  - governs: "Whether Copilot Chat is pinned in Microsoft 365 apps, Outlook included, for the whole tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Pin Microsoft Copilot Chat"
      docs: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/admin/policySettings/microsoft.copilot.copilotchatpinning"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update"
    note: "AI administrator role. The request body sets value; tenant-level policies only. Preview (/beta). Changes take up to 48 hours."
  - governs: "Whether Copilot Chat is pinned for specific groups of users"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Office policies > Go to Microsoft 365 Cloud Policy > Create > Pin Microsoft Copilot Chat"
      docs: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    api: null
    note: "The policy's scope (groups) is set in the basics and scope step of the wizard. Microsoft says this option isn't recommended for most customers."
  - governs: "Which users hold a Microsoft 365 Copilot licence, and so are entitled to the feature"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-04-22T23:30:25"
changes:
  - date: "2026-12-06"
    note: "New briefing: mobile-only email and attachment summaries in Copilot chat, with the cancelled desktop rollout and the pinning controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-22"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 46
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e0011f8d7ccbaf550f8ad6985977049d"
---

## What's changing

Users of Outlook for iOS and Android can ask Copilot chat in Outlook to summarise an email and its attachments. The roadmap item states that this is available to Android and iOS users with a Microsoft 365 Copilot licence who have pinning enabled, meaning Copilot Chat is pinned in the app's navigation. Microsoft Learn has no page for this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

Microsoft's [pinning page](https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar) states that Copilot Chat is pinned by default to the navigation bar of the Microsoft 365 apps, for most users eligible for Copilot Chat across web, mobile and desktop, and that **Pin Copilot Chat in Microsoft 365 apps** is the default option. Read with the roadmap wording, this means licensed mobile users get the feature without an administrator acting, unless pinning has been turned off for them.

The roadmap item is Launched, with a target of October CY2025, in General Availability and Targeted Release, for Worldwide (Standard Multi-Tenant). An update dated April 21, 2026 says Microsoft has cancelled rollout to Desktop, Mac, Web and both classic and new Outlook for Windows "at this time". The record now lists Android and iOS as the only platforms.

## Why it matters

For most tenants this is already in users' hands: the item launched against an October CY2025 target, and pinning is on by default. The main effect is on support. Users who read the original announcement may look for email summaries in Copilot chat on Outlook for Windows, Mac or the web, and Microsoft has cancelled that rollout. Plan to tell them it is a mobile feature.

On data, the feature summarises mail and attachments a licensed user can already open, so the controls that govern Microsoft 365 Copilot over email (sensitivity labels with a Purview DLP policy, and licence assignment) are the ones that apply here. Pinning decides whether Copilot Chat is in the app's navigation, but it is not a block: Microsoft's page says users can still add Copilot themselves when it is not pinned.

## Risk assessment

**Data exposure**
- Summaries draw on the email and attachments the user is reading. Microsoft states that all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt, so the feature reaches no mail the user cannot open.
- A Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with the **Content contains** > **Sensitivity labels** condition stops Copilot processing labelled items; its coverage includes emails sent on or after January 1, 2025 ([DLP for Copilot](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about)).
- A preview DLP condition, **Email is received from** > **External users**, applies to Microsoft 365 Copilot and Copilot Chat, including email summarisation, and excludes external email from grounding and summarisation.

**Security & identity**
- Microsoft's pinning page says only users who authenticate with a Microsoft Entra account can have Copilot Chat pinned to their navigation bar. No other identity change is described.

**Autonomy & actions**
- No change described: the roadmap describes a summary, not an action on the mailbox.

**Change & support**
- Rollout to desktop, Mac, web, classic and new Outlook for Windows is cancelled, so expect questions from users on those clients.
- The pinning page says Copilot Chat cannot be unpinned from the navigation for all tenants worldwide as of January 28, 2026, and elsewhere gives January 20, 2026, while still describing a **Do not pin** option. How the two interact on Outlook mobile is unclear (see Open questions).

## Cost and licensing

- **Licence:** the roadmap item makes the feature available to users with a Microsoft 365 Copilot licence. Microsoft's [licence options page](https://learn.microsoft.com/copilot/plan/copilot-license-options) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans.
- **Meter:** the roadmap item names no meter for this feature.
- **Indirect cost:** the Purview DLP control that stops Copilot processing labelled files and emails is listed as included in Microsoft 365 E5/A5 and Office 365 E5/A5, and not included in Microsoft 365 E3 or Office 365 E3, in the [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description).
- **Admin time:** user communication about the cancelled desktop, Mac and web rollout.

## Scope

- **Users:** Outlook for iOS and Android users with a Microsoft 365 Copilot licence who have Copilot Chat pinned (roadmap item).
- **Platforms:** Android and iOS. Rollout to Desktop, Mac, Web and classic and new Outlook for Windows is cancelled (update of April 21, 2026).
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability and Targeted Release; status Launched.
- **Roles:** the AI administrator role configures the Copilot Chat pinning setting in the Microsoft 365 admin center.
- **Prerequisite:** pinning only applies to users who authenticate with a Microsoft Entra account.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Billing > Licenses), since the roadmap ties the feature to that licence.
- Check the **Pin Microsoft Copilot Chat** setting (Microsoft 365 admin center > Copilot > Settings) and any Cloud Policy pinning policy for groups, which decide whether licensed mobile users see Copilot Chat in Outlook.

### At rollout
- Tell Outlook for iOS and Android users that they can summarise email and attachments in Copilot chat.
- Tell users of Outlook for Windows, Mac and the web that Microsoft has cancelled rollout of this feature to their clients.
- Allow up to 48 hours for any change to the pinning setting to take effect.

### After rollout
- Watch roadmap item 503316 and Message center for any restart of the cancelled desktop, Mac and web rollout.
- Recheck the pinning page for a correction to its statements that Copilot Chat cannot be unpinned as of January 2026.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Chat is pinned in Microsoft 365 apps, Outlook included, for the whole tenant</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. The request body sets value; tenant-level policies only. Preview (/beta). Changes take up to 48 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Pin Microsoft Copilot Chat <a href="https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/admin/policySettings/microsoft.copilot.copilotchatpinning</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/copilotpolicysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot Chat is pinned for specific groups of users</strong><br><small>Group</small><br><small class="controls__note">The policy's scope (groups) is set in the basics and scope step of the wizard. Microsoft says this option isn't recommended for most customers.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Office policies › Go to Microsoft 365 Cloud Policy › Create › Pin Microsoft Copilot Chat <a href="https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, and so are entitled to the feature</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The AI administrator role is needed for the pinning setting in the Microsoft 365 admin center. The Graph call is a `/beta` preview API, needs the delegated permission CopilotPolicySettings.ReadWrite and supports tenant-level policies only, so set group-level pinning in Cloud Policy.

Pinning is not a block. With **Do not pin Copilot Chat in Microsoft 365 apps**, Microsoft says users can still add Copilot from their app store, and a user who unpins Copilot Chat keeps that choice. Licence assignment is the control that decides who is entitled to the feature.

To keep labelled or external email out of summaries, use a Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location ([DLP for Copilot](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about)). Copilot interactions are recorded in the audit log with the operation CopilotInteraction ([audit log activities](https://learn.microsoft.com/purview/audit-log-activities)).

## Open questions

- Does **Do not pin Copilot Chat in Microsoft 365 apps** still remove Copilot Chat from Outlook for iOS and Android, given the pinning page's statement that Copilot Chat cannot be unpinned for all tenants as of January 2026 (dated both January 20 and January 28)? Watch the pinning page.
- If a licensed user adds Copilot themselves after **Do not pin**, do they get email summarisation in Outlook mobile?
- Is there a setting, other than pinning and licence assignment, that removes the summarise option from Outlook for iOS and Android?
- Will Microsoft restart rollout to desktop, Mac, web and classic and new Outlook for Windows, and will it announce this in Message center?

<!-- rationale
risk: Low. The summary is produced in Copilot chat for users who already hold a Microsoft 365 Copilot licence, and Copilot prompts run in the security context of the user who asks.
cost: None. The roadmap item makes the feature available to users who already hold a Microsoft 365 Copilot licence and names no other licence or meter.
impact: Medium. Licensed Copilot users on Outlook for iOS and Android notice it; desktop, Mac and web users who expected it will not get it, because Microsoft cancelled that rollout.
-->

<!-- verifier-findings (2026-12-22, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance: Before rollout; Governance controls / admin-path: Tenant pinning is at Microsoft 365 admin center > Copilot > Settings > Pin Microsoft Copilot Chat. | Found: Sign in to the Microsoft 365 admin center. Go to Copilot > Settings. Select Pin Microsoft Copilot Chat. | Fix: Keep the cited route and add: 'Microsoft also documents Copilot > Settings > User access > Pin Copilot Chat at https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-user-access.' Cite that page as an alternative documented route. | Source: https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar
- [supported, minor] controls[1].ui; Governance guidance: Before rollout; Governance controls table / admin-path: Group pinning is at Microsoft 365 Apps admin center > Office policies > Go to Microsoft 365 Cloud Policy > Create > Pin Microsoft Copilot Chat. | Found: In the Office policies card, select Go to Microsoft 365 Cloud Policy. Select Create. Customize the basics and scope of the policy. In policies, search for and select "Pin Microsoft Copilot Chat." | Fix: Set controls[1].ui.path to 'Office policies > Go to Microsoft 365 Cloud Policy > Create > policies > Pin Microsoft Copilot Chat'. Add to its note: 'The Cloud Policy overview documents the alternative route Customization > Policy Management > Create > Configure Settings: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy.' | Source: https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Copilot Chat in Outlook can ground responses in content the user has open. | Found: Use Copilot Chat in select Microsoft 365 apps like Teams and Outlook with content you have open. In this context, Copilot Chat is aware of your open content and can use it | Fix: Cite https://learn.microsoft.com/copilot/plan/copilot-overview for open-content grounding. Keep the specific mobile email-and-attachment summarisation capability and its licence prerequisite attributed to the roadmap; the overview describes broader Copilot experiences. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] Governance controls / applicability: Copilot user interactions are recorded in the audit log with operation CopilotInteraction. | Found: For user interactions with Copilot or Cowork, this property contains CopilotInteraction. | Fix: Add https://learn.microsoft.com/purview/audit-copilot to sources and cite it beside the statement that Copilot interactions use the CopilotInteraction audit operation. | Source: https://learn.microsoft.com/purview/audit-copilot#user-activities-with-copilot,-cowork,-and-ai-applications
-->
