---
title: "Microsoft Edge: Ask Copilot from the address bar"
slug: "microsoft-edge-ask-copilot-from-the-address-bar"
roadmapId: 493287
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Edge"]
summary: "Edge users can send a query typed in the address bar to Copilot for a synthesised answer instead of a search. Edge 149 added a policy for Copilot address bar suggestions; decide whether to set it and check web search policy."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: "May CY2025"
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Copilot Chat (Basic) is included with eligible Microsoft 365 licences and answers from web data. Work-content answers require the premium Copilot experience. Microsoft lists Microsoft Copilot as available with Microsoft 365 E7 or as an add-on, and also permits purchase without a qualifying Microsoft 365 subscription. No licence specific to this option is published."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["microsoft-edge","edge-for-business","copilot-chat","m365-copilot","web-search","settings-catalog","cloud-policy","enterprise-data-protection"]
sources:
  - title: "Microsoft 365 Roadmap 493287"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=493287"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "CopilotAddressBarSuggestionsEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Configure Microsoft Edge policy settings in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-edge"
    kind: "learn"
  - title: "Microsoft365CopilotChatIconEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft Copilot Chat usage report"
    url: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage"
    kind: "learn"
  - title: "Whether Copilot may use web search for users or groups (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-149-unifying-copilot-chat-policy-controls","web-search","microsoft-edge-v-144-contextual-nudges-on-address-bar-offering-help-summarizing-webpages","enterprise-data-protection","cloud-policy"]
controls:
  - governs: "Whether Copilot chat suggestions appear in the Edge address bar"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > Settings catalog > Basics > Configuration settings > Add settings > Microsoft Edge"
      docs: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-edge"
    api:
      kind: "other"
      call: "Registry value CopilotAddressBarSuggestionsEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled"
    note: "Search the picker for the policy (GP name: Enable Copilot address bar suggestions). Edge 149+ on Windows and macOS. Not for Microsoft account profiles. Intune: Policy and Profile Manager role."
  - governs: "Whether Copilot may use web search for users or groups"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "UI targets users or groups. Graph preview: mode applyOnce, baseline resourceType microsoft.copilot.allowwebsearch (value 0, 1 or 2); tenant-level only. Signed-in user: AI Administrator."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-13T23:15:55"
changes:
  - date: "2026-12-05"
    note: "New briefing: Ask Copilot from the Edge address bar, with the Edge 149 address bar suggestions policy and the web search policy."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: the web search row now links the page documenting the policy and gives its Graph beta (preview) automation; Intune path completed; licensing reworded with Microsoft's licence routes; usage-report step removed and its open question qualified."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-22"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 71
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dea9945113167c07d5318822f0d9714f"
---

## What's changing

When a user types a search query in the Microsoft Edge address bar, Edge offers to send it to Copilot for a synthesised answer instead of running a standard search. Microsoft's Microsoft 365 Copilot release notes describe it this way: the user types a question or topic and selects **Ask Copilot**, and Copilot answers from web content and, for eligible users, work content. The roadmap item says work content is for premium users.

The Edge policy Microsoft documents for this area is **CopilotAddressBarSuggestionsEnabled** ("Enable Copilot address bar suggestions"), supported from Edge 149 on Windows and macOS. Its page says that if the policy is enabled or not configured, Copilot chat suggestions appear in the address bar, and if it is disabled they don't. The Edge 149 release notes say Copilot address bar suggestions were previously tied to extension policy settings. The policy page speaks of "Copilot chat suggestions" and does not name the **Ask Copilot** option itself.

The roadmap item is Launched, with a preview date of May CY2025 and a target of January CY2026, for Worldwide (Standard Multi-Tenant) on Web.

## Why it matters

This puts Copilot one selection away from the box users type into most, so expect queries that used to go to a search engine to reach Copilot. If nobody acts, the address bar shows Copilot chat suggestions: that is the policy's behaviour when it is not configured. What an answer can draw on follows the user's Copilot licence. Microsoft's Copilot overview says Copilot Chat (Basic) responses are grounded in data from the public web and can't use organisational data via Microsoft Graph, while Microsoft 365 Copilot (Premium) uses both web and organisational data and pulls information automatically.

The decision is whether the address bar should be a route into Copilot for your users, and whether they are signed in with a work account when they use it. Enterprise Data Protection covers Copilot Chat when users sign in with Microsoft Entra accounts, and Microsoft's overview also lists Copilot Chat in Edge as an entry point for personal accounts.

## Risk assessment

