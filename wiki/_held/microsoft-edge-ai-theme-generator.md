---
title: "Microsoft Edge: AI theme generator creates browser themes from a text prompt"
slug: "microsoft-edge-ai-theme-generator"
roadmapId: 396289
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge users can type a prompt to generate images and apply one as a browser theme. It is on unless the AIGenThemesEnabled policy is disabled, so decide whether to allow it and tell users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The AIGenThemesEnabled policy page and the Edge release notes that describe the generator name no licence, plan or charge for it."
audiences: ["m365-admin","security","change-adoption"]
tags: ["microsoft-edge","edge-for-business","image-generation","group-policy"]
sources:
  - title: "Microsoft Edge: AI theme generator"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=396289"
    kind: "roadmap"
  - title: "Microsoft Edge Browser Policy Documentation AIGenThemesEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled"
    kind: "learn"
  - title: "Policy filters for the Enterprise personal browser"
    url: "https://learn.microsoft.com/deployedge/edge-learnmore-personal-browser-policies"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-beta-channel"
    kind: "learn"
  - title: "User data and privacy in Microsoft Edge"
    url: "https://learn.microsoft.com/legal/microsoft-edge/privacy"
    kind: "learn"
videos: []
related: ["group-policy","microsoft-edge-upgraded-copilot-new-tab-page"]
controls:
  - governs: "Whether users can generate and apply AI themes in Edge work profiles"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enables DALL-E themes generation"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled"
    api:
      kind: "other"
      call: "Registry value AIGenThemesEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled"
    note: "On when enabled or not configured. Per profile; does not apply to profiles signed in with a Microsoft account. Mandatory only. Windows and macOS, Edge 122 or later."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-10-30T23:15:09"
changes:
  - date: "2026-12-03"
    note: "New briefing: the AI theme generator is on by default and controlled by the AIGenThemesEnabled policy; Learn release notes show it rolling out since Stable 126 while the roadmap still lists it In development."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 41
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "3bd0b817ec223331899692fe92b28d64"
---

## What's changing

Microsoft Edge gets an AI theme generator: a user types a text prompt, Edge generates a series of images to preview as browser themes, and applying one sets the image on the Edge new tab page and applies the image's dominant colour to the browser frame. The roadmap item states that administrators can restrict access with the AIGenThemesEnabled policy.

The policy reference describes the setting as letting users "generate browser themes using DALL-E and apply them to Microsoft Edge". It is on by default: if the policy is enabled or not configured, AI generated themes are enabled; if it is disabled, they are disabled for the organisation. The Beta channel release notes for version 132.0.2957.26 (December 2, 2024) add an entry point in edge://settings/appearance that directs users to a Microsoft page, "AI Theme Generator: Create a Custom Browser Theme". With the policy disabled, that page is still available, but users cannot generate images and see an error message.

The roadmap record lists the item as In development, targeted for February CY2026, for General Availability on the Web platform in the Worldwide (Standard Multi-Tenant) cloud. Microsoft Learn tells a different story: the Stable channel release notes for version 126.0.2592.56 (June 13, 2024) already list the AI theme generator as a controlled feature rollout, and the policy itself is supported from Edge 122 on Windows and macOS. Both are reported here; the record's target date has passed and its status has not moved.

## Why it matters

This is a consumer-style AI feature inside the work browser, on by default. Any work-profile user who reaches the generator can send a text prompt to an image-generation service and restyle their browser, unless the organisation disables AIGenThemesEnabled. For most tenants the outcome is cosmetic, but organisations with an AI acceptable-use policy, or a rule that only approved AI services may receive user input, will want to decide deliberately rather than inherit the default.

The policy has a boundary worth knowing: Microsoft lists it among the policies that apply only to the Edge work browser profile, and the policy page says it does not apply to a profile signed in with a Microsoft account. A decision to disable the generator therefore covers work profiles, not personal profiles on the same device.

## Risk assessment

**Data exposure**
- Users type free text as a prompt, and the policy page says themes are generated using DALL-E. Microsoft's Edge privacy article has no section on the theme generator, so where prompts are processed and retained is not described; disabling AIGenThemesEnabled stops image generation for work profiles.

**Security & identity**
- AIGenThemesEnabled does not apply to profiles signed in with a Microsoft account, and Microsoft lists it as a work browser profile policy that the Enterprise personal browser does not inherit. Expect personal profiles on managed devices to stay outside this control.

**Autonomy & actions**
- No change: the generator acts only when a user enters a prompt and chooses to apply a theme.

