---
title: "Word: third-party citation providers in the References tab"
slug: "word-3rd-party-citation-add-in-in-reference-tab"
roadmapId: 497544
topic: "modern-work"
products: ["Microsoft 365 app","Word"]
summary: "Microsoft plans to bring third-party citation providers into Word's References tab on desktop and web. Admins should check who can get Office Add-ins from the Office Store before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "July CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft has not published licensing for this integration. Microsoft notes that add-ins downloaded through the Office Store are covered by the add-in provider's terms of use and that some providers may charge a usage fee."
audiences: ["m365-admin","security","change-adoption"]
tags: ["word","office-add-ins","third-party-apps","microsoft-365-apps","m365-admin-center","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 497544"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497544"
    kind: "roadmap"
  - title: "Manage add-ins in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-addins-in-the-admin-center"
    kind: "learn"
  - title: "Determine if centralized deployment of Office Add-ins works for your organization"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/centralized-deployment-of-add-ins"
    kind: "learn"
  - title: "Deploy Office Add-ins in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-deployment-of-add-ins"
    kind: "learn"
  - title: "Use the Centralized Deployment PowerShell cmdlets to manage add-ins"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/use-the-centralized-deployment-powershell-cmdlets-to-manage-add-ins"
    kind: "learn"
  - title: "Overview of optional connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "appsAndServicesSettings resource type"
    url: "https://learn.microsoft.com/graph/api/resources/appsandservicessettings?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether users can acquire add-ins from the Office Store (Microsoft Marketplace) themselves (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/adminappsandservices-update?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["connected-experiences"]
controls:
  - governs: "Whether users can acquire add-ins from the Office Store (Microsoft Marketplace) themselves"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > User owned apps and services > Let users access the Office Store"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-addins-in-the-admin-center"
    api:
      kind: "graph"
      call: "PATCH /beta/admin/appsAndServices"
      docs: "https://learn.microsoft.com/graph/api/adminappsandservices-update?view=graph-rest-beta"
    note: "On by default. Request body sets isOfficeStoreEnabled. Beta API; listed for the global service only. Not confirmed to govern providers in the References tab."
  - governs: "Which users and groups get a centrally deployed add-in"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated apps > add-in > Users > Assigned users"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-addins-in-the-admin-center"
    api:
      kind: "powershell"
      call: "Set-OrganizationAddInAssignments -ProductId <ProductId> -Add -Members <users or groups>"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/use-the-centralized-deployment-powershell-cmdlets-to-manage-add-ins"
    note: "Applies to add-ins an admin has deployed. O365CentralizedAddInDeployment module."
  - governs: "Tenant-wide switch for the References-tab citation provider integration"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this integration at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-07-23T23:00:18"
changes:
  - date: "2026-12-09"
    note: "New briefing: roadmap plan for third-party citation providers in Word's References tab, with the existing Office Store and add-in deployment controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "7e5ab2e69559e1cf6c20a9ad8c96cdc0"
---

## What's changing

Microsoft plans to integrate popular third-party citation providers into the **References** tab in Word, so that users can complete their reference lists from there. The roadmap item names Word desktop and Word for the web.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap does not name the providers, say whether each provider arrives as an Office Add-in that users or admins install, or state the default. Citation tools can already reach Word as Office Add-ins: the [Manage add-ins](https://learn.microsoft.com/microsoft-365/admin/manage/manage-addins-in-the-admin-center) page shows adding ribbon commands such as **Search Citation**.

The roadmap item is **In development**, with a target of **July CY2025** and release phase General Availability. That target has passed and the record has not been updated since it was created on 23 July 2025, so treat the timing as unconfirmed.

## Why it matters

Citation providers are outside services. Placing them in the References tab puts them in front of anyone who builds a bibliography, which can raise the number of users who use a third-party service from Word or install its add-in. Microsoft's own page notes that add-ins downloaded through the Office Store are covered by the provider's terms of use, not your agreement with Microsoft, and that some providers charge a usage fee.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes, but if your tenant leaves **Let users access the Office Store** at its default (on), users can already acquire add-ins themselves. Decide now whether citation providers should be self-service or centrally deployed, so the new entry point does not decide it for you.

## Risk assessment

**Data exposure**
- A citation provider is a third-party service. What document content or library data it reads is set by each provider's add-in, not by Microsoft; Microsoft has not described what the References-tab integration sends to providers.

**Security & identity**
- Microsoft has not described how the integration authenticates to providers or which account it uses; confirm this before approving a provider. Office Store access and centrally deployed add-ins remain the documented controls (rows 1 and 2).

**Autonomy & actions**
- No change described: the roadmap describes users inserting references, not anything acting on its own.

**Change & support**
- A new entry point in a familiar tab will draw questions about which providers are approved, why one is unavailable, and who pays for a provider subscription. Users in tenants that block the Office Store see a message that the store has been disabled by the organisation.

## Cost and licensing

- **Licence:** Not yet published for this integration. The roadmap record does not say which Word or Microsoft 365 plans include it.
- **Third-party charges:** The [optional connected experiences overview](https://learn.microsoft.com/microsoft-365-apps/privacy/optional-connected-experiences) says add-ins downloaded through the Office Store are covered by the add-in provider's terms of use and that some providers may charge a usage fee. Whether a given citation provider needs its own subscription is set by that provider.
- **Indirect costs:** admin time to decide on and deploy approved providers, and helpdesk time for users who find a provider blocked.

## Scope

- **Apps and platforms:** Word desktop and Word for the web, as the roadmap record lists them.
- **Clouds:** the roadmap record lists GCC, GCC High and DoD.
- **Who configures add-ins:** the [centralized deployment page](https://learn.microsoft.com/microsoft-365/admin/manage/centralized-deployment-of-add-ins) says you need to be an Exchange admin to deploy an add-in through centralized deployment. It also says customers in a sovereign or government cloud (GCC, GCC-H, DoD) should use that article as guidance for centralized deployment. The same page notes that an Exchange admin can deploy an add-in if they add the **Application Administrator** role or set the **App Registrations** property to true in the Microsoft Entra admin center.
- **Not stated:** which users or licences get the integration, which providers are included, and whether it requires a minimum Word version.

## Governance guidance

### Before rollout
- Check the **Let users access the Office Store** setting in the Microsoft 365 admin center and decide whether users may acquire citation add-ins themselves (row 1).
- Agree with research, legal and library teams which citation providers the organisation supports and who pays for any provider subscription.
- Review each approved provider's terms of use and privacy statement, since Office Store add-ins are covered by the provider's terms.

### At rollout
- Deploy approved citation add-ins centrally to a group rather than to everyone, and adjust the group's membership to control access (row 2).
- Tell users which providers are approved and what to expect if the Office Store is blocked.

### After rollout
- Check whether the References tab shows providers that you have not deployed, and whether the Office Store setting governs them (row 3).
- Remove or reassign centrally deployed citation add-ins as teams' needs change (row 2).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can acquire add-ins from the Office Store (Microsoft Marketplace) themselves</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Request body sets isOfficeStoreEnabled. Beta API; listed for the global service only. Not confirmed to govern providers in the References tab.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › User owned apps and services › Let users access the Office Store <a href="https://learn.microsoft.com/microsoft-365/admin/manage/manage-addins-in-the-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/admin/appsAndServices</code> <a href="https://learn.microsoft.com/graph/api/adminappsandservices-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups get a centrally deployed add-in</strong><br><small>Group</small><br><small class="controls__note">Applies to add-ins an admin has deployed. O365CentralizedAddInDeployment module.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated apps › add-in › Users › Assigned users <a href="https://learn.microsoft.com/microsoft-365/admin/manage/manage-addins-in-the-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationAddInAssignments -ProductId &lt;ProductId&gt; -Add -Members &lt;users or groups&gt;</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/use-the-centralized-deployment-powershell-cmdlets-to-manage-add-ins" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for the References-tab citation provider integration</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this integration at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Rows 1 and 2 are existing add-in controls. Microsoft has not said whether providers in the References tab arrive as Office Store add-ins, so it is not confirmed that these settings govern the new entry point; that is the term in doubt.

- **Roles:** the centralized deployment page says deploying an add-in needs an Exchange admin, with the Application Administrator role or the App Registrations property set to true; the Centralized Deployment PowerShell page connects with Global Admin credentials and notes that Global Administrator should be limited to emergency scenarios.
- **Turning off a deployed add-in:** `Set-OrganizationAddIn -ProductId <ProductId> -Enabled $false` removes access for its assigned users and groups, per the [Centralized Deployment PowerShell page](https://learn.microsoft.com/microsoft-365/enterprise/use-the-centralized-deployment-powershell-cmdlets-to-manage-add-ins).
- **Government clouds:** the Graph reference for row 1 lists the API for the global service and not for US Government L4 or L5 (DOD).
- **Outlook:** the Office Store setting does not apply to Outlook add-ins, which does not affect this Word feature.

## Open questions

- Which citation providers does the References tab integrate, and does each arrive as an Office Add-in? Watch the roadmap item and Message center.
- Does the **Let users access the Office Store** setting, or the *Allow the use of additional optional connected experiences in Office* policy setting, hide providers in the References tab?
- Will there be an admin switch for the References-tab integration itself, and what is its default?
- Which Word plans and versions include the integration, and when will it reach GCC, GCC High and DoD given the July CY2025 target has passed?

<!-- rationale
risk: Medium. Citation providers are third-party services, and Office Store add-ins are covered by each provider's own terms; existing add-in controls apply, but the Office Store setting is on by default.
cost: Low. The only cost the sources show is admin time; licensing for the integration is not yet published, and Microsoft notes that some Office Store add-in providers may charge a usage fee.
impact: Medium. Users who write referenced documents, such as researchers, legal and policy teams, notice it; others are unlikely to use it.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The document content or library data read by this integration is set by each provider's add-in, not by Microsoft. | Found: Searched: Word third party citation providers References default authentication data privacy permissions. Read manage-deployment-of-add-ins and privacy-and-security: general manifest permissions are documented, but no source identifies the integration's components or assigns this responsibility. | Fix: Remove 'What document content or library data it reads is set by each provider's add-in, not by Microsoft;' and retain 'Microsoft has not described what the References-tab integration sends to providers.'
- [contradicted, blocker] rationale: risk; Governance controls / consistency: The risk rationale presents existing add-in controls as applicable to the new integration, while the body says applicability is unconfirmed. | Found: rationale: 'existing add-in controls apply'; Governance controls: 'it is not confirmed that these settings govern the new entry point; that is the term in doubt.' | Fix: Replace the risk rationale with: 'Medium. Citation providers are third-party services; Microsoft has not confirmed whether existing add-in controls govern the References-tab integration.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: Licensing is unknown because no licensing specific to the integration is published. | Found: To use Microsoft 365 Apps, your users need the appropriate license. Searched: Word citation providers integration licensing Microsoft 365 Word license; no integration-specific entitlement found. | Fix: Set licensing.model to included and replace the first licensing sentence with: 'Microsoft 365 Apps users need an appropriate Microsoft 365 Apps licence; licensing specific to this integration is not yet published.' Cite https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps. This is the general product requirement, not confirmation of a particular plan for the integration; retain the caveat about provider fees. | Source: https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps
-->
