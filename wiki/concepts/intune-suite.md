---
kind: "concept"
title: "Microsoft Intune Suite: which licence unlocks Intune's advanced capabilities?"
slug: "intune-suite"
summary: "Microsoft Intune Suite is the add-on licence tier, on top of Intune Plan 1, that unlocks Intune's advanced capabilities such as Endpoint Privilege Management and Remote Help. Administrators use it to work out who is already licensed, who needs a licence and what to trial."
created: "2026-12-02"
updated: "2026-12-03"
version: 2
tags: ["intune-suite","licensing","intune","endpoint-privilege-management","remote-help","cost-management","m365-admin-center"]
covers: []
sources:
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Microsoft Intune advanced capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/add-ons"
    kind: "learn"
  - title: "Microsoft Intune planning guide"
    url: "https://learn.microsoft.com/intune/fundamentals/planning-guide"
    kind: "learn"
  - title: "What's new in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/whats-new/"
    kind: "learn"
  - title: "Plan and Prepare for Endpoint Privilege Management Deployment"
    url: "https://learn.microsoft.com/intune/epm/deployment-planning"
    kind: "learn"
  - title: "Planning for Remote Help with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/remote-help/plan"
    kind: "learn"
  - title: "Deploying Remote Help with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/remote-help/deploy"
    kind: "learn"
  - title: "Update remoteAssistanceSettings"
    url: "https://learn.microsoft.com/graph/api/intune-remoteassistance-remoteassistancesettings-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "user: assignLicense"
    url: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Intune pricing"
    url: "https://www.microsoft.com/en-us/security/microsoft-intune-pricing"
    kind: "docs"
related: ["licensing","intune-rbac","microsoft-intune-intune-suite-unattended-remote-help-for-windows-remote-sign-in","microsoft-intune-intune-suite-operational-dashboard-to-gain-insight-on-epm-status-and-elev","microsoft-intune-intune-suite-automated-device-enrollment-without-user-affinity-for-vision"]
controls:
  - governs: "Which users hold an Intune Suite or add-on licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id | userPrincipalName}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    note: "At least License Administrator or User Administrator. The request body property addLicenses carries the licence skuId."
  - governs: "Starting a trial of an Intune advanced capability"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Intune add-ons > All add-ons > capability > Try or Buy > View details > Go to Microsoft 365 admin center > Start free trial"
      docs: "https://learn.microsoft.com/intune/fundamentals/add-ons"
    api: null
    note: "Global or Billing administrator. 90 days, up to 250 users, one trial per capability per tenant."
  - governs: "Whether Remote Help can be used in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Remote Help > Settings > Enable Remote Help"
      docs: "https://learn.microsoft.com/intune/remote-help/deploy"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/remoteAssistanceSettings"
      docs: "https://learn.microsoft.com/graph/api/intune-remoteassistance-remoteassistancesettings-update?view=graph-rest-beta"
    note: "Disabled by default. The request body property remoteAssistanceState takes disabled or enabled. Beta API."
confidence: "medium"
dependents: 6
changes:
  - date: "2026-12-02"
    note: "New concept page: what the Intune Suite licence tier includes, how its capabilities are split across Microsoft 365 E3, E5 and E7 since July 2026, trial limits, and where licences and Remote Help are switched on."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: removed the unsupported claim that trial-built policies stop working, reworded the EPM licensing open question, noted the pricing page's different Plan 2 description, and completed the Billing > Licenses assignment route."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
verification:
  status: "verified"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 78
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "316d8a1e223b6e42aceb0ab95aa4f0e0"
---

## What it is

Microsoft Intune Suite is a licence tier for Microsoft Intune. Microsoft describes it as additive to Intune Plan 1, the base service: it unifies advanced endpoint management and security capabilities and includes Intune Plan 2. Microsoft's newer documentation calls these features Intune's *advanced capabilities*, and the What's new page now labels them "Advanced capabilities (formerly \"Microsoft Intune Suite\")".

### The three plans

| Plan | What Microsoft says it is |
|---|---|
| Intune Plan 1 | The base service: cloud-based unified endpoint management for devices and apps |
| Intune Plan 2 | Additive to Plan 1: advanced endpoint management capabilities, including Remote Help and Advanced Analytics |
| Intune Suite | Additive to Plan 1: advanced endpoint management and security capabilities; includes Plan 2 |

Microsoft states that advanced capabilities are available through Intune Plan 2, the Intune Suite and select Microsoft 365 bundles. The Intune planning guide says the Suite provides features such as Remote Help, Microsoft Cloud PKI and Endpoint Privilege Management (EPM). Microsoft also says Plan 2 includes Microsoft Tunnel for mobile application management (MAM), specialty device management and firmware over-the-air (FOTA) updates.

### How it reaches users since July 2026

The planning guide states that starting July 2026 Suite capabilities are distributed across Microsoft 365 licence tiers:

- **Microsoft 365 E3** includes Plan 2, Remote Help and Advanced Analytics.
- **Microsoft 365 E5 and E7** include everything in E3, plus Endpoint Privilege Management, Microsoft Cloud PKI and Enterprise Application Management.
- **Other plans**: the Suite is available as a separate subscription.

Microsoft says the change applies to commercial Microsoft 365 E3 and E5, and that there are no changes to the Education or frontline worker plans at this time.

### Where the licence is checked

The licence is per person for at least one capability: Remote Help needs a Remote Help licence for both the helper (the IT support worker) and the sharer (the user receiving help). The Intune admin center shows the tenant's add-ons under **Tenant administration > Intune add-ons**.

## Why it matters

