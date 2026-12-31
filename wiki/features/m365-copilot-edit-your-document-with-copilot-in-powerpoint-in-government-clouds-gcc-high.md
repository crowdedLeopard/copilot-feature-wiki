---
title: "PowerPoint: edit presentations with Copilot in GCC High"
slug: "m365-copilot-edit-your-document-with-copilot-in-powerpoint-in-government-clouds-gcc-high"
roadmapId: 566701
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "The roadmap marks editing decks with Copilot in PowerPoint as launched in GCC High for Microsoft 365 Copilot (Premium) users, but the service description still lists Edit with Copilot as not available there. Confirm before telling users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Desktop","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "The service description says a Microsoft 365 Copilot licence is required for Edit with Copilot. What you need to use Microsoft Copilot says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible US Government plans. No price is published there."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["m365-copilot","powerpoint","microsoft-365-apps","licensing","brand-kits","connected-experiences","group-policy","cloud-policy","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 566701"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566701"
    kind: "roadmap"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Understand Microsoft U.S. government cloud environments for Microsoft 365 and Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/gov-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Configure brand kit governance and organizational assets"
    url: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-edit-your-document-with-copilot-in-powerpoint-in-government-clouds","m365-copilot-copilot-in-powerpoint-for-government-clouds","brand-kits","connected-experiences","licensing"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence Edit with Copilot requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator. Governs all Premium Copilot features, not this capability alone."
  - governs: "Whether Copilot features, editing included, are available in PowerPoint and the other desktop Office apps"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android; not Office for the web. Unconfigured, these experiences stay available."
  - governs: "A switch for Edit with Copilot in PowerPoint alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); the rows above act on all Copilot features."
  - governs: "Who can publish, edit and manage official brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Policies > Elevated role for Brand Managers"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Not configured by default. Set to Enabled with the brand manager group's email address in a tenant-scope policy at priority 0. Availability in GCC High not stated."
  - governs: "Who can create and edit personal brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set Configuration setting to Enabled with a mail-enabled security group's email address; users outside the group don't see the option to create a brand kit."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-24"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-11-20"
    note: "New briefing: the roadmap lists the capability as rolling out in GCC High, while the service description still shows it as not currently available for GCCH."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the licensing statements to match the updated What you need to use Microsoft Copilot page, which no longer lists eligible plans; removed the group-membership check from Before rollout."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-15"
    note: "Roadmap status moved from Rolling out to Launched; the service description still shows Not currently available for GCCH. Added the connected experiences policy and brand kit policies, and E7 from the updated licensing page."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 79 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-24"
    note: "Removed the organization assets library from the brand kit prerequisites in Scope and Before rollout; the brand kit governance page lists only the two mail-enabled security groups."
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 71
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "668fbb832ee8fe04903f04b27979ddd3"
---

## What's changing

Copilot in PowerPoint lets a user create, edit and refine a presentation by asking in natural language inside the deck, and this roadmap item brings it to the GCC High cloud on Desktop and Web. The roadmap item says a user can start a new deck or build on an existing one by asking Copilot to generate slides, update content, improve layouts and polish design while keeping the deck's formatting, structure and branding. It adds that Copilot can connect to a brand kit to apply branded templates, insert brand-approved images and check for brand compliance.

The roadmap now lists the item as Launched, with a target of October CY2026 and the release phase General Availability. Microsoft's Microsoft Copilot service description disagrees: at the time of writing (December 2026) its row "Edit with Copilot in Word, Excel, PowerPoint, and OneNote" shows "Not currently available" for GCCH (its column for GCC High), as it does for GCC and DoD. The roadmap item does not name that row, so treat it as the likely match and confirm. The service description says its table shows availability as of its last update date.

Microsoft lists the same feature under a second roadmap item, 566702, for the DoD cloud, also Launched with a target of October CY2026; see [the DoD briefing](/features/m365-copilot-edit-your-document-with-copilot-in-powerpoint-in-government-clouds/). This page covers item 566701, GCC High only.

Microsoft Learn has no page for this GCC High release at the time of writing (December 2026), so the behaviour above is the roadmap's description. Microsoft has not stated what happens on arrival, for example whether the capability appears for licensed users without any admin action.

