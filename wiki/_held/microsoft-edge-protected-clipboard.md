---
title: "Microsoft Edge: Protected Clipboard keeps copied data inside admin-defined trusted boundaries"
slug: "microsoft-edge-protected-clipboard"
roadmapId: 547828
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge for Business blocks pasting from protected work apps to places outside a boundary set by Purview DLP or Intune app protection. Nothing changes until an admin configures it; review fit, licences and the screen capture side effect."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's requirements table lists Microsoft 365 E5 (or E5 Compliance / E5 Security add-on), Microsoft Defender for Cloud Apps and Entra ID P1+ for the Purview path, and Microsoft 365 E3 with Intune MAM for the work-profile path. No separate Protected Clipboard licence or price is published."
audiences: ["security","compliance","m365-admin","change-adoption"]
tags: ["microsoft-edge","edge-for-business","dlp","purview","defender-for-cloud-apps","conditional-access","intune-app-protection"]
sources:
  - title: "Microsoft 365 Roadmap 547828"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547828"
    kind: "roadmap"
  - title: "Microsoft Edge for Business: Protected Clipboard (In Preview)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard"
    kind: "learn"
  - title: "Help prevent users from sharing sensitive information with cloud apps in Microsoft Edge for Business"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-prevent-cloud-sharing-from-edge-biz"
    kind: "learn"
  - title: "Learn about Data Loss Prevention for Cloud Apps in Edge for Business"
    url: "https://learn.microsoft.com/purview/dlp-browser-dlp-learn"
    kind: "learn"
  - title: "In-browser protection with Microsoft Edge for Business (Preview)"
    url: "https://learn.microsoft.com/defender-cloud-apps/in-browser-protection"
    kind: "learn"
  - title: "Configuring DLP Features in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    kind: "learn"
  - title: "Which users and apps are sent through Conditional Access App Control session controls (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Clipboard boundary of the Edge work profile on the E3 Intune MAM path (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-edge-expanded-enforcement-controls-for-data-loss-prevention-connectors","microsoft-purview-data-loss-prevention-upgraded-inline-protection-for-microsoft-entra-mana","microsoft-edge-watermarking-protection","microsoft-edge-cross-tenant-support-using-intune-mam","conditional-access"]
controls:
  - governs: "Whether Protected Clipboard is on and which enforcement mode applies"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > configuration policy > Customization settings > Security settings > Protected Clipboard"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard"
    api: null
    note: "Edge management service. Turning it on also turns on Screen Capture protection by default. Modes: Tab-Only, Shared Boundary, Hybrid. Preview."
  - governs: "Which managed cloud apps and users form the trusted boundary, via a DLP Copy rule"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "DLP > Policies > Create policy > Location > Managed cloud apps > Activity > Copy > Enforcement"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard"
    api: null
    note: "Block or Audit on Copy decides which apps join the boundary in each mode. Rule condition must be Device is managed or Device is unmanaged."
  - governs: "Whether Edge for Business in-browser protection is on and users must use Edge"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "System > Settings > Cloud apps > Conditional access app control > Edge for Business protection > Edge for Business browser protection"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard"
    api: null
    note: "Preview. On by default with Do not enforce selected; set Enforce usage to Allow access only from Edge. Commercial tenants only."
  - governs: "Which users and apps are sent through Conditional Access App Control session controls"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Conditional Access > New policy > Session > Use Conditional Access App Control > Use custom policy"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard"
    api:
      kind: "graph"
      call: "POST /v1.0/identity/conditionalAccess/policies"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    note: "The request body is a conditionalAccessPolicy object. Security Administrator or Conditional Access Administrator for delegated access."
  - governs: "Clipboard boundary of the Edge work profile on the E3 Intune MAM path"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App Protection Policies > Windows > policy > Data Protection"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceAppManagement/windowsManagedAppProtections/{windowsManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta"
    note: "The request body sets allowedOutboundClipboardSharingLevel (orgDestinationOrgSource or orgDestinationAnySource). Also turns on profile-wide Screen Capture protection."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-01-17T01:15:10"
changes:
  - date: "2026-12-03"
    note: "New briefing: Protected Clipboard modes, the four-portal setup chain, licensing by path and the Screen Capture protection side effect."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 61
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "4733878acb333849dde58c936faa5ce2"
---

## What's changing

Protected Clipboard lets Microsoft Edge for Business stop users pasting data copied from protected work apps anywhere outside a boundary the administrator defines, while still letting outside data be pasted in. Microsoft's page describes it as controlling "copy and paste actions between managed and unmanaged web applications", and says attempts to move data outside the boundary, for example into unmanaged apps, personal browser tabs or GenAI tools, "are silently blocked".

