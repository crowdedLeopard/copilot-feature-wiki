---
title: "Microsoft 365 Copilot Chat: Edge sidebar and Copilot new tab page for GCC, GCC High and DoD"
slug: "m365-copilot-government-cloud-support-for-copilot-on-edge-sidebar-and-edge-ntp"
roadmapId: 582706
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to bring Copilot Chat in the Edge side pane and the Copilot new tab page to GCC, GCC High and DoD, targeted for January CY2027. Administrators should set the Edge policies that decide visibility and page access first."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Copilot Chat (Basic), which includes Copilot Chat in Edge, is included with eligible Microsoft 365 licences. Microsoft 365 Copilot (Premium) features need a Microsoft 365 Copilot licence, an add-on in GCC, GCC High and DoD. Nothing specific to this feature is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["copilot-chat","edge-for-business","m365-copilot","dlp","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Understand Microsoft U.S. government cloud environments for Microsoft 365 and Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/gov-overview"
    kind: "learn"
  - title: "Configure the Copilot new tab page"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page"
    kind: "learn"
  - title: "Microsoft 365 Copilot Chat in Edge and Access to Page Content"
    url: "https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 582706"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582706"
    kind: "roadmap"
  - title: "Whether Copilot Chat shows in the Edge for Business toolbar (side pane access) (Group Policy (ADMX))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"
    kind: "learn"
  - title: "Whether Copilot in the side pane can access page content, browsing history and video transcripts (Group Policy (ADMX))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext"
    kind: "learn"
  - title: "Whether the Copilot new tab page is on (Group Policy (ADMX))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled"
    kind: "learn"
videos: []
related: ["microsoft-edge-upgraded-copilot-new-tab-page","microsoft-edge-v-149-unifying-copilot-chat-policy-controls","microsoft-edge-ground-m365-copilot-chat-in-edge-for-business","m365-copilot-image-upload-in-copilot-chat-for-government-cloud"]
controls:
  - governs: "Whether Copilot Chat shows in the Edge for Business toolbar (side pane access)"
    scope: "user"
    ui:
      surface: "Group Policy (ADMX)"
      path: "Administrative Templates > Microsoft Edge > Control whether Microsoft 365 Copilot Chat shows in the Microsoft Edge for Business toolbar"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"
    api:
      kind: "other"
      call: "Registry SOFTWARE\\Policies\\Microsoft\\Edge, value Microsoft365CopilotChatIconEnabled (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"
    note: "Per Entra ID profile; Windows and macOS, Edge 139 or later. Unconfigured, Copilot shows and users can toggle it."
  - governs: "Whether Copilot in the side pane can access page content, browsing history and video transcripts"
    scope: "user"
    ui:
      surface: "Group Policy (ADMX)"
      path: "Administrative Templates > Microsoft Edge > Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext"
    api:
      kind: "other"
      call: "Registry SOFTWARE\\Policies\\Microsoft\\Edge, value EdgeEntraCopilotPageContext (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext"
    note: "Mandatory only. Unconfigured, access is enabled by default in non-EU regions."
  - governs: "Whether the Copilot new tab page is on"
    scope: "user"
    ui:
      surface: "Group Policy (ADMX)"
      path: "Administrative Templates > Microsoft Edge > Enable the Copilot new tab page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled"
    api:
      kind: "other"
      call: "Registry SOFTWARE\\Policies\\Microsoft\\Edge, value CopilotNewTabPageEnabled (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled"
    note: "Edge 148 or later. Unconfigured, the page is off and users can turn it on in settings."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:09:16"
changes:
  - date: "2026-12-05"
    note: "New briefing: government cloud support for Copilot in the Edge side pane and the Copilot new tab page, with the three Edge policies that govern them."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the page-content scope (Office documents and embedded Office documents in SharePoint are not supported) and the arrival behaviour in government tenants; noted the new tab page FAQ; removed two checklist steps without table rows."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 86
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "02168f510b12b406804a18df243ac7e5"
---

## What's changing

Microsoft plans to make two Copilot surfaces in Microsoft Edge available to US Government tenants: Copilot Chat in the right-hand side pane (the Edge sidebar) and the Edge new tab page. The roadmap item names GCC (GCC-M), GCC High and DoD. Microsoft Learn does not yet describe the government release, so what follows about it is the roadmap's description; the Edge behaviour described below comes from the Edge for Business documentation, which does not distinguish between clouds.