Every briefing tagged with this page describes a feature that sits behind one of these licences, so the first question about any of them is whether your tenant already holds it. Since July 2026 the answer depends on your Microsoft 365 tier: an E3 tenant has Remote Help and Advanced Analytics but not EPM, Cloud PKI or Enterprise Application Management, which come with E5 and E7. Microsoft says eligible tenants are provisioned automatically and that it posts a notification in the Microsoft 365 admin center 30 days before the change takes effect, so a separately bought Suite subscription may now overlap with what a bundle includes. Microsoft's own advice is to review licensing to avoid overlapping functionality.

Holding the licence does not switch a capability on. Remote Help, for example, has its own tenant setting, **Enable Remote Help**, which Microsoft documents as disabled by default.

## Cost and licensing

- **Licence**: Intune Suite is additive to Intune Plan 1 and includes Plan 2. EPM and Remote Help pages each state that the feature requires a subscription in addition to Intune Plan 1 or Plan 2.
- **Bundles**: since July 2026, Microsoft 365 E3 includes Plan 2, Remote Help and Advanced Analytics; E5 and E7 add EPM, Cloud PKI and Enterprise Application Management. Customers on other plans buy the Suite as a separate subscription.
- **Price**: Microsoft Learn sends readers to the Microsoft Intune plans and pricing page for current pricing and how to buy; this page states no price.
- **Trials**: 90 days, up to 250 users per tenant, one trial per capability per tenant, followed by a 30-day grace period.
- **Government**: Microsoft says Intune Suite packaging for Government plans is planned to align with the equivalent enterprise plans, subject to compliance and regulatory requirements.

For how licences are assigned in general, see [Licensing and licence assignment](/concepts/licensing/).

## Risks and limits

- **E3 is not the whole Suite.** EPM, Cloud PKI and Enterprise Application Management come with E5 and E7, not E3. Planning EPM rollout on an E3 tenant without a separate subscription leaves the feature unlicensed.
- **Remote Help licenses both ends.** Helpers and sharers both need a Remote Help licence; licensing only the help desk leaves users unable to receive help. The documented exception is supported Zebra and Samsung devices in Android dedicated (COSU) mode, where only the helper needs a licence.
- **Trial lapse removes the feature.** After the 90-day trial and 30-day grace period, the capability is no longer available in the admin center.
- **One trial per capability.** A tenant gets one trial per capability, so a trial started too early cannot be repeated.
- **Licences take time to activate.** Microsoft says new or trial licences can take between 30 minutes and 8 hours to become active, and Remote Help sessions may report that Remote Help isn't enabled in that window.
- **Indirect use needs a licence.** An Intune licence is required for any user or device that benefits directly or indirectly from the Intune service, including through a Microsoft API.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold an Intune Suite or add-on licence</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. The request body property addLicenses carries the licence skuId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id | userPrincipalName}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Starting a trial of an Intune advanced capability</strong><br><small>Tenant</small><br><small class="controls__note">Global or Billing administrator. 90 days, up to 250 users, one trial per capability per tenant.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Intune add-ons › All add-ons › capability › Try or Buy › View details › Go to Microsoft 365 admin center › Start free trial <a href="https://learn.microsoft.com/intune/fundamentals/add-ons" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Remote Help can be used in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Disabled by default. The request body property remoteAssistanceState takes disabled or enabled. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Remote Help › Settings › Enable Remote Help <a href="https://learn.microsoft.com/intune/remote-help/deploy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/remoteAssistanceSettings</code> <a href="https://learn.microsoft.com/graph/api/intune-remoteassistance-remoteassistancesettings-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles**: assigning licences needs at least License Administrator or User Administrator in the Microsoft 365 admin center. Starting an add-on trial needs Global Administrator or Billing Administrator; other admins do not see the **Your add-ons** tab, but the **Capabilities** tab still shows what the tenant is eligible for.
- Licences can also be assigned from **Billing > Licenses > product > Assign licenses** in the Microsoft 365 admin center; the **Assign licenses** panel accepts users or groups.
- A licence makes a capability available; each capability has its own settings and Intune role permissions. Who can use those is set through [Intune role-based access control](/concepts/intune-rbac/).
- Trials are started from the Intune admin center but completed in the Microsoft 365 admin center; no API for starting an add-on trial is documented.

## What to check

- Confirm which Microsoft 365 tier (E3, E5 or E7) your users hold before buying a Suite subscription or trial.
- Open **Tenant administration > Intune add-ons** to see which capabilities are active or available to your tenant.
- Check the Microsoft 365 admin center for the 30-day notice about automatic provisioning of advanced capabilities.
- Review whether any separately bought Suite or add-on subscription now overlaps with what your bundle includes.
- Assign Remote Help licences to sharers as well as helpers.
- Record the end date of any add-on trial and its 30-day grace period.
- Check the **Enable Remote Help** setting after licensing, since it is disabled by default.

## Open questions

- Does every user on an EPM-targeted device need an EPM licence?
- The Remote Help and EPM pages say each needs a subscription in addition to Plan 1 or Plan 2, while the licensing page says Plan 2 includes Remote Help: which statement governs Remote Help on a Plan 2-only tenant? The [Microsoft Intune pricing page](https://www.microsoft.com/en-us/security/microsoft-intune-pricing) instead describes Plan 2 as Tunnel for MAM, specialty and shared device management, and FOTA, and lists Remote Help among the standalone or Suite capabilities.
- When will Government (GCC, GCC High, DoD) plans receive the same packaging, and on what terms?
- What happens to an existing standalone Suite subscription once a bundle provides the same capabilities?
