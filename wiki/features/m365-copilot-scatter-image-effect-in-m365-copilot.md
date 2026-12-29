---
title: "Microsoft 365 Copilot: Scatter effect in the image editor in Copilot Chat and Create"
slug: "m365-copilot-scatter-image-effect-in-m365-copilot"
roadmapId: 537288
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "The image editor in Copilot Chat and the Create module in the Microsoft Copilot app now offers a Scatter effect for AI-generated or uploaded images. It is launched, Microsoft documents no setting for the effect itself, and the main task is telling users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "The Microsoft 365 Copilot service description says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot licence; Microsoft's Create support guide says work or school accounts without a Microsoft Copilot license can still use Create. Neither names a Scatter-specific licence."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["m365-copilot","copilot-chat","copilot-create","image-generation"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 537288"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537288"
    kind: "roadmap"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources#imagegeneration-resource-type"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Get started with Create in the Microsoft Copilot app"
    url: "https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app"
    kind: "docs"
  - title: "Whether users can use supported Copilot image-generation experiences (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions"
    kind: "learn"
  - title: "Whether users can use supported Copilot image-generation experiences (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-chat-apply-your-brand-kit-and-style-to-visual-creations","m365-copilot-copilot-chat-apply-your-brand-kit-and-style-to-visual-creations-506755","m365-copilot-image-effects-in-m365-copilot","image-generation"]
controls:
  - governs: "Whether users can use the Scatter effect or other individual built-in Create features"
    scope: "tenant"
    ui: null
    api: null
    note: "The Copilot settings page says built-in Create features aren't configured individually."
  - governs: "Whether users can use supported Copilot image-generation experiences"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Copilot actions > Copilot image generation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Not documented to cover Scatter. API: preview TCM applyOnce on the OCPS microsoft.copilot.imagegeneration resource (tenant-level policies only), not documented as the same toggle; see notes. Role: AI Administrator."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-16"
roadmapModified: "2026-03-19T23:30:43"
changes:
  - date: "2026-12-04"
    note: "New briefing: the Scatter image effect in the Copilot Chat image editor and Create, with the Copilot image generation setting and the licence note for Create."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 31 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 38 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected the image-generation row: added its preview Microsoft Graph automation (Tenant Configuration Management applyOnce); named the Microsoft Copilot app; added the Create support guide's licence note."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 53
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "46b1261f58dc92e5e5a5d6f03d8e8d48"
---

## What's changing

Microsoft 365 Copilot adds a Scatter image effect. The Microsoft 365 Copilot release notes describe it as an effect that helps users "apply a modern, stylized look to AI-generated or uploaded images", and say the image editor in Copilot Chat and the Create module now includes it. A user generates an image in Chat, selects the image to open the editor and applies the effect, or uses it in the Create module.

The effect is something each user chooses to apply. The Learn page for Copilot settings says built-in Create features aren't configured individually, and Microsoft documents no setting for this effect on its own.

The roadmap item is Launched for General Availability, with a target of February CY2026, on Android, Desktop, iOS, Mac and Web in the Worldwide (Standard Multi-Tenant) cloud. The release notes list it among updates released between March 10, 2026 and March 24, 2026, on Android, Windows, iOS, Mac and Web.

## Why it matters

For most tenants this is a cosmetic addition to an image editor users already have. It changes nothing about what Copilot can read or where images go, as far as Microsoft has described it. The practical effect is support load: users will see a new option and may ask about it.

If nobody acts, the effect is there for users of the image editor to apply or ignore. Tenants that restrict AI image generation should note that the effect also applies to uploaded images, and Microsoft has not said whether the Copilot image generation setting removes it.

## Risk assessment

**Data exposure**
- No change described: the effect works on an image the user has already generated or uploaded, and Microsoft describes no new data source.

**Security & identity**
- No change: Microsoft describes no new permission, sign-in or connection for the effect.

**Autonomy & actions**
- No change: the user selects the effect; nothing is applied without the user choosing it.

**Change & support**
- Users get a new option in the image editor in Copilot Chat and in Create. Built-in Create features aren't configured individually, so an organisation that wants to withhold the effect has no switch documented for it; the **Copilot image generation** setting governs image generation, and its reach over editor effects on uploaded images is not documented.

## Cost and licensing

- **Licence:** the Microsoft 365 Copilot service description says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot licence. Microsoft's Create support guide also says work or school accounts without a Microsoft Copilot license can still use Create, although quality and performance might vary with service availability; its account table lists Edit an image as available to work or school accounts. The pages differ on general Create entitlement, and neither names a Scatter-specific licence. Whether the Scatter effect counts as one of those features, and whether Copilot Chat users without that licence see it in the image editor, is not yet published.
- **Meter:** Microsoft publishes no meter or credit rate for the Scatter effect.
- **Indirect cost:** a short note to users and the service desk.