## Why it matters

Microsoft's government cloud overview names handling Controlled Unclassified Information (CUI) as a reason to use GCC High, so the decks Copilot would rewrite in these tenants are often sensitive. For a tenant that already pays for Microsoft 365 Copilot, this item decides whether licensed staff can have Copilot build and rework those decks directly in PowerPoint.

The practical risk is a mismatch of expectations: the roadmap says Launched while the service description says not currently available for GCCH. Microsoft has not stated a default, and no source says existing behaviour changes for users without the licence. Settle what your tenant actually shows before users or the help desk are told either way.

## Risk assessment

**Data exposure**
- Copilot reads and rewrites the content of the open deck, and the brand kit option brings organisation assets into it. Microsoft's government cloud overview says Microsoft Copilot operates entirely within the customer's U.S. government cloud tenant and that prompts, responses and generated content stay in the government cloud. That statement is about Copilot generally.
- Whether brand kits work in GCC High is not stated; the brand kit governance page does not mention government clouds.

**Security & identity**
- Access follows the Microsoft 365 Copilot licence, which the service description says is required for Edit with Copilot. Licence assignment is the first row in the table below.
- The roadmap item describes no change to sign-in or permissions.

**Autonomy & actions**
- The roadmap describes Copilot updating content, improving layouts and polishing design across a deck, plus a brand compliance check. Microsoft's privacy page says generated responses aren't guaranteed to be 100% factual, so ask users to review each edited slide before a deck leaves their team.

**Change & support**
- Expect licensed users to report the capability as missing, or present, while the service description still shows it as not currently available for GCCH. Microsoft's government cloud overview says release timing typically lags behind commercial environments.

## Cost and licensing

The roadmap item says the capability is available to Microsoft 365 Copilot (Premium) users. The Microsoft Copilot service description marks the Edit with Copilot row as a Premium feature and says a Microsoft 365 Copilot licence is required to access it; it describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites.

The licensing page, What you need to use Microsoft Copilot, says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans, and that Microsoft 365 Copilot can also be purchased without a qualifying Microsoft 365 subscription. Users need licences for the Microsoft 365 apps and services where they plan to use Copilot.

The licensing page publishes no price and points to the Product Terms and Microsoft's pricing page; neither it nor the roadmap item names a separate meter or charge for this capability. Indirect costs are admin time to assign licences and set up brand kit groups, user training, and review of generated slides.

## Scope

- **Cloud:** the roadmap item lists GCC High only. DoD is covered by roadmap item 566702.
- **Platforms:** Desktop and Web, per the roadmap item.
- **Users:** Microsoft 365 Copilot (Premium) users, per the roadmap item; the service description says a Microsoft 365 Copilot licence is required.
- **Rollout:** status Launched, target October CY2026, General Availability. The service description shows Edit with Copilot as not currently available for GCCH.
- **Roles:** at least License Administrator or User Administrator to assign licences.
- **Brand kit prerequisites:** mail-enabled security groups, per the brand kit governance page; availability in GCC High is not stated.

## Governance guidance

### Before rollout
- Check the GCCH column of the Edit with Copilot row in the Microsoft Copilot service description, and Message center, since it conflicts with the roadmap's Launched status.
- Review who holds the Microsoft 365 Copilot licence in the Microsoft 365 admin center under Billing > Licenses, then the Microsoft 365 Copilot product.
- Decide whether the policy Allow the use of connected experiences in Office that analyze content stays unconfigured; disabling it removes Copilot features from PowerPoint and the other listed desktop apps, not only editing.
- Create the two mail-enabled security groups the brand kit page lists, if brand kits are wanted.

### At rollout
- Assign the Microsoft 365 Copilot licence to pilot users through Billing > Licenses > product > Assign licenses, or with Set-MgUserLicense.
- Set Restrict brand kit creation and Elevated role for Brand Managers in the Microsoft 365 Apps admin center before users build brand kits, allowing up to 24 hours for policy changes.
- Tell the pilot group to review every Copilot-generated or Copilot-edited slide before a deck is shared.

