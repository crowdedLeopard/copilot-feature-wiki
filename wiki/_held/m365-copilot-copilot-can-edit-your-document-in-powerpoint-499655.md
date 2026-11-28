---
title: "PowerPoint for desktop: Copilot edits presentations through chat for Microsoft 365 Copilot licence holders"
slug: "m365-copilot-copilot-can-edit-your-document-in-powerpoint-499655"
roadmapId: 499655
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in PowerPoint on desktop creates and edits slides in the open presentation through chat and can use the organisation's brand kit. It is for Microsoft 365 Copilot licence holders; admins should set up brand kit policies and label exclusions."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included in the Microsoft 365 Copilot licence: the Copilot service description lists Edit with Copilot in PowerPoint as a Premium feature for which that licence is required. Microsoft 365 Copilot is an add-on plan with its own licensing prerequisites."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["powerpoint","m365-copilot","brand-kits","licensing","sensitivity-labels","cloud-policy","microsoft-365-apps","sharepoint"]
sources:
  - title: "Microsoft 365 Roadmap item 499655"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499655"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap item 557277"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557277"
    kind: "roadmap"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Configure brand kit governance and organizational assets"
    url: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Edit with Copilot requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Edit with Copilot requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot features, editing included, are available in PowerPoint and the other Office apps (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Whether content under a sensitivity label is excluded from Microsoft 365 Copilot in PowerPoint (PowerShell)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Which SharePoint image library PowerPoint and Copilot can draw organisation images from (PowerShell)"
    url: "https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-can-edit-your-document-in-powerpoint","m365-copilot-copilot-can-edit-your-document-in-powerpoint-548646","m365-copilot-edit-with-the-model-of-your-choice-in-powerpoint","sensitivity-labels","cloud-policy"]
controls:
  - governs: "Which users hold a Microsoft 365 Copilot licence, which Edit with Copilot requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The service description lists Edit with Copilot in PowerPoint as a Premium feature that needs this licence."
  - governs: "Whether Copilot features, editing included, are available in PowerPoint and the other Office apps"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Also settable through Cloud Policy. Turning it off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word. Unconfigured, these experiences stay available."
  - governs: "Whether content under a sensitivity label is excluded from Microsoft 365 Copilot in PowerPoint"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Support differs by client and app. Labelled content stays available to Copilot in Teams and Copilot Chat."
  - governs: "Who can publish, edit and manage official brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Policies > Elevated role for Brand Managers"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Not configured by default. Set to Enabled with the brand manager security group's email address, in a tenant-scope policy at priority 0."
  - governs: "Who can create and edit personal brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set Configuration setting to Enabled and give a security group's email address; users outside the group don't see the option to create a brand kit."
  - governs: "Which SharePoint image library PowerPoint and Copilot can draw organisation images from"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Add-SPOOrgAssetsLibrary -LibraryUrl <URL> -OrgAssetType ImageDocumentLibrary"
      docs: "https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot"
    note: "SharePoint Administrator or higher. Up to 24 hours to appear in the desktop apps."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-07T23:15:03"
changes:
  - date: "2026-11-28"
    note: "New briefing for desktop roadmap item 499655, the Microsoft 365 Copilot-licensed listing of Edit with Copilot in PowerPoint, with brand kit controls."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 82 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 78
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "b906214f389de03171f4c754be5b3001"
---

## What's changing

Copilot in PowerPoint on desktop can create, edit and refine a presentation through conversation, working directly in the open file. The roadmap item states that users can start a new presentation or build on an existing one, asking Copilot to generate slides, update content, improve layouts and polish design while preserving formatting, structure and branding. It also states that Copilot connects to the user's brand kit to apply branded templates, insert brand-approved images and check for brand compliance, and that the feature is available to Microsoft 365 Copilot-licensed users.

Microsoft's [Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) lists **Edit with Copilot in Word, Excel, PowerPoint, and OneNote** as a Microsoft 365 Copilot (Premium) feature, for which a Microsoft 365 Copilot licence is required, which matches the roadmap. Brand kits (collections of logos, colour palettes, fonts, images and templates) are governed by two independent policies set in the Microsoft 365 Apps admin center, described in [Configure brand kit governance and organizational assets](https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets), and Microsoft's [release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) say Copilot for PowerPoint can access images stored across multiple SharePoint organisational asset libraries when creating presentations.

