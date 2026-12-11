---
title: "Microsoft Copilot app on iPhone: preview Word, Excel and PowerPoint files and ask Copilot Chat about them"
slug: "m365-copilot-preview-and-chat-with-microsoft-word-excel-and-powerpoint-files-in-the-m365-c"
roadmapId: 500631
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "On iPhone, opening a Word, Excel or PowerPoint file in the Microsoft Copilot app shows a preview with Copilot Chat beside it. Launched; no feature-specific admin switch is documented, so existing Copilot Chat and DLP controls apply."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says Copilot Chat needs an eligible Microsoft 365 subscription or base licence and that a Microsoft Copilot licence is not required for eligible users. Whether the in-preview chat differs by licence is not yet published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["m365-copilot","copilot-chat","ios","dlp","intune-app-protection","app-management"]
sources:
  - title: "Microsoft 365 Roadmap 500631"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500631"
    kind: "roadmap"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Intune Protected Apps"
    url: "https://learn.microsoft.com/intune/app-management/ref-protected-apps"
    kind: "learn"
  - title: "Whether Copilot Chat in the Microsoft Copilot app is blocked for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Whether Copilot may process files carrying chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-initiate-copilot-chat-by-sharing-files-to-the-m365-copilot-app-on-iphone-and","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","m365-copilot-copilot-chat-centered-experience-for-creating-new-documents-in-the-m365-copil","app-management"]
controls:
  - governs: "Whether Copilot Chat in the Microsoft Copilot app is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Blocks the Copilot app tenant-wide, including for Copilot licence holders; not specific to the file preview."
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
    note: "The rule uses Content contains > Sensitivity labels. Covers stored files and files that are actively open; blocked items can still appear in citations."
  - governs: "A switch for the file preview with Copilot Chat on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this preview is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-03"
    note: "New briefing: Word, Excel and PowerPoint files open in a preview with Copilot Chat in the Microsoft Copilot app on iPhone; launched, no feature-specific admin switch documented."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 42
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "6700ae044bdb3c942e84854a4b805f38"
---

## What's changing

When a user opens a Word, Excel or PowerPoint file in the Microsoft Copilot app on iPhone, the file opens in a preview where the user can use Copilot Chat to give commands and ask questions about it. The roadmap item states that users will get this preview experience on opening a file, and names no admin step.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Learn notes that the Microsoft 365 Copilot app is now called Microsoft Copilot; the roadmap item still uses the older name.

The roadmap item lists the status as Launched, with a target of October CY2025, General Availability as the release phase, iOS as the platform and Worldwide (Standard Multi-Tenant) as the only cloud. No Message Center post was supplied for this item.

## Why it matters

The change puts Copilot Chat beside the Office files users open in the app on an iPhone, so expect more file content to be summarised and questioned on phones. That does not widen what Copilot can read: Microsoft says Copilot prompts run in the security context of the user who initiates them, and the file is one the user has already opened. What it does change is how often content from those files reaches Copilot Chat, which makes your Purview DLP rules for the Copilot location and your rules on personal accounts more relevant on mobile.

If nobody acts, users who open Office files in the app get the preview with chat, per the roadmap description. Plan a short message to iPhone users and check that your labelled-file DLP rules behave as expected in the preview.

## Risk assessment

**Data exposure**
- File content goes into Copilot Chat when a user asks about the previewed file. A Purview DLP rule on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with the **Sensitivity labels** condition stops Copilot from using labelled files in responses; Microsoft says it covers stored files and files that are actively open, and that blocked items can still appear in citations.

**Security & identity**
- Microsoft says chats, files, permissions and protections stay separate by the account used to sign in to the Copilot app. Confirm which account the preview chat uses when a user is signed in with both a work and a personal account. Tenant Restrictions can limit personal-account access to the app.
- Microsoft lists Microsoft Copilot for iOS as supporting core Intune app protection policy settings.

**Autonomy & actions**
- The roadmap describes users giving commands as well as asking questions about the file. Test what a command does in the preview before advising users.

**Change & support**
- Expect questions from iPhone users about the new preview and what Copilot can see. Microsoft Learn documents no switch for this preview alone; the Integrated Apps control blocks Copilot Chat in the app as a whole.

## Cost and licensing

**Licence.** The Microsoft Copilot requirements page says Copilot Chat needs an eligible Microsoft 365 subscription or base licence and a Microsoft Entra ID account, and that a Microsoft Copilot licence is not required for eligible users. The Copilot app overview says the work features available depend on the user's Microsoft 365 licences, and that users with a Copilot licence get the full app experience.

**Meter.** No credit rate or meter specific to this preview is published at the time of writing (December 2026).

**Indirect costs.** Time to brief iPhone users and to test DLP behaviour in the preview.

## Scope

