---
title: "Microsoft Copilot app on iPhone and iPad: create documents by describing them to Copilot Chat in Create"
slug: "m365-copilot-copilot-chat-centered-experience-for-creating-new-documents-in-the-m365-copil"
roadmapId: 500632
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Create in the Microsoft 365 Copilot app (now Microsoft Copilot) on iPhone and iPad becomes chat-centred: users describe a document in a prompt. Launched; no separate admin switch is documented, so user communication is the main task."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "add-on"
  notes: "AI-powered features in the Search and Create modules require a Microsoft 365 Copilot licence. Microsoft's Copilot overview describes Microsoft 365 Copilot (Premium) as the add-on licensed experience. No separate licence specific to this interface change is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-copilot-app","copilot-create","copilot-chat","m365-copilot","ios","mobile","intune-app-protection"]
sources:
  - title: "Microsoft 365 Roadmap item 500632"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500632"
    kind: "roadmap"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Intune Protected Apps"
    url: "https://learn.microsoft.com/intune/app-management/ref-protected-apps"
    kind: "learn"
  - title: "How to Create and Assign App Protection Policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "Which apps an iOS/iPadOS app protection policy targets, such as Microsoft Copilot (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-generative-ai-skills-for-create-in-m365-copilot-app-for-government-clouds","m365-copilot-copilot-chat-apply-your-brand-kit-and-style-to-visual-creations-506755","m365-copilot-initiate-copilot-chat-by-sharing-files-to-the-m365-copilot-app-on-iphone-and","brand-kits"]
controls:
  - governs: "Separate on/off switch for the chat-centred Create experience"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft's Copilot settings page says built-in Create features aren't configured individually."
  - governs: "Which apps an iOS/iPadOS app protection policy targets, such as Microsoft Copilot"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    note: "Covers the whole Microsoft Copilot app, not Create alone. The request body sets apps. Data protection settings are set on later pages; the policy applies once assigned to user groups."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-12"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-03"
    note: "New briefing: chat-centred Create on iPhone and iPad, launched; no Create switch documented, Intune app protection for the Microsoft Copilot app on iOS noted."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: removed the unsupported claim that the chat prompt replaces earlier Create screens, narrowed what Copilot Chat (Basic) can use, added the Basics step to the Intune path, and removed the save-copies checklist step."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected licensing: AI-powered Create features require a Microsoft 365 Copilot licence (service description), so the model is now add-on; replaced the licence-tier open question."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "1c74cd8181298b6a2f3a2ac305860d60"
---

## What's changing

In the Create experience of the Microsoft 365 Copilot app on iPhone and iPad, users start a new document by describing it to Copilot in a chat prompt. Microsoft has since renamed the app: its Copilot overview says "The Microsoft 365 Copilot app is now called Microsoft Copilot".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description: "users will see a chat-centered experience to create documents, enabling them to describe the document they want to create in a prompt." The roadmap item does not say which document types Create produces this way, where the finished document is saved, or what happens to documents created before the change.

The roadmap item is **Launched** and in **General Availability**, with a target of September CY2025, for the Worldwide (Standard Multi-Tenant) cloud on iOS. It is not listed for the US Government clouds.

## Why it matters

This is a change to the user interface of a tool people already have, not a new capability for administrators to switch on. The roadmap says users "will see" the chat-centred experience, and Microsoft's Copilot settings page says built-in Create features are not configured individually, so iPhone and iPad users of Create have it without an administrator doing anything. Expect questions about the prompt-first flow, and update mobile how-to material for Create.

The governance questions are the ones that already apply to Copilot on a managed phone: whether the Microsoft Copilot app is under an Intune app protection policy, and what that policy lets users do with the documents they produce.

## Risk assessment

**Data exposure**
- Users can type or paste work content into the prompt that describes the document. Microsoft has not described what Create on iOS can read beyond the prompt; the Copilot overview says Copilot Chat (Basic) can use organisational content explicitly provided with a prompt.
- Where the generated document is stored is not documented for this feature. On unmanaged or personal devices, the Intune app protection policy targeting Microsoft Copilot on iOS is the documented control over saving and sharing org data from the app (controls table).

**Security & identity**
- No change documented: the feature runs inside the existing Microsoft Copilot app and its sign-in.

**Autonomy & actions**
- No change documented: the user describes a document and Copilot drafts it; the roadmap describes no action taken without the user.

**Change & support**
- Other platforms are not part of this roadmap item.

## Cost and licensing

- **Licence:** AI-powered features in the Search and Create modules require a Microsoft 365 Copilot licence, according to Microsoft's [Microsoft Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot). Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Microsoft 365 Copilot (Premium) as the add-on licensed experience. No separate licence specific to this interface change is published.
- **Meter:** no meter or credit rate for this feature is published at the time of writing (December 2026). The overview notes that some Copilot Chat features are subject to fair use limits.
- **Indirect costs:** updating mobile training material and handling user questions.

## Scope

- **Users:** people who use Create in the Microsoft Copilot app (formerly the Microsoft 365 Copilot app) on iPhone and iPad.
- **Platforms:** iOS, as the roadmap record lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant) only on the roadmap record.
- **Rollout:** Launched, General Availability, target September CY2025.
- **Configuration:** Microsoft's Copilot settings page says built-in Create features aren't configured individually; the documented Create setting is a Cloud Policy that makes organisation brand kits available in Create.