The roadmap record shows the item as Launched, in General Availability, for Desktop in the Worldwide (Standard Multi-Tenant) cloud, with a target of March CY2026. Microsoft lists the same capability for desktop under item 557277 (target April CY2026), which describes it for Copilot Chat users without a Microsoft 365 Copilot licence and is covered in [its own briefing](/features/m365-copilot-copilot-can-edit-your-document-in-powerpoint/). Web and Mac are separate items.

## Why it matters

For licensed users this is already live: the roadmap item is Launched, the feature is available to Microsoft 365 Copilot licence holders, and Microsoft's privacy-controls page says connected experiences that analyse content are available to users when the policy governing them is not configured. Copilot changes the open file rather than drafting beside it, so review of slides before they are shared now rests with each user.

The brand features are where admin work sits. Organisation-approved images reach Copilot through published brand kits and connected organisation assets libraries, both of which administrators and brand managers set up, and who may publish an official brand kit is decided by a policy that is Not configured by default. Expect brand and communications teams to ask for this set-up once users see the brand option.

## Risk assessment

**Data exposure**
- Copilot reads and rewrites the content of the open presentation. A sensitivity label configured with the BlockContentAnalysisServices advanced setting excludes labelled content from Microsoft 365 Copilot in the named Office apps, PowerPoint among them; Microsoft's page says that content remains available to Copilot in other scenarios, such as Teams and Microsoft 365 Copilot Chat, and that support for the setting differs by client and app.
- Images in an organisation assets library connected for PowerPoint become searchable from PowerPoint and usable by Copilot. Users need at least read permission on the organisation's root site for the library to appear in the desktop apps, so put only approved images in it.

**Security & identity**
- No change to report: the roadmap describes Copilot editing the user's open presentation and names no new identity, permission or connection.

**Autonomy & actions**
- Copilot changes slides, text, layout and design in the open file at the user's request. Microsoft's privacy page says generative AI responses aren't guaranteed to be 100% factual, so users should review edits before the deck goes out.

**Change & support**
- Microsoft's page says brand managers see a publish button for official brand kits once the Enterprise Brand Manager policy, which is Not configured by default, is set. Plan who belongs in the brand manager group before users start asking Copilot for branded slides.
- Brand kit policy changes can take up to 24 hours to take effect, and a newly connected asset library can take up to 24 hours to appear in the desktop apps; expect early helpdesk calls.

## Cost and licensing

- **Licence.** A Microsoft 365 Copilot licence. The [Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) marks Edit with Copilot in Word, Excel, PowerPoint and OneNote as a Premium feature and says a Microsoft 365 Copilot licence is required to access it; the same page describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites. The roadmap item agrees.
- **Meter.** Microsoft publishes no meter for this feature; it comes with the per-user licence.
- **Indirect costs.** Brand managers' time to build and publish brand kits, SharePoint administrator time to connect an image library, and user communication about reviewing Copilot edits.

## Scope

- **Users:** PowerPoint desktop users with a Microsoft 365 Copilot licence, according to the roadmap and the service description.
- **Platform:** Desktop, per the record. Item 557277 covers desktop for Copilot Chat users; web and Mac are separate items.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the record. The service description marks Edit with Copilot as not currently available in GCC, GCCH and DoD.
- **Prerequisites:** connected experiences that analyse content must be allowed. For brand assets, an organisation assets library must exist before it is connected to Copilot.
- **Roles:** connecting an image library needs SharePoint Administrator or higher; the brand kit policies need an administrator with privileges to manage groups and policy configurations.

## Governance guidance

### Before rollout
- Confirm which PowerPoint desktop users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center (path in the controls table), since they are the ones who get the editing experience.
- Decide whether Copilot features should stay on in the Office apps; the policy Allow the use of connected experiences in Office that analyze content turns them off in Excel, OneNote, Outlook, PowerPoint and Word together.
- Identify sensitivity labels whose content must stay out of Copilot in PowerPoint, and set BlockContentAnalysisServices on them with Set-Label in Security & Compliance PowerShell.

