---
title: "Microsoft 365 Copilot app on Windows: say \"Hey Copilot\" to start a voice chat"
slug: "m365-copilot-say-hey-copilot-to-activate-voice-conversations-with-the-m365-copilot-app-on"
roadmapId: 497848
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users of the Copilot app on Windows can opt in to a \"Hey Copilot\" wake word that starts a voice chat hands-free. Microsoft documents no admin toggle for voice chat, so admins mainly need to brief users and compliance teams."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "off"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's Windows page says web-scoped Copilot Chat is at no additional cost for Microsoft Entra users, and work-scoped chat needs the paid add-on Microsoft 365 Copilot licence. A licence rule specific to the wake word is not yet published."
audiences: ["m365-admin","compliance","security","change-adoption"]
tags: ["m365-copilot","copilot-chat","speech","frontier-program","privacy","retention"]
sources:
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "Policy CSP - Privacy"
    url: "https://learn.microsoft.com/windows/client-management/mdm/policy-csp-privacy"
    kind: "learn"
  - title: "Overview of optional connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 497848"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497848"
    kind: "roadmap"
videos: []
related: ["m365-copilot-realtime-voice-interactions-in-word-and-powerpoint","m365-copilot-multiple-voice-styles-in-m365-copilot-voice-chats","frontier-program","web-search","m365-copilot-capture-voice-notes-in-the-m365-copilot-mobile-app"]
controls:
  - governs: "Feature-specific admin switch for Copilot voice chat, which the Hey Copilot wake word starts"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no feature-specific toggle for admins to disable voice chat today (November 2026)."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-24T22:00:04"
changes:
  - date: "2026-11-28"
    note: "New briefing: Hey Copilot wake word in the Copilot app on Windows, launched; no admin toggle for voice chat is documented."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 47 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 42
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "47dc21ac062bd98c859eeb56cf190d4d"
---

## What's changing

Users of the Copilot app on Windows can say "Hey Copilot" to start a real-time voice conversation with Copilot without opening a window or pressing a key. The roadmap item describes it as a wake word that keeps users in their flow while they draft content, analyse data or ask for insights, and states that it activates only when called.

Microsoft's Windows client management page lists the wake word as one of three ways to start a voice chat, beside a short or long press of the Copilot key (or Win+C). It describes Hey Copilot as "an opt-in feature" that starts a conversation "whenever the feature is enabled and your PC is unlocked". Voice chats give real-time spoken responses grounded in the user's work data through Microsoft Graph and the web. The same page calls the app the Microsoft Copilot app, "previously known as the Microsoft 365 app"; the roadmap calls it the Microsoft 365 Copilot app.

The roadmap record shows the item as Launched, with a target of February CY2026, release phases General Availability and Preview, the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud. The Windows page says the feature "will be available through the Frontier program at the end of 2025"; the roadmap's later Launched status and February CY2026 target are the more recent statement.

## Why it matters

The wake word lets a spoken phrase, rather than a click or key press, open a Copilot conversation, and Microsoft gives administrators no switch for voice chat: the Windows page states there is no feature-specific toggle for admins to disable voice chat today. Whether it is used is therefore a user decision, and the work for the service owner is communication and records, not configuration.

Two things follow. First, spoken prompts and Copilot's spoken answers move work conversations into shared spaces, where colleagues can overhear content drawn from mail, chats and files. Second, compliance teams should know that Microsoft stores a text transcript of each voice chat like a regular Copilot conversation, and stores no audio. If nobody acts, the feature stays off for each user until it is enabled; Microsoft's page does not say who enables it.

## Risk assessment

**Data exposure**
- Voice chats are grounded in work data through Microsoft Graph and the web, and Copilot answers aloud, so the content of mail and documents can be heard by people near the user. No admin control limits voice specifically; plan for this in communications.
- Text transcripts are stored and managed like regular Copilot conversations, and Microsoft states that no user or Copilot audio is stored.

**Security & identity**
- Microsoft says the wake word starts a conversation whenever the feature is enabled and the PC is unlocked. Confirm how it behaves when other people speak near the PC before encouraging its use in shared spaces; see Open questions.

**Autonomy & actions**
- No change: the wake word starts a voice chat; Microsoft's pages describe no new action Copilot takes on its own.

**Change & support**
- Expect service desk questions about turning the wake word on and off and about unexpected activations. Microsoft links a support article on Hey Copilot from the Windows page; use it as the user-facing reference.

## Cost and licensing

