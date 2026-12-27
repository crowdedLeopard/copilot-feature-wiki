---
title: "Microsoft Purview DLP: block named external domains or users from SharePoint and OneDrive files"
slug: "microsoft-purview-data-loss-prevention-block-external-domain-user-action-in-dlp-for-sharep"
roadmapId: 557191
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview DLP rules for SharePoint and OneDrive can now block access for listed external domains or guest users. Nothing changes until an admin adds the action to a rule. Learn still labels it public preview."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: "April CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's service description lists Microsoft 365 E5/A5/G5/E3/A3/G3, Microsoft 365 Business Premium and others as licences that give rights to DLP for SharePoint Online and OneDrive. No licence specific to this action is published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","dlp","sharepoint","onedrive","sharing"]
sources:
  - title: "Microsoft 365 Roadmap 557191"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557191"
    kind: "roadmap"
  - title: "Help prevent sharing sensitive items via SharePoint and OneDrive with external users"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "New-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    kind: "learn"
  - title: "Create and deploy data loss prevention policies"
    url: "https://learn.microsoft.com/purview/dlp-create-deploy-policy"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-adaptive-scopes-for-dlp-for-sharepoint","sensitivity-labels","sensitive-information-types"]
controls:
  - governs: "Which external domains or users a DLP rule blocks from SharePoint and OneDrive files"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories: Custom > Regulations: Custom > Define policy settings > Customize advanced DLP rules > Create rule > Actions"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external"
    api: null
    note: "Under Actions, select Restrict access or encrypt the content in Microsoft 365 locations, then Block access for specific external domains or users. Public preview on Learn. SharePoint sites and OneDrive accounts only."
confidence: "medium"
created: "2026-11-23"
updated: "2026-11-30"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-11-23"
    note: "New briefing: DLP can block listed external domains or users on SharePoint and OneDrive; Learn still says public preview while the roadmap says Launched."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Corrected the New-DlpComplianceRule BlockAccessScope descriptions, the policy location wording, and the impact rationale."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the admin path to show both Custom selections and the wizard pages, removed an unsupported claim about alternate addresses, and trimmed checklist items that named controls without a table row."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 63
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7899d1dbbe2fb4808ec26aece5ad2928"
---

## What's changing

Microsoft Purview Data Loss Prevention (DLP) gains a block option for SharePoint and OneDrive: **Block access for specific external domains or users**. The roadmap item says admins can configure DLP policies that block file access for specific external domains or individual users.

Microsoft Learn documents it as a sub-option of the action **Restrict access or encrypt the content in Microsoft 365 locations**, for SharePoint and OneDrive only. In the rule you list each domain with **Domain IS** and each user with **User IS**, and you can add **Domain IS NOT** or **User IS NOT** entries to allow specific domains or users that would otherwise match a block entry. Internal users and domains can't be blocked with this sub-option; Learn says to use **Block everyone** for those.

Learn states that the block takes effect where a user or domain appears in both the allow and block lists (most restrictive wins). It also states that alerting is supported for this action, and that user notification and override capability are not.

The roadmap record shows status Launched, with a preview date of April CY2026 and a target date of July CY2026, for Worldwide (Standard Multi-Tenant) on the web. The Learn pages read for this briefing still describe the sub-option as public preview at the time of writing (November 2026), so the two sources differ on the release phase. Learn's preview limitations are that image files aren't protected and that multiple audit records can be generated for certain actions on a blocked file by a blocked user.

## Why it matters

Alongside **Block everyone** and **Block only people from outside your organization**, this sub-option lets a compliance team name the partners, competitors or individual guests to block, and leave other external collaboration alone. That is useful where blanket external blocking would stop legitimate work.

The roadmap describes an option that admins configure in DLP policies. If nobody acts, the wiki expects existing DLP rules and sharing settings to keep behaving as they do today. Treat the preview limits as real: a rule that blocks by domain still leaves image files unprotected, and users get no policy tip or override for it.

## Risk assessment

**Data exposure**
- Image files aren't protected by this sub-option while it is labelled public preview, so a blocked domain can still reach images that match the rule. Keep a broader control, such as **Block only people outside your organization**, for content where that gap matters.
- Only external domains and users can be listed. Learn says internal users and domains can't be blocked with this sub-option, so internal restrictions stay on **Block everyone**.

**Security & identity**
- Blocking is by domain or user SMTP address; the wiki's reading is that the list needs maintaining as partners and guests change.
- Where an address is on both an allow entry and a block entry, Learn says the block takes effect.

**Autonomy & actions**
- The action blocks access when a rule matches. Learn says user notification and override are not supported for it, so plan how a blocked partner will ask for access outside the DLP rule. Alerting is supported.

**Change & support**
- Two Learn pages word the evaluation of allow and block rules differently ("per rule" and "across all matching rules"), and both say users in neither list are blocked by default where a file matches both kinds of rule. Test any rule that combines allow and block entries before you rely on it.
- Multiple audit records can be generated for certain actions on a blocked file by a blocked user, which can inflate alert and audit counts during preview.

## Cost and licensing

