---
title: "Microsoft Edge: separate Copilot conversations for each browser tab"
slug: "microsoft-edge-separate-copilot-conversations-across-browser-tabs"
roadmapId: 583361
topic: "m365-copilot"
products: ["Microsoft Edge","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in Edge is planned to keep a separate conversation per tab, carried into tabs opened from it, from January CY2027. Page context access is unchanged. No new admin control is documented; brief users and helpdesk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says a Microsoft Copilot licence isn't required for Copilot Chat and that a Microsoft Entra ID account is required. The Edge toolbar policy applies to licensed and unlicensed users. No licence specific to this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-edge","edge-for-business","copilot-chat","m365-copilot","edge-management-service"]
sources:
  - title: "Microsoft 365 Roadmap 583361"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583361"
    kind: "roadmap"
  - title: "Microsoft Edge release notes for Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Microsoft365CopilotChatIconEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"
    kind: "learn"
  - title: "EdgeEntraCopilotPageContext"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Configure Microsoft Edge with the Microsoft Edge management service"
    url: "https://learn.microsoft.com/deployedge/configure-edge-with-edge-management-service"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-149-unifying-copilot-chat-policy-controls","microsoft-edge-m365-copilot-chat-access-to-page-content-will-soon-extend-to-work-across-mu","microsoft-edge-auto-open-copilot-side-pane-for-outlook-links","m365-copilot-infinite-scroll-chat-history"]
controls:
  - governs: "Per-tab Copilot conversations in Edge, switched on or off on their own"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn lists no Edge policy for this behaviour at the time of writing (December 2026)."
  - governs: "Whether Microsoft 365 Copilot Chat shows in the Edge for Business toolbar"
    scope: "user"
    ui:
      surface: "Group Policy (MSEdge.admx)"
      path: "Administrative Templates > Microsoft Edge > Control whether Microsoft 365 Copilot Chat shows in the Microsoft Edge for Business toolbar"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"
    api:
      kind: "other"
      call: "Registry value Microsoft365CopilotChatIconEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"
    note: "Entra ID profiles only; applies when users access Copilot in the side pane. Withdraws Copilot in Edge altogether, not per-tab conversations alone."
  - governs: "Whether Copilot in the Edge side pane can read page content, browsing history and video transcripts"
    scope: "user"
    ui:
      surface: "Group Policy (MSEdge.admx)"
      path: "Administrative Templates > Microsoft Edge > Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext"
    api:
      kind: "other"
      call: "Registry value EdgeEntraCopilotPageContext (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext"
    note: "Microsoft states this update does not change page context capabilities. Unconfigured: on outside the EU, off in the EU, user can change it."
confidence: "medium"
created: "2026-12-19"
updated: "2026-12-19"
roadmapModified: "2026-12-18T23:15:16"
changes:
  - date: "2026-12-19"
    note: "New briefing: per-tab Copilot conversations in Edge, targeted January CY2027, with the existing Edge Copilot policies and the absence of a per-tab switch."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 53 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-19"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "b71e20ca5611b2815a0d4bae144c594e"
---

## What's changing

Copilot in Edge is planned to keep a separate conversation for each browser tab, so a user can have several Copilot conversations open at once. The roadmap item states that when users switch tabs, Edge displays the conversation associated with that tab, and that tabs opened from an existing tab or from a Copilot conversation retain that conversation.

Microsoft describes this as a change to how Copilot conversations are displayed across tabs, without changing existing page context capabilities (what Copilot can read from the open page). The Microsoft Edge Beta Channel release notes for version 160.0.4443.8 (8 December 2026) carry the same announcement, titled "Improved conversation organization in Copilot for Edge". Neither source says whether the behaviour is on by default, whether users can turn it off, or whether it applies only to Copilot in the Edge side pane.

The roadmap item is **In development**, targeted for **January CY2027**, at General Availability, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform. The Edge release notes say the feature is expected to be available in early 2027. The two are consistent but give different precision; treat both as targets.

## Why it matters

