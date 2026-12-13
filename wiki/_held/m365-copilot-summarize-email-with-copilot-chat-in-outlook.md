---
title: "Outlook: one-click email summaries with Copilot Chat for users without a Microsoft 365 Copilot licence"
slug: "m365-copilot-summarize-email-with-copilot-chat-in-outlook"
roadmapId: 498320
topic: "m365-copilot"
products: ["Outlook","Microsoft Copilot (Microsoft 365)"]
summary: "Users without a Microsoft 365 Copilot licence can summarise an email in one click through Copilot Chat in Outlook. Launched; it relies on Copilot Chat pinning, which is on by default. Decide whether unlicensed users keep it and set DLP for labelled mail."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "August CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview describes Copilot Chat (Basic) as included with eligible Microsoft 365 licences and lists Copilot Chat in Outlook among its entry points. The roadmap item aims the feature at users without a Microsoft 365 Copilot licence."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["copilot-chat","outlook","new-outlook","unlicensed-users","app-management","cloud-policy","dlp","sensitivity-labels","enterprise-data-protection"]
sources:
  - title: "Microsoft 365 Roadmap 498320"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498320"
    kind: "roadmap"
  - title: "Pin Microsoft Copilot Chat in the Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
  - title: "Microsoft Copilot usage report"
    url: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-01,-2026"
    kind: "learn"
  - title: "Whether Copilot Chat is pinned in Outlook and other Microsoft 365 apps, tenant-wide (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    kind: "learn"
  - title: "Which sensitivity-labelled emails Copilot Chat may process (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
videos: []
related: ["m365-copilot-access-copilot-chat-in-your-m365-apps","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","outlook-user-initiated-copilot-insights-in-classic-outlook","sensitivity-labels","cloud-policy"]
controls:
  - governs: "Whether Copilot Chat is pinned in Outlook and other Microsoft 365 apps, tenant-wide"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Pin Microsoft Copilot Chat"
      docs: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    note: "AI administrator role. API in preview: mode applyOnce with resource microsoft.copilot.copilotchatpinning; tenant-level policies only. Changes take up to 48 hours. properties.value \"0\" disables pinning, \"1\" enables it."
  - governs: "Whether Copilot Chat is pinned for specific groups of users"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Office policies > Go to Microsoft 365 Cloud Policy > Create > policies > Pin Microsoft Copilot Chat"
      docs: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    api: null
    note: "The policy's scope is set in the wizard's basics and scope step. Microsoft does not recommend it for most customers."
  - governs: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admin. Blocks licensed users too. This page says Teams is unaffected; Manage Copilot Chat says the block includes Teams."
  - governs: "Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admin. Does not undo admin deployments; remove unlicensed users from any Copilot app deployment as well."
  - governs: "Which sensitivity-labelled emails Copilot Chat may process"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Rule condition Content contains > Sensitivity labels, action Prevent Copilot and Cowork from processing content. Covers emails sent on or after January 1, 2025. Example 4 creates the policy with -Locations first."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-11-29"
    note: "New briefing: one-click email summaries for unlicensed Copilot Chat users in Outlook, with pinning, Integrated Apps and Copilot DLP controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 82 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: user permissions and encrypting labels already limit summaries; removed the claim that no Copilot DLP policy exists until an admin creates one; a meter is not published rather than absent; noted the Teams disagreement on Integrated Apps blocking."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 88 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 87
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "7301f70a9a97889c55dfe7f7fa8543b9"
---

## What's changing

Outlook users who do not hold a Microsoft 365 Copilot licence can summarise an email in a single click, using Copilot Chat. The roadmap item states that users must have access to Copilot Chat and pinning enabled, and that the change is coming to both classic Outlook for Windows and new Outlook for Windows. Microsoft Learn has no page for this one-click summary itself, so what follows about its behaviour is the roadmap's description; the controls come from Learn's pages on Copilot Chat in general.

Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) lists Copilot Chat in Outlook and Teams as an entry point to Copilot Chat (Basic), and says that in Teams and Outlook Copilot Chat "is aware of your open content and can use it". The [pinning page](https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar) states that Copilot Chat is pinned by default to the navigation bar of the Microsoft 365 apps, and that **Pin Copilot Chat in Microsoft 365 apps (recommended)** is the default option. In a tenant left at its defaults, eligible users therefore meet the condition the roadmap names, and the feature reaches them without an administrator acting.

The roadmap record shows the item as Launched, with a target of August CY2025, in General Availability and Targeted Release. It lists Android, Desktop, iOS, Mac and Web as platforms, although the description names only the Windows clients, and lists the Worldwide (Standard Multi-Tenant) cloud only.

## Why it matters

This puts AI summarising of mail in front of the users an organisation chose not to license for Microsoft 365 Copilot, usually most of the workforce. Each summary sends the open email, where the user's permissions and the email's protection settings allow Copilot to process it, to Copilot Chat, including mail from outside the organisation, which Microsoft's DLP page names as a route for prompt injection. Expect users who had never opened Copilot Chat to start using it, and questions to the helpdesk about where the button came from and how accurate it is.