**Change & support**
- Users who apply a generated theme get a different new tab page image and frame colour, which can confuse help desk staff comparing screenshots. If the policy is disabled, users who follow the settings entry point see an error message rather than a missing option, so tell them why.

## Cost and licensing

**Licence.** Not yet published. The AIGenThemesEnabled policy page and the Edge release notes that announce the generator name no licence, plan or charge for it.

**Meter.** No meter or per-image charge is documented for the generator at the time of writing (December 2026).

**Indirect costs.** Admin time to decide on the policy and deploy it through Group Policy or the registry, and a short user communication if it is disabled.

## Scope

- **Platforms:** the policy is supported on Windows and macOS from Edge 122; Android and iOS are not supported. The roadmap record lists the Web platform.
- **Profiles:** the policy is per profile, applies to work browser profiles, and does not apply to profiles signed in with a Microsoft account.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** a controlled feature rollout from Stable 126, according to the release notes; the roadmap still shows In development with a February CY2026 target.
- **Configuration:** the policy can be set as mandatory only (not recommended) and supports dynamic policy refresh.

## Governance guidance

### Before rollout
- Decide, with whoever owns the AI acceptable-use policy, whether users may send prompts to the DALL-E-based theme generator from work profiles.
- Check the Edge version on managed Windows and macOS devices; the AIGenThemesEnabled policy needs Edge 122 or later.
- Draft a short note for users explaining the error message they will see in the generator if the policy is disabled.

### At rollout
- Set AIGenThemesEnabled to Disabled through Group Policy (Administrative Templates > Microsoft Edge > Enables DALL-E themes generation) or the registry value if the organisation does not allow the generator; leave it Enabled or not configured to allow it.
- Confirm the policy has reached a test device by checking that the generator returns an error for a work profile.

### After rollout
- Check whether users on managed devices still reach the generator from personal profiles signed in with a Microsoft account, which the policy does not cover.
- Recheck the policy reference and the roadmap item, which still lists the feature as In development, for any change to the policy or the underlying image model.
- See /concepts/group-policy/ for how Group Policy settings reach users and computers.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can generate and apply AI themes in Edge work profiles</strong><br><small class="controls__note">On when enabled or not configured. Per profile; does not apply to profiles signed in with a Microsoft account. Mandatory only. Windows and macOS, Edge 122 or later.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enables DALL-E themes generation <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AIGenThemesEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/aigenthemesenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

AIGenThemesEnabled is the one documented control for this feature. It is a mandatory policy only (it cannot be set as recommended), it is per profile, and the policy page lists it as supporting dynamic policy refresh. It does not apply to profiles signed in with a Microsoft account, and Microsoft lists it among the work browser profile policies that the Enterprise personal browser does not inherit. On macOS the same setting is the preference key AIGenThemesEnabled.

## Open questions

- Where are theme prompts and generated images processed and stored, and do enterprise data protection terms apply to them? Watch the Edge privacy article and the policy page.
- Is the generator reachable from the Enterprise personal browser on managed devices, where AIGenThemesEnabled does not apply?
- Will the generator keep using DALL-E, as the policy name says, or move to another image model? Watch the AIGenThemesEnabled policy page.
- Why does the roadmap item still show In development with a February CY2026 target when the Stable 126 release notes list the feature as a controlled rollout? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. The generator changes the new tab page image and browser frame colour, and one policy, AIGenThemesEnabled, turns it off; the remaining exposure is the prompt text users type, whose handling Microsoft Learn does not describe.
cost: Low. The only cost the sources show is admin time to decide on and deploy the AIGenThemesEnabled policy and tell users; licensing for the generator is not yet published.
impact: Low. The new tab page image and browser frame colour change only for users who choose to generate and apply a theme.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: first paragraph / availability: Any work-profile user who reaches the generator can send a prompt and generate themes unless the organisation disables AIGenThemesEnabled. | Found: You must be signed in to Edge with a personal Microsoft account. Upon clicking 'Create theme', we will use the signed-in account for generation. | Fix: Replace the sentence beginning 'Any work-profile user' with: 'The policy reference says AI-generated themes are enabled when AIGenThemesEnabled is enabled or not configured. However, the linked generator currently requires Edge sign-in with a personal Microsoft account and uses that account for generation; policy enablement alone does not establish access for work-account users.' Cite https://www.microsoft.com/en-us/edge/create-a-theme. | Source: https://www.microsoft.com/en-us/edge/create-a-theme
-->
