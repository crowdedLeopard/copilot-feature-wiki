---
title: "Microsoft Copilot app on iOS: edit a Copilot Page by asking Copilot Chat"
slug: "m365-copilot-edit-a-page-using-copilot-chat-on-mobile"
roadmapId: 529859
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "iPhone users of the Microsoft Copilot app can ask Copilot Chat to rewrite or refine a Copilot Page. No new admin setting is documented; the existing Copilot Pages Cloud Policy setting governs Pages as a whole. Tell users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot Pages need a OneDrive licence and an active OneDrive site; Copilot Chat is available to users with an eligible Microsoft 365 subscription (Microsoft Learn requirements pages). Nothing specific to editing Pages with Copilot on mobile is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-pages","copilot-chat","mobile","ios","cloud-policy","sharepoint-embedded"]
sources:
  - title: "Microsoft 365 Roadmap item 529859"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529859"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["m365-copilot-increased-efficiency-with-auto-generated-copilot-pages","cloud-policy","copilot-notebooks","m365-copilot-initiate-copilot-chat-by-sharing-files-to-the-m365-copilot-app-on-iphone-and"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Default Enabled. Governs Pages as a whole; existing Pages stay editable when disabled. Office Apps Administrator recommended."
  - governs: "Separate switch for editing Pages with Copilot Chat on mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this capability is documented; the Pages Cloud Policy setting is the nearest control."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2025-12-05T23:45:06"
changes:
  - date: "2026-12-01"
    note: "New briefing: Copilot Chat editing of Copilot Pages on iOS, with the Copilot Pages Cloud Policy setting and the release-notes entry that lists the capability."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "57a830ec1fdcc5ab9aac3b6ce9e5305d"
---

## What's changing

Users of the Microsoft Copilot app on iPhone will be able to ask Copilot Chat to edit a Copilot Page, rather than editing the text by hand. The roadmap item describes it in one line: "Mobile users can now use Copilot Chat to edit Pages."

The Microsoft 365 Copilot release notes for the period ending August 25, 2026 list a matching capability, **Page steering and auto-triggering of pages on mobile**, for Android and iOS: users "can now steer, refine, and edit pages using Copilot commands" such as "Shorten this page", and can ask Copilot to create a new page from chat. That entry does not cite this roadmap item, so treat the match as likely rather than confirmed. Viewing, editing and sharing Copilot Pages on mobile was already listed in the March 2025 release notes; what this item adds is Copilot doing the editing.

The roadmap record shows the item as **In development**, General Availability, with a target of **February CY2026**, for iOS in the Worldwide (Standard Multi-Tenant) cloud. That target has passed while the status has not moved, and the release notes describe the capability as released. Both are reported here; check the app in your tenant.

## Why it matters

This is a change in how people use an existing artefact, not a new one. Copilot Pages are available to users unless an administrator disables the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks**, whose default is Enabled, and the release notes present mobile page steering as something users can now do, with no admin step. If nobody acts, iPhone users who already use Pages will find they can ask Copilot to rewrite them.

The practical consequence is for shared Pages: a single prompt on a phone can rewrite content that colleagues are collaborating on, and the person prompting may review the result on a small screen. The admin decision is the same one that already exists for Pages as a whole; Microsoft Learn documents no switch for this mobile capability alone at the time of writing (December 2026).

## Risk assessment

