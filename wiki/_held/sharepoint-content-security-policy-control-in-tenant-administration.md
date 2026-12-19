---
title: "SharePoint: Content Security Policy and trusted script sources for modern pages"
slug: "sharepoint-content-security-policy-control-in-tenant-administration"
roadmapId: 485797
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint's Content Security Policy blocks untrusted and inline scripts under enforcement. Microsoft scheduled enforcement for 2026 but still describes reporting mode; administrators should check their tenant, trusted sources and violation logs."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "March CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Part of SharePoint: the SharePoint service description lists the SharePoint admin center and SharePoint Online Management Shell among features across plans that include SharePoint. No licence or charge specific to Content Security Policy is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["sharepoint","content-security-policy","sharepoint-framework","powershell","auditing","multi-geo","gcc","gcc-high","dod"]
sources:
  - title: "Support for Content Security Policy (CSP) in SharePoint Online"
    url: "https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Add-SPOContentSecurityPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spocontentsecuritypolicy"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "SharePoint Framework enterprise guidance"
    url: "https://learn.microsoft.com/sharepoint/dev/spfx/enterprise-guidance"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: SharePoint: Content Security Policy Control in Tenant Administration"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485797"
    kind: "roadmap"
videos: []
related: ["auditing"]
controls:
  - governs: "Whether browsers block scripts that the Content Security Policy does not allow"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -ContentSecurityPolicyEnforcement $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Online administrator. The reference also lists -EnforceContentSecurityPolicyConfiguration; see the notes below."
  - governs: "Which external script sources modern pages may load"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Advanced > Script sources > Add source"
      docs: "https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources"
    api:
      kind: "powershell"
      call: "Add-SPOContentSecurityPolicy -Source <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spocontentsecuritypolicy"
    note: "Up to 300 entries. Configuration is unique to each geo in multi-geo tenants."
  - governs: "Resync of script sources added automatically from the tenant app catalog"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -ResyncContentSecurityPolicyConfigurationEntries $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "The sync may take up to 24 hours. Manually added sources are not deleted."
  - governs: "Audit record of Content Security Policy violations on SharePoint pages"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations ViolatedContentSecurityPolicy"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Activity friendly name Violated Content Security Policy; records show DocumentUrl and BlockedUrl."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-03"
roadmapModified: "2026-03-23T23:15:39"
changes:
  - date: "2026-12-02"
    note: "New briefing: CSP for modern SharePoint pages, the trusted script sources list, enforcement cmdlets and audit of violations."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 63 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the breakage and data-exposure statements to match Microsoft's CSP page, narrowed the impact rationale, removed the csp=enforce checklist step and added the SPFx enterprise guidance source."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the summary, which said CSP already blocks untrusted scripts; Microsoft's CSP page still describes reporting mode despite enforcement scheduled for 2026."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 77 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 82 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-19"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 76
  unconfirmed: 5
  contradicted: 1
  attempts: 1
  hash: "e8a1c00d115714a23ca490aaeab49c29"
---

## What's changing

SharePoint Online now sends a Content Security Policy (CSP, a browser instruction listing where a page may load scripts from) with modern pages, and administrators keep a tenant list of **Trusted script sources** that are added to it. Scripts packaged inside SharePoint Framework (SPFx, the model for custom web parts and extensions) solutions and hosted in SharePoint are allowed by default. Scripts loaded from elsewhere, such as a vendor's content delivery network (CDN), must be on the trusted list, and inline script is blocked once the policy is enforced.

Microsoft's [CSP page](https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources) says SharePoint adds an SPFx solution's `cdnBasePath` and `externals` locations to the trusted list automatically when the solution is installed, and that script sources for solutions already in the tenant app catalog were added when CSP rolled out. Violations are shown in the browser console and logged to the Microsoft Purview audit log. CSP applies to modern (non-classic) pages only, and not to SharePoint Add-ins.

The roadmap item is **Launched** (General Availability and Targeted Release, target March CY2025) and describes enforcement as something tenant administrators can enable with SharePoint Online Management Shell. Microsoft's CSP page describes it differently: CSP was rolled out in reporting mode, enforcement would start from March 1, 2026, and administrators could delay it by 90 days, to June 1, 2026, with `Set-SPOTenant -DelayContentSecurityPolicyEnforcement $true`. Both dates have passed, but at the time of writing (December 2026) the same page still carries notes saying CSP is in reporting mode and no scripts are being blocked. Treat enforcement as due or in effect and check your own tenant.

## Why it matters

This is a security hardening that arrives on its own: per Microsoft's page, reporting started without admin action and enforcement was scheduled by date, not by an administrator's choice. The exposure it closes is script injection on modern pages. The exposure it creates is breakage: under enforcement, dynamically loaded scripts are blocked if their locations are not allowed by CSP; inline scripts, including those added through the community Script Editor web part, are blocked.

The support load falls on whoever owns custom SharePoint code. Pages may look intact while a web part’s script does not run, so the first sign is often a user report. The audit records show which page and which script URL violated the policy, which is the evidence needed to decide whether to trust a source or fix the solution.