## Scope

- **Users:** users of the image editor in Copilot Chat and of the Create module in the Microsoft Copilot app, subject to the licence note under Cost and licensing.
- **Platforms:** the roadmap item lists Android, Desktop, iOS, Mac and Web; the release notes list Android, Windows, iOS, Mac and Web.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Roles:** the Copilot settings page names AI Administrator as an appropriate role for Copilot settings in the Microsoft 365 admin center; Global Reader can view but not change them.
- **Rollout:** Launched; released between March 10, 2026 and March 24, 2026 according to the release notes.

## Governance guidance

### Before rollout
- Tell the service desk that the Scatter effect is a built-in option in the image editor in Copilot Chat and in Create, not an add-in.
- Decide whether the **Copilot image generation** setting matches your policy on AI-generated images, noting that Microsoft has not said whether it removes the Scatter effect.

### At rollout
- Confirm with a test account that holds your users' licence whether the Scatter effect appears in the Copilot Chat image editor and in Create.

### After rollout
- Watch the Microsoft 365 Copilot release notes and the Copilot settings page for a control over individual Create features.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use the Scatter effect or other individual built-in Create features</strong><br><small>Tenant</small><br><small class="controls__note">The Copilot settings page says built-in Create features aren't configured individually.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can use supported Copilot image-generation experiences</strong><br><small>Tenant</small><br><small class="controls__note">Not documented to cover Scatter. API: preview TCM applyOnce on the OCPS microsoft.copilot.imagegeneration resource (tenant-level policies only), not documented as the same toggle; see notes. Role: AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Copilot image generation <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Changing Copilot settings in the Microsoft 365 admin center needs an appropriate admin role such as AI Administrator; Global Reader can view but not change them. The Copilot image generation setting is a general control: its page says it allows or prevents supported image-generation experiences, and it does not say whether that includes editor effects such as Scatter applied to uploaded images.

The automation in the image-generation row is Tenant Configuration Management (TCM), in preview through Microsoft Graph beta. A configuration monitor created with mode set to applyOnce and a baseline whose resources include resourceType microsoft.copilot.imagegeneration, resourceVersion 1, sets properties.value: the string "1" blocks tenant access to Designer Image Generation and "0" retains it. That resource is an Office Cloud Policy Service (OCPS) setting, which TCM supports only in tenant-level policies in the Microsoft 365 Apps admin center; it fails if the setting is configured in a group-level policy there. Its page describes it as controlling tenant access to Designer Image Generation in AppChat, BizChat, Copilot Visual Creator and compliant web Copilot experiences, and does not mention the Copilot actions toggle or image-editor effects such as Scatter. TCM is available only in the global service, not in national clouds. The calling app needs the delegated ConfigurationMonitoring.ReadWrite.All permission, the TCM service principal needs the delegated CopilotPolicySettings.ReadWrite permission, and AI Administrator is the least-privileged role for the signed-in user.

## Open questions

- Does the Scatter effect need a Microsoft 365 Copilot licence in Create and in Copilot Chat, or do Copilot Chat users without that licence see it? Watch the Microsoft 365 Copilot service description.
- Does turning off **Copilot image generation** also remove the Scatter effect, including for uploaded images? Watch the Copilot settings page on Microsoft Learn.
- Will Microsoft add a control over individual built-in Create features such as image effects? Watch Message center and the Copilot settings page.

<!-- rationale
risk: Low. The Scatter effect is a visual style users choose to apply to an image they already generated or uploaded; Microsoft describes no new data access or action.
cost: Low. Microsoft publishes no separate licence or meter for the Scatter effect; the service description ties AI-powered features in the Create module to a Microsoft 365 Copilot licence. The only known cost is telling users and the service desk.
impact: Low. Only users who open the image editor in Copilot Chat or work in the Create module see the new effect, and they choose whether to use it.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; rendered controls table / API and automation; Governance controls / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the imagegeneration setting through an applyOnce baseline. | Found: Create a new configurationMonitor object that runs periodically in the background at a scheduled frequency to detect configuration drift in monitorOnly mode, or applies a desired-state baseline once in applyOnce mode. | Fix: Append to controls[1].note and the matching rendered note: 'The request body sets mode to applyOnce and baseline.resources[].properties.value to "1" (block) or "0" (retain), using resourceType microsoft.copilot.imagegeneration and resourceVersion 1.' The prose already explains these verified properties. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] Governance controls / automation paragraph / availability: TCM is available only in the global service, not in national clouds. | Found: TCM is available only in the global service, not in national clouds. | Fix: Replace the sentence with: 'The TCM remediation/applyOnce guide states global-only availability, while the configuration-monitor endpoint reference also lists US Government L4 and US Government L5 (DOD); the Microsoft pages disagree on national-cloud availability.' Both pages are already cited: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources and https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta. | Source: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources
-->