**Data exposure**
- No new storage location is documented: Copilot Pages are kept in the user-owned SharePoint Embedded container that Loop My workspace also uses, and storage counts toward the organisation's SharePoint quota.
- Pages created from chat on mobile (the release notes' "auto-triggering") add files to that container.

**Security & identity**
- No change documented. In SharePoint admin center, PowerShell and Purview audit data the container appears with the application name Loop, so activity on Pages edited from a phone is found under Loop, not under a Copilot Pages filter.

**Autonomy & actions**
- Copilot changes page content in response to the user's prompt; the release notes' guidance is to "Review and edit the generated page content as needed". On a shared Page, a careless rewrite reaches every collaborator. No admin control over this editing step is documented.

**Change & support**
- Expect questions where the roadmap status (In development) and the release notes (released) disagree, and where Android users see the capability that this roadmap item lists only for iOS.

## Cost and licensing

- **Licence.** The Copilot Pages requirements page says users need a OneDrive licence and an active OneDrive site, and that Pages keep working if the licence is later removed once the site exists. The Microsoft Copilot requirements page says Copilot Chat is available to users with an eligible Microsoft 365 subscription.
- **Meter.** Microsoft publishes no separate price, meter or licence for editing Pages with Copilot on mobile at the time of writing.
- **Indirect costs.** Page storage counts toward the organisation's SharePoint quota. Admin time goes on communicating the change and on support.
- **Not yet published.** Whether any part of mobile page editing depends on a Microsoft Copilot licence rather than Copilot Chat eligibility.

## Scope

- **Users:** users of the Microsoft Copilot app on iOS, per the roadmap record; the release notes list Android and iOS.
- **Prerequisites:** a OneDrive licence and active OneDrive site for Pages; Copilot Chat eligibility. Where OneDrive creation is disabled for a user, that user cannot create Copilot Pages, whatever the Cloud Policy setting says.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Roles:** Cloud Policy is managed with the Office Apps Administrator role (recommended), Security Administrator or Global Administrator.
- **Rollout:** status In development, target February CY2026 (roadmap); listed as released in the August 25, 2026 release notes.

## Governance guidance

### Before rollout
- Check whether a Cloud Policy configuration already sets **Create and view Copilot Pages and Copilot Notebooks** for any group, and record its scope and priority.
- Decide whether any group should not use Copilot Pages at all, since no separate switch for mobile Copilot editing is documented.
- Brief iPhone users who share Pages that Copilot can now rewrite a whole Page from a prompt, and that collaborators see the result.

### At rollout
- Open a Copilot Page in the Microsoft Copilot app on an iPhone with a test account and confirm whether the editing capability is present.
- Allow up to 90 minutes, or up to 24 hours where no policy configuration existed before, for a Cloud Policy change to take effect.

### After rollout
- Search Purview audit data under the Loop application name when investigating changes to a Page.
- Watch SharePoint storage use, since Pages created and edited from mobile count toward the tenant quota.
- Track support tickets about unexpected edits to shared Pages, and revisit the Cloud Policy decision if they recur.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. Governs Pages as a whole; existing Pages stay editable when disabled. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for editing Pages with Copilot Chat on mobile</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this capability is documented; the Pages Cloud Policy setting is the nearest control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting governs creation of and integration with Copilot Pages and Copilot Notebooks as a whole. Its page says that when it is disabled, existing Pages are not deleted and users can still view and edit existing items if they have permission; it does not say whether Copilot Chat editing of an existing Page on mobile stops. Cloud Policy settings exist for Windows, macOS, iOS and Android, but not every setting is available on every operating system, and the Pages page does not list platforms for this one. Changes take up to 90 minutes, or up to 24 hours where no policy configuration existed before. Microsoft Learn documents no API for Cloud Policy configurations at the time of writing (December 2026).

## Open questions

- Is the August 25, 2026 release-notes entry on mobile page steering the delivery of this roadmap item, and will the roadmap status be updated? Watch the roadmap item.
- Does disabling **Create and view Copilot Pages and Copilot Notebooks** stop Copilot Chat from editing existing Pages on iOS, or only page creation? Watch the Copilot Pages admin policies page.
- Is the capability available to Copilot Chat users without a Microsoft Copilot licence? Watch the Copilot Pages requirements page and Message center.
- Will Microsoft add a setting that turns off Copilot editing of Pages separately from Pages themselves? Watch Message center.

<!-- rationale
risk: Low. Copilot edits Pages the user can already edit, stored in the same user-owned container as before; no new data path or admin surface is documented.
cost: Low. Copilot Pages need a OneDrive licence and Copilot Chat needs an eligible Microsoft 365 subscription; no separate licence or meter is published for this capability, so the cost is communication and support time.
impact: Low. Only iPhone users who open a Copilot Page and ask Copilot to change it notice; nothing changes for anyone else.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: final sentence / absence: Microsoft Learn documents no API for Cloud Policy configurations as of December 2026. | Found: The 20 Copilot resources are Office Cloud Policy Service (OCPS) settings. TCM supports these settings only in tenant-level policies in the Microsoft 365 Apps admin center. | Fix: Replace the blanket no-API sentence with: 'Microsoft Graph Tenant Configuration Management supports preview remediation and applyOnce for the tenant-level microsoft.copilot.copilotpagesnotebooks Cloud Policy setting. It does not support group-level configurations and fails if that setting is configured in a group-level policy.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources. Keep controls[0].api null for its group scope. | Source: https://learn.microsoft.com/graph/utcm-copilot-resources
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; rationale: risk / behaviour: Pages use the user-owned SharePoint Embedded container shared with Loop My workspace, with no new mobile storage location documented. | Found: Copilot Pages (.page files) and Copilot Notebooks are stored in the same user-owned SharePoint Embedded container used by Loop My workspace. | Fix: Acknowledge the conflicting storage page and cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage: 'The admin policies page describes shared SharePoint Embedded storage, but the storage page says current Pages use OneDrive for Business and only Pages created before November 2025 remain in SharePoint Embedded.' Replace the unqualified storage sentence and qualify the risk rationale accordingly. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] Risk assessment: Data exposure; Cost and licensing; Governance guidance: After rollout / cost: Page storage counts toward the organisation's SharePoint quota. | Found: Storage counts toward your organization's overall SharePoint quota. | Fix: Qualify each storage-cost statement: 'The admin policies page says Pages count toward the SharePoint quota; the storage page instead says current Pages count against the user's OneDrive storage limit, while legacy Pages count against SharePoint storage.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] Risk assessment: Data exposure / behaviour: Pages newly created from mobile chat add files to the shared SharePoint Embedded container. | Found: Copilot Pages create .page files and Copilot Notebooks create .pod files, both stored in the same user-owned SharePoint Embedded container used by Loop My workspace. | Fix: Replace the bullet with 'Mobile chat can create new Pages; Microsoft documentation disagrees about storage, with the requirements page naming SharePoint Embedded and the storage page naming OneDrive for Business for current Pages.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Risk assessment: Security & identity; Governance guidance: After rollout / applicability: The Pages container appears as Loop in SharePoint administration, PowerShell and Purview audit data, which the briefing uses to direct mobile Page investigations. | Found: In the SharePoint admin center, PowerShell, and Purview audit data, this container always appears with an application name of Loop | Fix: Narrow the audit advice to 'For Pages stored in the shared SharePoint Embedded container, investigate the container under the Loop application name. The storage page describes this as legacy storage; current Pages are documented there as OneDrive for Business files.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage and retain the admin policies citation. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] rationale: risk / behaviour: Copilot editing stays within the user's existing content permissions. | Found: Copilot respects existing SharePoint and OneDrive permissions. | Fix: Cite https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing for the existing-permissions premise, and phrase it as 'Copilot respects existing SharePoint and OneDrive permissions.' | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing#how-sharepoint-and-onedrive-access-controls-affect-copilot
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist asks readers to use audit and storage monitoring controls that are not represented in the controls table. | Found: After rollout: 'Search Purview audit data under the Loop application name' and 'Watch SharePoint storage use'. The table contains only the Pages creation setting and the missing mobile-specific switch. | Fix: Remove the two After rollout checklist bullets about searching Purview audit data and watching SharePoint storage use; retain the qualified background discussion in Risk assessment and Cost and licensing. No additional control rows are requested.
-->