There are two ways to draw the boundary. On the **Microsoft 365 E5 path**, a Microsoft Purview data loss prevention (DLP) policy for **Managed cloud apps** with a rule on the **Copy** activity defines which apps are inside, and an Edge management service toggle picks one of three modes: **Tab-Only** (data stays in the same tab), **Shared Boundary** (managed apps with Copy:Block share a clipboard and data cannot leave that group) or **Hybrid** (apps with Audit can paste into apps with Block, but not the reverse). All modes require a rule using the Copy configuration. On the **Microsoft 365 E3 path**, an Intune app protection (MAM) policy makes the whole Edge work profile the boundary, and a paste outside it shows "Your organization’s data can't be pasted here."

Turning the toggle on also turns on **Screen Capture protection** by default. On the E5 path it restricts screenshots and recordings, and is active only on pages where a Copy:Block rule is active; on the E3 path it applies to every tab in the Edge work profile.

The roadmap record lists the item as In development, targeted for December CY2026, for General Availability and Targeted Release in the Worldwide cloud. The Learn page is already published and marked as Preview, and says functionality and availability may change.

## Why it matters

The roadmap item frames this as a way out of choosing between locking down copy and paste and risking leaks. Once configured, data copied from Outlook on the web or SharePoint can be pasted into another approved app but not into a personal tab or a public AI chat. For a security team that is a real reduction in leakage from bring-your-own-device sessions, at the cost of a four-portal setup chain (Entra, Defender, Purview, Edge management service) that fails quietly if one link is missing.

Microsoft documents the Not configured mode as enforcing no boundary, so if nobody acts nothing changes. Once it is on, expect support calls: blocks are silent on the Purview path, screenshots stop working on protected pages, and Microsoft's DLP page says Edge disables developer tools and blocks apps opening in native clients when managed-app policies apply.

## Risk assessment

**Data exposure**
- The feature reduces exposure rather than adding it. What stays open: on the E5 path, Screen Capture protection does not block screenshots globally, and the global DisableScreenshots policy does not block OS-level tools such as the Windows Snipping Tool.
- Managed-app DLP policies apply only in the Edge work profile; Microsoft says they do not apply to personal or InPrivate profiles unless the work profile that opened the InPrivate window has a policy applied, so the Defender **Enforce usage** setting matters.

**Security & identity**
- The E5 path depends on a Conditional Access policy using Conditional Access App Control with a custom policy. A user or app outside that policy is outside the boundary, because Microsoft says the user and the app must both be in scope of all prerequisites.

**Autonomy & actions**
- No change: the feature takes no action beyond blocking clipboard and screen capture operations.

**Change & support**
- Blocks on the Purview path are silent, so users may report a broken paste rather than a policy.
- If the Copy rule includes actions Edge cannot enforce in-browser, tabs fall back to *.mcas.ms proxy URLs.
- A manually created Defender session policy conflicts with the one the Purview policy triggers; Microsoft's fix is to delete the manual policy.
- Developer tools are disabled and native-client launches blocked for managed apps under these policies, in audit and block modes.

## Cost and licensing

The Protected Clipboard page's requirements table gives the licences by path:

- **Purview path (E5):** Microsoft 365 E5, or the E5 Compliance / E5 Security add-on, for Purview DLP and Defender for Cloud Apps session controls; Microsoft Defender for Cloud Apps for the in-browser protection toggle; Entra ID P1+ for the Conditional Access policy.
- **Work-profile path (E3):** Microsoft 365 E3 with Intune MAM.
- **Both:** the latest Microsoft Edge for Business and access to the Edge management service.

Microsoft publishes no separate licence, price or meter for Protected Clipboard itself at the time of writing (December 2026), and the page is a preview page, so the licensing may change at general availability. The indirect cost is admin time across four portals and helpdesk time for silent blocks.

## Scope

- **Users:** those targeted by the Purview DLP policy (and the Conditional Access policy) on the E5 path, or by the Intune app protection policy on the E3 path, signed in to the Edge for Business work profile.
- **Platforms:** the roadmap lists Web. Microsoft's DLP page says managed-app policies apply to Edge for Business on Windows 10/11 and macOS desktop devices.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). Defender for Cloud Apps in-browser protection is documented as available only to commercial tenants.
- **Status:** roadmap In development, target December CY2026; Learn page marked Preview.
- **Propagation:** browser policies typically apply within about an hour and can take up to a day.
- **Prerequisite:** at least one targeted user must sign in through the Conditional Access policy before apps appear in Defender's Conditional Access App Control list; until then the Purview policy does not enforce.

