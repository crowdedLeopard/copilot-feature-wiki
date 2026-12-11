---
title: "Microsoft Edge: Copilot new tab page with one search and chat box, work cards and feeds"
slug: "microsoft-edge-copilot-new-tab-page"
roadmapId: 558256
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge for Business has a Copilot new tab page combining web search, Copilot chat, work cards and news feeds. It is off unless enabled by policy, but users may switch it on when the policy is unset. Decide and set CopilotNewTabPageEnabled."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "off"
action: "review"
licensing:
  model: "unknown"
  notes: "No licence for the Copilot new tab page itself is published. The policy page says users without a Microsoft 365 Copilot licence might see less relevant prompt cards; Microsoft's requirements page says a Microsoft Copilot licence isn't required for Copilot Chat."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-edge","edge-for-business","edge-management-service","copilot-chat","m365-copilot","group-policy","m365-admin-center","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 558256"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558256"
    kind: "roadmap"
  - title: "Configure the Copilot new tab page"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page"
    kind: "learn"
  - title: "Microsoft Edge Browser Policy Documentation CopilotNewTabPageEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled"
    kind: "learn"
  - title: "Microsoft Edge Browser Policy Documentation ConfigureNTPFeedTabVisibility"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/configurentpfeedtabvisibility"
    kind: "learn"
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "Allow list for Microsoft Edge endpoints"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-security-endpoints"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
videos: []
related: ["microsoft-edge-upgraded-copilot-new-tab-page","m365-copilot-government-cloud-support-for-copilot-on-edge-sidebar-and-edge-ntp","microsoft-edge-commercial-journeys-ai-powered-task-completion-for-m365-copilot-users","microsoft-edge-enterprise-new-tab-page-experience","group-policy"]
controls:
  - governs: "Whether the Copilot new tab page is on, for all users or chosen groups"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Copilot > Copilot new tab page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page"
    api:
      kind: "other"
      call: "Registry value CopilotNewTabPageEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled"
    note: "Global admin or Edge admin. Enabling also sets other recommended Copilot settings to Enabled. Not configured: off, but users can turn it on. Entra ID profiles only."
  - governs: "Whether the Copilot new tab page is on, set by Group Policy on Windows"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable the Copilot new tab page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled"
    api:
      kind: "other"
      call: "Registry value CopilotNewTabPageEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled"
    note: "Mandatory path shown. The recommended path, Microsoft Edge - Default Settings (users can override), lets users change it. Supported from version 148."
  - governs: "Whether the Work and Discover feed tabs show on the Copilot new tab page"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Startup, home page and new tab page > Configure whether the Discover or Work feed tabs are shown on the Copilot new tab page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/configurentpfeedtabvisibility"
    api:
      kind: "other"
      call: "Registry value ConfigureNTPFeedTabVisibility (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge, 1 = EnableOnlyWork"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/configurentpfeedtabvisibility"
    note: "0 or not configured shows both tabs; 2 shows only Discover. Windows and macOS from version 148; needs a browser restart."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-29T22:30:02"
changes:
  - date: "2026-12-11"
    note: "First briefing: the Copilot new tab page is off by default, controlled by CopilotNewTabPageEnabled, with a separate policy for the Work and Discover feed tabs."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 77 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 71
  unconfirmed: 2
  contradicted: 4
  attempts: 1
  hash: "e3d73313e0d4df1449686ba875c6cf14"
---

## What's changing