Today the Microsoft Copilot service description states that Microsoft Copilot Chat isn't available in the Edge sidebar for GCC, GCC High and DoD. In Edge for Business, Copilot Chat in Edge is opened from the Copilot icon in the toolbar, and Copilot in the side pane can use page content, browsing history and video transcripts for contextual questions such as page summaries. The Copilot new tab page combines search and chat in one box, shows personalised cards for relevant files, calendar events and suggested Copilot prompts, and has a side rail with chat, agents and skills, tasks and Cowork.

Microsoft has not stated what happens on arrival in government tenants. The Edge policy pages document the unconfigured behaviour for Entra ID profiles: Copilot shows in the toolbar, while the Copilot new tab page is off and users can turn it on in settings. The Configure the Copilot new tab page FAQ instead says users see the experience only when enabled by their organisation.

The roadmap item is **In development**, release phase General Availability, with a target of **January CY2027**, on the Web platform.

## Why it matters

For government tenants this opens a new route for browser content into Copilot. Supported browser content, including intranet sites such as SharePoint, can become context for Copilot Chat questions when page access is enabled; Office documents and embedded Office documents in SharePoint are not supported for page-content access. Microsoft's government overview says that for Microsoft Copilot in US Government clouds, prompts, responses and generated content stay in the government cloud; confirm that this holds for the Edge surfaces once they ship.

Microsoft has not stated what happens on arrival in government tenants. The general Edge toolbar policy documentation says an unconfigured policy shows Copilot. Plan for help-desk questions if the icon appears, and plan the policy settings before January 2027 so that availability is a decision, not a side effect of an Edge update.

## Risk assessment

**Data exposure**
- Copilot in the side pane can access page content, browsing history and video transcripts; with EdgeEntraCopilotPageContext unconfigured, access is enabled by default in non-EU regions and users can change it. Disabling the policy turns that access off.
- Edge documents that Copilot can't access page content on pages protected by DLP policies, even when page access is enabled, so Purview DLP coverage of sensitive sites limits what reaches Copilot.
- The Copilot new tab page surfaces files and calendar events in cards; users can turn off **Cards** in the page settings.

**Security & identity**
- The three Edge policies apply to Entra ID profiles in Edge for Business, not to profiles signed in with a Microsoft account.

**Autonomy & actions**
- The new tab page side rail gives access to agents and skills, tasks and Cowork. Which of these each government cloud offers follows their own availability, not this item.

**Change & support**
- A Copilot icon and a different new tab page are visible changes. Users who see the Copilot new tab page without a Microsoft 365 Copilot licence might get less relevant prompt cards.

## Cost and licensing

- **Licence**: the Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licences and lists Copilot Chat in Edge among its entry points. The service description marks Microsoft 365 Copilot (Premium) features as needing a Microsoft 365 Copilot licence, and the licence options page says Microsoft Copilot is available as an add-on in GCC, GCC High and DoD.
- **Meter**: Microsoft documents no meter for Copilot Chat in Edge or the Copilot new tab page at the time of writing (December 2026).
- **Indirect costs**: admin time to set three Edge policies, plus user communication.
- **Not yet published**: licensing or pricing specific to the government release of these surfaces.

## Scope

- **Clouds**: GCC, GCC High and DoD, per the roadmap record.
- **Users**: Edge users signed in with a Microsoft Entra ID profile; the toolbar policy covers users licensed and unlicensed for Microsoft 365 Copilot.
- **Platforms**: the record lists Web. The toolbar policy supports Windows and macOS from Edge 139; the Copilot new tab page policy supports Windows, macOS, Android and iOS from Edge 148.
- **Rollout**: Microsoft has not said which Edge version brings government support.

## Governance guidance

### Before rollout
- Decide whether Copilot should appear in the Edge toolbar, and set Microsoft365CopilotChatIconEnabled accordingly.
- Set EdgeEntraCopilotPageContext to Disabled if Copilot must not read page content, browsing history or video transcripts.
- Decide whether to enable CopilotNewTabPageEnabled, or leave it unconfigured so the page stays off unless users turn it on.

### At rollout
- Confirm the policies on a test device at edge://policy after the Edge update that adds government support.
- Tell users where the Copilot icon and the new tab page settings are.