Microsoft's Windows client management page says the web scope of Microsoft Copilot Chat is available at no additional cost to customers signed in with a Microsoft Entra account, and that users with the paid add-on Microsoft 365 Copilot licence can toggle between web and work within the Microsoft Copilot app. Voice chats are described there as grounded in work data and the web, so work-grounded voice answers sit behind the Microsoft 365 Copilot licence.

No meter or per-use charge for voice chat is documented on that page at the time of writing (November 2026). A licence rule specific to the Hey Copilot wake word is not yet published. Indirect costs are user communication and service desk time.

## Scope

- **Users:** people using the Copilot app on Windows who opt in to the wake word. Work-grounded answers need the Microsoft 365 Copilot licence; web-grounded chat is available to Microsoft Entra users at no additional cost.
- **Platform:** Desktop (Windows), per the roadmap record. Microsoft describes the wake word as working whenever it is enabled and the PC is unlocked.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record. Other clouds are not listed on the item.
- **Rollout:** Launched, target February CY2026, release phases General Availability and Preview; the Windows page says it came first through the Frontier program at the end of 2025.
- **Roles:** Microsoft documents no admin role or setting for the wake word.

## Governance guidance

### Before rollout
- Tell compliance and records teams that voice chat transcripts are stored like regular Copilot conversations, so existing retention, eDiscovery and audit policies apply, and that no audio is stored.
- Decide, with facilities and security, whether hands-free spoken Copilot chats are acceptable in open-plan areas and meeting rooms, since Microsoft documents no admin toggle for voice chat.
- Prepare service desk guidance from Microsoft's Hey Copilot support article, linked from the Windows client management page.

### At rollout
- Tell users that Hey Copilot is opt-in, works when enabled and the PC is unlocked, and that Copilot answers aloud with content from their work data.
- Ask users to wear headsets or move away from others when voice chats draw on sensitive mail or files.