## Risk assessment

**Data exposure**
- CSP instructs the browser which script locations it may load. An overly broad trusted source would let any script from that location run on every modern page in the tenant, so entries are worth reviewing; the page lists `*` and `'unsafe-inline'` among expressions that are not allowed.

**Security & identity**
- Blocking inline and unlisted script reduces the room for cross-site scripting on modern pages. Browser extensions that inject inline script into SharePoint pages are blocked too and generate audit entries, which the page notes can break those extensions.

**Autonomy & actions**
- SharePoint adds trusted sources itself when an SPFx solution that declares a `cdnBasePath` or `externals` is installed. Whoever installs such a solution therefore widens the tenant's script policy; the **Status** column shows these as **Imported from app catalog**.

**Change & support**
- Inline scripts and dynamically loaded scripts from locations not allowed by CSP break under enforcement. Script added through the Script Editor web part will not execute, though its HTML still renders.
- The trusted list holds at most 300 entries, and the page warns that reaching it can affect uploading new solutions to the app catalog, a risk for pipelines that publish a unique script location per build.
- Entries added automatically from a `cdnBasePath` without a trailing slash need the slash added by hand.

## Cost and licensing

**Licence.** The [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) lists the SharePoint admin center and SharePoint Online Management Shell among the features available across plans that include SharePoint, noting that organisations with Frontline workers need at least one Enterprise user to access the admin center. Nothing specific to Content Security Policy is published there.

**Meter.** No meter or charge for this feature is published.

**Indirect costs.** Developer time to move inline script into script files and to declare external locations in SPFx solutions; administrator time to review the trusted list, consolidate entries towards the 300 limit, and triage audit records.

## Scope

- **Pages:** modern SharePoint Online pages. The CSP page says CSP is not enforced for SPFx web parts on classic pages and does not apply to SharePoint Add-ins.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Platform: Desktop.
- **Multi-Geo:** the cmdlet reference states that in multi-geo environments the Content Security Policy configuration is unique to each geo, so each geo keeps its own list.
- **Roles:** the `Set-SPOTenant` reference states you must be a SharePoint Online administrator to run the cmdlet.
- **Testing:** adding `csp=enforce` to a page URL tests a solution with CSP enforced; `csp=report` uses reporting mode.

## Governance guidance

### Before rollout
- Search the Microsoft Purview audit log for **Violated Content Security Policy** events and list each **DocumentUrl** and **BlockedUrl**, to find the pages and scripts affected.
- Review **Trusted script sources** in the SharePoint admin center and remove entries that are broader than the solutions need.
- Ask owners of SPFx solutions that load script dynamically or inline to move that script into files in the package or onto a trusted location.

### At rollout
- Check whether enforcement is active in your tenant, since Microsoft's scheduled dates have passed while the page still describes reporting mode.
- Add trusted sources for legitimate external script locations, using exact script or folder URLs with a trailing slash where possible.
- Tell site owners that Script Editor web part scripts will not run under enforcement, and offer an SPFx alternative.

### After rollout
- Watch the audit log for new **ViolatedContentSecurityPolicy** events after each solution deployment.
- Run the resync of automatically added sources when the list approaches 300 entries, allowing up to 24 hours.
- Review **Imported from app catalog** entries whenever a new SPFx solution with an external CDN is installed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether browsers block scripts that the Content Security Policy does not allow</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online administrator. The reference also lists -EnforceContentSecurityPolicyConfiguration; see the notes below.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -ContentSecurityPolicyEnforcement $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external script sources modern pages may load</strong><br><small>Tenant</small><br><small class="controls__note">Up to 300 entries. Configuration is unique to each geo in multi-geo tenants.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Advanced › Script sources › Add source <a href="https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOContentSecurityPolicy -Source &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spocontentsecuritypolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Resync of script sources added automatically from the tenant app catalog</strong><br><small>Tenant</small><br><small class="controls__note">The sync may take up to 24 hours. Manually added sources are not deleted.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -ResyncContentSecurityPolicyConfigurationEntries $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit record of Content Security Policy violations on SharePoint pages</strong><br><small>Tenant</small><br><small class="controls__note">Activity friendly name Violated Content Security Policy; records show DocumentUrl and BlockedUrl.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations ViolatedContentSecurityPolicy</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Enforcement and the resync are set only through SharePoint Online Management Shell on the CSP page; the trusted list is managed in the admin centre or with the `Get-SPOContentSecurityPolicy`, `Add-SPOContentSecurityPolicy` and `Remove-SPOContentSecurityPolicy` cmdlets. The CSP page says each `Set-SPOTenant` change should be followed by reading the value back with `Get-SPOTenant` to persist it. The `Set-SPOTenant` reference also lists `-EnforceContentSecurityPolicyConfiguration` (default False), described as enforcing violations; the CSP page uses `-ContentSecurityPolicyEnforcement`. The resync removes and re-adds only sources automatically added from the tenant app catalog; manually added sources are never deleted by it. Solutions in site collection app catalogs were not pre-populated at rollout; their sources are added when they are deployed or updated. On list view pages, a new trusted source may apply only after the cache refreshes.

