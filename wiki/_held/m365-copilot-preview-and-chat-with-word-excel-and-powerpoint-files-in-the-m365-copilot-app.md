---
title: "Microsoft Copilot app on Android: preview Word, Excel and PowerPoint files and ask Copilot Chat about them"
slug: "m365-copilot-preview-and-chat-with-word-excel-and-powerpoint-files-in-the-m365-copilot-app"
roadmapId: 518290
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "On Android, opening a Word, Excel or PowerPoint file in the Microsoft Copilot app shows a preview with Copilot Chat; editing hands off to the standalone app. Launched; no feature-specific switch is documented, so existing Copilot Chat and DLP controls apply."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says a Microsoft Copilot licence isn't required for Copilot Chat for eligible users, and the Copilot app overview says work features depend on the user's Microsoft 365 licences. Whether the preview chat differs by licence is not yet published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["microsoft-copilot-app","copilot-chat","m365-copilot","android","mobile","dlp","intune-app-protection","app-management"]
sources:
  - title: "Microsoft 365 Roadmap 518290"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518290"
    kind: "roadmap"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Intune Protected Apps"
    url: "https://learn.microsoft.com/intune/app-management/ref-protected-apps"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Whether the Copilot app, including Copilot Chat, is blocked for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Whether Copilot may process files carrying chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-preview-and-chat-with-microsoft-word-excel-and-powerpoint-files-in-the-m365-c","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","m365-copilot-updated-chat-first-design-in-the-m365-copilot-mobile-app","app-management","sensitivity-labels"]
controls:
  - governs: "Whether the Copilot app, including Copilot Chat, is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. The CoPilot app settings apply to both Microsoft Copilot and Copilot Chat; not specific to the file preview."
  - governs: "Which users can install and use the Copilot app themselves"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Does not affect admin-deployed apps."
  - governs: "Whether Copilot may process files carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "The UI path ends at the location; the rule uses Content contains > Sensitivity labels with Prevent Copilot and Cowork from processing content. Blocked items can still appear in citations."
  - governs: "A switch for the file preview with Copilot Chat on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this preview is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-02-06T23:15:31"
changes:
  - date: "2026-12-06"
    note: "New briefing: Word, Excel and PowerPoint files open in a preview with Copilot Chat in the Microsoft Copilot app on Android; launched, no feature-specific admin switch documented."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 51
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "f35c80187151f0c98285f30cec7e81be"
---

## What's changing

When a user opens a Word, Excel or PowerPoint file in the Microsoft Copilot app on Android, the file opens in a preview where the user can use Copilot Chat to give commands and ask questions about it. To edit the file, the user moves to the standalone Word, Excel or PowerPoint app. The roadmap item states that PDF files are not affected.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft's requirements page notes that Microsoft 365 Copilot is now named Microsoft Copilot and Microsoft 365 Copilot Chat is now named Microsoft Copilot Chat; the roadmap item still uses the older names.

The roadmap item lists the status as Launched, with a target of December CY2025 and a phased rollout beginning in December, General Availability as the release phase, Android as the platform and Worldwide (Standard Multi-Tenant) as the only cloud. No Message Center post was supplied for this item.

## Why it matters

The change puts Copilot Chat in front of every Office file an Android user opens in the Copilot app, so expect more file content to be summarised and questioned on phones. It does not widen what Copilot can read: Microsoft says Copilot prompts run in the security context of the user who initiates them, and the file is one the user has already opened. What it changes is how often file content reaches Copilot Chat on mobile, which makes your Purview DLP rules for the Copilot location more relevant there.

If nobody acts, Android users who open Office files in the app get the preview with chat, per the roadmap description, and have to move to the Word, Excel or PowerPoint app to edit. Plan a short message to Android users, and check that the standalone Office apps are available on managed devices where users are expected to edit.

## Risk assessment