This is a change to the way people already use Copilot in Edge rather than a new capability to adopt. Microsoft has not stated whether it arrives switched on or whether there is a way to opt out, but both sources describe it as how Copilot in Edge will behave, so plan for users to see it when it lands. Expect questions such as "where did my conversation go?" when someone switches tabs and sees a different conversation, and expect a conversation to follow a user into tabs they open from it.

For data and identity, the sources say page context capabilities do not change. The controls that decide whether Copilot appears in Edge and whether it can read page content therefore stay as they are today. The practical work is communication and helpdesk readiness, not configuration.

## Risk assessment

**Data exposure**
- Microsoft states that existing page context capabilities do not change. Whether Copilot in the side pane can read page content, browsing history and video transcripts stays governed by the EdgeEntraCopilotPageContext policy, and the policy page says Copilot can't access page content on pages protected by data loss prevention (DLP) policies.
- A conversation carried into tabs opened from it stays visible as the user moves between those tabs. On shared or presented screens, that makes an earlier conversation easier to show by accident; this is a user-awareness point, not a new data path.

**Security & identity**
- No change described. The Edge Copilot policies apply to users signed in to Edge with a Microsoft Entra account.

**Autonomy & actions**
- No change described: the feature changes which conversation is displayed, not what Copilot can do.

**Change & support**
- Users who expect one conversation across the browser will see a different conversation per tab. Brief the helpdesk before January CY2027.
- Microsoft Learn documents no Edge policy that turns per-tab conversations off on their own at the time of writing (December 2026).

## Cost and licensing

For work profiles, the Copilot that Edge for Business shows in its toolbar is Microsoft 365 Copilot Chat, according to the Microsoft365CopilotChatIconEnabled policy page; Microsoft's [requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) says it is now named Microsoft Copilot Chat. That page says a Microsoft Copilot licence isn't required for Copilot Chat and that a Microsoft Entra ID account is required. The [Microsoft365CopilotChatIconEnabled](https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled) policy page says it applies to Microsoft 365 Copilot licensed and unlicensed users.

The roadmap item and the Edge release notes publish no licence, price or meter specific to this feature. The cost the sources show is the time to brief users and the helpdesk.

## Scope

- **Users:** people who use Copilot in Microsoft Edge. The related Edge Copilot policies apply to users signed in to Edge with a Microsoft Entra ID profile.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Web, as the roadmap record lists it. The two Edge policies below are documented for Windows and macOS, and as not supported on Android and iOS.
- **Release phase:** General Availability; status In development; target January CY2027.
- **Not changing:** existing page context capabilities, according to the roadmap item and the release notes.
- **Not stated:** whether the change is limited to the Edge side pane, whether it is on by default, and whether it reaches all Edge channels at once.

## Governance guidance

### Before rollout
- Tell users and the helpdesk that each Edge tab will keep its own Copilot conversation, and that tabs opened from a Copilot conversation carry it with them.
- Check the current value of Microsoft365CopilotChatIconEnabled and EdgeEntraCopilotPageContext at edge://policy on a managed device, so support staff know which Copilot behaviour your users have today.
- Test on an Edge Beta channel device when version 160 builds include the change, to see how conversations behave when tabs are switched and opened.

### At rollout
- Watch helpdesk tickets for reports of missing or mixed-up Copilot conversations after switching tabs.
- Remind users who present or share screens that the conversation shown follows the tab they are on.