## Open questions

- Has enforcement started for every tenant, given that the CSP page still says CSP is in reporting mode after its March 1 and June 1, 2026 dates? Watch Message center and the CSP page.
- Which of `-ContentSecurityPolicyEnforcement` and `-EnforceContentSecurityPolicyConfiguration` should administrators use, and do they interact?
- When will SharePoint add the trailing slash to automatically added `cdnBasePath` entries itself, as the page says it will in future?
- What exactly happens to app catalog uploads when the 300-entry limit is reached?

<!-- rationale
risk: Medium. Microsoft's page schedules enforcement without admin action, and inline script and unlisted external scripts in custom SharePoint Framework solutions are then blocked; the trusted sources list and audit log cover it but need attention.
cost: Low. The setting sits in the SharePoint admin center and SharePoint Online Management Shell, which the SharePoint service description lists across plans that include SharePoint; the cost is admin and developer time to fix affected solutions.
impact: Medium. Owners and developers of custom SharePoint Framework solutions and Script Editor web parts notice, as do users of the modern pages those solutions run on.
-->

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing; Scope / applicability: CSP does not apply to SharePoint Add-ins. | Found: Searched: "SharePoint" "CSP" "Add-ins"; "Content Security Policy" "SharePoint Add-ins". Read the CSP article and SPFx enterprise guidance; neither states an Add-ins exemption. | Fix: Remove 'and not to SharePoint Add-ins' from What's changing and 'and does not apply to SharePoint Add-ins' from Scope. Retain the documented exclusion for SPFx web parts hosted on classic pages.
- [unsupported, blocker] Scope: Testing / admin-path: Adding csp=enforce to a page URL tests a solution with CSP enforced. | Found: Searched: "SharePoint" "csp=enforce" "csp=report"; "csp=enforce" SharePoint. Read the current CSP article, including Testing with CSP Enforced; it no longer documents this URL switch. | Fix: Replace the Testing bullet with: 'Test the deployed solution on a modern SharePoint page with the tenant policy in effect. Exercise every feature that loads a script, and review reported violations.' This is the current guidance at https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources#testing-with-csp-enforced.
- [unsupported, blocker] Scope: Testing / admin-path: Adding csp=report to a page URL uses reporting mode. | Found: Searched: "SharePoint" "csp=enforce" "csp=report"; "csp=report" SharePoint. Read the CSP article and search results; no current Microsoft passage documents this URL switch. | Fix: Remove the csp=report clause when replacing the Testing bullet with the current documented tenant-policy testing guidance.
- [unsupported, blocker] Governance controls / command: The CSP page requires reading back the value with Get-SPOTenant after each Set-SPOTenant change to persist it. | Found: Searched: "Set-SPOTenant" "persist" "ContentSecurityPolicyEnforcement". Read the CSP article and Set-SPOTenant reference. The mandatory read-back comment appears only with the resync example, not every tenant-setting change. | Fix: Replace the blanket sentence with: 'For the resync, the CSP page requires reading back (Get-SPOTenant).ResyncContentSecurityPolicyConfigurationEntries after setting it, to persist the setting.' Source: https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources#frequently-asked-questions.
- [unsupported, major] Governance controls / behaviour: The current CSP article uses ContentSecurityPolicyEnforcement in its enforcement instructions. | Found: Searched: SharePoint Content Security Policy enforcement resync admin center UI ContentSecurityPolicyEnforcement ResyncContentSecurityPolicyConfigurationEntries. Read the full current CSP article; it no longer contains ContentSecurityPolicyEnforcement instructions. | Fix: Replace 'the CSP page uses -ContentSecurityPolicyEnforcement' with 'the same Set-SPOTenant reference also lists -ContentSecurityPolicyEnforcement'. Both names are documented at https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant.
- [contradicted, blocker] front matter: defaultState / default: The CSP enforcement control is on by default. | Found: The temporary deferral period ended on June 1, 2026. Content Security Policy (CSP) is currently rolling out in SharePoint Online; no scripts are currently being blocked. CSP violations are only being logged at this time. | Fix: Set defaultState to unknown. For a feature that is itself a control, the standard's 'on' means enforcement by default, not merely reporting. Retain the existing warning that Microsoft still carries a reporting-only notice despite the expired deferral; do not infer a resolved enforcement default. | Source: https://learn.microsoft.com/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; summary; Open questions / date: Microsoft scheduled CSP enforcement to start March 1, 2026. | Found: False - The Content Security Enforcement checking will start from March 1, 2026. | Fix: In What's changing, attribute the historical March 1, 2026 start and June 1, 2026 delay dates to the already-cited Set-SPOTenant reference, not the current CSP article. Say: 'The Set-SPOTenant reference gives a March 1, 2026 enforcement start, with a delay to June 1, 2026; the CSP article now says the temporary deferral ended on June 1, 2026, but still carries a reporting-only notice.' | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant
-->