If nobody acts, the feature stays available wherever Copilot Chat is pinned, which is the default. A sensitivity label that applies encryption can prevent summarisation when the user lacks VIEW or EXTRACT usage rights ([Data protection and auditing for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing)). A DLP policy for the Copilot location can keep labelled email out of the summary. Organisations that meant Copilot to be for licensed users only need to set pinning and the Copilot app's availability to match that decision.

## Risk assessment

**Data exposure**
- The summary works on the email the user has open. Learn states that Copilot Chat (Basic) users "can't use organizational data via Microsoft Graph" in Copilot Chat. Opening Copilot Chat in Outlook to the wider mailbox is a separate change (see [Copilot Chat in Outlook reasoning over inbox and calendar](/features/m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910/)).
- A DLP policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with a **Sensitivity labels** condition stops Copilot Chat processing labelled emails. It covers emails sent on or after January 1, 2025.
- Learn states that Copilot Chat routes LLM calls to the closest data centres in the region but can call other regions at high utilisation, and that EU traffic stays within the EU Data Boundary.

**Security & identity**
- Enterprise data protection applies when users sign in with Microsoft Entra accounts, and only Entra-authenticated users can have Copilot Chat pinned.
- External email can carry instructions aimed at the model. A DLP condition, **Email is received from** > **External users**, excludes external mail from Copilot Chat summarisation; it is in preview.

**Autonomy & actions**
- The roadmap describes a summary the user asks for with one click. It does not describe the feature sending, moving or changing mail.

**Change & support**
- Pinning changes take up to 48 hours to take effect. With **Do not pin** set, users can still add Copilot from the app store and reach Copilot Chat at m365.cloud.microsoft/chat, so pinning on its own is not a block.

## Cost and licensing

**Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot Chat (Basic) as "the standalone baseline experience included with eligible Microsoft 365 licenses" and lists Copilot Chat in Outlook and Teams among its entry points. The roadmap item aims this feature at users without a Microsoft 365 Copilot licence, so no Copilot add-on is involved.

**Meter.** Neither the roadmap item nor the overview attaches a meter or charge to email summaries. On the overview page, pay-as-you-go applies to access to custom or other agents.

**Limits.** The overview says some Copilot Chat features are subject to fair use limits. Whether email summaries are one of them is not yet published.

**Indirect costs.** Admin time for the pinning, app-availability and DLP decisions, and user communication. The DLP page refers to the Microsoft 365 enterprise plans and service descriptions for Purview DLP licensing.

## Scope

- **Users:** the roadmap item names users without a Microsoft 365 Copilot licence who have access to Copilot Chat and pinning enabled. Only users who authenticate with a Microsoft Entra account can have Copilot Chat pinned.
- **Clients:** classic and new Outlook for Windows, per the description. The record's platforms are Android, Desktop, iOS, Mac and Web.
- **Cloud:** Worldwide (Standard Multi-Tenant) is the only cloud the record lists.
- **Roles:** AI administrator for the Copilot Chat pinning setting. The integrated apps page says its controls are available to Global Admins. Creating a DLP policy for the Copilot location needs one of the roles the DLP page lists, including Microsoft Entra AI Admin, Purview Data Security AI Admin and Purview Compliance Administrator.
- **Release:** General Availability and Targeted Release; status Launched.

## Governance guidance

### Before rollout
- Decide whether users without a Microsoft 365 Copilot licence should summarise email with Copilot Chat, and record the decision against the **Pin Microsoft Copilot Chat** setting in the Microsoft 365 admin center.
- Check the Microsoft 365 Apps admin center for any group-level **Pin Microsoft Copilot Chat** Cloud Policy before scripting the tenant setting, because Tenant Configuration Management fails for a setting configured in a group-level policy.
- Create a DLP policy in the Microsoft Purview portal for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location that excludes emails carrying your most sensitive labels.

### At rollout
- Set the Copilot app's availability to **Specific users/group in the organization can install** with a group of licensed users, if Copilot Chat is meant for licensed users only, as Microsoft's Copilot Chat management page describes.
- Block the Copilot app in Integrated Apps only if Copilot Chat should be off for everyone, since the block also removes it from users with a Microsoft 365 Copilot licence.
- Tell users that summaries are generated from the open email, that labelled mail may be excluded by policy, and that they should check summaries against the message.

