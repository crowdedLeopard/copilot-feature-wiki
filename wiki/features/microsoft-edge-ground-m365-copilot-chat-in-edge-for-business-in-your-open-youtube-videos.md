---
title: "Microsoft Edge: Microsoft 365 Copilot Chat answers questions about open YouTube videos"
slug: "microsoft-edge-ground-m365-copilot-chat-in-edge-for-business-in-your-open-youtube-videos"
roadmapId: 499424
topic: "m365-copilot"
products: ["Microsoft Edge","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat in the Edge for Business side pane can answer questions about a YouTube video the user has open. It follows the existing page-context policy, which is on by default outside the EU; admins should confirm that policy and tell users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licences and can be reached through Copilot Chat in Edge, with some features subject to fair use limits. Nothing licence-specific to YouTube grounding is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["microsoft-edge","edge-for-business","copilot-chat","group-policy","dlp","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 499424"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499424"
    kind: "roadmap"
  - title: "EdgeEntraCopilotPageContext"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-beta-channel"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Microsoft 365 Copilot Chat in Edge and Access to Page Content"
    url: "https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Configuring Copilot Features"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features"
    kind: "learn"
  - title: "Get started with configuration policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service"
    kind: "learn"
videos: []
related: ["microsoft-edge-ground-m365-copilot-chat-in-edge-for-business","microsoft-edge-m365-copilot-chat-access-to-page-content-will-soon-extend-to-work-across-mu","microsoft-edge-v-149-unifying-copilot-chat-policy-controls","enterprise-data-protection","group-policy"]
controls:
  - governs: "Whether Copilot in the Edge side pane can read page content, browsing history and video transcripts"
    scope: "user"
    ui:
      surface: "Group Policy Editor"
      path: "Administrative Templates > Microsoft Edge > Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value EdgeEntraCopilotPageContext (REG_DWORD), 0x00000000 disables, 0x00000001 enables"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext"
    note: "Mandatory only. Windows and macOS 130+ (macOS preference key EdgeEntraCopilotPageContext). Entra profiles only. Disabling also disables M365LinksAutoOpenCopilotEnabled."
  - governs: "Whether Microsoft 365 Copilot Chat may use browser context such as page content, set from the cloud"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Copilot > Access to browser context"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features"
    api: null
    note: "Microsoft Edge management service; needs the Microsoft Edge Administrator role; available in public preview for GCC; not available for GCC High or DoD. A conflicting GPO or MDM policy on the device overrides it by default."
  - governs: "Separate switch for YouTube video grounding only"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents video transcript access only as part of EdgeEntraCopilotPageContext, together with page content and browsing history."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-09"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-12-03"
    note: "New briefing: Copilot Chat in Edge for Business answers from open YouTube videos, governed by the EdgeEntraCopilotPageContext policy."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the rollout line, which no longer says the feature was first noted in Edge Beta 146, and removed an unsupported statement that the YouTube content Copilot reads is public rather than organisational data."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected the Microsoft Edge management service availability: it is in public preview for GCC customers and not available for GCC High or DoD, rather than unavailable to GCC plans."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-23"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "17a472bcc1185f704dbac7cd8e6cec49"
---

## What's changing

Microsoft 365 Copilot Chat in the Microsoft Edge for Business side pane can ground its answers in YouTube videos the user has open. The roadmap item describes it as getting "relevant answers and insights about your open YouTube videos in Copilot Chat in Edge". Microsoft Learn has no page for this feature on its own; what follows about its behaviour comes from the roadmap item, the Edge release notes and the policy that governs Copilot's access to page content.

The Edge Beta Channel release notes for version 146.0.3856.13 (February 19, 2026) list the feature as a controlled feature rollout, and the Stable Channel notes for version 146.0.3856.72 (March 20, 2026) list it among that release's feature updates. Later, the Edge 153.0.4234.32 Stable notes (September 10, 2026) add a **Summarize** toggle to the YouTube video hover overlay for eligible Edge for Business users, which opens Copilot Chat to summarise the video; Microsoft says its availability respects the organisation's Copilot page-context policy, user consent and data loss prevention (DLP) protections.

The `EdgeEntraCopilotPageContext` policy controls whether Copilot in the Edge side pane can access page content, browsing history and video transcript, and its page names video summarisation among the experiences it covers. If the policy is not configured, access is enabled by default in non-EU regions and disabled by default in EU regions, and users can turn it on or off in Edge settings.

The roadmap item is Launched, General Availability, with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Video grounding adds no new switch: the decision a tenant already made, or did not make, about `EdgeEntraCopilotPageContext` now also decides whether Copilot Chat reads YouTube video transcripts. Outside the EU, where the policy is unconfigured, users get the capability on arrival; in the EU it is off by default but each user can turn it on in Edge settings unless the policy is set.

What it changes is user expectation and support: staff will start asking Copilot to summarise training, vendor and conference videos, and helpdesk staff need to know that the answer to "why can't I do this?" is usually the page-context policy, a DLP rule or the user's own Edge setting.

## Risk assessment

**Data exposure**
- Copilot reads the transcript of an open YouTube video when the user asks a contextual question in the side pane. Setting `EdgeEntraCopilotPageContext` to disabled stops access to page content, browsing history and video transcript.
- The user's prompt about the video goes to Copilot Chat as any other prompt does; the policy page says it covers Microsoft 365 Copilot Business Chat and Microsoft Copilot with enterprise data protection in the side pane.

**Security & identity**
- The policy applies only to users signed in to Edge with a Microsoft Entra account; its page says it does not apply to a profile signed in with a Microsoft account, so personal profiles on the same device fall outside it.

**Autonomy & actions**
- No change: Microsoft describes Copilot reading the video when the user starts a contextual query, not acting on the page.

**Change & support**
- Users in the EU, or users who switched page access off, may not see video answers while colleagues do, because the user setting decides where the policy is not set.
- Disabling the policy also disables the `M365LinksAutoOpenCopilotEnabled` feature, so blocking video grounding this way also removes Copilot's contextual insights for Microsoft 365 links.

## Cost and licensing

Microsoft's Copilot overview says Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licences, lists Copilot Chat in Edge as one way to reach it, and notes that some features are subject to fair use limits. Video grounding is part of Copilot Chat in Edge, so it comes with that entitlement.

Microsoft publishes no meter or separate charge for YouTube grounding, and no fair use limit specific to it, at the time of writing (December 2026). The indirect cost is admin time to confirm the page-context policy and a short note to users.

## Scope

- **Users:** Edge for Business users signed in with a Microsoft Entra account who use Copilot Chat in the side pane; the Summarize toggle in the YouTube overlay is described for eligible Edge for Business users.
- **Platforms:** the roadmap item lists Web. The `EdgeEntraCopilotPageContext` policy supports Windows and macOS from version 130 and is not supported on Android or iOS.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Rollout:** controlled feature rollout, documented in Edge Beta 146.0.3856.13 and listed in Edge Stable 146.0.3856.72.
- **Configuration:** Group Policy, registry or macOS preference for `EdgeEntraCopilotPageContext`, or **Access to browser context** in the Microsoft Edge management service, which requires the Microsoft Edge Administrator role and is available in public preview for GCC customers but is not available for GCC High or DoD customers.

## Governance guidance

### Before rollout
- Check whether `EdgeEntraCopilotPageContext` is set on your Windows and macOS devices; where it is unset, users outside the EU already have video grounding.
- Decide whether Copilot in the side pane may read page content and video transcripts, knowing the one policy covers web pages, PDFs, browsing history and videos together.

### At rollout
- Set `EdgeEntraCopilotPageContext` as a mandatory policy through Group Policy, or set **Access to browser context** in the Microsoft Edge management service, so the outcome does not depend on each user's Edge setting.
- Tell users that Copilot Chat in Edge can answer questions about open YouTube videos, and whether your organisation allows it.

### After rollout
- Brief the helpdesk that missing video answers usually trace to the page-context policy, a DLP block or the user's own Edge setting.
- Recheck the policy after Edge feature updates such as version 153, which added the YouTube Summarize toggle under the same page-context policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in the Edge side pane can read page content, browsing history and video transcripts</strong><br><small>User</small><br><small class="controls__note">Mandatory only. Windows and macOS 130+ (macOS preference key EdgeEntraCopilotPageContext). Entra profiles only. Disabling also disables M365LinksAutoOpenCopilotEnabled.</small></td><td data-label="Admin UI"><strong>Group Policy Editor</strong><br>Administrative Templates › Microsoft Edge › Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value EdgeEntraCopilotPageContext (REG_DWORD), 0x00000000 disables, 0x00000001 enables</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 Copilot Chat may use browser context such as page content, set from the cloud</strong><br><small>Group</small><br><small class="controls__note">Microsoft Edge management service; needs the Microsoft Edge Administrator role; available in public preview for GCC; not available for GCC High or DoD. A conflicting GPO or MDM policy on the device overrides it by default.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Copilot › Access to browser context <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for YouTube video grounding only</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents video transcript access only as part of EdgeEntraCopilotPageContext, together with page content and browsing history.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

One policy decides this feature: `EdgeEntraCopilotPageContext` covers page content, browsing history and video transcript together, and Microsoft documents no separate switch for YouTube grounding alone at the time of writing (December 2026). It can be set as mandatory only, not as recommended.

Policies set through the Microsoft Edge management service are overridden by a conflicting Group Policy Object or MDM policy on the device, unless `EdgeManagementPolicyOverridesPlatformPolicy` is set. The management service needs the Microsoft Edge Administrator role. DLP policies are a separate layer: Copilot cannot access page content on pages protected by DLP policies even where the page-context policy is enabled.

## Open questions

- Can administrators allow page-content access while blocking YouTube transcript grounding specifically? Watch the Edge policy reference.
- What does Copilot use when a YouTube video has no transcript or captions? Watch the Edge release notes and Microsoft's page-content article.
- Do YouTube grounding requests appear as a distinct activity in Copilot audit or usage reporting? Watch Message center.
- Does a Purview DLP rule scoped to youtube.com block video grounding the same way it blocks page content? Watch Microsoft's page-content article.

<!-- rationale
risk: Low. The feature reads YouTube videos the user has open, and Microsoft documents it as governed by the existing EdgeEntraCopilotPageContext policy, which can switch off Copilot's access to video transcripts.
cost: None. Microsoft's Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licences and lists Copilot Chat in Edge as a way to reach it; no separate charge for video grounding is published.
impact: Medium. Users who open Copilot Chat in the Edge for Business side pane while watching YouTube notice it; administrators see no new setting.
-->

<!-- verifier-findings (2026-12-23, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Group Policy exposes the named Copilot page-content control under Administrative Templates > Microsoft Edge. | Found: GP name: Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane ... GP path (Mandatory): Administrative Templates/Microsoft Edge | Fix: Complete the user-scoped route as 'User Configuration > Policies > Administrative Templates > Microsoft Edge > Control Copilot access to Microsoft Edge page content, browsing history, and video transcript for Entra account user profiles when using Copilot in the Microsoft Edge sidepane'. Cite https://learn.microsoft.com/deployedge/configure-microsoft-edge for the initial scope navigation. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeentracopilotpagecontext
- [supported, minor] Governance guidance: At rollout / behaviour: Setting mandatory policy prevents the outcome from depending on the user's own preference. | Found: Mandatory policies override user preferences and prevent the user from changing the policy settings. | Fix: Add https://learn.microsoft.com/deployedge/configure-microsoft-edge to sources and cite it for the statement that mandatory policies override user preferences. | Source: https://learn.microsoft.com/deployedge/configure-microsoft-edge
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks the helpdesk to check DLP blocks, but the controls table has no DLP row. | Found: Brief the helpdesk that missing video answers usually trace to the page-context policy, a DLP block or the user's own Edge setting. ... Table rows: page-context policy; cloud browser-context setting; separate YouTube switch. | Fix: To reconcile the checklist without adding a control row, replace the After rollout helpdesk bullet with: 'Brief the helpdesk on the page-context policy and the user setting for page access.'
-->