### After rollout
- Watch the Edge Stable release notes and Message center for a policy that governs per-tab conversations, and update your Edge configuration policy if one is added.
- Recheck the two Copilot policies after each major Edge version, since Microsoft states only that page context capabilities are unchanged by this update.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Per-tab Copilot conversations in Edge, switched on or off on their own</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn lists no Edge policy for this behaviour at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Copilot Chat shows in the Edge for Business toolbar</strong><br><small>User</small><br><small class="controls__note">Entra ID profiles only; applies when users access Copilot in the side pane. Withdraws Copilot in Edge altogether, not per-tab conversations alone.</small></td><td data-label="Admin UI"><strong>Group Policy (MSEdge.admx)</strong><br>Administrative Templates › Microsoft Edge › Control whether Microsoft 365 Copilot Chat shows in the Microsoft Edge for Business toolbar <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value Microsoft365CopilotChatIconEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in the Edge side pane can read page content, browsing history and video transcripts</strong><br><small>User</small><br><small class="controls__note">Microsoft states this update does not change page context capabilities. Unconfigured: on outside the EU, off in the EU, user can change it.</small></td><td data-label="Admin UI"><strong>Group Policy (MSEdge.admx)</strong><br>Administrative Templates › Microsoft Edge › Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeEntraCopilotPageContext (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Neither control is specific to per-tab conversations. Microsoft365CopilotChatIconEnabled removes Copilot from the Edge for Business toolbar and only applies when users access Copilot in the side pane; it is the documented way to withdraw Copilot in Edge altogether, not to keep a single conversation. If it is not configured, Copilot shows in the toolbar and users can use the Show Copilot toggle in settings. EdgeEntraCopilotPageContext governs what Copilot can read from pages; if it is not configured, access is enabled by default in non-EU regions and disabled by default in EU regions, and users can change it in Edge settings.

Both policies can also be delivered as cloud configuration policies from the Microsoft 365 admin center (Settings > Microsoft Edge), which requires the Microsoft Edge Administrator role. By default, Group Policy and mobile device management (MDM) settings take precedence over conflicting cloud settings from the Microsoft Edge management service. See [Configure Microsoft Edge with the Microsoft Edge management service](https://learn.microsoft.com/deployedge/configure-edge-with-edge-management-service).

## Open questions

- Is per-tab conversation behaviour on by default for every Copilot in Edge user, and will Microsoft add a policy to turn it off? Watch the Edge Stable release notes and Message center.
- Does the change apply only to Copilot in the Edge side pane, or also to Copilot on the new tab page and other Edge entry points?
- How long does a tab keep its conversation: across browser restarts, closed tabs and Edge sync to other devices?
- Do per-tab conversations still appear in the user's Copilot Chat history in the same way as conversations started today?

<!-- rationale
risk: Low. The roadmap item and Edge release notes describe a change to how conversations are displayed across tabs, without changing existing page context capabilities, so the existing Copilot and page-context policies keep governing data access.
cost: Low. Microsoft's requirements page says a Microsoft Copilot licence isn't required for Copilot Chat; the cost the sources show is communication and helpdesk time. Nothing specific to this feature is published.
impact: Medium. People who use Copilot in Edge will see each tab keep its own conversation; users who do not open Copilot in Edge are not affected.
-->

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[1].note; Governance controls table and following paragraph / applicability: Microsoft365CopilotChatIconEnabled withdraws Copilot in Edge altogether. | Found: Searched: 'Microsoft365CopilotChatIconEnabled disabled toolbar still access Copilot side pane'. Read its reference, EdgeCopilotEnabled and Copilot feature configuration results. Found toolbar visibility and side-pane scope, not withdrawal of all Copilot access. | Fix: Replace 'Withdraws Copilot in Edge altogether, not per-tab conversations alone' in controls[1].note and the rendered table with 'Hides the Copilot toolbar icon; it is not a dedicated per-tab conversation switch.' Replace 'it is the documented way to withdraw Copilot in Edge altogether, not to keep a single conversation' in the following paragraph with 'disabling it hides the toolbar icon, rather than configuring conversation separation'. The documented effect is 'If the policy is disabled: Copilot doesn't appear in the toolbar' at https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing / licensing: The licensing model is included under the existing Copilot Chat entitlement. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. ... Copilot Chat in Edge (select the Copilot icon in the upper-right corner of the Edge browser). | Fix: Keep licensing.model as included. Add 'Copilot Chat (Basic) is included with eligible Microsoft 365 licences and is accessible in Edge' to the licensing notes, and cite https://learn.microsoft.com/copilot/plan/copilot-overview in sources and Cost and licensing. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