### After rollout
- Test with an unlicensed account in classic and new Outlook for Windows, allowing 48 hours after a pinning change, that the summary entry point matches your decision.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Chat is pinned in Outlook and other Microsoft 365 apps, tenant-wide</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. API in preview: mode applyOnce with resource microsoft.copilot.copilotchatpinning; tenant-level policies only. Changes take up to 48 hours. properties.value &quot;0&quot; disables pinning, &quot;1&quot; enables it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Pin Microsoft Copilot Chat <a href="https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&amp;preserve-view=true" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot Chat is pinned for specific groups of users</strong><br><small>Group</small><br><small class="controls__note">The policy's scope is set in the wizard's basics and scope step. Microsoft does not recommend it for most customers.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Office policies › Go to Microsoft 365 Cloud Policy › Create › policies › Pin Microsoft Copilot Chat <a href="https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admin. Blocks licensed users too. This page says Teams is unaffected; Manage Copilot Chat says the block includes Teams.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Global Admin. Does not undo admin deployments; remove unlicensed users from any Copilot app deployment as well.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sensitivity-labelled emails Copilot Chat may process</strong><br><small class="controls__note">Rule condition Content contains &gt; Sensitivity labels, action Prevent Copilot and Cowork from processing content. Covers emails sent on or after January 1, 2025. Example 4 creates the policy with -Locations first.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**How the controls interact.** Pinning decides whether Copilot Chat appears in Outlook's navigation. It does not stop use: with **Do not pin Copilot Chat in Microsoft 365 apps** set, users can still add Copilot from the app store and reach m365.cloud.microsoft/chat. Microsoft's [Copilot Chat management page](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) gives the Integrated Apps availability setting as the way to keep the Copilot app from unlicensed users. Blocking the app in Integrated Apps blocks it tenant-wide across the Microsoft Copilot app, Outlook and the web, including for licensed users. The Integrated Apps page says neither Integrated Apps control affects Teams, which follows the Teams admin center. Microsoft documentation disagrees here: [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat#block-users-from-using-copilot-chat) also says the Integrated Apps block includes Teams.

**Pinning dates.** The pinning page says the setting no longer applies to the Microsoft Copilot app and that Copilot Chat cannot be unpinned from the navigation for all tenants worldwide, giving January 28, 2026 in one section and January 20, 2026 in another. The same page still says **Do not pin** leaves Copilot Chat unavailable by default in Teams and Outlook.

**Further settings for unlicensed users.** Microsoft's [Tenant Configuration Management Copilot resources page](https://learn.microsoft.com/graph/utcm-copilot-resources) lists two Cloud Policy (OCPS) settings that apply only to users without a Microsoft 365 Copilot licence: `copilotchatsidepane`, which shows or hides Copilot Chat entry points in Microsoft 365 apps, and `blockaccesstoopenfiles`, which stops Copilot using the open file; in Outlook, blocking access also blocks all entry points to Copilot Chat. That page does not give their names in the Microsoft 365 Apps admin center.

**DLP.** The Copilot location is available only in the **Custom** policy template. Policy updates can take up to four hours to reach Copilot Chat.

## Open questions

- Does **Do not pin Copilot Chat in Microsoft 365 apps** still remove the one-click summary from Outlook for unlicensed users, given the pinning page's January 2026 note that Copilot Chat cannot be unpinned? Watch the pinning page.
- Are one-click email summaries subject to the Copilot Chat fair use limits, and at what level? Watch the Copilot overview.
- What are the Microsoft 365 Apps admin center names of the `copilotchatsidepane` and `blockaccesstoopenfiles` settings, so they can be set per group?
- Does the Microsoft Copilot usage report's **Summarize an Outlook email thread** row count summaries by users without a Microsoft 365 Copilot licence?
- When does the DLP **Email is received from** > **External users** condition leave preview? Watch the Purview DLP page and Message center.

<!-- rationale
risk: Medium. Unlicensed users can send open email that their permissions and protection settings allow Copilot to process, including external mail, to Copilot Chat for summarising; DLP for the Copilot location can exclude labelled email.
cost: Low. Copilot Chat (Basic) is included with eligible Microsoft 365 licences, and neither the roadmap record nor the Copilot overview publishes a meter for these email summaries; the cost is admin time on pinning, app availability and DLP decisions.
impact: High. It reaches every Outlook user who has Copilot Chat pinned without a Microsoft 365 Copilot licence, and pinning is the default setting.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure; Cost and licensing: Indirect costs; controls[4] / applicability: Administrators can configure sensitivity-label DLP for Copilot Chat email summaries without a stated E5 tenant-licensing prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: ... Content contains > Sensitivity labels | Fix: Qualify the sensitivity-label DLP recommendation and controls[4].note with: 'Your tenant must have an E5 licence to configure Content contains > Sensitivity labels for this Copilot policy location.' In Cost and licensing, replace the generic DLP licensing referral with that sentence and the cited Purview URL. Do not change the included licensing model for email summaries themselves. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance: Before rollout; rendered controls table / admin-path: Tenant pinning is configured at Microsoft 365 admin center > Copilot > Settings > Pin Microsoft Copilot Chat. | Found: Sign in to the Microsoft 365 admin center. ... Go to Copilot > Settings. ... Select Pin Microsoft Copilot Chat. | Fix: Keep the cited route and add: 'Configure Microsoft Copilot settings also lists Copilot > Settings > User access > Pin Copilot Chat; location can vary by tenant and rollout.' Cite https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-user-access. | Source: https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar
- [supported, minor] controls[4].ui; rendered controls table / admin-path: The DLP policy location is reached through Purview > Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Keep the supported path, but explicitly identify its early endpoint in controls[4].note: 'The UI path ends at policy location selection. Add a rule with Content contains > Sensitivity labels and the action Prevent Copilot and Cowork from processing content.' Retain the email-date and PowerShell qualifications. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