### At rollout
- Create a mail-enabled security group for brand managers and enable Elevated role for Brand Managers in a tenant-level Cloud Policy configuration with priority 0.
- Enable Restrict brand kit creation with a security group, if personal brand kits should be limited to named staff.
- Connect an approved image library with Add-SPOOrgAssetsLibrary, after checking that it holds only images cleared for use.
- Tell users that Copilot edits change the open file and that slides need review before sharing.

### After rollout
- Search the audit log for Cloud Policy changes to the brand kit policies.
- Review the Edit with Copilot row of the Copilot service description for changes to its licence footnote or cloud availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which Edit with Copilot requires</strong><br><small>User</small><br><small class="controls__note">The service description lists Edit with Copilot in PowerPoint as a Premium feature that needs this licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, editing included, are available in PowerPoint and the other Office apps</strong><br><small>User</small><br><small class="controls__note">Also settable through Cloud Policy. Turning it off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word. Unconfigured, these experiences stay available.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether content under a sensitivity label is excluded from Microsoft 365 Copilot in PowerPoint</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Support differs by client and app. Labelled content stays available to Copilot in Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can publish, edit and manage official brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Not configured by default. Set to Enabled with the brand manager security group's email address, in a tenant-scope policy at priority 0.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Policies › Elevated role for Brand Managers <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and edit personal brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set Configuration setting to Enabled and give a security group's email address; users outside the group don't see the option to create a brand kit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Start with the basics › Choose the scope › Configure Settings › Restrict brand kit creation <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint image library PowerPoint and Copilot can draw organisation images from</strong><br><small>Site</small><br><small class="controls__note">SharePoint Administrator or higher. Up to 24 hours to appear in the desktop apps.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOOrgAssetsLibrary -LibraryUrl &lt;URL&gt; -OrgAssetType ImageDocumentLibrary</code> <a href="https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The connected-experiences policy is set per user through Group Policy, Cloud Policy or the registry; Microsoft's Copilot privacy page lists Excel, OneNote, Outlook, PowerPoint and Word as the apps where Copilot features become unavailable when it is turned off, for the most current version of those apps. It is not a switch for editing alone. The sensitivity label setting is set only through Security & Compliance PowerShell and keeps labelled content out of Copilot in the named Office apps, not out of Copilot in Teams or Copilot Chat.

The two brand kit policies are independent: a user needs both to create a kit and publish it as official, and a user in neither group can use published official kits but cannot create or edit them. Cloud Policy records creation, changes and priority adjustments to policy configurations in the Microsoft Purview audit log when auditing is enabled. Model choice in PowerPoint, including Anthropic models, is covered in [its own briefing](/features/m365-copilot-edit-with-the-model-of-your-choice-in-powerpoint/).

## Open questions

- What does Copilot's brand compliance check in PowerPoint look at, and does it report results anywhere an administrator can see? Watch the release notes.
- Does Copilot use the organisation's published official brand kits automatically, or only when a user selects one? Watch the brand kit support articles.
- How do the licensed experience in this item and the Copilot Chat experience in item 557277 differ on the same desktop app? Watch the Copilot service description.
- Will an admin setting be published that governs Edit with Copilot in PowerPoint separately from other Copilot features? Watch Message center.

