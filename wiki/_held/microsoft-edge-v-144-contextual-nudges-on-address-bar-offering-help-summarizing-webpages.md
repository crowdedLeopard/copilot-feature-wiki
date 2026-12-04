---
title: "Microsoft Edge: address bar nudges offering Microsoft 365 Copilot Chat summaries of the open page"
slug: "microsoft-edge-v-144-contextual-nudges-on-address-bar-offering-help-summarizing-webpages"
roadmapId: 489822
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Edge"]
summary: "Edge for Business suggests, from the address bar, a Copilot Chat summary of the page a user has open. Shipped in Edge 144. Decide whether to keep Copilot address bar suggestions and page access on, and brief the help desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: "September CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft describes Copilot Chat (Basic), including Copilot Chat in Edge used to summarise website content, as included with eligible Microsoft 365 licenses. No licence or price specific to the address bar nudge is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["edge-for-business","copilot-chat","group-policy","enterprise-data-protection"]
sources:
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "CopilotAddressBarSuggestionsEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled"
    kind: "learn"
  - title: "EdgeEntraCopilotPageContext"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext"
    kind: "learn"
  - title: "Configuring Copilot Features"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features"
    kind: "learn"
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft365CopilotChatIconEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/microsoft365copilotchaticonenabled"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 489822"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489822"
    kind: "roadmap"
videos: []
related: ["microsoft-edge-v-149-unifying-copilot-chat-policy-controls","microsoft-edge-adding-contextual-nudges-to-the-m365-copilot-chat-icon","microsoft-edge-ground-m365-copilot-chat-in-edge-for-business","enterprise-data-protection","group-policy"]
controls:
  - governs: "Whether Copilot chat suggestions appear in the Edge address bar"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable Copilot address bar suggestions"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled"
    api:
      kind: "other"
      call: "Registry value CopilotAddressBarSuggestionsEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled"
    note: "Edge 149 or later, Windows and macOS. On when not configured. Not stated whether it covers the summary nudge. Not for Microsoft account profiles."
  - governs: "Whether Copilot in Edge can read page content, browsing history and video transcripts"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Copilot > Access to browser context"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features"
    api:
      kind: "other"
      call: "Registry value EdgeEntraCopilotPageContext (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext"
    note: "Existing control. Unconfigured: on outside the EU, off in the EU. DLP-protected pages excluded. Management service needs Microsoft Edge Administrator."
  - governs: "A setting named for the address bar summary nudge on its own"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn documents no Edge policy or management-service setting named for the nudge at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-03-27T22:15:31"
changes:
  - date: "2026-12-04"
    note: "New briefing: address bar summary nudges shipped in Edge 144, with the Copilot address bar suggestions and page-content policies as the controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 52
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "6c9ec8b182573898313e291ffd4ce0e8"
---

## What's changing

Microsoft Edge for Business adds a prompt (a "contextual nudge") in the address bar that offers to summarise the open webpage with Microsoft 365 Copilot Chat. The roadmap item states the aim is to help users understand relevant content and save time.

Microsoft Learn describes the feature only in the Edge release notes, in the same words as the roadmap: "Microsoft Edge for Business now includes an easy way for users to get summaries of their open page from the address bar using Microsoft 365 Copilot Chat." Microsoft has not documented when the nudge appears, which pages trigger it, whether it shows by default, or what the user sees after selecting it.

The roadmap record lists the item as Launched for General Availability, with a preview date of September CY2026 and a target date of October CY2026, on Web, in the Worldwide (Standard Multi-Tenant) cloud. The Edge release notes list it earlier: in Beta version 144.0.3719.67 (January 9, 2026) and Stable version 144.0.3719.82 (January 16, 2026). The two sources disagree on timing; devices on Edge Stable 144 or later already carry the feature as the release notes describe it.

## Why it matters

The nudge puts page summarisation one click from the address bar, so expect more users to send the content of the page they are reading to Copilot Chat. What Copilot can read is decided by existing Edge policies, not by the nudge: where the page-content policy is left unconfigured, access is on by default outside the EU and off by default in the EU, and users can change it in Edge settings.

