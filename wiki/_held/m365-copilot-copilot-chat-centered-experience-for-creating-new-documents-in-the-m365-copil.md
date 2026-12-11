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
  model: "included"
  notes: "Microsoft's Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licenses and is reached through the Microsoft Copilot app on mobile. Microsoft has not published whether the chat-centred Create experience differs by Copilot licence tier."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-copilot-app","copilot-create","copilot-chat","m365-copilot","ios","mobile","intune-app-protection"]
sources:
  - title: "Microsoft 365 Roadmap item 500632"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500632"
    kind: "roadmap"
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
      path: "Apps > Protection > Create policy > iOS/iPadOS > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    note: "Covers the whole Microsoft Copilot app, not Create alone. The request body sets apps. Data protection settings are set on later pages; the policy applies once assigned to user groups."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-03"
    note: "New briefing: chat-centred Create on iPhone and iPad, launched; no Create switch documented, Intune app protection for the Microsoft Copilot app on iOS noted."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 43
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "68ff096895c98759c65ee8d606a800a4"
---

## What's changing

In the Create experience of the Microsoft 365 Copilot app on iPhone and iPad, users start a new document by describing it to Copilot in a chat prompt, rather than through the previous Create screens. Microsoft has since renamed the app: its Copilot overview says "The Microsoft 365 Copilot app is now called Microsoft Copilot".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description: "users will see a chat-centered experience to create documents, enabling them to describe the document they want to create in a prompt." The roadmap item does not say which document types Create produces this way, where the finished document is saved, or what happens to documents created before the change.

The roadmap item is **Launched** and in **General Availability**, with a target of September CY2025, for the Worldwide (Standard Multi-Tenant) cloud on iOS. It is not listed for the US Government clouds.

## Why it matters

This is a change to the user interface of a tool people already have, not a new capability for administrators to switch on. The roadmap says users "will see" the chat-centred experience, and Microsoft's Copilot settings page says built-in Create features are not configured individually, so iPhone and iPad users of Create have it without an administrator doing anything. Expect questions from users who learned the earlier Create screens, and update any mobile how-to material that shows them.

The governance questions are the ones that already apply to Copilot on a managed phone: whether the Microsoft Copilot app is under an Intune app protection policy, and what that policy lets users do with the documents they produce.

## Risk assessment

**Data exposure**
- Users can type or paste work content into the prompt that describes the document. Microsoft has not described what Create on iOS can read beyond the prompt; the Copilot overview says Copilot Chat (Basic) uses organisational content only when the user provides it with the prompt.
- Where the generated document is stored is not documented for this feature. On unmanaged or personal devices, the Intune app protection policy targeting Microsoft Copilot on iOS is the documented control over saving and sharing org data from the app (controls table).

**Security & identity**
- No change documented: the feature runs inside the existing Microsoft Copilot app and its sign-in.

**Autonomy & actions**
- No change documented: the user describes a document and Copilot drafts it; the roadmap describes no action taken without the user.

**Change & support**
- Users who know the earlier Create screens will meet a prompt-first flow on iPhone and iPad only; other platforms are not part of this roadmap item, so expect the experience to differ between a user's phone and desktop.

## Cost and licensing

- **Licence:** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Copilot Chat (Basic) "is the standalone baseline experience included with eligible Microsoft 365 licenses" and lists the Microsoft Copilot app (web, desktop, mobile) as a way to reach it. Microsoft 365 Copilot (Premium) is the add-on licensed experience. Microsoft has not published whether chat-centred Create on iOS behaves differently for users with and without the Premium licence.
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
- Decide, for unmanaged iPhones and iPads, whether users may save copies of org data from Microsoft Copilot, and set that in the app protection policy.

### At rollout
- Tell iPhone and iPad users that Create now starts from a chat prompt describing the document they want.
- Replace screenshots of the earlier Create screens in mobile how-to guides.