No separate price or meter for this action is published at the time of writing (November 2026). The pages read for it, the Learn scenario and the DLP policy reference, state no licence for the sub-option itself.

Microsoft's Purview service description covers DLP for Exchange Online, SharePoint Online and OneDrive for Business. It lists these licences as giving rights to the service: Microsoft 365 E5/A5/G5/E3/A3/G3, Microsoft 365 Business Premium, SharePoint Online Plan 2, OneDrive for Business (Plan 2), Exchange Online Plan 2, Office 365 E5/A5/G5/E3/A3/G3, and Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW. The wiki reads a new action inside that DLP service as covered by the same licences, but a licence specific to this action is not yet published.

Indirect costs are admin time to list, test and maintain domains and users, and any extra alert handling from the duplicated audit records Learn describes.

## Scope

The action applies to the **SharePoint sites** and **OneDrive accounts** locations; Learn says it is available for SharePoint and OneDrive only. The roadmap lists Worldwide (Standard Multi-Tenant) as the cloud and Web as the platform, with General Availability and Preview as release phases. No Message Center post was supplied for this item.

Learn says the account that creates and deploys DLP policies must be a member of one of these role groups: Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator.

The Learn scenario builds the rule as a custom policy under **Enterprise applications & devices**. Rule conditions, exclusions, incident reports and the policy's scope work as in the main external-sharing scenario.

## Governance guidance

### Before rollout
- List the external domains and guest addresses to block, and any proposed allow entries; test overlaps because Learn says block wins when an entry is in both lists.
- Check whether image files matter for your data.

### At rollout
- Create the rule with the sub-option in a test policy first, following the Learn procedure that leaves the policy off while it is built.
- Confirm which domains and users the rule blocks by testing a file that matches it with a listed and an unlisted external user, particularly where allow and block entries overlap.

### After rollout
- Update the domain and user lists when partners or guests change.
- Watch the Learn pages for the sub-option leaving public preview and for the image-file limitation being lifted.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which external domains or users a DLP rule blocks from SharePoint and OneDrive files</strong><br><small>Tenant</small><br><small class="controls__note">Under Actions, select Restrict access or encrypt the content in Microsoft 365 locations, then Block access for specific external domains or users. Public preview on Learn. SharePoint sites and OneDrive accounts only.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Enterprise applications &amp; devices › Categories: Custom › Regulations: Custom › Define policy settings › Customize advanced DLP rules › Create rule › Actions <a href="https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The only documented admin surface is the Microsoft Purview portal rule editor. Microsoft Learn documents no PowerShell parameter or API operation for the domain and user lists at the time of writing (November 2026). `New-DlpComplianceRule` documents `-BlockAccessScope` values of All (everyone except the owner and last modifier), PerUser (external users) and PerAnonymousUser (people using the Anyone with the link option in SharePoint and OneDrive); these are blocking scopes, not domain or user lists.

Select the SharePoint sites and/or OneDrive accounts locations that you intend this policy to cover. Roles are those in the Scope section. For existing alternatives, the Learn scenario's **Block only people outside your organization** blocks every external recipient and **Block everyone** covers internal users; neither lets you name specific external domains.

## Open questions

- Does a user in neither list get blocked or allowed? Learn's intent statement says all other external recipients are allowed, but the rules note says users in neither list are blocked by default where a file matches both an allow rule and a block rule, and the two pages word the evaluation differently. Watch the Learn pages for clarification.
- When will Learn drop the public preview label, given the roadmap shows Launched? Watch the roadmap item and the DLP policy reference.
- Will PowerShell or an API gain a way to set the domain and user lists? Watch the `New-DlpComplianceRule` reference.
- Will image files be protected, and will user notification and override be supported once preview ends?

<!-- rationale
risk: Low. The action blocks nothing until an admin adds it to a DLP rule, so the exposure left at default is whatever sharing allows today. Learn lists preview gaps: image files are not protected.
cost: Low. The only cost the sources show is admin time to build and test rules; Microsoft lists DLP for SharePoint and OneDrive under its existing Microsoft 365 licences and publishes no separate price for this action.
impact: Low. Compliance admins configure it. External collaborators can notice when a matching file stops opening; Learn notes that users in neither list are also blocked by default when a file matches both an allow rule and a block rule. User notifications are not supported.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Microsoft Purview portal route through both Custom selections, Define policy settings and Create rule reaches Actions. | Found: Select Custom from both the Categories list and the Regulations list. On the Define policy settings page, the Create or customize advanced DLP rules option should already be selected. On the Customize advanced DLP rules page, select + Create rule. | Fix: Set controls[0].ui.path and the rendered route to 'Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories: Custom > Regulations: Custom > Assign admin units > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > Create rule > Actions > Restrict access or encrypt the content in Microsoft 365 locations > Block access for specific external domains or users', as documented at https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external. Keep the existing instruction to select SharePoint sites and/or OneDrive accounts on the way. Assign admin units is passed with its default, the advanced-rules option is already selected, and Actions is on the correct page; these omissions are minor. Both Custom selections are documented, so the automatic missing-word warning is not a contradiction. | Source: https://learn.microsoft.com/purview/dlp-create-policy-spo-odb-external
-->
