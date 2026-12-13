---
title: "Microsoft Clipchamp: create videos from PowerPoint presentations with Copilot"
slug: "microsoft-clipchamp-create-videos-from-powerpoint-with-copilot"
roadmapId: 582054
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "Microsoft plans a way for users to turn PowerPoint presentations into shareable videos with Copilot and Clipchamp, on desktop and Mac. The default, feature licensing and billing are not yet published; check spending policies and video label settings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Clipchamp Standard is included with Microsoft 365 and Office 365 E3, E5, Business Premium and Business Standard. Additional licensing requirements specific to video creation directly from PowerPoint are not yet published; Clipchamp: Copilot video creation is billed in Copilot Credits, and Microsoft has not said whether that applies here."
audiences: ["m365-admin","finops","change-adoption"]
tags: ["clipchamp","powerpoint","copilot","copilot-credits"]
sources:
  - title: "Microsoft 365 Roadmap 582054"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582054"
    kind: "roadmap"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Current features and upcoming roadmap for Clipchamp in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/features-clipchamp"
    kind: "learn"
  - title: "Microsoft Clipchamp"
    url: "https://learn.microsoft.com/clipchamp/"
    kind: "learn"
  - title: "Video information protection & risk management"
    url: "https://learn.microsoft.com/clipchamp/video-purview"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/sharepoint-online/set-spotenant"
    kind: "learn"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Whether a spending policy's users can consume Copilot Credits on Clipchamp: Copilot video creation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-copilot-video-creation-updates","m365-copilot-create-videos-in-the-clipchamp-start-page","spending-policies","copilot-credits"]
controls:
  - governs: "Whether a spending policy's users can consume Copilot Credits on Clipchamp: Copilot video creation"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Agents and services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "Beta API; the request body sets serviceId and state. Not yet stated whether videos made from PowerPoint are billed under this service."
  - governs: "Whether Clipchamp projects take sensitivity labels and MP4 exports inherit them"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    note: "SharePoint Online administrator. Covers MP4 files and Clipchamp projects; Multi-Geo tenants run it per geo-location. Microsoft has not said what file this feature produces."
  - governs: "Switch for creating videos from PowerPoint with Copilot specifically"
    scope: "tenant"
    ui: null
    api: null
    note: "No feature-specific setting is documented at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "First briefing for this roadmap item, with the Clipchamp Copilot Credits spending policy and the video sensitivity label setting."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the label-inheritance and machine-written claims, set licensing to included (Clipchamp Standard) with the feature-specific gap narrowed, qualified the unlabelled-export behaviour, and removed two checklist items without table rows."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "d343820f4ba7684aa153e00a16aff890"
---

## What's changing

Microsoft plans a new way to turn PowerPoint presentations into videos using Copilot and Clipchamp. The roadmap item says users can create videos directly from PowerPoint, to repurpose existing presentations as shareable video content.

Microsoft Learn does not describe this feature yet, so what this page says about its behaviour is the roadmap's description. Microsoft has not stated whether it is on by default, whether it needs any licence beyond Clipchamp's, whether it draws Copilot Credits, or where the finished video is saved.

A related route already exists outside PowerPoint. Microsoft's release notes for December 10, 2025 describe the AI Video Creator in the Microsoft 365 Copilot app: "select Create and upload a Word, PDF, or PowerPoint file to generate your first video draft". This roadmap item adds an entry point from PowerPoint itself; Microsoft has not said whether it uses the same service.

The roadmap item lists the status as In development, with general availability targeted for December CY2026, for Worldwide (Standard Multi-Tenant) on Desktop and Mac.

## Why it matters

This turns slide decks, which often hold internal plans and figures, into video files that are easier to forward and embed than the deck itself. Clipchamp keeps video files and editing projects in the owner's OneDrive or SharePoint, so sharing, retention and eDiscovery follow the file platform; a SharePoint tenant setting controls whether MP4 exports inherit a Clipchamp project's label; Microsoft has not stated whether this new PowerPoint entry point transfers the source presentation's label.

The spend question is open. Microsoft bills Clipchamp: Copilot video creation in Copilot Credits through spending policies, but has not said whether videos made from PowerPoint go through that service. Microsoft has not stated what happens on arrival; no source says existing PowerPoint behaviour changes, so the work now is to check that spending policies and label settings already say what you want before the feature lands.

## Risk assessment

**Data exposure**
- A video made from a deck is a new file that can be shared on its own. Clipchamp stores video files and editing projects in OneDrive or SharePoint, where existing sharing settings apply; Microsoft has not said where this feature saves its output.
- When `EnableSensitivityLabelForVideoFiles` is `$false`, Microsoft documents that users can share or download new, unlabelled MP4 exports from Clipchamp, subject to other permissions and policies, after the Clipchamp labelling update reaches the tenant. Microsoft has not described whether a label on the source presentation carries into a video made from it, so a labelled deck could yield an unlabelled video.

**Security & identity**
- Nothing new is documented: the roadmap item describes no new sign-in, connection or permission.

**Autonomy & actions**
- Copilot generates the video from the presentation at the user's request. Presenters should review a video before sharing it as an official message.

**Change & support**
- A new option in PowerPoint on desktop and Mac will prompt questions, especially where it appears for some users and not others because of licences or spending policies. Brief the helpdesk once Microsoft publishes the prerequisites.

