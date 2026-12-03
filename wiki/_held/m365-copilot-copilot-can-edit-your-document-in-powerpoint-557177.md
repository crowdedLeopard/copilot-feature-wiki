---
title: "PowerPoint for Mac: Copilot edits presentations and applies your brand kit for Microsoft 365 Copilot users"
slug: "m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177"
roadmapId: 557177
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in PowerPoint for Mac edits the open presentation through chat and, for Microsoft 365 Copilot licence holders, draws on the organisation's brand kit. It is on by default; admins should set the brand kit policies and decide on the Mac controls."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "The roadmap item names Microsoft 365 Copilot–licensed users, and the Office for Mac release notes put the brand kit part in Microsoft 365 Copilot (Premium). They also say editing itself is available with Microsoft 365 Copilot (Basic), while the service description lists Edit with Copilot as Premium."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["powerpoint","m365-copilot","brand-kits","macos","cloud-policy","sensitivity-labels","licensing","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap item 557177"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557177"
    kind: "roadmap"
  - title: "Edit with Copilot in PowerPoint"
    url: "https://support.microsoft.com/en-us/topic/008f17aa-8e5f-4cda-ba6c-0588000bdad7"
    kind: "docs"
  - title: "Release notes for Office for Mac"
    url: "https://learn.microsoft.com/officeupdates/release-notes-office-for-mac#may-12,-2026"
    kind: "learn"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Configure brand kit governance and organizational assets"
    url: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    kind: "learn"
  - title: "How to Enable Enterprise Brand Images with PowerPoint Copilot"
    url: "https://learn.microsoft.com/sharepoint/enable-enterprise-brand-images-powerpoint-copilot"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Whether Copilot features, editing included, are available in PowerPoint and other Office apps on Mac (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Whether content with a given sensitivity label is excluded from Copilot in PowerPoint (PowerShell)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence the roadmap ties the brand kit experience to (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence the roadmap ties the brand kit experience to (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-can-edit-your-document-in-powerpoint","m365-copilot-copilot-can-edit-your-document-in-powerpoint-548646","cloud-policy","sensitivity-labels","licensing"]
controls:
  - governs: "Whether Copilot features, editing included, are available in PowerPoint and other Office apps on Mac"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "Preference OfficeExperiencesAnalyzingContentPreference set to FALSE in domain com.microsoft.office, through a Configuration Profile or MDM server"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Turning it off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word, not editing alone. Unset, these experiences are available to users."
  - governs: "Admin setting that turns off Copilot editing in PowerPoint for Mac alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026)."
  - governs: "Who can publish, edit and manage official brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Policies > Elevated role for Brand Managers"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Use a tenant-level policy at priority 0, set to Enabled with the brand manager group's email address. Default is Not configured. Changes can take up to 24 hours."
  - governs: "Who can create and edit personal brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set to Enabled with the creators' group email address; users outside the group don't see the option to create a brand kit."
  - governs: "Whether content with a given sensitivity label is excluded from Copilot in PowerPoint"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity \"<label GUID>\" -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell only; not available in the Microsoft Purview portal. Labelled content stays available to Copilot in Teams and Copilot Chat."
  - governs: "Which users hold the Microsoft 365 Copilot licence the roadmap ties the brand kit experience to"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The release notes say editing without the brand kit is also available with Microsoft 365 Copilot (Basic), so this governs the brand kit part."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-07T23:15:03"
changes:
  - date: "2026-11-28"
    note: "New briefing: Copilot editing with brand kits in PowerPoint for Mac for Microsoft 365 Copilot users, with the brand kit policies, the Mac Copilot switch and the conflicting licence statements."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 95 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 87 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 97 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 97
  confirmed: 92
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "48cdbdb9df1ff43081c53c12aef1cfa3"
---

## What's changing

Copilot in PowerPoint for Mac creates and edits the presentation a user has open, through a chat conversation, and can use the organisation's brand kit while it does so. The roadmap item says users can start a new presentation or build on an existing one, asking Copilot to generate slides, update content, improve layouts and polish design while preserving formatting, structure and branding. It says Copilot connects to the brand kit to apply branded templates, insert brand-approved images and check for brand compliance, and that the feature is available to Microsoft 365 Copilot–licensed users.

The [Office for Mac release notes for May 12, 2026](https://learn.microsoft.com/officeupdates/release-notes-office-for-mac#may-12,-2026) (Version 16.109) describe the same experience in two tiers: editing is available with Microsoft 365 Copilot (Basic), and with Microsoft 365 Copilot (Premium) Copilot can also connect to the brand kit. Microsoft's [Edit with Copilot in PowerPoint](https://support.microsoft.com/en-us/topic/008f17aa-8e5f-4cda-ba6c-0588000bdad7) page says Copilot is opened from the Copilot icon at the bottom-right corner of the screen and is on by default in the prompt box. A user who wants brand assets selects a Brand Kit in the Copilot Chat prompt box; the page says a Microsoft Copilot licence is needed to access Brand Kit.

The roadmap item's status is Launched, General Availability, with a target of March CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Mac. Microsoft lists a second Mac item under the same title, 557276, also Launched for Worldwide but with a target of April CY2026. Separate items cover desktop and the web.

## Why it matters

Licensed Mac users can have Copilot add, rewrite and restyle slides in shared decks without any admin step, because Microsoft says the experience is on by default. A wrong figure or reworded claim lands in the presentation itself, not in a draft pane.

The brand kit part shifts work to administrators. What Copilot inserts as brand-approved comes from brand kits, so who may publish official kits and who may create personal ones decides what users get. Both are Cloud Policy settings in the Microsoft 365 Apps admin center, and the brand manager policy starts as Not configured. On Mac, the documented off switch removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word together; Microsoft Learn documents no setting that turns off Copilot editing in PowerPoint alone at the time of writing (November 2026).

## Risk assessment

**Data exposure**
- Copilot works on the open presentation and, when a user selects a brand kit, on its assets. Brand kits can include logos, colour palettes, fonts, images and templates, and once an organisational asset library is connected to Copilot and searchable, its assets are available through Copilot Chat in PowerPoint and Word. Check what the library holds before connecting it.
- On all supported macOS client versions, a sensitivity label with the advanced setting BlockContentAnalysisServices affects all connected experiences that analyse content in Word, Excel and PowerPoint. Labelled content stays available to Microsoft 365 Copilot in other scenarios, such as Teams and Copilot Chat.

**Security & identity**
- No new sign-in, connector or permission is described for this feature. Brand kit rights come from membership of mail-enabled security groups named in the policies; group ownership alone doesn't grant permission to publish or edit official brand kits.

**Autonomy & actions**
- The roadmap describes Copilot updating content, improving layouts and polishing design directly in the presentation. Microsoft's page says outputs may not always be accurate and recommends reviewing and verifying AI-generated content before including it in a presentation.

**Change & support**
- Microsoft's sources disagree on the licence for editing without the brand kit (see Cost and licensing), so Mac users with and without the add-on may see different capabilities. Brand kit policy changes can take up to 24 hours to take effect.

## Cost and licensing

**Licence.** The roadmap item says the feature is available to Microsoft 365 Copilot–licensed users. The [Office for Mac release notes](https://learn.microsoft.com/officeupdates/release-notes-office-for-mac#may-12,-2026) say editing is available with Microsoft 365 Copilot (Basic) and the brand kit connection with Microsoft 365 Copilot (Premium). The [Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) lists Edit with Copilot in Word, Excel, PowerPoint, and OneNote as a Microsoft 365 Copilot (Premium) feature, for which a Microsoft 365 Copilot licence is required, and describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites. Microsoft's Edit with Copilot in PowerPoint page says a Microsoft Copilot licence is needed to access Brand Kit.

**Meter and limits.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says some features are subject to fair use limits for each licence tier.

**Indirect costs.** Admin time to create the mail-enabled security groups and Cloud Policy configurations, and curation time for brand assets: Microsoft's [enterprise brand images](https://learn.microsoft.com/sharepoint/enable-enterprise-brand-images-powerpoint-copilot) page advises a Brand Kit image set of ideally 1,000+ images for the best results in Copilot scenarios.

## Scope

- **Users:** PowerPoint users on Mac with a Microsoft 365 Copilot licence, as the roadmap item states. The release notes make editing without the brand kit available with Microsoft 365 Copilot (Basic).
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it. The service description marks Edit with Copilot as not currently available in GCC, GCC High and DoD.
- **Platform:** Mac. The release notes list the feature under Version 16.109 (May 12, 2026). Desktop and web are separate roadmap items.
- **Roles:** Office Apps Administrator (recommended), Security Administrator or Global Administrator for Cloud Policy. The brand kit page asks for an administrator with the privileges to manage groups and policy configurations.
- **Prerequisites for brand kits:** an organisation assets library, and mail-enabled security groups for brand managers and for brand kit creators.
- **Status:** Launched, General Availability, target March CY2026.

## Governance guidance

### Before rollout
- Check which Mac users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center, since the roadmap ties the brand kit experience to it.
- Create the two mail-enabled security groups the brand kit policies need: brand managers, and users allowed to create personal brand kits.
- Review what the organisation assets library holds before connecting it to Copilot, because its assets become available through Copilot Chat in PowerPoint.

### At rollout
- Enable **Elevated role for Brand Managers** in a tenant-scope Cloud Policy at priority 0, naming the brand manager group's email address.
- Enable **Restrict brand kit creation** with the creators' group if not every user should create personal brand kits.
- Add BlockContentAnalysisServices to sensitivity labels whose content must stay out of Copilot in PowerPoint, using Security & Compliance PowerShell.
- Set OfficeExperiencesAnalyzingContentPreference to FALSE, or the matching Cloud Policy setting, for Mac users who must not use Copilot in Office at all.

### After rollout
- Wait up to 24 hours after a brand kit policy change, then confirm brand managers see the publish button in their brand kits.
- Recheck the Edit with Copilot row of the Copilot service description for a change to its licence footnote.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, editing included, are available in PowerPoint and other Office apps on Mac</strong><br><small>User</small><br><small class="controls__note">Turning it off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word, not editing alone. Unset, these experiences are available to users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Start with the basics › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference OfficeExperiencesAnalyzingContentPreference set to FALSE in domain com.microsoft.office, through a Configuration Profile or MDM server</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin setting that turns off Copilot editing in PowerPoint for Mac alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can publish, edit and manage official brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Use a tenant-level policy at priority 0, set to Enabled with the brand manager group's email address. Default is Not configured. Changes can take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Policies › Elevated role for Brand Managers <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and edit personal brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set to Enabled with the creators' group email address; users outside the group don't see the option to create a brand kit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Start with the basics › Choose the scope › Configure Settings › Restrict brand kit creation <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether content with a given sensitivity label is excluded from Copilot in PowerPoint</strong><br><small class="controls__note">Security &amp; Compliance PowerShell only; not available in the Microsoft Purview portal. Labelled content stays available to Copilot in Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &quot;&lt;label GUID&gt;&quot; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence the roadmap ties the brand kit experience to</strong><br><small>User</small><br><small class="controls__note">The release notes say editing without the brand kit is also available with Microsoft 365 Copilot (Basic), so this governs the brand kit part.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The connected-experiences preference is the documented Mac switch. When it is enforced through a Configuration Profile or MDM, users can't change it; Cloud Policy settings take precedence over preference settings.
- The two brand kit policies are independent. To publish a personal brand kit as an official one, a user must be in both groups. A user in neither group can use published official brand kits but can't create or edit them.
- The label setting is not available in the Microsoft Purview portal and is set with Set-Label or New-Label in Security & Compliance PowerShell.
- Cloud Policy needs the Office Apps Administrator (recommended), Security Administrator or Global Administrator role.

## Open questions

- Does editing in PowerPoint for Mac without the brand kit need Microsoft 365 Copilot (Premium), as the service description says, or Microsoft 365 Copilot (Basic), as the Office for Mac release notes say? Watch the Copilot service description.
- Will Microsoft add a setting that turns off Copilot editing in PowerPoint without removing other Copilot features in Office? Watch Message center and the Mac privacy preferences page.
- What fair use limits apply to Copilot edits in PowerPoint for Mac, with and without the brand kit? Watch the Copilot overview.
- Will the brand kit policies become scriptable, for tenants that manage Cloud Policy at scale? Watch the Cloud Policy overview.

<!-- rationale
risk: Medium. Copilot rewrites and restyles slides in the open deck with no admin step, and inserts assets from brand kits whose publishers are only governed once the brand kit policies are configured.
cost: Medium. The roadmap item ties the brand kit experience to the Microsoft 365 Copilot licence, an add-on plan; Microsoft's service description lists Edit with Copilot in PowerPoint as needing that licence.
impact: Medium. PowerPoint users on Mac who hold a Microsoft 365 Copilot licence notice it, along with the brand managers who publish the kits Copilot draws on.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters, paragraph 1 / behaviour: Copilot adds, rewrites and restyles slides in shared decks. | Found: Searched: PowerPoint Copilot shared editing. Opened Edit with Copilot in PowerPoint and Office for Mac release notes; read Copilot release-note search excerpts. These establish editing presentations, not the shared-deck case. | Fix: Remove 'shared' from 'in shared decks'.
- [contradicted, blocker] Risk assessment: Data exposure, second bullet; controls[4].note; Governance guidance: At rollout / applicability: BlockContentAnalysisServices prevents all content-analysis connected experiences on all supported macOS client versions. | Found: Prevent all connected experiences that analyze content ... Mac: Rolling out: 16.110+ | Fix: Replace 'On all supported macOS client versions' with 'On Mac clients where support has rolled out (Office version 16.110 and later)' and cite https://learn.microsoft.com/purview/sensitivity-labels-versions. Add 'Mac support is rolling out to Office version 16.110 and later; confirm client support before relying on this exclusion' to controls[4].note and the At rollout label-setting bullet. | Source: https://learn.microsoft.com/purview/sensitivity-labels-versions
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing, paragraph 3 / record: Roadmap item 557276 has the same PowerPoint editing title. | Found: 557276: "title": "Microsoft Copilot (Microsoft 365): Copilot can edit your document in PowerPoint" | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=557276 for the second Mac item, https://www.microsoft.com/microsoft-365/roadmap?id=499655 for the desktop item, and https://www.microsoft.com/microsoft-365/roadmap?id=548520 for the web item.
- [unsupported, minor] rationale: risk / default: Official brand-kit publishers are only governed once the brand-kit policies are configured. | Found: Searched: brand manager Not configured publish default. Read Configure brand kit governance and organizational assets and Create and manage official Brand kits. Neither says official publishing is ungoverned when the policies are unconfigured. | Fix: Replace the risk rationale with 'Medium. Copilot rewrites and restyles slides in the open deck with no admin step and inserts assets from brand kits. Administrators can govern who creates personal kits and who publishes official kits through two independent Cloud Policy settings.'
- [contradicted, minor] Governance guidance: Before rollout, group-creation bullet / consistency: The checklist instructs group creation without a corresponding control row. | Found: 'Create the two mail-enabled security groups the brand kit policies need' versus table rows for Copilot availability, editing-only switch, brand-kit policies, labels and licences; no group-creation row. | Fix: Remove the Before rollout bullet beginning 'Create the two mail-enabled security groups'. Keep the group prerequisites in Scope.
- [contradicted, minor] Governance guidance: Before rollout, asset-library review bullet / consistency: The checklist instructs an asset-library control review without a corresponding table row. | Found: 'Review what the organisation assets library holds before connecting it to Copilot' versus table rows for Copilot availability, editing-only switch, brand-kit policies, labels and licences; no library row. | Fix: Remove the Before rollout bullet beginning 'Review what the organisation assets library holds'. Keep the existing library exposure explanation in Risk assessment.
-->