Microsoft has not stated whether the nudge is shown when nobody configures anything. The nearest documented control, CopilotAddressBarSuggestionsEnabled, shows Copilot chat suggestions in the address bar when it is not configured, but Microsoft has not said that the summary nudge is one of those suggestions. Treat page-content access as the decision that matters, and the nudge as a change to communicate.

## Risk assessment

**Data exposure**
- A summary needs Copilot to read the page. EdgeEntraCopilotPageContext decides whether Copilot can access page content, browsing history and video transcripts for Entra ID profiles, and Copilot can't access page content on pages protected by data loss prevention (DLP) policies even when the policy allows access.
- Unconfigured, page access is enabled by default in non-EU regions, so a tenant that has never set the policy already allows it outside the EU.

**Security & identity**
- No change documented. Both Edge policies above do not apply to profiles signed in with a Microsoft account.

**Autonomy & actions**
- No change: the release notes describe a way for users to get summaries; nothing is documented as acting without the user.

**Change & support**
- A new prompt in the address bar will prompt questions. Microsoft has not documented when it appears, so the help desk cannot yet explain the trigger.
- Before Edge 149, Copilot address bar suggestions were tied to extension policy settings; tenants that relied on blocking the Copilot extension now need CopilotAddressBarSuggestionsEnabled instead.

## Cost and licensing