## Governance guidance

### Before rollout
- Confirm with the mobile team whether an Intune app protection policy targets Microsoft Copilot on iOS (Microsoft Intune admin center > Apps > Protection).

### At rollout
- Tell iPhone and iPad users that Create now starts from a chat prompt describing the document they want.
- Update mobile how-to guides to describe the prompt-first flow.

### After rollout
- Test where a document created through Create on iOS is saved, and whether the app protection policy treats it as org data, before relying on the policy for these files.
- Watch Message center and the Microsoft 365 Copilot release notes for a Learn page or an admin setting for Create.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate on/off switch for the chat-centred Create experience</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's Copilot settings page says built-in Create features aren't configured individually.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which apps an iOS/iPadOS app protection policy targets, such as Microsoft Copilot</strong><br><small>App</small><br><small class="controls__note">Covers the whole Microsoft Copilot app, not Create alone. The request body sets apps. Data protection settings are set on later pages; the policy applies once assigned to user groups.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's Copilot settings page says "Built-in Create features aren't configured individually", so the chat-centred Create experience has no on/off switch of its own in the Microsoft 365 admin center. Intune app protection is a control on the whole Microsoft Copilot app on iOS, not on Create: the Intune protected apps list shows Microsoft Copilot on iOS supporting core app protection policy settings and Save copies of org data. A policy takes effect only once assigned to a group of users. Intune's guidance also says that when a user creates a new file it is considered a personal file, so test how documents made in Create are classed before relying on the policy for them. Creating app protection policies through Microsoft Graph needs an active Intune licence for the tenant.

## Open questions

- Where is a document created through Create on iPhone and iPad saved, and in which file format? Watch the Microsoft Copilot support pages and the Microsoft 365 Copilot release notes.
- Can chat-centred Create on iOS draw on organisational content beyond the prompt?
- Will Microsoft add a tenant setting to turn off or limit Create, given that built-in Create features are not configured individually today?
- Are documents produced by Create treated as org data or as new personal files by Intune app protection policies?

<!-- rationale
risk: Low. The change redesigns how users start a document in Create on iOS; Microsoft has documented no new data source, connector or autonomous action for it.
cost: Low. AI-powered Create features require a Microsoft 365 Copilot licence; this change redesigns the interface for existing Create users. No separate licence or meter for this feature is published. The cost is help-desk and communication time.
impact: Medium. Anyone who uses Create in the Microsoft Copilot app on iPhone or iPad sees a different, prompt-first way to start a document.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The Microsoft Copilot service description requires a Microsoft 365 Copilot licence for AI-powered Search and Create features. | Found: Microsoft Copilot App: AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot license. | Fix: Keep the requirement attributed to the service description. Add to Cost and licensing: "Microsoft's Create support page gives different guidance: work or school accounts without a Microsoft Copilot licence can still use Create, but quality and performance might vary with service availability." Cite and add to sources https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app, which states: "Work or school accounts without a Microsoft Copilot license can still use Create, but quality and performance might vary with service availability." | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] Governance guidance: Before rollout / admin-path: Microsoft Intune admin center > Apps > Protection is the page from which to check an existing policy's app targeting. | Found: Select Apps > Protection. ... In the Protection pane, select the policy you want to change. ... select Properties. ... Next to the section titled Apps, select Edit. | Fix: Complete the checklist route: "Confirm with the mobile team whether an Intune app protection policy targets Microsoft Copilot on iOS (Microsoft Intune admin center > Apps > Protection > policy > Properties > Apps > Edit > Target policy to)." Keep the existing source https://learn.microsoft.com/intune/app-management/protection/create-policy. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
- [contradicted, minor] front matter: action; summary; Why it matters; Governance guidance / consistency: The action rating none is consistent with the briefing's recommendation to communicate this automatically arriving interface change. | Found: action: "none"; summary: "user communication is the main task"; Governance guidance: "Tell iPhone and iPad users" and "Update mobile how-to guides". The standard assigns prepare to low-risk, low-cost changes that arrive anyway and need communication. | Fix: Set action to "prepare". Retain the existing user communication and mobile how-to guidance.
-->