Microsoft Edge for Business has a Copilot new tab page that puts web search, Microsoft 365 Copilot chat and work content behind one search box. [Microsoft's Learn page](https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page) describes work cards and suggested prompts that surface organisational content such as files and calendar events, an app launcher, pinned quick links, a refreshed theme setting and a Copilot side rail with chat, agents and skills, tasks and Cowork. The roadmap item adds personalised news and activities.

The page is off by default. The [CopilotNewTabPageEnabled policy page](https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled) says that if the policy is disabled or not configured the page is turned off, and that when it is not configured users can turn it on via user settings. The Learn configuration page's FAQ says users see the page only when the setting is enabled for them by the organisation. The two pages differ on the unconfigured case; this briefing reports both.

The Edge Stable release notes list the Copilot New Tab Page in version 147.0.3912.60 (April 10, 2026) as a public preview enabled through the Edge management service, and again in version 148.0.3967.54 (May 07, 2026). The roadmap record gives the status as Launched, with a preview date of November CY2025 and a target of May CY2026, for Worldwide (Standard Multi-Tenant) on the Web platform. The Learn page warns that from Edge version 153 the Discover feed and feed toggle will be limited, so the news part of the roadmap description may not match what users see today.

## Why it matters

This page is the surface users see each time they open a tab, and turning it on moves a Copilot chat box and a stream of their own work content onto it. That makes it a Copilot rollout decision as much as a browser one. Enabling it in the Edge management service also sets other recommended Copilot settings to Enabled, according to the configuration steps, so the choice can widen Copilot in Edge beyond this page.

If nobody acts, the page stays off, but the policy page says users can switch it on in their own settings while the policy is unconfigured. Expect some users to find it. Set the policy to Enabled or Disabled deliberately rather than leaving it unconfigured.

## Risk assessment

**Data exposure**
- Work cards draw on Microsoft Graph for Outlook calendar and Microsoft 365 file cards, and on substrate.office.com for SharePoint sites and Copilot prompt cards, per the [Edge endpoints page](https://learn.microsoft.com/deployedge/microsoft-edge-security-endpoints). The content appears on every new tab, in view of anyone watching or sharing the screen. Users can turn **Cards** off in the page's settings; the Learn page documents no admin setting for cards alone.
- The Work and Discover feed tabs are governed by `ConfigureNTPFeedTabVisibility` (see the controls table); both show by default.

**Security & identity**
- `CopilotNewTabPageEnabled` applies only to Microsoft Entra ID profiles and does not apply to the Copilot new tab page on MSA (personal Microsoft account) profiles.
- Policies set in the Edge management service are overridden by a conflicting Group Policy Object or MDM policy on the device.

**Autonomy & actions**
- The side rail gives access to agents and skills, tasks and Cowork from the new tab. The page itself is an entry point; what those agents can do is governed by their own settings, not by this policy.

**Change & support**
- Users who opt in, or are enabled, see a different layout from colleagues; the Learn FAQ attributes this to the organisation's setting.
- `NewTabPageBingChatEnabled` is listed as unsupported on the Copilot new tab page, so scripts relying on it do not govern this page.
- Work card errors are tied to Edge sync: the FAQ asks users to confirm they are signed in and that "Sync is on".

## Cost and licensing

No licence for the Copilot new tab page itself is published. The [policy page](https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled) says users who do not have a Microsoft 365 Copilot licence might experience limited relevance in Copilot prompt card content, which indicates the page is not limited to licensed users but does not state an entitlement. For the chat behind it, [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) says a Microsoft Copilot licence isn't required for Copilot Chat (the page notes Microsoft 365 Copilot Chat is now named Microsoft Copilot Chat).

No meter or charge specific to the page is published. Indirect costs are admin time to set the policy, user communication and service desk questions about the changed layout.

## Scope

- **Profiles:** Microsoft Entra ID profiles in Edge for Business; the policy does not apply to MSA profiles.
- **Versions and platforms:** the policy is supported on Windows, macOS, Android and iOS from version 148. The feed tab policy is supported on Windows and macOS from version 148, not on Android or iOS. The roadmap record lists Web.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Government clouds have their own roadmap item, covered in [the government cloud briefing](/features/m365-copilot-government-cloud-support-for-copilot-on-edge-sidebar-and-edge-ntp/).
- **Markets:** the Learn page says that in version 148 some users may not see the Work feed, Discover feed or feed toggle if their tenant or user locale is outside supported language markets.
- **Roles:** the configuration page asks for an account with Global admin or Edge admin privileges; the management service page asks for the Microsoft Edge Administrator role.
- **Related change:** the upgraded page is a separate roadmap item, covered in [the upgraded Copilot new tab page briefing](/features/microsoft-edge-upgraded-copilot-new-tab-page/).

## Governance guidance

### Before rollout
- Decide whether the Copilot new tab page is wanted, with the owner of the Copilot rollout, before users find the opt-in in their own settings.
- Set `CopilotNewTabPageEnabled` to Disabled for users who should keep the existing new tab page, since leaving it unconfigured lets users turn it on.
- Create or pick a Microsoft Entra group for a pilot in the Microsoft 365 admin center.
- Check `ConfigureNTPFeedTabVisibility` and choose whether pilot users see the Work tab, the Discover tab or both.

### At rollout
- Enable the page in Microsoft 365 admin center > Settings > Microsoft Edge > Copilot for the pilot group, and review the other Copilot settings the page switches to Enabled with it.
- Confirm on a test device at edge://policy that `CopilotNewTabPageEnabled` shows as true, allowing up to 90 minutes for the configuration to arrive.
- Tell pilot users how to turn off **Cards** and collapse the side rail.

### After rollout
- Check for Group Policy or MDM settings that override the management service configuration on devices where the page does not appear.
- Track service desk tickets about work card errors and sync before widening the group.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot new tab page is on, for all users or chosen groups</strong><br><small>Group</small><br><small class="controls__note">Global admin or Edge admin. Enabling also sets other recommended Copilot settings to Enabled. Not configured: off, but users can turn it on. Entra ID profiles only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Copilot › Copilot new tab page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value CopilotNewTabPageEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot new tab page is on, set by Group Policy on Windows</strong><br><small>User</small><br><small class="controls__note">Mandatory path shown. The recommended path, Microsoft Edge - Default Settings (users can override), lets users change it. Supported from version 148.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable the Copilot new tab page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value CopilotNewTabPageEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Work and Discover feed tabs show on the Copilot new tab page</strong><br><small>User</small><br><small class="controls__note">0 or not configured shows both tabs; 2 shows only Discover. Windows and macOS from version 148; needs a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Startup, home page and new tab page › Configure whether the Discover or Work feed tabs are shown on the Copilot new tab page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/configurentpfeedtabvisibility" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ConfigureNTPFeedTabVisibility (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge, 1 = EnableOnlyWork</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/configurentpfeedtabvisibility" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Edge management service needs Global admin or Edge admin privileges (the management service page names the Microsoft Edge Administrator role) and assigns policies to Microsoft Entra groups or all users; changes may take up to 90 minutes to reach devices. A Group Policy Object or MDM policy on the device overrides a conflicting management service policy. `CopilotNewTabPageEnabled` can also be set as a recommended policy, which users can override. The policy does not reach MSA profiles. Work cards can be turned off by each user; Microsoft Learn documents no admin policy for cards alone at the time of writing (December 2026).

## Open questions

- Which other Copilot settings does enabling the Copilot new tab page in the Edge management service switch to Enabled? Watch the Configure the Copilot new tab page Learn page.
- When the policy is unconfigured, can users switch the page on themselves (policy page) or only when the organisation enables it (Learn FAQ)? Watch both pages.
- Will Microsoft publish a licence requirement for the page, or for the work cards and prompt cards, separate from Copilot Chat?
- What remains of the Discover feed and personalised news from version 153? Watch the Edge release notes.
- Will an admin policy for work cards alone be added to the Edge policy reference?

<!-- rationale
risk: Medium. Work cards put a user's files and calendar events on the new tab page, and the policy page says users can turn the page on themselves while CopilotNewTabPageEnabled is not configured.
cost: Low. The cost Microsoft documents is admin time to set the policy and brief users; no licence or meter specific to the Copilot new tab page is published.
impact: Low. The page is off by default, so only users an administrator enables, or who switch it on themselves, see the new layout.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Security & identity; Governance guidance: After rollout; Governance controls / behaviour: A conflicting GPO or MDM policy on the device overrides an Edge management service policy. | Found: If you want the Microsoft Edge management service policy to override MDM/GPM policy you can set the override in the EdgeManagementPolicyOverridesPlatformPolicy policy. This is a private policy and must be set via the registry. | Fix: Qualify the precedence statements with 'By default': 'By default, a conflicting GPO or MDM policy on the device overrides an Edge management service policy.' In the After rollout checklist, replace the bullet with 'Check device Group Policy or MDM settings and any configured policy-source precedence override where the page does not appear.' The cited management service page documents EdgeManagementPolicyOverridesPlatformPolicy as the exception. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: What the agents accessed through the side rail can do is governed by their own settings, not by this policy. | Found: Searched: "Copilot new tab page" agents actions policy settings. Read configuration, CopilotNewTabPageEnabled, CopilotCoworkToolActionsEnabled and local-browser governance excerpts; these document a separate Cowork control, not the general rule asserted for agents. | Fix: Replace the second sentence with 'The page itself is an entry point. Cowork browsing actions have a separate control, CopilotCoworkToolActionsEnabled.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotcoworktoolactionsenabled for that narrower statement.
- [unsupported, major] rationale: cost / cost: Microsoft documents admin time to set the policy and brief users as the cost of this change. | Found: Searched: "Copilot new tab page" "admin time". Read configuration and management service pages and release-note excerpts; they document configuration steps, not administrative or communication costs. The body presents those costs as the wiki's analysis. | Fix: Replace the cost rationale with 'Low. Allow for admin time to set the policy and brief users; no licence or meter specific to the Copilot new tab page is published.' This retains the rating and analysis without attributing the cost estimate to Microsoft.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: At rollout / admin-path: Microsoft 365 admin center > Settings > Microsoft Edge > Copilot is where an administrator enables the page for the pilot. | Found: From the top navigation bar, switch to the Copilot tab. Click the dropdown beside Copilot new tab page and select Enabled. | Fix: Complete the checklist route as 'Microsoft 365 admin center > Settings > Microsoft Edge > Copilot > Copilot new tab page' and say to select Enabled. The current route stops on the correct page but does not name its control. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page
- [supported, minor] Scope: Clouds / record: Government-cloud support for Copilot on the Edge sidebar and new tab page has its own roadmap item. | Found: 582706: Microsoft Copilot (Microsoft 365): Government Cloud Support for Copilot on Edge Sidebar and Edge NTP. Copilot on the right hand sidepane in Edge as well as the Edge New Tab Page will support government clouds (GCC-M, GCC-H, and DoD). | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=582706 for the separate government-cloud roadmap item; the linked wiki briefing is not primary evidence.
- [supported, minor] Scope: Related change / record: The upgraded Copilot new tab page is a separate roadmap item. | Found: 566703: Microsoft Edge: Upgraded Copilot new tab page. Users will see upgraded Copilot new tab page functionality and features. | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=566703 for the separate upgraded-page roadmap item; the linked wiki briefing is not primary evidence.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist asks administrators to create or select a Microsoft Entra group, but the controls table has no group-management row. | Found: Checklist: 'Create or pick a Microsoft Entra group for a pilot in the Microsoft 365 admin center.' Table: rows cover page availability and feed visibility, not group management. | Fix: Remove the group-creation checklist bullet. Keep the supported group-targeting explanation; do not add a new control row as part of this correction.
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist names the user Cards control, but that control has no table row. | Found: Checklist: 'Tell pilot users how to turn off Cards and collapse the side rail.' Table: rows cover page availability and feed visibility, not Cards. | Fix: Replace that checklist bullet with 'Tell pilot users what changes in the new layout.' Keep the verified Cards behaviour in the risk and controls notes; do not add a new row.
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist names the side-rail collapse control, but that control has no table row. | Found: Checklist: 'Tell pilot users how to turn off Cards and collapse the side rail.' Table: rows cover page availability and feed visibility, not side-rail collapse. | Fix: Use the same replacement for this shared checklist bullet: 'Tell pilot users what changes in the new layout.' Do not add a side-rail control row.
-->