- **Licence:** the [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot Chat (Basic) as "the standalone baseline experience included with eligible Microsoft 365 licenses", and lists Copilot Chat in Edge, used to summarise website content, as one way to reach it. The Microsoft365CopilotChatIconEnabled policy page describes Copilot Chat in the Edge toolbar for both Microsoft 365 Copilot licensed and unlicensed users.
- **Meter and limits:** the same overview says some Copilot Chat features are subject to fair use limits. No meter is documented for this feature.
- **Indirect costs:** admin time to set the Edge policies, and help-desk time for questions about the new prompt.
- **Not yet published:** a licence, price or limit specific to the address bar nudge.

## Scope

- **Users:** Edge for Business users; the policies that govern Copilot in Edge apply to Microsoft Entra ID profiles and not to Microsoft account profiles.
- **Versions:** the release notes place the feature in Edge 144. CopilotAddressBarSuggestionsEnabled needs Edge 149 or later on Windows or macOS, and is not supported on Android or iOS.
- **Cloud and platform:** the roadmap lists Worldwide (Standard Multi-Tenant) and Web.
- **Roles:** the Edge management service in the Microsoft 365 admin center requires the Microsoft Edge Administrator role.
- **Rollout:** Microsoft has not stated whether this is a controlled feature rollout.

## Governance guidance

### Before rollout
- Decide, per group, whether Copilot may read page content, and set EdgeEntraCopilotPageContext through the Edge management service (Access to browser context), Group Policy or the registry.
- Decide whether Copilot chat suggestions should appear in the address bar, and set CopilotAddressBarSuggestionsEnabled on devices running Edge 149 or later.
- Check whether existing Copilot restrictions rely on blocking the Copilot extension; from Edge 149, CopilotAddressBarSuggestionsEnabled manages Copilot address bar suggestions instead.

### At rollout
- Brief the help desk that Edge may offer a Copilot Chat summary from the address bar, and which policy decides whether Copilot can read the page.
- Test on a managed device with CopilotAddressBarSuggestionsEnabled disabled to see whether the summary nudge still appears.

### After rollout
- Check edge://policy on sample devices to confirm the two policies are applied, remembering that Group Policy or MDM values override the Edge management service.
- Watch the Edge release notes for a policy named for the summary nudge.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot chat suggestions appear in the Edge address bar</strong><br><small>User</small><br><small class="controls__note">Edge 149 or later, Windows and macOS. On when not configured. Not stated whether it covers the summary nudge. Not for Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable Copilot address bar suggestions <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value CopilotAddressBarSuggestionsEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotaddressbarsuggestionsenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in Edge can read page content, browsing history and video transcripts</strong><br><small>User</small><br><small class="controls__note">Existing control. Unconfigured: on outside the EU, off in the EU. DLP-protected pages excluded. Management service needs Microsoft Edge Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Copilot › Access to browser context <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value EdgeEntraCopilotPageContext (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting named for the address bar summary nudge on its own</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn documents no Edge policy or management-service setting named for the nudge at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

CopilotAddressBarSuggestionsEnabled governs Copilot chat suggestions in the address bar; Microsoft has not stated that the summary nudge is one of them, so test before relying on it. EdgeEntraCopilotPageContext decides what a summary can read, not whether the nudge shows. Edge management service settings need the Microsoft Edge Administrator role, are assigned to Microsoft Entra groups, take effect when Edge restarts, and are overridden by a conflicting Group Policy or MDM policy on the device. The management service is not available to customers with GCC plans.

## Open questions

- Is the address bar summary nudge one of the Copilot chat suggestions that CopilotAddressBarSuggestionsEnabled turns off? Watch the policy page and Edge release notes.
- Does the nudge show by default for every Edge for Business user, and is it a controlled feature rollout?
- Which pages trigger the nudge, and does Edge evaluate the page before the user selects it?
- Does the summary open Copilot in the side pane, so that EdgeEntraCopilotPageContext clearly applies?
- Why does the roadmap target October CY2026 when the release notes place the feature in Edge 144 in January 2026?

<!-- rationale
risk: Low. The nudge offers a summary the user still has to ask for, and Copilot's access to page content is already governed by the EdgeEntraCopilotPageContext policy, with DLP-protected pages excluded.
cost: Low. Summaries run in Microsoft 365 Copilot Chat, which Microsoft describes as included with eligible Microsoft 365 licenses; the cost shown is admin and help-desk time. No price specific to the nudge is published.
impact: Medium. Users browsing in Edge for Business with a work profile see a new prompt in the address bar; Microsoft has not stated whether it shows by default or how often.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: The nudge puts page summarisation one click from the address bar. | Found: Searched: Microsoft Edge contextual nudges address bar summarizing page Copilot side pane. Opened Stable/Beta 144 notes and Copilot page-content documentation; none specifies a one-click interaction. | Fix: Replace 'The nudge puts page summarisation one click from the address bar' with 'The nudge offers page summarisation from the address bar'.
- [contradicted, blocker] Governance guidance: After rollout; Governance controls / behaviour: Conflicting Group Policy or MDM values override Edge management service settings. | Found: If you want the Microsoft Edge management service policy to override MDM/GPM policy you can set the override in the EdgeManagementPolicyOverridesPlatformPolicy policy. | Fix: In both places, replace the unconditional precedence statement with: 'By default, conflicting Group Policy or MDM settings override Edge management service settings; EdgeManagementPolicyOverridesPlatformPolicy can reverse that precedence.' The exception is documented at https://learn.microsoft.com/deployedge/microsoft-edge-management-service#control-policy-source-precedence. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: After rollout / admin-path: edge://policy shows the policies applied to a device's Edge browser. | Found: On a target client device, open Microsoft Edge and go to edge://policy to see all policies that are applied. | Fix: Add https://learn.microsoft.com/deployedge/configure-microsoft-edge#3-test-your-policies to sources to support the existing edge://policy instruction. | Source: https://learn.microsoft.com/deployedge/configure-microsoft-edge#3-test-your-policies
- [supported, minor] Why it matters; Governance controls; rationale: risk / applicability: EdgeEntraCopilotPageContext governs the page-content access used for Copilot Chat summaries in Edge. | Found: This chart covers the behavior of Microsoft 365 Copilot Chat in Edge for Business which is accessible in the sidepane. Please use our EdgeEntraCopilotPageContext group policy to block Copilot’s access to page content in your tenant. | Fix: Add https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results to sources. It connects Copilot Chat page summarisation in Edge to the sidepane and explicitly names EdgeEntraCopilotPageContext as its page-content blocking control. | Source: https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results
-->