## Cost and licensing

**Licence.** The Microsoft Clipchamp service description says Clipchamp Standard is included for users with Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard; its feature table does not list Copilot video creation. Additional licensing requirements specific to video creation directly from PowerPoint are not yet published.

**Meter.** Microsoft's usage-based billing overview lists **Clipchamp: Copilot video creation** among the services managed by usage-based billing for Copilot Credits. Microsoft has not said whether creating a video from PowerPoint is billed under that service. If it is, spending policies in the Microsoft 365 admin center decide who can consume credits on it (row 1 of the controls table).

**Limits.** A spending policy can set a monthly limit for the policy and per user; the management page says that when users hit the limit, they lose access to agents and services for the rest of the month until credits reset on the first of the month. The same page says the policy uses prepaid credits first before moving to pay-as-you-go.

**Indirect costs.** Admin time to review spending policies and label settings, and storage for video files in OneDrive and SharePoint.

## Scope

- **Users:** PowerPoint users, per the roadmap item. Additional licensing requirements specific to this feature are not yet published.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap item lists.
- **Platforms:** Desktop and Mac, per the roadmap item.
- **Release phase:** General Availability, targeted for December CY2026.
- **Configuration roles:** spending policies are managed in the Microsoft 365 admin center under Copilot > Cost Management; `Set-SPOTenant` needs a SharePoint Online administrator.

## Governance guidance

### Before rollout
- Open Copilot > Cost Management > Configuration in the Microsoft 365 admin center and check which spending policies have **Clipchamp: Copilot video creation** selected under Agents and services, and which groups they cover.
- Run `Get-SPOTenant | Select-Object EnableSensitivityLabelForVideoFiles` and decide whether Clipchamp projects and MP4 exports should carry labels before labelled decks are turned into video.

### At rollout
- Watch Message center for a post on roadmap item 582054 that states the default, the licence and whether Copilot Credits are consumed.
- Test with one user on PowerPoint for Windows and one on Mac: note where the video is saved, whether it carries the deck's label, and whether consumption appears under a spending policy in Copilot > Cost Management.
- Tell communications and training teams what the feature does once the test confirms it.

### After rollout
- Revisit the label setting if videos made from labelled decks turn up unlabelled.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a spending policy's users can consume Copilot Credits on Clipchamp: Copilot video creation</strong><br><small>Group</small><br><small class="controls__note">Beta API; the request body sets serviceId and state. Not yet stated whether videos made from PowerPoint are billed under this service.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Agents and services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Clipchamp projects take sensitivity labels and MP4 exports inherit them</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online administrator. Covers MP4 files and Clipchamp projects; Multi-Geo tenants run it per geo-location. Microsoft has not said what file this feature produces.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for creating videos from PowerPoint with Copilot specifically</strong><br><small>Tenant</small><br><small class="controls__note">No feature-specific setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to creating videos from PowerPoint at the time of writing (December 2026). The spending policy row governs Clipchamp: Copilot video creation; whether this feature is billed under that service is not yet stated. Editing a spending policy and running `Set-SPOTenant` are separate admin tasks in separate tools. The Graph spending policy API is in beta, and its reference lists no Clipchamp service identifier.

## Open questions

- Is video creation from PowerPoint on by default for eligible users, and is there a switch for it? Watch Message center and the Clipchamp features page.
- Which licence does it need: Clipchamp Standard, a Microsoft 365 Copilot licence, or Copilot Credits alone?
- Is it billed under Clipchamp: Copilot video creation in spending policies, and at what credit rate?
- Where is the generated video saved, and does it inherit the source presentation's sensitivity label?
- Does it use the same service as the AI Video Creator in the Microsoft 365 Copilot app?

<!-- rationale
risk: Medium. Users can turn presentation content into shareable video files, and Microsoft has not yet stated the default, the licence or whether it draws Copilot Credits.
cost: Low. The only cost the sources show is admin time; feature-specific licensing is not yet published, and Microsoft has not said whether it bills Copilot Credits as Clipchamp: Copilot video creation does.
impact: Medium. People who present and communicate with PowerPoint on desktop and Mac are the ones who notice; the default is not stated.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls: rendered row 2 / absence: There is no documented admin UI for enabling the video sensitivity-label support that governs Clipchamp projects and MP4 label inheritance. | Found: Option 1: Microsoft Purview portal 1. Sign in to the Microsoft Purview portal. 2. Go to Settings > Information Protection > MP4 video file support. 3. Enable MP4 video file support. | Fix: Set controls[1].ui to surface 'Microsoft Purview portal', path 'Settings > Information Protection > MP4 video file support', docs 'https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files'. Add to its note: 'The portal enables MP4 support; disabling it requires SharePoint Online PowerShell.' Make the rendered row agree. | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: 'A related route already exists outside PowerPoint.' / behaviour: A related route outside PowerPoint exists, described here through the older Copilot-app instructions. | Found: AI video creation has moved from Copilot Create Hub and the Clipchamp video editor to Clipchamp Home. | Fix: Replace 'A related route already exists outside PowerPoint.' with 'A related route was documented outside PowerPoint in December 2025.' After the historical quotation, add 'Current support guidance places AI video creation in Clipchamp Home and supports PowerPoint conversion, not other document types.' Cite https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot. | Source: https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot
-->