**Data exposure**
- File content goes into Copilot Chat when a user asks about the previewed file. A Purview DLP rule on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with the **Sensitivity labels** condition stops Copilot from using labelled files in responses; Microsoft says it covers stored files and files that are actively open, and that blocked items can still appear in citations.

**Security & identity**
- Microsoft says data entered in the personal account experience of the Copilot app does not flow into the work or school experience, and the reverse. Confirm which account the preview chat uses when a user is signed in with both.
- Microsoft lists Microsoft Copilot for Android among Intune protected apps with core app protection policy settings.

**Autonomy & actions**
- The roadmap describes users giving commands as well as asking questions about the file, with editing handed to the standalone app. Test what a command does in the preview before advising users.

**Change & support**
- Expect questions from Android users whose files now open in a preview rather than for editing, and from users without the standalone Office apps installed. Microsoft Learn documents no switch for this preview alone at the time of writing (December 2026).

## Cost and licensing

**Licence.** The Microsoft Copilot requirements page says a Microsoft Copilot licence isn't required for Copilot Chat, and lists it as not required for eligible users; a Microsoft Entra ID account is required. The Copilot app overview says the work features available depend on the user's Microsoft 365 licences, and that users with a Copilot licence get the full Microsoft Copilot app experience.

**Meter.** No credit rate or meter specific to this preview is published at the time of writing (December 2026).

**Indirect costs.** Time to brief Android users, to make sure the standalone Word, Excel and PowerPoint apps are available where users edit, and to test DLP behaviour in the preview.

## Scope

- **Users:** people who use the Microsoft Copilot app on Android and open Word, Excel or PowerPoint files there. PDF files are out of scope, per the roadmap item.
- **Platform:** Android, as the roadmap lists it. Microsoft's requirements page lists Android 10 or later for the Microsoft Copilot app.
- **Cloud:** Worldwide (Standard Multi-Tenant) is the only cloud listed. That is a record fact, not a statement that other clouds are excluded.
- **Roles:** the Integrated Apps controls are available only to Global Admins; DLP policies for the Copilot location can be created by roles including Purview Compliance Administrator and Purview Data Security AI Admin.

## Governance guidance

### Before rollout
- Check that a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels from Copilot processing.
- Confirm which users the Copilot app is available to under Integrated Apps in the Microsoft 365 admin center.

### At rollout
- Open a labelled Word file in the Copilot app on a test Android device and confirm Copilot Chat does not use its content.
- Tell Android users that files open in a preview with Copilot Chat, that editing moves to the Office app, and to sign in with their work account.

