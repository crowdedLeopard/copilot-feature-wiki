---
title: "Microsoft Copilot: start writing, coding and creating in a Page from the Copilot Chat tools menu"
slug: "m365-copilot-start-writing-coding-and-creating-with-copilot-in-pages"
roadmapId: 509109
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat on the web gains a tools-menu entry to co-create content or code with Copilot in a Page and share it. It is rolling out; check the two Cloud Policy settings for Pages and code previews, both enabled by default."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's requirements page lists a OneDrive licence (with an active OneDrive site) as the Copilot Pages licence. Nothing specific to the tools-menu entry point is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["copilot-pages","copilot-chat","cloud-policy","m365-copilot","onedrive","sharepoint-embedded","information-barriers","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap 509109"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=509109"
    kind: "roadmap"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["m365-copilot-create-interactive-visuals-in-copilot-pages","m365-copilot-increased-efficiency-with-auto-generated-copilot-pages","m365-copilot-use-copilot-to-make-on-canvas-edits-on-pages","cloud-policy","copilot-notebooks"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Default Enabled; Not configured also leaves Pages available. Scope is All users or a group. Office Apps Administrator is the recommended role."
  - governs: "Whether Copilot runs AI-generated code previews, including lightweight apps, in Copilot Chat and Copilot Pages"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Enable code previews for AI-generated content in Microsoft Copilot Chat and Copilot Pages"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Default Enabled. Disabling it blocks code previews only and leaves Pages creation as set."
  - governs: "Information Barriers segmentation of Copilot Pages"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states Information Barriers are not supported for Copilot Pages and suggests disabling Pages where they are required."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-26T23:00:59"
changes:
  - date: "2026-12-04"
    note: "New briefing: tools-menu entry to Copilot Pages in Copilot Chat, with the Cloud Policy settings for Pages and AI-generated code previews."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 61
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "55f011ca7bd27f766d40c7e83c373782"
---

## What's changing

Copilot Chat gets a new way into Copilot Pages: the roadmap item states that users can use the tools menu in Copilot Chat to co-create content or code with Copilot in a Page, and share it with others when ready. Microsoft Learn does not describe this tools-menu entry yet, so what follows about the entry itself is the roadmap's description; the rest of this page draws on Microsoft's documentation for Copilot Pages.

Copilot Pages are `.page` files. Microsoft documents two Cloud Policy settings that apply here, both enabled by default: **Create and view Copilot Pages and Copilot Notebooks**, and **Enable code previews for AI-generated content in Microsoft Copilot Chat and Copilot Pages**. With code previews enabled, users can view and interact with AI-generated code previews in Copilot Chat and Copilot Pages, including building lightweight apps.

The roadmap item is **Rolling out**, with a target of May CY2026, as General Availability for the web, in the Worldwide (Standard Multi-Tenant) cloud. The products listed are the Microsoft 365 app and Microsoft Copilot (Microsoft 365). No Message Center post was supplied with this item.

## Why it matters

This puts Pages, and code that Copilot writes and runs as a preview, one menu away from every Copilot Chat conversation on the web. Because both Cloud Policy settings are enabled by default, users in scope can start creating and sharing Pages, and building lightweight apps from AI-generated code, without an administrator doing anything. Organisations that have not yet decided whether AI-generated code previews belong in their tenant should take that decision now, while the entry point rolls out.

Pages are files that persist and can be shared, so content drafted with Copilot leaves the chat and becomes something colleagues open and edit. Microsoft's own pages differ on where new pages are stored (OneDrive for Business, or a user-owned SharePoint Embedded container), which affects quota, retention scoping and how compliance teams find them.

## Risk assessment

**Data exposure**
- Content co-created in a Page can be shared with others, per the roadmap item. Sharing a Page as an interactive component in Teams, Outlook, Whiteboard, OneNote or the Loop app needs Loop components enabled; without them, Pages are interactive only in the Microsoft Copilot app and supported chat experiences.
- Sensitivity labels are available for Copilot Pages, and DLP rules are enforced with end-user policy tips, according to the compliance summary for Copilot Pages.

**Security & identity**
- Conditional Access applies only at the app level: it covers the entire Microsoft Copilot app, not Pages on their own. Microsoft points to the Cloud Policy settings to block creation of new content.
- Information Barriers are not supported for Copilot Pages. Microsoft suggests using the admin policies to disable Copilot Pages where Information Barriers are required.

**Autonomy & actions**
- With code previews enabled, Copilot runs AI-generated code previews in Copilot Chat and Copilot Pages, and users can build lightweight apps. Setting the code-previews policy to **Disabled** means Copilot doesn't run code previews in Copilot Chat or Copilot Pages.

**Change & support**
- Policy changes are not immediate: up to 90 minutes where policy configurations already existed, up to 24 hours where there were none.
- Disabling Pages creation does not delete existing Pages; users can still view and edit them if they have permission, for example in the Loop app.

## Cost and licensing

**Licence.** The [requirements page for Copilot Pages and Copilot Notebooks](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) gives the Copilot Pages licence as a OneDrive licence: users need a OneDrive licence and an active OneDrive site. If a OneDrive site exists and the licence is later removed, Copilot Pages continue to work.

**Meter.** Microsoft publishes no meter or price for this tools-menu entry point at the time of writing (December 2026).

**Storage.** The [storage overview](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage) says Pages are stored in OneDrive for Business and count against the user's OneDrive storage limit; pages created before November 2025 stay in a user-owned SharePoint Embedded container that counts against the organisation's SharePoint storage quota.

**Indirect costs.** Admin time to decide on the two Cloud Policy settings, and user communication about sharing Pages and AI-generated code.

## Scope

- **Users:** Copilot Chat users on the web; creating Pages needs a OneDrive licence and an active OneDrive site. Where OneDrive creation is disabled for some users, those users can't create Copilot Pages, whatever the Cloud Policy setting says.
- **Platforms:** Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; Security Administrator and Global Administrator can also manage it.
- **Prerequisites:** WebSocket traffic to `*.svc.ms` and `*.office.com` for real-time collaboration; an Exchange Online mailbox for @mentions.

## Governance guidance

### Before rollout
- Decide whether AI-generated code previews and lightweight apps suit your organisation, and set **Enable code previews for AI-generated content in Microsoft Copilot Chat and Copilot Pages** in Cloud Policy accordingly.
- Decide who may create Copilot Pages, and scope **Create and view Copilot Pages and Copilot Notebooks** to All users or to a group in Cloud Policy (see /concepts/cloud-policy/).
- Check whether your organisation relies on Information Barriers; if so, plan to disable Copilot Pages for affected users, since Information Barriers are not supported.

### At rollout
- Set policy priority so a group-scoped configuration wins over the All users configuration, and allow up to 24 hours for a first configuration to take effect.
- Tell users that Pages they create can be shared, and that sensitivity labels apply to Pages.

### After rollout
- Search Microsoft Purview audit for Page activity by filtering on the `page` source file extension.
- Watch OneDrive storage for users who create many Pages.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Default Enabled; Not configured also leaves Pages available. Scope is All users or a group. Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot runs AI-generated code previews, including lightweight apps, in Copilot Chat and Copilot Pages</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. Disabling it blocks code previews only and leaves Pages creation as set.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Enable code previews for AI-generated content in Microsoft Copilot Chat and Copilot Pages <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Information Barriers segmentation of Copilot Pages</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states Information Barriers are not supported for Copilot Pages and suggests disabling Pages where they are required.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both Cloud Policy rows are set in the same policy configuration, scoped to All users or to groups; where two configurations apply to the same users, the one with the higher priority wins. Disabling **Create and view Copilot Pages and Copilot Notebooks** stops new Pages but leaves existing ones viewable and editable. Disabling code previews only leaves Pages creation enabled. The recommended role for Cloud Policy is Office Apps Administrator. Microsoft Learn documents no API or PowerShell for setting Cloud Policy configurations at the time of writing (December 2026). Conditional Access reaches only the whole Microsoft Copilot app (see /concepts/conditional-access/). Sensitivity labels are available for Copilot Pages and are configured in Microsoft Purview (see /concepts/sensitivity-labels/).

## Open questions

- Does the tools-menu entry appear for users whose Cloud Policy sets **Create and view Copilot Pages and Copilot Notebooks** to Disabled, and what do they see? Watch the admin policies page.
- Which storage location applies to Pages created from this entry point, given that Microsoft's storage overview names OneDrive for Business while the admin policies and compliance pages describe a SharePoint Embedded container?
- With whom can a Page created from the tools menu be shared, and do tenant sharing settings for OneDrive apply? Watch the Copilot Pages documentation.
- Will Microsoft publish an API for the Cloud Policy settings that govern Pages and code previews?

<!-- rationale
risk: Medium. Pages and AI-generated code previews, including lightweight apps, are enabled by default and Pages can be shared; Cloud Policy can switch either off by group, but Information Barriers are not supported for Copilot Pages.
cost: Low. Copilot Pages needs a OneDrive licence and an active OneDrive site, and new pages count against the user's OneDrive storage limit; no separate meter or price for this entry point is published.
impact: Medium. Copilot Chat users on the web who open the tools menu see the new way into Pages; it changes nothing for users who do not choose it.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: closing paragraph; Open questions: Cloud Policy API / absence: Microsoft Learn documents no API or PowerShell for setting Cloud Policy configurations. | Found: The 20 Copilot resources are Office Cloud Policy Service (OCPS) settings. TCM supports these settings only in tenant-level policies in the Microsoft 365 Apps admin center. | Fix: Replace the blanket absence sentence with: 'Microsoft Graph beta Tenant Configuration Management supports setting the Pages and Notebooks policy in tenant-level policies only; it fails if the target setting is configured in any group-level policy.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources. Narrow the final open question to: 'Will Microsoft publish automation for group-scoped Pages policies and the code-previews policy?' | Source: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources
- [unsupported, major] Why it matters: first sentence / behaviour: Pages and code previews are one menu away from every Copilot Chat conversation on the web. | Found: Searched: Copilot Pages tools menu Copilot Chat start writing coding creating Page; "Copilot Pages" "tools menu". Read roadmap description and cpcn-admin-configuration; neither states that the entry is present in every conversation. | Fix: Replace the sentence with: 'The roadmap describes a tools-menu entry in Copilot Chat for co-creating content or code with Copilot in a Page.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls: first table row / absence: No automation is documented for the group-scoped Pages creation policy shown in this row. | Found: Searched: Cloud Policy configurations Microsoft 365 Apps API Graph PowerShell create update Enable code previews Create and view Copilot Pages. Read utcm-copilot-resources: TCM supports tenant-level policies only and fails when the target is in any group-level policy. | Fix: Keep the group-scoped API side null, but add to this row's note: 'Microsoft Graph beta TCM supports this setting only in tenant-level policies, not when configured in any group-level policy.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources.
- [supported, minor] Governance controls: closing paragraph / admin-path: Sensitivity labels are configured in Microsoft Purview. | Found: All Microsoft Purview Information Protection solutions are implemented by using sensitivity labels. To create and publish these labels, use the Microsoft Purview portal. | Fix: Add https://learn.microsoft.com/purview/create-sensitivity-labels to sources for this existing statement. | Source: https://learn.microsoft.com/purview/create-sensitivity-labels
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's audit-search control has no corresponding controls-table row. | Found: Checklist: 'Search Microsoft Purview audit for Page activity by filtering on the page source file extension.' Table rows: Pages creation; code previews; Information Barriers. | Fix: Remove the 'Search Microsoft Purview audit for Page activity' checklist bullet to align the checklist with the existing table without adding a row.
-->