**Data exposure**
- Whatever a user types before selecting Ask Copilot becomes a Copilot prompt. With a Microsoft Entra account, Copilot Chat is covered by Enterprise Data Protection (EDP), per Microsoft's Copilot overview.
- For Microsoft 365 Copilot (Premium) users, answers can draw on organisational data through Microsoft Graph and Work IQ as well as the web.
- When web search is allowed, Copilot can retrieve information from the Bing search service. The **Allow web search in Copilot** policy decides this for Microsoft Copilot and Microsoft Copilot Chat (row 2).

**Security & identity**
- The address bar policy does not apply to Edge profiles signed in with a Microsoft account, and the Copilot overview lists Copilot Chat in Edge among entry points for personal accounts. Users in personal profiles sit outside this policy, and Microsoft describes EDP for Microsoft Entra sign-in.

**Autonomy & actions**
- No change described: Microsoft describes the feature as answering a typed query and describes no action taken on the user's behalf.

**Change & support**
- Before Edge 149, Copilot address bar suggestions followed extension policy settings. A tenant that hid Copilot by blocking its extension needs CopilotAddressBarSuggestionsEnabled on Edge 149 and later.
- Users who expect a search results page will sometimes get a Copilot answer instead; expect helpdesk questions.

## Cost and licensing

- **Licence**: Microsoft publishes no licence specific to this option at the time of writing (December 2026). The answer comes from Copilot, so the tiers in Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) apply: Copilot Chat (Basic) is included with eligible Microsoft 365 licenses and answers from the public web; work-content answers require the premium Copilot experience, Microsoft 365 Copilot (Premium). Microsoft lists Microsoft Copilot as available with Microsoft 365 E7 or as an add-on, and also permits purchase without a qualifying Microsoft 365 subscription ([What you need to use Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)). Some features are subject to fair use limits.
- **Meter**: the overview names usage-based billing for Copilot Cowork, Copilot Code and Autopilot; it documents no meter for asking Copilot from the address bar.
- **Indirect costs**: admin time to deploy the Edge policy and the web search policy, and user communication.

## Scope

- **Users**: Edge users. Work-content answers apply to Microsoft 365 Copilot (Premium) users; others get web-grounded answers.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms**: the roadmap lists Web. The address bar policy supports Edge 149 or later on Windows and macOS and is not supported on Android or iOS.
- **Roles**: Intune settings catalog policies need at least the Policy and Profile Manager role; Cloud Policy recommends the Office Apps Administrator role.
- **Prerequisites**: Microsoft has not published the Edge version that first shipped the option.

## Governance guidance

### Before rollout
- Decide whether the address bar should offer Copilot, and where it should not, set CopilotAddressBarSuggestionsEnabled to Disabled in an Intune settings catalog profile (row 1).
- Confirm managed devices run Edge 149 or later before relying on that policy, since earlier versions tied address bar suggestions to extension policy settings.
- Decide whether Copilot may use web search for these users and set **Allow web search in Copilot** in Cloud Policy (row 2).

### At rollout
- Test on a pilot device that disabling CopilotAddressBarSuggestionsEnabled removes the Ask Copilot option, not only other Copilot suggestions.
- Tell users that Ask Copilot sends their typed text to Copilot, and instruct them to sign in to Edge with their Microsoft Entra work account.

### After rollout
- Watch the Edge release notes and the policy page for changes to CopilotAddressBarSuggestionsEnabled.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot chat suggestions appear in the Edge address bar</strong><br><small>User</small><br><small class="controls__note">Search the picker for the policy (GP name: Enable Copilot address bar suggestions). Edge 149+ on Windows and macOS. Not for Microsoft account profiles. Intune: Policy and Profile Manager role.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › Settings catalog › Basics › Configuration settings › Add settings › Microsoft Edge <a href="https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value CopilotAddressBarSuggestionsEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot may use web search for users or groups</strong><br><small>Tenant</small><br><small class="controls__note">UI targets users or groups. Graph preview: mode applyOnce, baseline resourceType microsoft.copilot.allowwebsearch (value 0, 1 or 2); tenant-level only. Signed-in user: AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

CopilotAddressBarSuggestionsEnabled can be mandatory but not recommended, supports dynamic policy refresh, applies per profile and does not apply to a profile signed in with a Microsoft account. Its Group Policy path is Administrative Templates/Microsoft Edge in MSEdge.admx. Its page describes Copilot chat suggestions in the address bar and does not name the Ask Copilot option, so test it before relying on it.