### After rollout
- Compare what pilot users see in PowerPoint on desktop and web with the service description row, and record any difference for Microsoft support.
- Re-check the GCCH column when Microsoft updates the service description.
- Unassign the licence from users who should not have Copilot, through Billing > Licenses > product > Unassign licenses.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence Edit with Copilot requires</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Governs all Premium Copilot features, not this capability alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, editing included, are available in PowerPoint and the other desktop Office apps</strong><br><small>User</small><br><small class="controls__note">Removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android; not Office for the web. Unconfigured, these experiences stay available.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch for Edit with Copilot in PowerPoint alone</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); the rows above act on all Copilot features.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can publish, edit and manage official brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Not configured by default. Set to Enabled with the brand manager group's email address in a tenant-scope policy at priority 0. Availability in GCC High not stated.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Policies › Elevated role for Brand Managers <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and edit personal brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set Configuration setting to Enabled with a mail-enabled security group's email address; users outside the group don't see the option to create a brand kit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Start with the basics › Choose the scope › Configure Settings › Restrict brand kit creation <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Licence assignment governs access: the service description says a Microsoft 365 Copilot licence is required for Edit with Copilot. It covers every Premium Copilot feature, not this capability alone. Assigning or unassigning licences needs at least the License Administrator or User Administrator role.

The connected experiences policy is broader still. Microsoft's Copilot privacy page says that turning off connected experiences that analyze your content makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS or Android; it does not list Office for the web, where only the optional connected experiences control is available. Left unconfigured, these experiences are available to users.

The two brand kit policies are independent: publishing a brand kit as official needs both. The brand kit governance page does not say whether they are available in GCC High. Microsoft Learn documents no admin setting specific to Edit with Copilot in PowerPoint at the time of writing (December 2026).

## Open questions

- Is Edit with Copilot in PowerPoint available in GCC High tenants now, given the roadmap's Launched status and the service description's "Not currently available" for GCCH? Watch the service description and Message center.
- What happens on arrival for licensed users: does the capability appear without admin action? Watch Message center.
- Do brand kits, brand-approved images and the brand compliance check work in GCC High, and are the brand kit policies offered in the GCC High Microsoft 365 Apps admin center?
- Will Microsoft add a setting that turns off Edit with Copilot in PowerPoint without removing other Copilot features? Watch Microsoft Learn.

<!-- rationale
risk: Medium. Copilot generates and rewrites slide content in users' decks, and the controls are the Copilot licence and an Office privacy policy that removes all Copilot features at once; the roadmap and the service description disagree on availability in GCC High.
cost: Medium. The service description says a Microsoft 365 Copilot licence is required, and Microsoft sells Microsoft Copilot as an add-on for eligible US Government plans or with Microsoft 365 E7; no price is published on the licensing page.
impact: Medium. Licensed Copilot users in GCC High who build or revise decks will notice it; users without the licence will not, and Microsoft has not stated what happens on arrival.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Governance guidance: Before rollout; Governance controls; rationale: risk / applicability: Disabling content-analyzing connected experiences removes Copilot features in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android. | Found: If you turn off connected experiences that analyze your content ... Microsoft Copilot features won't be available ... This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add 'when running the most current version of these apps' to controls[1].note and the corresponding Governance controls sentence, as qualified at https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- [supported, minor] Governance guidance: After rollout / admin-path: Licences can be unassigned through Billing > Licenses > product > Unassign licenses. | Found: Select a product. Select the check boxes of the users or groups for whom you want to unassign licenses. Select Unassign licenses. | Fix: Replace the removal path with 'Billing > Licenses > product > users or groups > Unassign licenses', including the target selection documented at https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The instruction to create two mail-enabled security groups has no corresponding group-management control row. | Found: Before rollout: 'Create the two mail-enabled security groups the brand kit page lists, if brand kits are wanted.' The controls table covers licensing, connected experiences, an editing-only switch and brand-kit policies, not group creation. | Fix: Remove 'Create the two mail-enabled security groups the brand kit page lists, if brand kits are wanted.' from Before rollout. Retain the supported group prerequisites in Scope; do not add a control row for this correction.
-->