### After rollout
- Watch the Microsoft Copilot app documentation and Message center for a setting specific to the file preview.
- Revisit the DLP policy's label list when new sensitivity labels are published.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, including Copilot Chat, is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admins only. The CoPilot app settings apply to both Microsoft Copilot and Copilot Chat; not specific to the file preview.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can install and use the Copilot app themselves</strong><br><small>Group</small><br><small class="controls__note">Global Admins only. Does not affect admin-deployed apps.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot may process files carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">The UI path ends at the location; the rule uses Content contains &gt; Sensitivity labels with Prevent Copilot and Cowork from processing content. Blocked items can still appear in citations.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch for the file preview with Copilot Chat on its own</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this preview is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- On the Integrated Apps page, the Copilot app settings apply to both Microsoft Copilot and the Copilot Chat apps. Blocking an app blocks it for all users in the organisation; the availability setting does not affect admin-deployed apps.
- Microsoft Learn documents no setting for the file preview on its own at the time of writing (December 2026), so the choice is between Copilot Chat in the app or none, with DLP narrowing which labelled files Copilot may process.
- DLP policy updates can take up to four hours to reach Copilot experiences.
- Microsoft lists Microsoft Copilot for Android among [Intune protected apps](https://learn.microsoft.com/intune/app-management/ref-protected-apps) with core app protection policy settings; test how your assigned policy treats the preview and the hand-off to the Office apps.
- To limit personal-account access to the app, Microsoft points to [Tenant Restrictions](https://learn.microsoft.com/entra/external-id/tenant-restrictions-v2).

## Open questions

- Does the in-preview Copilot Chat differ for users with and without a Microsoft Copilot licence? Watch the Microsoft Copilot app documentation.
- Can a Copilot command in the preview change the file, or only answer about it? Watch the Microsoft 365 Copilot release notes.
- How does the preview show a DLP block on a labelled file? Watch the Purview DLP for Copilot page.
- What happens when the standalone Office app is not installed or is blocked by app protection policy when a user chooses to edit? Watch Message center.
- Will Microsoft add a setting to turn off the file preview chat without blocking Copilot Chat in the app? Watch Message center.

<!-- rationale
risk: Low. Copilot Chat works on a file the user has already opened, Copilot prompts run in the user's own security context, and a Purview DLP rule for the Copilot location can exclude labelled files from processing.
cost: Low. Microsoft says a Microsoft Copilot licence isn't required for Copilot Chat for eligible users, and no meter specific to this preview is published. The known cost is telling Android users about the change.
impact: Medium. Android users of the Microsoft Copilot app who open Office files there see a preview with chat instead of the file opening directly; other platforms are not part of this item.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support; rationale: impact / behaviour: Before this change, covered files opened directly for editing rather than in a preview. | Found: Searched: Microsoft Copilot Android opening Word Excel PowerPoint files previously editing preview experience. Read roadmap, mobile Intune configuration and searched 2025 release notes; none states the exact former file-opening experience. | Fix: Replace 'whose files now open in a preview rather than for editing' with 'who must move from the preview to a standalone Office app to edit'. Remove 'instead of the file opening directly' from the impact rationale.
- [contradicted, blocker] controls[2].note; Risk assessment: Data exposure; Cost and licensing; Governance guidance: Before rollout / licensing: The recommended sensitivity-label DLP control is presented as configurable without stating its E5 tenant-licence prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** policy location: ... **Content contains** > **Sensitivity labels** | Fix: Add 'Your tenant must have an E5 licence to configure Content contains > Sensitivity labels for this Copilot DLP location.' to controls[2].note, its rendered note, and Cost and licensing. This qualifies the DLP recommendation; do not describe the E5 prerequisite as a requirement for using the file preview itself. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].governs; controls[1].governs; summary; Governance controls / applicability: Integrated Apps management controls Copilot Chat access in the mobile Copilot app. | Found: The Copilot app provides Copilot Chat in the Microsoft Copilot app and Outlook across web, desktop, and mobile, and on the web at m365.cloud.microsoft/chat. You manage the app through the Integrated Apps portal in the Microsoft 365 admin center. | Fix: Add https://learn.microsoft.com/copilot/manage/manage-copilot-chat to sources; it explicitly documents the mobile Copilot Chat applicability of Integrated Apps management. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Purview path Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork reaches the policy location. | Found: Go to **Data Loss Prevention** > **Policies** and select **+ Create policy**. ... Select the **Custom** template, then **Custom policy**. ... On the **Locations** page, set the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location to on. | Fix: The path stops at the location rather than the blocking rule. Replace the first sentence of controls[2].note and its rendered note with: 'After turning on this location, add a rule with Content contains > Sensitivity labels, choose the labels, set Prevent Copilot and Cowork from processing content, then save and turn on the policy.' Keep the citations sentence and add the E5 qualification identified separately. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Governance controls: choice between Copilot Chat in the app or none / applicability: The documented mobile restriction blocks Copilot rather than independently disabling its preview chat. | Found: Copilot is the core workflow and cannot be disabled independently on the mobile app. ... use the Integrated Apps settings to block it across web, desktop, and mobile. | Fix: Add https://learn.microsoft.com/intune/app-management/configuration/configure-microsoft-365-mobile to sources and cite it on the sentence about choosing between Copilot Chat in the app or none. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-microsoft-365-mobile
-->