The toolbar policy Microsoft365CopilotChatIconEnabled is not a control for the address bar: its page says it only applies when users are accessing Copilot in the sidepane.

Allow web search in Copilot decides what Copilot may draw from the web, not whether the address bar offers Copilot. If it is not configured, web search is available in Microsoft Copilot and Microsoft Copilot Chat unless **Allow the use of additional optional connected experiences in Office** is set to Disabled. Microsoft describes the policy as available only in Cloud Policy service, which recommends the Office Apps Administrator role.

The Graph automation for that policy is Tenant Configuration Management (TCM) in Microsoft Graph beta, in preview, and Microsoft does not support beta APIs in production applications. TCM supports these Copilot settings only in tenant-level policies in the Microsoft 365 Apps admin center and fails for a setting that is configured in any group-level policy. The TCM service principal needs the delegated CopilotPolicySettings.ReadWrite permission, and the calling app needs delegated ConfigurationMonitoring.ReadWrite.All.

## Open questions

- Does disabling CopilotAddressBarSuggestionsEnabled remove the Ask Copilot option, or only other Copilot suggestions? Watch the policy's Learn page.
- Which Copilot experience does Ask Copilot open in an Edge profile signed in with a personal Microsoft account, where the address bar policy does not apply?
- Which Edge version first shipped the option, and did it roll out gradually? Watch the Edge stable channel release notes.
- Are queries sent from the address bar counted in the Copilot Chat usage report? This report currently covers only users without a Microsoft Copilot licence; its Edge row describes sidebar use and does not establish whether address-bar queries are counted.

<!-- rationale
risk: Medium. Typed queries can go to Copilot from the busiest box in the browser, but existing controls cover it: an Edge policy for Copilot address bar suggestions and the Allow web search in Copilot policy.
cost: Low. Microsoft publishes no licence or meter for this option; Copilot Chat (Basic) is included with eligible Microsoft 365 licences. The cost is admin time to set policy and brief users.
impact: High. It changes the address bar most Edge users type into every day, and the Copilot suggestions policy shows them when it is not configured.
-->

<!-- verifier-findings (2026-12-22, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Microsoft 365 Copilot (Premium) uses web and organisational data through Microsoft Graph and Work IQ and pulls information automatically. | Found: Microsoft 365 Copilot (Premium) uses both web and organizational data via Microsoft Graph and Work IQ, and pulls information automatically. ... When Work IQ is off, Copilot responses aren't grounded in Microsoft Graph and Work IQ. | Fix: Replace the final sentence of the first paragraph of Why it matters with 'Microsoft 365 Copilot (Premium) can use web and organisational data and pull information automatically; the overview specifies that grounding in Microsoft Graph and Work IQ requires Work IQ to be on.' Keep the overview citation. The risk bullet already says answers 'can' draw on this data. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] controls[0].ui; Governance controls: row 1 / admin-path: The printed Intune navigation reaches the Microsoft Edge settings category for configuring the policy. | Found: Select Devices > Manage devices > Configuration > Create > New policy. ... Profile type: Select Settings catalog. ... Select Create. ... In Configuration settings, select Add settings ... Select the Microsoft Edge category. | Fix: Set controls[0].ui.path and the rendered route to 'Devices > Manage devices > Configuration > Create > New policy > Settings catalog > Create > Basics > Configuration settings > Add settings > Microsoft Edge > Enable Copilot address bar suggestions'. The final caption is documented at https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled. | Source: https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-edge
- [supported, minor] controls[1].ui; Governance controls: row 2 / admin-path: The Apps admin center route through Customization, Policy Management, Create, Choose the scope and Configure Settings reaches Allow web search in Copilot. | Found: Under Customization, select Policy Management. ... select Create. ... On the Start with the basics page ... On the Choose the scope page ... On the Configure Settings page, select the policies | Fix: Set controls[1].ui.path and the rendered route to 'Customization > Policy Management > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot'. Keep its existing docs link, which documents the final policy, and the already-cited Cloud Policy overview, which supplies the navigation. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] Open questions: usage report / applicability: The Copilot Chat usage report currently covers only users without a Microsoft Copilot licence. | Found: The report currently supports only users without a Microsoft Copilot license who interact with Copilot Chat ... | Fix: Replace the coverage sentence with 'The report reference says it currently covers only users without a Microsoft Copilot licence, while the Copilot overview says the Copilot Chat usage report applies to all licences.' Cite https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage and https://learn.microsoft.com/copilot/plan/copilot-overview#track-and-increase-copilot-adoption. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage
-->
