---
title: "SharePoint: Prompt Gallery of ready-made prompts in Copilot in SharePoint"
slug: "sharepoint-prompt-gallery-in-copilot"
roadmapId: 583101
topic: "m365-copilot"
products: ["SharePoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in SharePoint on the web gains a Prompt Gallery of ready-to-use prompts grouped as Create, Edit, Organize, Automate, Find and Analyze. No gallery-specific admin switch is documented; check Copilot licences and credit policies."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states that users need a Microsoft 365 Copilot licence for Copilot in SharePoint and that everyday capabilities are included with it; advanced work uses Copilot Credits through usage-based billing. Nothing specific to the Prompt Gallery is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["sharepoint","copilot-in-sharepoint","prompt-gallery","m365-copilot","copilot-credits","spending-policies","restricted-content-discovery","adoption"]
sources:
  - title: "Microsoft 365 Roadmap 583101"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583101"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Understand Prompt Gallery in Copilot"
    url: "https://learn.microsoft.com/copilot/manage/copilot-prompt-gallery"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Set-SPOSite"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Copilot in SharePoint requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Copilot in SharePoint requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which users can spend Copilot Credits on advanced work in Copilot in SharePoint (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
videos: []
related: ["onedrive-prompt-gallery-for-copilot","m365-copilot-copilot-in-sharepoint","restricted-content-discovery","m365-copilot-copilot-prompt-gallery-company-wide-prompt-publishing","spending-policies"]
controls:
  - governs: "Which users hold a Microsoft 365 Copilot licence, which Copilot in SharePoint requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator. Governs Copilot in SharePoint as a whole, not the gallery alone."
  - governs: "Tenant-wide switch for the Prompt Gallery in Copilot in SharePoint"
    scope: "tenant"
    ui: null
    api: null
    note: "No gallery-specific setting is documented at the time of writing (December 2026)."
  - governs: "Whether Copilot in SharePoint and AI entry points, the Copilot button included, appear on a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Restricted Content Discovery. SharePoint administrators by default; needs SharePoint Advanced Management. Also hides site content from organisation-wide search and Copilot."
  - governs: "Whether the Copilot button shows on site pages for site visitors"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "Settings > Site AI"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api: null
    note: "Site owners. The Site AI settings panel lets owners hide the Copilot button for site visitors only; the page does not give the option's label."
  - governs: "Which users can spend Copilot Credits on advanced work in Copilot in SharePoint"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Agents and services > Advanced work in SharePoint"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "Beta. The request body sets serviceId and state; the reference does not list the serviceId for advanced work in SharePoint. Access scope and limits are set in the same policy."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:15:09"
changes:
  - date: "2026-12-16"
    note: "New briefing: Prompt Gallery in Copilot in SharePoint, with the licence, credit and site controls that govern it."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 65 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 74 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 84 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 82
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "6e1cb6aed639833c2d73a20a30123b28"
---

## What's changing

Copilot in SharePoint is getting a Prompt Gallery: a set of ready-to-use prompts for common SharePoint tasks across sites, pages, lists and libraries, which users can customise before running. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that users open the gallery from the Copilot button in the bottom-right corner of SharePoint, or from the + button in the Copilot chat pane, and browse prompts in categories such as Create, Edit, Organize, Automate, Find and Analyze. Microsoft has not stated whether the gallery appears automatically for every licensed user, or whether prompts a user customises here are saved to the same collection as the Copilot Prompt Gallery in Microsoft Copilot and Copilot Chat.

The roadmap lists the item as In development, for General Availability on the web in Worldwide (Standard Multi-Tenant), with a target of January CY2026. That target month has already passed while the status still reads In development, so treat the date as out of step with the status and watch the roadmap item for a new target.

## Why it matters

The gallery is a discovery aid rather than a new capability: each prompt still runs in Copilot in SharePoint, with that product's licence, data reach and site controls. The service-owner question is what users will be nudged to try. Copilot in SharePoint uses a hybrid business model, with everyday work included in the Microsoft 365 Copilot licence and advanced work billed in Copilot Credits, so ready-made prompts under headings such as Automate may lead users towards work that asks to spend credits where a spending policy allows it.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes, so the practical work is to confirm who holds Copilot licences, which spending policies include advanced work in SharePoint, and to tell users and site owners the gallery is coming.

## Risk assessment

**Data exposure**
- The roadmap describes no new data access for the gallery: its prompts run in Copilot in SharePoint. On sites with Restricted Content Discovery turned on, Copilot in SharePoint and AI actions do not appear, which removes the Copilot button the roadmap names as one way into the gallery.
- Where customised prompts are stored is not stated for SharePoint. For the Copilot Prompt Gallery in Microsoft Copilot, Microsoft Learn says user-created prompts are kept in user and group collections in the Microsoft 365 Substrate data store, within the tenant boundary.

**Security & identity**
- No change described: the roadmap names no new permission, sign-in or sharing behaviour for the gallery.

**Autonomy & actions**
- Prompts in categories such as Edit, Organize and Automate run Copilot in SharePoint actions. Microsoft Learn says that when a prompt needs an advanced capability, Copilot asks the user to approve credit use before continuing, and that users without Copilot Credits see Copilot explain what it cannot complete.

**Change & support**
- Expect questions from users who pick a gallery prompt that stops for credit approval or cannot complete without credits. Site owners can hide the Copilot button on site pages for site visitors through Site AI settings, which also removes that route into the gallery for visitors.

## Cost and licensing

**Licence.** The Get started with Copilot in SharePoint page says users must have an active Microsoft 365 Copilot licence, and that everyday Copilot in SharePoint capabilities are included with it at no extra cost. The gallery is a way into those capabilities, so it falls under that licence; no licence terms specific to the gallery are published.

**Meter.** Advanced work in Copilot in SharePoint consumes Copilot Credits through usage-based billing. Users need usage-based billing enabled through a spending policy in the Microsoft 365 admin center and available Copilot Credits. The same page says credit consumption varies with the type and complexity of the task and the content involved; it gives no rate for gallery prompts.

**Limits.** The spending policy sets limits and alerts (controls table, row 5). Microsoft Learn says that when the user's monthly credit limit is reached, usage-based features pause until the next month, and users can request more credits from Copilot's warning prompt.

**Indirect costs.** Admin time to review spending policies, particularly any with **Allow new agents and services as they become available** turned on, and to brief users and site owners.

## Scope

- **Users:** Copilot in SharePoint requires a Microsoft 365 Copilot licence; advanced work also requires a spending policy and available Copilot Credits.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Microsoft Learn says GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platforms:** Web, per the roadmap item.
- **Roles:** SharePoint administrators manage Restricted Content Discovery by default; site owners manage Site AI settings; License or User Administrators assign licences.
- **Rollout:** In development, General Availability targeted for January CY2026 per the roadmap item. No rollout mechanics for the gallery are published.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft 365 Copilot licence in the Microsoft 365 admin center, since Copilot in SharePoint requires that licence.
- Review spending policies under Copilot > Cost management for **Advanced work in SharePoint**, and for **Allow new agents and services as they become available**, to see who could spend Copilot Credits from a gallery prompt.
- Confirm Restricted Content Discovery is on for sites still under permissions review, so Copilot in SharePoint does not appear there.

### At rollout
- Tell users where the gallery opens (the Copilot button and the + button in the chat pane) and that some tasks may ask them to approve credit use.
- Brief site owners on Site AI settings, which can hide the Copilot button on site pages for site visitors.

### After rollout
- Watch Copilot Credits consumption for the spending policies that include advanced work in SharePoint.
- Collect user questions about gallery prompts that stop for credits, and update guidance on which tasks are included.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which Copilot in SharePoint requires</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. Governs Copilot in SharePoint as a whole, not the gallery alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for the Prompt Gallery in Copilot in SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">No gallery-specific setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI entry points, the Copilot button included, appear on a site</strong><br><small>Site</small><br><small class="controls__note">Restricted Content Discovery. SharePoint administrators by default; needs SharePoint Advanced Management. Also hides site content from organisation-wide search and Copilot.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot button shows on site pages for site visitors</strong><br><small>Site</small><br><small class="controls__note">Site owners. The Site AI settings panel lets owners hide the Copilot button for site visitors only; the page does not give the option's label.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>Settings › Site AI <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can spend Copilot Credits on advanced work in Copilot in SharePoint</strong><br><small>Group</small><br><small class="controls__note">Beta. The request body sets serviceId and state; the reference does not list the serviceId for advanced work in SharePoint. Access scope and limits are set in the same policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Agents and services › Advanced work in SharePoint <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the Prompt Gallery in Copilot in SharePoint on or off by itself at the time of writing (December 2026). The controls above act on Copilot in SharePoint as a whole, or on the Copilot button on a site, which the roadmap names as one way into the gallery. The preview PowerShell availability parameters for Copilot in SharePoint (KnowledgeAgentScope and related) were honoured until November 1, 2026; Microsoft Learn now points to Site AI settings and Restricted Content Discovery. Restricted Content Discovery needs SharePoint Advanced Management and a Copilot licence in the organisation, and SharePoint administrators can delegate it to site administrators with Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true. The Site AI option applies to site visitors only.

## Open questions

- Will the Prompt Gallery appear automatically for every user with a Microsoft 365 Copilot licence when it reaches General Availability? Watch Message center and the roadmap item.
- Are prompts users customise in the SharePoint gallery saved to the same Copilot Prompt Gallery collection, and do they appear in its prompt export? Watch the Prompt Gallery pages on Microsoft Learn.
- Which gallery prompts, if any, run advanced work that consumes Copilot Credits? Watch the Get started with Copilot in SharePoint page.
- Do organisation prompts published in the Microsoft 365 admin center appear in the SharePoint gallery?
- With the January CY2026 target passed and the status still In development, when will Microsoft set a new target?

<!-- rationale
risk: Low. The roadmap describes ready-made prompts inside Copilot in SharePoint, not new data access, and site-level Restricted Content Discovery and Site AI settings already govern where Copilot appears.
cost: Low. Everyday Copilot in SharePoint is included with the Microsoft 365 Copilot licence; advanced work draws Copilot Credits only where a spending policy enables it. No price specific to the gallery is published.
impact: Low. Users with a Microsoft 365 Copilot licence who open Copilot in SharePoint see a new place to pick prompts; nothing else in SharePoint changes, and admins notice nothing new to manage.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Prompts in categories such as Edit, Organize and Automate run Copilot in SharePoint actions. | Found: Searched: SharePoint Prompt Gallery Create Edit Organize Automate; SharePoint Copilot Prompt Gallery default automatically enabled tenant disable setting licensing saved prompts rollout. Read roadmap and SharePoint get-started; category names do not describe their prompts' execution. | Fix: Replace the sentence with 'The roadmap names Edit, Organize and Automate as example gallery categories, but does not describe the prompts in them.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Why it matters; Cost and licensing: Meter; rationale: cost / cost: Copilot in SharePoint uses a hybrid model with advanced work consuming Copilot Credits through usage-based billing. | Found: Copilot in SharePoint is currently in public preview. General availability begins rolling out on September 30, 2026. ... Advanced work requires usage-based billing and consumes Copilot Credits. | Fix: Add to Cost and licensing: 'Microsoft Learn still labels Copilot in SharePoint public preview while stating that general availability begins rolling out on September 30, 2026; it describes advanced-work billing as a general-availability change.' | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[4].ui; Governance controls: row 5 / admin-path: The spending-policy route is Microsoft 365 admin center > Copilot > Cost management > Add spending policy > Agents and services > Advanced work in SharePoint. | Found: go to Copilot > Cost management. ... Select Add spending policy ... Under Access scope, choose whether the policy applies to all users or to specific security groups. ... Under Agents and services, select Advanced work in SharePoint. | Fix: Replace the path with 'Copilot > Cost management > Add spending policy > Access scope > scope > Agents and services > Advanced work in SharePoint', where scope is the choice of all users or specific security groups. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [unsupported, minor] rationale: impact / behaviour: Nothing else in SharePoint changes apart from the new place to pick prompts. | Found: Searched: SharePoint Prompt Gallery admin disable default licensing price saved prompts rollout; SharePoint Prompt Gallery Create Edit Organize Automate. Read roadmap and SharePoint get-started; neither guarantees that no other behaviour changes with the gallery. | Fix: Replace 'nothing else in SharePoint changes, and admins notice nothing new to manage' with 'the roadmap describes no other behaviour change, and no gallery-specific admin switch is documented'.
-->
