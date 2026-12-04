---
title: "PowerPoint for the web: Copilot's Explain option explains a selected acronym, text box, image or slide"
slug: "m365-copilot-use-copilot-to-get-a-detailed-and-contextual-explanation-516566"
roadmapId: 516566
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "PowerPoint for the web users can right-click an object or slide and choose Explain for a Copilot explanation. Launched for Microsoft 365 Copilot licence holders; existing licence and DLP controls apply, with no Explain-specific switch."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "add-on"
  notes: "The Insider blog names the Microsoft 365 Copilot licence, which Microsoft's Copilot overview describes as an add-on licence. The blog's availability section gives Windows and Mac versions; Microsoft has not published separate licensing for the web."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["powerpoint","m365-copilot","copilot","dlp","sensitivity-labels","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 516566"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516566"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Get clarity on complex presentations with Explainer in PowerPoint"
    url: "https://techcommunity.microsoft.com/blog/microsoft365insiderblog/get-clarity-on-complex-presentations-with-explainer-in-powerpoint/4479559"
    kind: "blog"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which the Insider blog names for Explain (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which the Insider blog names for Explain (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot in PowerPoint processes files with chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-explain-slide-selection-during-powerpoint-live","sensitivity-labels","licensing","m365-copilot-access-copilot-chat-in-your-m365-apps"]
controls:
  - governs: "Which users hold a Microsoft 365 Copilot licence, which the Insider blog names for Explain"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs Copilot in PowerPoint as a whole, not Explain alone."
  - governs: "Whether Copilot in PowerPoint processes files with chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule condition Content contains > Sensitivity labels, action Prevent Copilot and Cowork from processing content. Evaluated at file open."
  - governs: "Switch for the Explain option alone, separate from Copilot in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "The Copilot settings page in the Microsoft 365 admin center lists no PowerPoint or Explain setting (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-04"
    note: "New briefing: Explain in PowerPoint for the web, with licence, DLP label exclusion and the absence of an Explain-specific switch."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "c89bc21614f923198ef9fed3c7961b8d"
---

## What's changing

PowerPoint for the web gains an **Explain** option: a user selects an acronym, a text box, an image or a whole slide and asks Copilot for a detailed explanation of it in the context of the presentation. Microsoft lists the same feature under three roadmap ids. This item, 516566, covers the web; 516565 covers Mac and 516567 covers desktop. All three are Launched in the Worldwide (Standard Multi-Tenant) cloud.

Microsoft's Copilot release notes of 24 February 2026 describe it: users select the "explain" option from the contextual menu that appears when they right-click objects or content in PowerPoint, and Copilot explains the selected object, including acronyms, individual text boxes, tables, images and entire slides. That entry is tagged Web, Windows and Mac. The Microsoft 365 Insider blog adds that explanations appear in the Copilot side pane. The release notes of 16 June 2026 extend Explain to shapes and images, in an entry tagged Windows, Web and Mac.

The Insider blog states that the feature is available to PowerPoint users with a Microsoft 365 Copilot licence, and the release notes list it as released, so this briefing treats it as on for licensed users. Microsoft Learn has no page for the feature beyond the release notes.

The roadmap record gives the status as Launched, release phase General Availability, platform Web and cloud Worldwide (Standard Multi-Tenant), with a target of November CY2025.

## Why it matters

Explain puts Copilot one right-click away from any object on a slide, so expect more Copilot use in PowerPoint for the web among licensed users, including on decks they receive from others. Microsoft Learn documents no setting that turns Explain off on its own at the time of writing (December 2026). The controls that apply are those for Copilot in PowerPoint generally: who holds the Microsoft 365 Copilot licence, and which sensitivity-labelled files a Purview DLP policy keeps Copilot from processing.

The explanations are AI-generated. Microsoft's Copilot privacy page says responses that generative AI produces aren't guaranteed to be 100% factual, which matters when users rely on Explain to interpret acronyms, figures or diagrams in a deck they did not write.

## Risk assessment

**Data exposure**
- Explain works on the object the user selects in an open presentation. Microsoft's DLP page says that when a file open in PowerPoint has a sensitivity label covered by a DLP policy that prevents Copilot processing, the Copilot skills in the app are disabled. Tenants without such a policy have no label-based exclusion for Explain.
- Microsoft has not described whether Explain draws on anything beyond the presentation, such as web search or other files; see Open questions.

**Security & identity**
- Microsoft's DLP page states that all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt. The sources describe no new identity or permission for Explain.

**Autonomy & actions**
- No change documented: the sources describe Explain as returning an explanation in the Copilot side pane, not as editing the slide.

**Change & support**
- Shapes and images were added in the 16 June 2026 release notes, so training material written earlier shows a narrower feature.
- The DLP page says a policy is evaluated at file open, so a label applied mid-session takes effect the next time the file is opened; expect help desk questions when Explain still works on a newly labelled deck.

## Cost and licensing

**Licence.** The Microsoft 365 Insider blog's availability section states that the feature is available to PowerPoint users with a Microsoft 365 Copilot licence, and gives minimum versions for Windows (Version 2510, Build 19328.20072) and Mac (Version 16.103, Build 25110343). Microsoft's Copilot overview describes the Microsoft 365 Copilot add-on licence as giving access to the full experience of Copilot in Word, Excel, PowerPoint and OneNote. The blog's availability section names Windows and Mac; licensing specific to PowerPoint for the web is not yet published.

**Meter.** Microsoft publishes no meter or credit rate for Explain at the time of writing.

**Indirect cost.** Admin time to brief users and the help desk, and to review DLP coverage of labelled presentations.

## Scope

- **Users:** PowerPoint users with a Microsoft 365 Copilot licence, per the Insider blog.
- **Platform:** Web for this item; Mac (516565) and desktop (516567) are separate roadmap items.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Roles:** Microsoft's Copilot settings page names AI Administrator as a suitable role for Copilot settings in the Microsoft 365 admin center. The DLP page lists the roles that can create a DLP policy for the Copilot location, including Purview Data Security AI Admin and Purview Compliance Administrator.
- **Objects:** acronyms, text boxes, tables, images and slides (February 2026 release notes), then shapes and images (June 2026 release notes).

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center (Users > Active users), since the Insider blog names that licence for Explain.
- Check whether a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels, so Copilot skills, Explain included, are disabled on presentations carrying them.
- Tell users that Explain answers are AI-generated and should be checked before they quote them.

### At rollout
- Add Explain, including shapes and images, to Copilot in PowerPoint training and help desk scripts.
- Brief the help desk that a label applied mid-session takes effect only when the file is reopened.

### After rollout
- Allow up to four hours for DLP policy changes to reach Copilot experiences before testing them in PowerPoint for the web.
- Watch the Microsoft 365 Copilot release notes and Message center for changes to Explain's scope or licensing on the web.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which the Insider blog names for Explain</strong><br><small>User</small><br><small class="controls__note">Governs Copilot in PowerPoint as a whole, not Explain alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in PowerPoint processes files with chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule condition Content contains &gt; Sensitivity labels, action Prevent Copilot and Cowork from processing content. Evaluated at file open.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Explain option alone, separate from Copilot in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">The Copilot settings page in the Microsoft 365 admin center lists no PowerPoint or Explain setting (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for Explain alone at the time of writing (December 2026): the Copilot settings page in the Microsoft 365 admin center lists no PowerPoint or Explain setting. The licence and the DLP policy govern Copilot in PowerPoint as a whole, so neither can remove Explain while keeping other Copilot features in PowerPoint.

The privacy control for connected experiences that analyse content also affects Copilot in PowerPoint, but Microsoft's Copilot privacy page describes that effect for the most current versions of the apps on Windows, Mac, iOS or Android devices and does not list PowerPoint for the web.

The DLP policy is evaluated at file open, and updates can take up to four hours to reach Copilot experiences.

## Open questions

- Can Microsoft 365 Copilot (Basic) users, who have Copilot in PowerPoint without the add-on licence, use Explain in PowerPoint for the web, or does it need the Microsoft 365 Copilot licence there too? Watch the release notes.
- Does Explain ground its answer only in the open presentation, or can it use web search or other organisational content?
- Will Microsoft add a setting to turn Explain off separately from Copilot in PowerPoint? Watch the Copilot settings page on Microsoft Learn.
- Does any connected-experiences privacy control affect Copilot in PowerPoint for the web, as it does on Windows, Mac, iOS and Android?

<!-- rationale
risk: Low. Explain explains content the user already has open, and Microsoft's DLP page says labelled files covered by a Copilot DLP policy have Copilot skills in PowerPoint disabled.
cost: None. The Insider blog says the feature is available to PowerPoint users with a Microsoft 365 Copilot licence; Microsoft publishes no separate price or meter for Explain.
impact: Medium. Users with a Microsoft 365 Copilot licence who work in PowerPoint for the web see a new right-click option; other users and admins see no documented change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / applicability: Tenants without a Copilot DLP label-exclusion policy have no label-based exclusion for Explain. | Found: When content is encrypted, whether by a sensitivity label or by Azure Rights Management without a label, the user must have both the VIEW and EXTRACT usage rights for Copilot to summarize or return the content. | Fix: Remove 'Tenants without such a policy have no label-based exclusion for Explain.' Sensitivity-label encryption can independently restrict Copilot, so absence of this DLP policy does not establish absence of label-based protection. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing#how-microsoft-copilot-works-with-sensitivity-labels-and-encryption
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The cost rating is none despite the briefing documenting add-on licensing and no web-specific entitlement. | Found: cost: "none" licensing: model: "add-on" The Microsoft 365 Insider blog's availability section states that the feature is available to PowerPoint users with a Microsoft 365 Copilot licence | Fix: Set cost to 'medium' under the standard's add-on-licence scale. Replace the cost rationale with 'Medium. The published Explain availability names the Microsoft 365 Copilot add-on licence; web-specific licensing is not yet published.' Do not infer no cost from the absence of an Explain-specific meter.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Purview route through Data Loss Prevention, Policies, Create policy, Custom, Custom policy and Locations reaches the Copilot policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The path reaches location selection, not the label condition. Extend it to 'Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels'; retain the note naming the action 'Prevent Copilot and Cowork from processing content'. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
