---
title: "Microsoft Copilot on Android: Copilot Shortcuts with suggested prompts for editing Pages"
slug: "m365-copilot-copilot-shortcuts-for-pages-on-mobile"
roadmapId: 529858
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans Copilot Shortcuts on Android, which offer suggested prompts that edit a Copilot Page. Users who can edit Pages are affected. No admin action is documented, and no separate switch is documented for this feature."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says users need a OneDrive licence and an active OneDrive site to use Copilot Pages; if a OneDrive site exists and the licence is later removed, Copilot Pages continue to work. It publishes nothing on whether Copilot Shortcuts in Pages need a Microsoft 365 Copilot licence."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-pages","mobile","m365-copilot","cloud-policy","copilot"]
sources:
  - title: "Microsoft 365 Roadmap item 529858"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529858"
    kind: "roadmap"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Use eDiscovery with Copilot Pages"
    url: "https://learn.microsoft.com/microsoft-365/loop/copilot-pages-ediscovery"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-use-copilot-to-make-on-canvas-edits-on-pages","m365-copilot-increased-efficiency-with-auto-generated-copilot-pages","cloud-policy","copilot-notebooks","m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app-android"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Governs Pages as a whole, not Copilot Shortcuts. Defaults to Enabled. API is preview, tenant-level only: mode applyOnce, resource microsoft.copilot.copilotpagesnotebooks, properties.value \"0\" or \"1\"."
  - governs: "Separate switch for Copilot Shortcuts or Copilot edits in Pages on mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-12-01"
    note: "New briefing: Copilot Shortcuts for Pages on Android, with the Pages Cloud Policy control and its licensing requirement."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: the page no longer says disabling the Pages policy removes the shortcuts or decides who has Pages on mobile; existing Pages stay viewable and editable. Added the eDiscovery page as a source."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: the summary now says no separate switch is documented for this feature, rather than that none exists. Removed the storage location and quota statements and the storage-review checklist step."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: added the preview Microsoft Graph (Tenant Configuration Management) call for the Pages policy, removed the claim that the Pages policy is the only lever, and noted that Pages keep working if a OneDrive licence is later removed."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 64
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9a05ebc9c28c4f3bea93f11b88d8eec1"
---

## What's changing

Microsoft plans to add Copilot Shortcuts to Pages on mobile. The roadmap item states: "Mobile users can utilize Copilot Shortcuts with suggested prompts to edit a Page." Microsoft Learn has no page for Copilot Shortcuts yet, so what follows about the feature's behaviour comes from the roadmap's description. That description does not say which prompts are suggested, or whether Copilot applies an edit straight away or asks the user to confirm it first.

Microsoft's Copilot release notes for August 25, 2026 list **Page steering and auto-triggering of pages on mobile** for Android and iOS. That entry describes editing pages with Copilot commands such as "Shorten this page". It does not cite roadmap item 529858, and Microsoft has not said whether it is the same feature.

The roadmap record lists the item as **In development**, with a General Availability target of **June CY2026**. The record lists Android and the Worldwide (Standard Multi-Tenant) cloud. The products listed are the Microsoft 365 app and Microsoft Copilot (Microsoft 365). The June CY2026 target has passed and the status has not moved, so treat the date as out of date.

## Why it matters

This feature puts Copilot edits to Pages on phones, where users review changes on a small screen. Expect more Pages content written or rewritten by Copilot on mobile. Copilot edits a Page that is already shared with colleagues, and they see the result. Plan to tell Android users that a suggested prompt can change a shared Page.

Microsoft has not stated what happens on arrival: whether the shortcuts appear for every user or need any setting. No source says that existing Pages behaviour changes. The Pages creation policy controls creation and integration, not the shortcuts on their own.

## Risk assessment

**Data exposure**
- Microsoft does not describe the feature reading anything beyond the Page being edited.

**Security & identity**
- No change is documented. Microsoft Learn does not describe how the shortcuts work, or which identity Copilot uses when it edits.

**Autonomy & actions**
- According to the roadmap, a suggested prompt edits a Page. Microsoft has not said whether the user sees or approves each edit before it is saved to a shared Page. Confirm this before telling users the feature is safe for shared Pages.

**Change & support**
- Microsoft documents no switch for the shortcuts alone. If **Create and view Copilot Pages and Copilot Notebooks** is disabled, Microsoft's policy page says users cannot create new Pages, but existing Pages are not deleted and users can still view and edit them where they have permission.

## Cost and licensing

**Licence.** Microsoft's [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says that for Copilot Pages "Users need a OneDrive license and an active OneDrive site." The same page says that if a OneDrive site exists and the licence is later removed, Copilot Pages continue to work. Microsoft has not published whether Copilot Shortcuts in Pages also need a Microsoft 365 Copilot licence, or whether Copilot Chat users get them too. The [Microsoft Copilot app overview](https://learn.microsoft.com/copilot/plan/copilot-app-overview) says that work or school features depend on the licences assigned, and that users with a Copilot licence get the full app experience.