## Governance guidance

### Before rollout
- Decide which path fits: the Purview per-app boundary (E5) or the Intune work-profile boundary (E3), and confirm the licences in the requirements table.
- Choose the mode per scenario: Tab-Only for strict isolation, Shared Boundary or Hybrid where users copy between several managed apps.
- Create the Conditional Access policy with Conditional Access App Control for a pilot group, then have one pilot user sign in so the apps register in Defender.
- Turn on Edge for Business browser protection in the Defender portal with Enforce usage set to Allow access only from Edge.
- Warn the helpdesk that pastes fail silently and screenshots are blocked on protected pages.

### At rollout
- Create the Purview DLP policy for Managed cloud apps with a Copy rule, targeting the same apps as the Conditional Access policy.
- Turn on Protected Clipboard in an Edge management service configuration policy, pick the enforcement mode and assign it to the pilot group.
- Check edge://policy/ in a pilot user's work profile after propagation, and test a paste from a managed app into an unmanaged tab.

### After rollout
- Review policy outcomes in the Microsoft Defender portal, as Microsoft's procedure directs.
- Watch for tabs redirecting to *.mcas.ms and remove actions Edge cannot enforce in-browser if that is not intended.
- Delete any manually created Defender session policy that overlaps the one Purview triggers.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Protected Clipboard is on and which enforcement mode applies</strong><br><small>Group</small><br><small class="controls__note">Edge management service. Turning it on also turns on Screen Capture protection by default. Modes: Tab-Only, Shared Boundary, Hybrid. Preview.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › configuration policy › Customization settings › Security settings › Protected Clipboard <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which managed cloud apps and users form the trusted boundary, via a DLP Copy rule</strong><br><small>User</small><br><small class="controls__note">Block or Audit on Copy decides which apps join the boundary in each mode. Rule condition must be Device is managed or Device is unmanaged.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>DLP › Policies › Create policy › Location › Managed cloud apps › Activity › Copy › Enforcement <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Edge for Business in-browser protection is on and users must use Edge</strong><br><small>Tenant</small><br><small class="controls__note">Preview. On by default with Do not enforce selected; set Enforce usage to Allow access only from Edge. Commercial tenants only.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>System › Settings › Cloud apps › Conditional access app control › Edge for Business protection › Edge for Business browser protection <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and apps are sent through Conditional Access App Control session controls</strong><br><small>User</small><br><small class="controls__note">The request body is a conditionalAccessPolicy object. Security Administrator or Conditional Access Administrator for delegated access.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Conditional Access › New policy › Session › Use Conditional Access App Control › Use custom policy <a href="https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/identity/conditionalAccess/policies</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Clipboard boundary of the Edge work profile on the E3 Intune MAM path</strong><br><small>User</small><br><small class="controls__note">The request body sets allowedOutboundClipboardSharingLevel (orgDestinationOrgSource or orgDestinationAnySource). Also turns on profile-wide Screen Capture protection.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App Protection Policies › Windows › policy › Data Protection <a href="https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceAppManagement/windowsManagedAppProtections/{windowsManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-windowsmanagedappprotection-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The E5 path is a chain: the Edge management service toggle does nothing on its own, because every mode needs a Purview rule using the Copy configuration, and the Purview policy does not enforce until the Conditional Access policy and Defender's Edge for Business protection are in place. Microsoft's troubleshooting table names the symptoms of a broken link: a **Conditional Access policy not found** or **Edge for Business settings not found** banner in Purview, or a greyed-out **Managed cloud apps** location.

The Graph call for Conditional Access needs the Security Administrator or Conditional Access Administrator role for delegated access. Microsoft Learn documents no Edge browser policy or API for the Protected Clipboard toggle at the time of writing (December 2026), so it is set in the Microsoft 365 admin center. See [/concepts/conditional-access/](/concepts/conditional-access/) and [/concepts/endpoint-dlp/](/concepts/endpoint-dlp/) for the surrounding mechanisms.

## Open questions

- Will the three modes, and the automatic coupling of Screen Capture protection to the toggle, stay the same when the roadmap item reaches general availability? Watch the Protected Clipboard Learn page.
- Will Microsoft publish an Edge browser policy or API for the Protected Clipboard toggle and mode, so it can be set outside the Edge management service?
- Will the licensing in the preview requirements table change at general availability, for example a separate entitlement for Protected Clipboard?
- How will blocked pastes appear in Purview activity reporting and Defender, so a helpdesk can tell a policy block from a fault?

<!-- rationale
risk: Low. Left in its Not configured mode, Microsoft documents that data moves freely and no boundary is enforced, so today's behaviour continues; the exposure only changes once an admin turns it on.
cost: Medium. The Purview path needs Microsoft 365 E5 (or the E5 Compliance / E5 Security add-on), Defender for Cloud Apps and Entra ID P1+; the E3 path needs Microsoft 365 E3 with Intune MAM. No separate price is published.
impact: Medium. Only the users and apps an admin puts in scope notice it: copy and paste outside the boundary fails, and screenshots are blocked where a Copy:Block rule applies.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: opening paragraph / behaviour: Protected Clipboard permits outside data to be pasted into the boundary, without qualifying this by implementation path or Intune option. | Found: Option 1: Copy/paste is restricted to the protected Edge for Business work profile. Option 2: Copy/paste is restricted to the protected Edge for Business work profile, but users can paste data into the browser from unprotected locations. | Fix: Replace the opening sentence with: 'On the Purview path, Protected Clipboard lets Microsoft Edge for Business block pastes outside an administrator-defined boundary while allowing outside data to be pasted in.' The Intune path permits inbound pastes from unprotected locations only with the org-destinations/any-sources option. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: The feature takes no action beyond blocking clipboard and screen capture operations. | Found: Developer Tools Protection: Restricts access to DevTools when MAM policies are active. These controls are enforced when the cut/copy/paste Intune policy is set to any blocking setting (i.e. not “All destinations and sources”). | Fix: Remove the sentence 'No change: the feature takes no action beyond blocking clipboard and screen capture operations.' The documented Intune clipboard configuration also activates Developer Tools Protection. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: DLP > Policies > Create policy > Location > Managed cloud apps > Activity > Copy > Enforcement is the complete route to the Copy rule. | Found: Select Enterprise apps and Devices. Select Custom from the Categories list and then Custom policy from the Regulations list. On the Customize advanced DLP rules page, select + Create rule. | Fix: Replace the route with 'Data loss prevention > Policies > Create policy > Enterprise apps and Devices > Custom > Custom policy > Managed cloud apps > Create or customize advanced DLP rules > Customize advanced DLP rules > Create rule > Activity > Copy > Enforcement'. The policy-type, template and Create rule choices come from https://learn.microsoft.com/purview/dlp-create-policy-prevent-cloud-sharing-from-edge-biz; the Copy/Enforcement steps come from the already cited Protected Clipboard page. | Source: https://learn.microsoft.com/purview/dlp-create-policy-prevent-cloud-sharing-from-edge-biz
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].api; controls[3].note; Governance controls table / command: POST /v1.0/identity/conditionalAccess/policies can create the Conditional Access policy and configure its session control. | Found: POST https://graph.microsoft.com/v1.0/identity/conditionalAccess/policies; "sessionControls": { "applicationEnforcedRestrictions": null, "persistentBrowser": null, "cloudAppSecurity": { "cloudAppSecurityType": "blockDownloads", "isEnabled": true } | Fix: Keep the call unchanged. Replace the first sentence of controls[3].note with 'The request body sets sessionControls.cloudAppSecurity.' The creation reference and https://learn.microsoft.com/graph/api/resources/conditionalaccesssessioncontrols?view=graph-rest-1.0 document that deciding property; naming only conditionalAccessPolicy does not identify it. | Source: https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0
- [supported, minor] controls[4].ui; Governance controls table / admin-path: Intune admin center > Apps > App Protection Policies > Windows > policy > Data Protection reaches the clipboard configuration page. | Found: Go to Apps → App Protection Policies → Windows. Modify the App Protection Policy you’ve configured for users receiving MAM policies. Under Data Protection, configure: Option 1: Allow cut/copy/paste between org destinations and org sources. | Fix: Complete the path as 'Apps > App Protection Policies > Windows > policy > Data Protection > Allow cut/copy/paste between org destinations and org sources'. In the note, identify 'Allow cut/copy/paste between org destinations and any sources' as the alternative that allows pasting from unprotected locations, as documented at the existing docs URL. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs readers to review Defender policy outcomes and delete overlapping manual Defender session policies, but neither control has a table row. | Found: Review policy outcomes in the Microsoft Defender portal; Delete any manually created Defender session policy that overlaps the one Purview triggers. The table covers clipboard, DLP Copy, browser protection, Conditional Access and Intune clipboard settings, not these two controls. | Fix: The After rollout steps for reviewing Defender outcomes and deleting manual Defender session policies have no matching controls-table rows. Do not add rows as part of this correction; remove these two checklist instructions, retaining the already supported manual-policy conflict explanation under Risk assessment.
-->
