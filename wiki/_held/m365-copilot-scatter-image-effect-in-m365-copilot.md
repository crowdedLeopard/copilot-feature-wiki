---
title: "Microsoft 365 Copilot: Scatter effect in the image editor in Copilot Chat and Create"
slug: "m365-copilot-scatter-image-effect-in-m365-copilot"
roadmapId: 537288
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "The image editor in Copilot Chat and the Create module in the Microsoft 365 Copilot app now offers a Scatter effect for AI-generated or uploaded images. It is launched, Microsoft documents no setting for the effect itself, and the main task is telling users."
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
  notes: "The Microsoft 365 Copilot service description says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot licence. Microsoft has not published a licence requirement specific to the Scatter effect, including in the Copilot Chat image editor."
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
  - title: "Whether users can use supported Copilot image-generation experiences (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-chat-apply-your-brand-kit-and-style-to-visual-creations","m365-copilot-copilot-chat-apply-your-brand-kit-and-style-to-visual-creations-506755"]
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
    api: null
    note: "Allows or prevents supported image-generation experiences; not documented to cover editor effects such as Scatter on uploaded images. Role: AI Administrator, for example."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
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
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 38
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "1dc89c25aebbfbe4c1278c8353fdd9e5"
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

- **Licence:** the Microsoft 365 Copilot service description says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot licence. Whether the Scatter effect counts as one of those features, and whether Copilot Chat users without that licence see it in the image editor, is not yet published.
- **Meter:** Microsoft publishes no meter or credit rate for the Scatter effect.
- **Indirect cost:** a short note to users and the service desk.

## Scope

- **Users:** users of the image editor in Copilot Chat and of the Create module in the Microsoft 365 Copilot app, subject to the licence note under Cost and licensing.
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
<tr><td data-label="Control"><strong>Whether users can use supported Copilot image-generation experiences</strong><br><small>Tenant</small><br><small class="controls__note">Allows or prevents supported image-generation experiences; not documented to cover editor effects such as Scatter on uploaded images. Role: AI Administrator, for example.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Copilot actions › Copilot image generation <a href="https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center#configure-copilot-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Changing Copilot settings in the Microsoft 365 admin center needs an appropriate admin role such as AI Administrator; Global Reader can view but not change them. The Copilot image generation setting is a general control: its page says it allows or prevents supported image-generation experiences, and it does not say whether that includes editor effects such as Scatter applied to uploaded images.

## Open questions

- Does the Scatter effect need a Microsoft 365 Copilot licence in Create and in Copilot Chat, or do Copilot Chat users without that licence see it? Watch the Microsoft 365 Copilot service description.
- Does turning off **Copilot image generation** also remove the Scatter effect, including for uploaded images? Watch the Copilot settings page on Microsoft Learn.
- Will Microsoft add a control over individual built-in Create features such as image effects? Watch Message center and the Copilot settings page.

<!-- rationale
risk: Low. The Scatter effect is a visual style users choose to apply to an image they already generated or uploaded; Microsoft describes no new data access or action.
cost: Low. Microsoft publishes no separate licence or meter for the Scatter effect; the service description ties AI-powered features in the Create module to a Microsoft 365 Copilot licence. The only known cost is telling users and the service desk.
impact: Low. Only users who open the image editor in Copilot Chat or work in the Create module see the new effect, and they choose whether to use it.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls: image-generation row, API and automation / absence: Microsoft has not documented automation for controlling supported Copilot image-generation experiences. | Found: Controls tenant access to Designer Image Generation in AppChat, BizChat, Copilot Visual Creator, and compliant web Copilot experiences. | Fix: Replace the automation absence with graph call 'POST /beta/admin/configurationManagement/configurationMonitors', docs https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta. Add to the existing row's note: 'TCM automation is preview and applies only to tenant-level Office Cloud Policy Service image-generation policies in the Microsoft 365 Apps admin center, with this setting absent from group-level policies. Set mode to applyOnce and baseline.resources to resourceType microsoft.copilot.imagegeneration, resourceVersion 1, with properties.value as string 1 to block or 0 to retain access. This documents the OCPS policy, not equivalence to the Copilot-actions toggle or coverage of Scatter editing. TCM remediation/applyOnce is global-service only; the calling app requires delegated ConfigurationMonitoring.ReadWrite.All, the TCM service principal requires delegated CopilotPolicySettings.ReadWrite, and the signed-in user requires AI Administrator.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources#imagegeneration-resource-type and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources alongside the operati… | Source: https://learn.microsoft.com/graph/utcm-copilot-resources#imagegeneration-resource-type
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Scope: Users / behaviour: The app containing Create is named the Microsoft 365 Copilot app. | Found: ### Microsoft 365 Copilot app - **Scatter image effect** [Android, Windows, iOS, Mac, Web] | Fix: Use 'Microsoft Copilot app' when naming the current app in the summary, What's changing and Scope: Users. The already-cited https://learn.microsoft.com/copilot/plan/copilot-overview says: 'The Microsoft 365 Copilot app is now called Microsoft Copilot.' Retain historical roadmap and release-note titles. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The service description says AI-powered Create features are only available with a Microsoft 365 Copilot licence. | Found: AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot license. | Fix: Keep the attributed service-description statement, but append to licensing.notes and the Licence bullet: 'Microsoft's Create support guide also says work or school accounts without a Microsoft Copilot license can still use Create, although quality and performance might vary with service availability; its account table lists Edit an image as available to work or school accounts. The pages differ on general Create entitlement, and neither names a Scatter-specific licence.' Add https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app to sources. Keep the Scatter-specific question rather than resolving the conflicting guidance by inference. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
-->