- **Users:** people who use the Microsoft Copilot app on iPhone and open Word, Excel or PowerPoint files there. The Copilot app overview lists iOS devices as a supported mobile client.
- **Platform:** iOS, as the roadmap lists it; the roadmap description names iPhone.
- **Cloud:** Worldwide (Standard Multi-Tenant) is the only cloud listed. That is a record fact, not a statement that other clouds are excluded.
- **Roles:** Integrated Apps controls are available only to Global Admins; Purview DLP policies for the Copilot location can be created by roles including Purview Compliance Administrator and Purview Data Security AI Admin.

## Governance guidance

### Before rollout
- Check that a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels from Copilot processing.
- Decide whether personal accounts may use the Copilot app on managed iPhones, and apply Tenant Restrictions if not.
- Confirm which users the Copilot app is available to under Integrated Apps.

### At rollout
- Open a labelled Word file in the Copilot app on a test iPhone and confirm Copilot Chat does not use its content.
- Tell iPhone users that the file preview includes Copilot Chat and to sign in with their work account.

### After rollout
- Watch the Microsoft Copilot app documentation and Message center for a setting specific to the file preview.
- Review DLP alerts and policy matches for the Copilot location after users start using the preview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Chat in the Microsoft Copilot app is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admins only. Blocks the Copilot app tenant-wide, including for Copilot licence holders; not specific to the file preview.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can install and use the Copilot app themselves</strong><br><small>Group</small><br><small class="controls__note">Global Admins only. Does not affect admin-deployed apps.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot may process files carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">The rule uses Content contains &gt; Sensitivity labels. Covers stored files and files that are actively open; blocked items can still appear in citations.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch for the file preview with Copilot Chat on its own</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this preview is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Integrated Apps settings for the Copilot app apply to both Microsoft Copilot and Copilot Chat, and blocking the app blocks it tenant-wide, including for Microsoft 365 Copilot licence holders. The availability setting does not affect admin-deployed apps.
- Microsoft Learn documents no setting for the file preview on its own at the time of writing (December 2026), so the choice is between all of Copilot Chat in the app or none, with DLP narrowing which labelled files Copilot may process.
- Microsoft lists Microsoft Copilot for iOS among [Intune protected apps](https://learn.microsoft.com/intune/app-management/ref-protected-apps) with core app protection policy settings; test how your assigned policy treats the preview.
- To limit personal-account access to the app, Microsoft points to [Tenant Restrictions](https://learn.microsoft.com/entra/external-id/tenant-restrictions-v2).

## Open questions

- Does the in-preview Copilot Chat differ for users with and without a Microsoft 365 Copilot licence? Watch the Microsoft Copilot app documentation.
- Can a Copilot command in the preview change the file, or only answer about it? Watch the Copilot release notes.
- How does the preview show a DLP block on a labelled file? Watch the Purview DLP for Copilot page.
- Will Microsoft add a setting to turn off the file preview chat without blocking Copilot Chat in the app? Watch Message center.

<!-- rationale
risk: Low. Copilot Chat works on a file the user has already opened, in the user's own security context, and Purview DLP for the Copilot location can exclude labelled files from processing.
cost: Low. Copilot Chat needs an eligible Microsoft 365 licence, and Microsoft says a Copilot licence is not required for eligible users; no licence or meter specific to this preview is published. The known cost is user communication.
impact: Medium. iPhone users of the Microsoft Copilot app who open Office files see the new preview with chat; other platforms are not part of this item.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].note; Risk assessment: Data exposure; Governance guidance: Before rollout; Cost and licensing / licensing: Administrators can configure the recommended sensitivity-label DLP processing restriction, with no tenant E5 prerequisite stated. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: - Content contains > Sensitivity labels, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Add to controls[2].note and the Licence paragraph: 'Your tenant must have an E5 licence to configure the Content contains > Sensitivity labels DLP control for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location.' Qualify the Before rollout DLP configuration bullet with this prerequisite. Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#licensing | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Purview path through Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork reaches the policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. 3. Select the Custom template, then Custom policy. 4. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Append to controls[2].note: 'The UI path ends at policy location selection; add a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action.' Keep the existing path. Apply the same note in the rendered table. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, minor] Governance guidance: Before rollout; After rollout / consistency: Every control the governance checklist asks administrators to apply or review is represented in the controls table. | Found: apply Tenant Restrictions if not; Review DLP alerts and policy matches for the Copilot location. The controls table lists app blocking, self-install availability, labelled-file processing and the absent preview switch, but neither checklist control. | Fix: Remove the Before rollout bullet beginning 'Decide whether personal accounts may use the Copilot app on managed iPhones' and the After rollout bullet beginning 'Review DLP alerts and policy matches'. Keep the existing explanatory Tenant Restrictions text and link elsewhere; do not add control rows.
-->