### After rollout
- Recheck the Microsoft Copilot service description for the Edge sidebar footnote and any limits for each cloud.
- Review help-desk tickets about the icon or the new tab page and adjust the policy scope.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Chat shows in the Edge for Business toolbar (side pane access)</strong><br><small>User</small><br><small class="controls__note">Per Entra ID profile; Windows and macOS, Edge 139 or later. Unconfigured, Copilot shows and users can toggle it.</small></td><td data-label="Admin UI"><strong>Group Policy (ADMX)</strong><br>Administrative Templates › Microsoft Edge › Control whether Microsoft 365 Copilot Chat shows in the Microsoft Edge for Business toolbar <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry SOFTWARE\Policies\Microsoft\Edge, value Microsoft365CopilotChatIconEnabled (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in the side pane can access page content, browsing history and video transcripts</strong><br><small>User</small><br><small class="controls__note">Mandatory only. Unconfigured, access is enabled by default in non-EU regions.</small></td><td data-label="Admin UI"><strong>Group Policy (ADMX)</strong><br>Administrative Templates › Microsoft Edge › Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry SOFTWARE\Policies\Microsoft\Edge, value EdgeEntraCopilotPageContext (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot new tab page is on</strong><br><small>User</small><br><small class="controls__note">Edge 148 or later. Unconfigured, the page is off and users can turn it on in settings.</small></td><td data-label="Admin UI"><strong>Group Policy (ADMX)</strong><br>Administrative Templates › Microsoft Edge › Enable the Copilot new tab page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry SOFTWARE\Policies\Microsoft\Edge, value CopilotNewTabPageEnabled (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotnewtabpageenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are Edge browser policies, deployed by Group Policy (MSEdge.admx) or the registry; each applies per Entra ID profile and not to Microsoft account profiles. The toolbar policy only applies when users access Copilot in the side pane. Disabling EdgeEntraCopilotPageContext also disables the M365LinksAutoOpenCopilotEnabled feature, and Edge documents that DLP-protected pages stay out of Copilot's reach even when page access is enabled.

## Open questions

- Which Edge version brings Copilot in the side pane and the Copilot new tab page to GCC, GCC High and DoD? Watch Edge release notes and the Message center.
- Will government tenants get the same unconfigured behaviour (Copilot shown in the toolbar, page access on outside the EU) as Edge for Business elsewhere?
- Do prompts from the Edge surfaces stay in the government cloud like other Microsoft Copilot prompts? Watch the US Government overview page.
- Which side rail items (agents and skills, tasks, Cowork) will each government cloud offer on the new tab page?

<!-- rationale
risk: Medium. Copilot in the Edge side pane can read page content, browsing history and video transcripts, and Edge enables that access by default in non-EU regions unless the EdgeEntraCopilotPageContext policy is set.
cost: Low. Copilot Chat (Basic) is included with eligible Microsoft 365 licences; the known cost is admin time to set Edge policies. A licence or price specific to this feature is not yet published.
impact: High. Where the toolbar policy is left unconfigured, Edge shows Copilot in the toolbar for Entra ID profiles, so most Edge users in a government tenant could see the side pane once support arrives.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Open questions / behaviour: The government overview says Copilot prompts, responses and generated content stay in the government cloud. | Found: Prompts, responses, and generated content stay in the government cloud. | Fix: Keep the attribution and the advice to confirm the Edge surfaces' boundaries. Append: 'Microsoft separately documents that enabling Anthropic models for non-federal GCC customers processes Customer Data outside its FedRAMP-authorized U.S. Government cloud.' Cite https://learn.microsoft.com/copilot/implement/anthropic-non-federal-gcc, which says 'When enabled, these Anthropic AI models process Customer Data outside Microsoft’s FedRAMP-authorized U.S. Government cloud.' Do not imply those models are documented for Edge. | Source: https://learn.microsoft.com/copilot/plan/gov-overview
- [supported, minor] Cost and licensing: Meter / absence: Microsoft documents no meter for Copilot Chat in Edge or the Copilot new tab page at the time of writing. | Found: Searched: Copilot new tab meter pricing Edge GCC. Read Copilot overview, new tab guide and Meters for Microsoft Copilot pay-as-you-go services; no separate Edge-entry-point meter found, but agent and Cowork usage billing is documented. | Fix: Replace the Meter bullet with: 'Microsoft documents no separate meter specific to these Edge entry points at the time of writing (December 2026).' This keeps the absence narrow without implying that agents or Cowork accessed through the side rail are unmetered.
-->