### After rollout
- Watch Message center and the Windows client management page for an admin toggle for voice chat or the wake word.
- Collect service desk reports of unexpected activations and raise them with Microsoft support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Feature-specific admin switch for Copilot voice chat, which the Hey Copilot wake word starts</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no feature-specific toggle for admins to disable voice chat today (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft's Windows client management page states that there is no feature-specific toggle for admins to disable voice chat today. The same page says web grounding can be disabled by turning off optional connected experiences, and warns that doing so disables web grounding for other Copilot experiences, text included, as well as voice; the policy settings are described on [Overview of optional connected experiences in Office](https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences). That limits what voice answers draw from the web; it does not turn voice chat or the wake word off.

## Open questions

- Who enables Hey Copilot for a user, and where is the setting? The Windows page calls it opt-in but does not say; watch the Hey Copilot support article.
- Will Microsoft add an admin toggle for voice chat or for the wake word, and in which admin centre or policy service?
- Does the Windows policy LetAppsActivateWithVoice (Let Windows apps activate with voice), which its Policy CSP page says applies to Windows apps and Cortana, also govern the Hey Copilot wake word?
- Does the wake word respond to any voice near the PC, or only to the signed-in user?
- Does the wake word itself require the Microsoft 365 Copilot licence, or is it available to Copilot Chat users without one?

<!-- rationale
risk: Medium. A listening wake word and spoken chats bring new behaviour into offices, and Microsoft states there is no feature-specific admin toggle to disable voice chat today; transcripts fall under existing retention, eDiscovery and audit policies.
cost: Low. No meter is documented for voice; web-grounded Copilot Chat is at no additional cost and work grounding needs the existing paid add-on Microsoft 365 Copilot licence. A licence rule specific to the wake word is not yet published.
impact: Low. Microsoft describes Hey Copilot as an opt-in feature, so only people who turn it on, and colleagues sitting near them, notice it.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState / consistency: The default-state classification is off rather than user-opt-in. | Found: defaultState: "off"; summary: Users of the Copilot app on Windows can opt in to a "Hey Copilot" wake word | Fix: Set defaultState to "user-opt-in" under the schema's definition: the user chooses to enable it. Cite https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e, which says users turn on Listen for "Hey Copilot" in the app.
- [unsupported, blocker] Scope: Rollout / date: The Windows page establishes that the feature came first through Frontier at the end of 2025. | Found: Searched: "Hey Copilot" autonomous actions wake word Frontier 2025 released. Opened manage-windows-copilot and the linked wake-word and voice FAQ support pages; the Windows page states a future plan, not an actual first-release date. | Fix: Replace "the Windows page says it came first through the Frontier program at the end of 2025" with "the Windows page says the feature 'will be available through the Frontier program at the end of 2025'".
- [contradicted, blocker] Risk assessment: Data exposure / applicability: No admin control limits voice specifically. | Found: If you choose the Force Deny option, Windows apps aren't allowed to be activated with a voice keyword and employees in your organization can't change it. | Fix: Replace "No admin control limits voice specifically" with "Microsoft documents no feature-specific admin toggle for Copilot voice chat". The cited Privacy CSP does document a general control specifically for Windows app voice activation; do not turn the narrower feature-toggle absence into an absence of all voice controls. | Source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-privacy#letappsactivatewithvoice
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; Open questions; rationale: cost / absence: Microsoft has not published a licence rule for the Hey Copilot wake word. | Found: This article applies to: All Microsoft Copilot experiences — personal accounts (Personal, Family, Premium, Pro), work or school accounts, and free Copilot Chat. Last updated: October 2026 | Fix: Replace the unpublished-licensing assertion and corresponding open question with: "The wake-word support article, updated October 2026, applies to work or school accounts and free Copilot Chat; the linked voice FAQ instead says voice features are not currently available to users without a Microsoft Copilot licence. These Microsoft pages disagree on unlicensed voice access." Cite https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e and https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64. | Source: https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e
- [unsupported, major] What's changing: final paragraph / behaviour: The roadmap's Launched status and February target are demonstrably a more recent statement than the current Windows page. | Found: Searched: "Hey Copilot" autonomous actions wake word Frontier 2025 released. Read the roadmap modification date and Windows page; the Windows page's end-of-2025 planned availability does not establish when its current text was last updated. | Fix: Replace "the roadmap's later Launched status and February CY2026 target are the more recent statement" with "the roadmap record nevertheless shows Launched, with a target of February CY2026".
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / default: The wake word stays off for a user until it is enabled. | Found: Starting a voice chat by saying "Hey Copilot" is turned off by default. You need to turn on the Listen for "Hey Copilot" setting in the Microsoft Copilot app. | Fix: Add https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e to sources for the off-until-enabled statement. | Source: https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e
- [supported, minor] What's changing; Risk assessment; Scope; Governance guidance / behaviour: The Windows page says the wake word starts a conversation whenever enabled and the PC is unlocked. | Found: This opt-in feature makes it easy to start a conversation with Copilot voice whenever the feature is enabled and your PC is unlocked. | Fix: Qualify the operational description with: "The linked wake-word support article additionally says the app must be running and new chats cannot be activated while another app plays audio." Cite https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Why it matters; Risk assessment; Governance guidance / behaviour: Microsoft states that no user or Copilot audio is stored. | Found: No user or Copilot audio is stored. | Fix: Report the additional qualification from https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64: "The Windows page says no audio is stored; the linked voice FAQ says that, if feedback is turned on, conversation audio is temporarily stored for feedback and deleted after 48 hours." Add that FAQ to sources and qualify the repeated no-audio statements accordingly. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Cost and licensing; Scope: Users; rationale: cost / licensing: Work-grounded voice answers require the Microsoft 365 Copilot licence. | Found: The work toggle option enables access to the work-scoped chat capabilities of the paid Microsoft 365 Copilot license. This uses content in Microsoft Graph to personalize the responses with a user's work emails, chats, and documents. | Fix: Keep the work-grounding requirement, but report the differing voice eligibility statements: "The voice FAQ says voice features are not currently available without a Microsoft Copilot licence, while the wake-word article, updated October 2026, applies to work or school accounts and free Copilot Chat." Cite https://support.microsoft.com/topic/54f83fd3-ea7c-41f5-9502-07ed73fe4c64 and https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e; do not equate free text chat with confirmed free voice access. | Source: https://learn.microsoft.com/windows/client-management/manage-windows-copilot
- [supported, minor] Why it matters; Open questions: Who enables Hey Copilot / absence: The Windows page calls Hey Copilot opt-in but does not identify who enables it or give its setting. | Found: Searched: "Hey Copilot" "settings" enable user administrator Microsoft Graph policy. Read Windows management in full: it does not give the wake-word setting, but its linked wake-word support article explicitly identifies the user and Listen for "Hey Copilot". | Fix: Replace the unresolved who-enables-it wording and open question with: "Users enable the Listen for 'Hey Copilot' setting in the Microsoft Copilot app." Cite https://support.microsoft.com/topic/a0bf9f39-6dab-47ae-9054-2d919753293e. No navigation path needs to be added.
-->