### After rollout
- Test where a document created through Create on iOS is saved, and whether the app protection policy treats it as org data, before relying on the policy for these files.
- Watch Message center and the Microsoft 365 Copilot release notes for a Learn page or an admin setting for Create.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate on/off switch for the chat-centred Create experience</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's Copilot settings page says built-in Create features aren't configured individually.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which apps an iOS/iPadOS app protection policy targets, such as Microsoft Copilot</strong><br><small>App</small><br><small class="controls__note">Covers the whole Microsoft Copilot app, not Create alone. The request body sets apps. Data protection settings are set on later pages; the policy applies once assigned to user groups.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's Copilot settings page says "Built-in Create features aren't configured individually", so the chat-centred Create experience has no on/off switch of its own in the Microsoft 365 admin center. Intune app protection is a control on the whole Microsoft Copilot app on iOS, not on Create: the Intune protected apps list shows Microsoft Copilot on iOS supporting core app protection policy settings and Save copies of org data. A policy takes effect only once assigned to a group of users. Intune's guidance also says that when a user creates a new file it is considered a personal file, so test how documents made in Create are classed before relying on the policy for them. Creating app protection policies through Microsoft Graph needs an active Intune licence for the tenant.

## Open questions

- Where is a document created through Create on iPhone and iPad saved, and in which file format? Watch the Microsoft Copilot support pages and the Microsoft 365 Copilot release notes.
- Do users with Copilot Chat (Basic) and users with Microsoft 365 Copilot (Premium) get the same chat-centred Create experience, and can it draw on organisational content beyond the prompt?
- Will Microsoft add a tenant setting to turn off or limit Create, given that built-in Create features are not configured individually today?
- Are documents produced by Create treated as org data or as new personal files by Intune app protection policies?

<!-- rationale
risk: Low. The change redesigns how users start a document in Create on iOS; Microsoft has documented no new data source, connector or autonomous action for it.
cost: Low. Copilot Chat in the Microsoft Copilot app is included with eligible Microsoft 365 licences; no separate licence or meter for this feature is published. The cost is help-desk and communication time.
impact: Medium. Anyone who uses Create in the Microsoft Copilot app on iPhone or iPad sees a different, prompt-first way to start a document.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing; Why it matters; Risk assessment: Change & support; Governance guidance / behaviour: The chat prompt replaces previous Create screens used to start documents. | Found: Searched: '"Create" "Copilot" "iPhone" "previous"' and '"Copilot" "Create" "iPhone" "documents" "chat-centered"'; opened 2025 release notes and searched Create screens, Create experience, chat.centered, describe the document and 500632; no matching history. | Fix: Remove 'rather than through the previous Create screens'. Replace 'Expect questions from users who learned the earlier Create screens' with 'Expect questions about the prompt-first flow'. Replace the Change & support bullet with 'Other platforms are not part of this roadmap item.' Replace the screenshot bullet with 'Update mobile how-to guides to describe the prompt-first flow.'
- [contradicted, blocker] Risk assessment: Data exposure, first bullet / behaviour: Copilot Chat (Basic) uses organisational content only when the user provides it with the prompt. | Found: Use Copilot Chat in select Microsoft 365 apps like Teams and Outlook with content you have open. In this context, Copilot Chat is aware of your open content and can use it instead of requiring you to copy and paste information or upload a file. | Fix: Replace 'the Copilot overview says Copilot Chat (Basic) uses organisational content only when the user provides it with the prompt' with 'the Copilot overview says Copilot Chat (Basic) can use organisational content explicitly provided with a prompt'. The same section also lists open-app content and pay-as-you-go work-data agents, so do not present prompt-supplied content as its exclusive data source. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: App targeting is reached in Microsoft Intune admin center through Apps > Protection > Create policy > iOS/iPadOS > Apps > Target policy to. | Found: Select Apps > Protection. ... Select Create policy and select either iOS/iPadOS or Android. ... On the Basics page ... Select Next to display the Apps page. ... In the Target policy to dropdown box | Fix: Use 'Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to' in controls[1].ui.path and the matching table cell. Basics is a wizard page passed on the documented route; the existing path's selected steps are correct. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist's instruction to configure saving copies of organisational data has a corresponding controls-table row. | Found: Checklist: 'whether users may save copies of org data ... and set that in the app protection policy.' Table: 'Which apps an iOS/iPadOS app protection policy targets'; note: 'Data protection settings are set on later pages'. | Fix: Remove the Before rollout bullet beginning 'Decide, for unmanaged iPhones and iPads'. The table documents app targeting, not the saving restriction that bullet tells administrators to configure; retain the After rollout document-classification test.
-->