<!-- rationale
risk: Medium. Copilot rewrites slides in licensed users' open presentations and can pull images from connected organisational asset libraries; the Office privacy policy, sensitivity label exclusions and brand kit policies cover it but need configuring.
cost: Low. Microsoft's service description ties Edit with Copilot to the Microsoft 365 Copilot licence the users already need; the new cost is admin time to set up brand kits, asset libraries and user communication.
impact: Medium. PowerPoint desktop users who hold a Microsoft 365 Copilot licence notice it when they open Copilot; brand managers and SharePoint administrators have set-up work.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].note; Governance guidance: At rollout, personal brand kits; Governance controls table / behaviour: Restrict brand kit creation can be enabled by supplying an unspecified security group's email address. | Found: Before you configure this policy, create a mail-enabled security group that includes the users who can create and edit personal brand kits. | Fix: Replace controls[4].note with 'Set Configuration setting to Enabled and give a mail-enabled security group's email address; users outside the group don't see the option to create a brand kit.' Make the same qualification in the rendered note. Replace the At rollout bullet with 'Enable Restrict brand kit creation with a mail-enabled security group, if personal brand kits should be limited to named staff.' | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [contradicted, blocker] Risk assessment: Security & identity / record: The roadmap names no new connection. | Found: Copilot connects to your brand kit so you can apply branded templates, insert brand-approved images, and check for brand compliance. | Fix: Replace the Security & identity bullet with 'The roadmap describes Copilot editing the user's open presentation and connecting to the user's brand kit; it does not specify an identity or permission mechanism.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] licensing.notes; Cost and licensing: Licence / licensing: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: Replace the general add-on sentence with: 'The service description describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites; the licensing page also lists Microsoft 365 E7 as including Copilot.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options, which says 'Microsoft Copilot is available with Microsoft 365 E7 or as an add-on'. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] What's changing; Scope: Platform / record: The web version has a separate roadmap listing. | Found: Item 548520: "title": "Microsoft Copilot (Microsoft 365): Copilot can edit your document in PowerPoint"; "platforms": ["Web"] | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=548520 for the statement that web is a separate item.
- [supported, minor] What's changing; Scope: Platform / record: The Mac version has a separate roadmap listing. | Found: Item 557177: "title": "Microsoft Copilot (Microsoft 365): Copilot can edit your document in PowerPoint"; "platforms": ["Mac"] | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=557177 for the statement that Mac is a separate item.
- [supported, minor] Governance controls: model-choice cross-reference / behaviour: Anthropic models are available in Copilot experiences in PowerPoint. | Found: When this setting is enabled and the All users for Microsoft 365 apps only option is selected, Claude models from Anthropic are available only in Copilot experiences in the following Microsoft 365 apps: Excel; PowerPoint; Word. | Fix: Add https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps as a Microsoft reference for the Anthropic-model statement; another wiki briefing is not evidence. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
- [supported, minor] Cost and licensing: Meter; rationale: cost / absence: Microsoft publishes no meter specifically named for Edit with Copilot in PowerPoint. | Found: Searched: 'Edit with Copilot PowerPoint separate admin disable switch default enabled meter credits billing', 'Edit with Copilot in PowerPoint license meter consumption price billing'; read service description, licence options, billing overview and Copilot overview. No feature-specific meter found. | Fix: Replace the Meter bullet with: 'The service description ties Edit with Copilot to the Microsoft 365 Copilot licence and publishes no separate feature-specific meter. The usage-based billing overview separately lists Models with usage-based billing in Copilot Chat and Office.' Cite https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits. In the cost rationale, change 'the new cost is admin time' to 'the known set-up cost is admin time' so it does not imply all model use in Office is covered by the licence.
- [contradicted, minor] Governance guidance: At rollout, brand manager group / consistency: The checklist tells administrators to create a brand manager group, but the controls table has no group-creation row. | Found: Create a mail-enabled security group for brand managers and enable Elevated role for Brand Managers ...; controls[3] documents the policy, not the group-creation control. | Fix: Remove the group-creation instruction from the checklist bullet, leaving 'Enable Elevated role for Brand Managers in a tenant-level Cloud Policy configuration with priority 0.' Do not add a control row as part of this correction.
- [contradicted, minor] Governance guidance: After rollout, audit log / consistency: The checklist tells administrators to search the audit log, but no audit-search control appears in the controls table. | Found: Search the audit log for Cloud Policy changes to the brand kit policies.; the six control rows cover licensing, connected experiences, label exclusions, brand kit policies and organisation image libraries, not audit search. | Fix: Remove 'Search the audit log for Cloud Policy changes to the brand kit policies' from the checklist. Keep the verified audit capability statement in Governance controls; do not add a control row as part of this correction.
-->