**Meter.** No meter or credit rate for this feature is published at the time of writing (December 2026).

**Indirect costs.** Expect some user communication and helpdesk time for Android users.

## Scope

- **Users:** Android users who open Copilot Pages on mobile, according to the roadmap record. No other platform is listed for this item.
- **Licences:** Copilot Pages need a OneDrive licence and an active OneDrive site. If a OneDrive site exists and the licence is later removed, Copilot Pages continue to work. Full functionality, including @mentions, needs an Exchange Online mailbox.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Admin role:** the Cloud Policy service lists Office Apps Administrator as its recommended role for managing policy configurations.
- **Rollout:** Not yet published. The record gives a General Availability target of June CY2026, and the status is still In development.

## Governance guidance

### Before rollout
- Check whether a Cloud Policy configuration in the Microsoft 365 Apps admin center already sets **Create and view Copilot Pages and Copilot Notebooks** for any group. That setting controls creation and integration; users with permission can still view and edit existing Pages when creation is disabled.
- Confirm which licence your Android users hold for Copilot. Microsoft has not said whether the shortcuts need Microsoft 365 Copilot.
- Prepare a short note for Android users. Explain that a suggested prompt can change a Page that colleagues can see.

### At rollout
- Test the shortcuts on a managed Android device with a shared test Page. Record whether edits apply straight away or wait for confirmation.
- Watch the Microsoft 365 Copilot release notes and Message center for a notice that links to this roadmap item.

### After rollout
- Gather helpdesk reports of unwanted Copilot edits to shared Pages. If needed, scope the Pages policy to a group.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Governs Pages as a whole, not Copilot Shortcuts. Defaults to Enabled. API is preview, tenant-level only: mode applyOnce, resource microsoft.copilot.copilotpagesnotebooks, properties.value &quot;0&quot; or &quot;1&quot;.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Copilot Shortcuts or Copilot edits in Pages on mobile</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Create and view Copilot Pages and Copilot Notebooks** policy governs Pages as a whole. Microsoft's page describes no setting for Copilot Shortcuts or for Copilot edits inside a Page. Disabling the policy stops users creating new Pages. It does not remove existing Pages or stop users editing them. Microsoft's page says a change can take up to 90 minutes to apply, or up to 24 hours where no policy configuration existed before. The Cloud Policy service says its settings are available for Android, "although not all policy settings are available for all operating systems". Cloud Policy changes are recorded in Microsoft Purview audit when auditing is enabled. Office Apps Administrator is the recommended role.

The Microsoft Graph automation is Tenant Configuration Management (TCM), in preview in Microsoft Graph beta, and it is tenant-level only: TCM supports this setting only in tenant-level policies in the Microsoft 365 Apps admin center, and `applyOnce` fails for it if the setting is configured in any group-level policy there. For `applyOnce`, the signed-in user needs AI Administrator, the calling app needs the delegated `ConfigurationMonitoring.ReadWrite.All` permission, and the TCM service principal needs the delegated `CopilotPolicySettings.ReadWrite` permission.

## Open questions

- Do Copilot Shortcuts in Pages on Android need a Microsoft 365 Copilot licence, or do Copilot Chat users get them too? Watch the [Pages requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements).
- Does a suggested prompt apply its edit straight away, or does the user confirm it first on a shared Page?
- Is the Page steering entry in the August 25, 2026 release notes this roadmap item, and when will the roadmap status move from In development?
- Will Microsoft add a Cloud Policy setting or admin switch for Copilot edits in Pages that is separate from **Create and view Copilot Pages and Copilot Notebooks**?

<!-- rationale
risk: Low. According to the roadmap, users edit a Page with Copilot prompts. Microsoft documents no new data access, and the existing Pages policy governs Pages as a whole.
cost: Low. Copilot Pages need a OneDrive licence; if a OneDrive site exists and the licence is later removed, Pages continue to work. No licence or meter specific to Copilot Shortcuts is published, so the cost known today is admin and support time.
impact: Low. Only Android users who open Copilot Pages on mobile will see the suggested prompts, and the roadmap describes them as something users choose to use.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance guidance; Governance controls / behaviour: Users with permission can still view existing Pages when creation is disabled. | Found: Users can still view and edit existing items if they have permission. | Fix: After the existing-Pages explanation in Governance controls, add: 'The Graph resource reference adds a qualification: when disabled, Copilot Chat does not provide live access to view or edit shared Loop files.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources, which states: 'When disabled, Copilot Chat doesn't provide live access to view or edit shared Loop files'. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] Risk assessment: Change & support; Governance guidance; Governance controls / behaviour: Users with permission can still edit existing Pages when creation is disabled. | Found: Users can still view and edit existing items if they have permission. | Fix: Use the same single qualification covering viewing and editing: 'The Graph resource reference adds a qualification: when disabled, Copilot Chat does not provide live access to view or edit shared Loop files.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources. Add it only once. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
-->
