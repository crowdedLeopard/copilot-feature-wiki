---
title: "Microsoft Purview DLP: Copilot policies extend to Microsoft Cowork (GCC High)"
slug: "microsoft-purview-data-loss-prevention-for-microsoft-cowork-gcc-high"
roadmapId: 583635
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans Purview DLP for Cowork in GCC High, targeted for January CY2027: one policy location covers Copilot and Cowork for labelled content, sensitive prompts and web search. Review your Copilot DLP policies before Cowork arrives."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Purview service description includes DLP that restricts Copilot from processing files and emails in E5-class plans, and DLP for prompts for all Copilot and Copilot Chat users. Learn requires a tenant E5 licence for label and web-search rules; G-plan mapping is not yet published."
audiences: ["security","compliance","m365-admin"]
tags: ["purview","dlp","cowork","m365-copilot","sensitivity-labels","sensitive-information-types","web-search","cloud-policy","gcc-high"]
sources:
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 583635"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583635"
    kind: "roadmap"
  - title: "Whether Copilot, including Cowork, can search the web (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    kind: "learn"
  - title: "Whether Copilot, including Cowork, can search the web (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-for-microsoft-cowork","microsoft-purview-data-loss-prevention-data-loss-prevention-to-safeguard-sensitive-informa","microsoft-purview-data-loss-prevention-for-m365-copilot-to-safeguard-prompts-for-governmen","sensitivity-labels","web-search"]
controls:
  - governs: "DLP policy at the Microsoft Copilot, Copilot Chat, and Copilot Cowork location"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DlpCompliancePolicy -Name \"<policy name>\" -Locations $loc -EnforcementPlanes @(\"CopilotExperiences\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Role such as Purview Data Security AI Admin. The reference page's example is for the Microsoft 365 Copilot location and does not mention Cowork."
  - governs: "Whether Copilot, including Cowork, can search the web"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview TCM: mode applyOnce with resource microsoft.copilot.allowwebsearch; value 0 enables, 1 disables. Tenant-level policies only. GCC High uses config.office365.us."
confidence: "medium"
created: "2026-12-23"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:15:15"
changes:
  - date: "2026-12-23"
    note: "New briefing: Purview DLP for Cowork in GCC High, targeted for January CY2027, with the shared Copilot location, its licensing and the government web-search default."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 79 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-23"
    note: "Corrected the docs link for the Allow web search in Copilot path to the web search controls page, and removed the simulation-mode and DLP-alert checklist steps that had no control row."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 83 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 82
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "bdc5265c1e860ec5863b664d40b9287c"
---

## What's changing

Microsoft plans to extend Microsoft Purview Data Loss Prevention (DLP) to Microsoft Cowork in GCC High, so that data security admins can use a single policy across Microsoft 365 Copilot and Cowork. The roadmap item lists three protections: preventing the use of labelled knowledge sources, blocking prompts that contain supported sensitive information types (SITs), and restricting sensitive prompts from being sent to Bing for web search.

On Microsoft Learn these protections are set in DLP policies at one location, **Microsoft Copilot, Copilot Chat, and Copilot Cowork**. A sensitivity-label rule stops Copilot and Cowork using the content of matching files and emails in a response, although Learn says the items still appear in the response citations. A SIT rule can stop the experience responding to a prompt, or only block external web search as a grounding source for that prompt. Learn's page for the location does not distinguish cloud environments, and Microsoft has not stated whether, in GCC High, policies already at the location start covering Cowork on arrival.

Learn lists Cowork gaps: blocking email from external senders and customising the **Learn about access restrictions** link in Policy Tips are not yet supported for Cowork, and DLP can't scan files uploaded into prompts. Learn marks blocking SITs in prompts as preview.

The roadmap record gives status In development, with General Availability targeted for January CY2027, for GCC High on the Web. Microsoft lists the same feature for Worldwide under roadmap item 570845 ([briefing](/features/microsoft-purview-data-loss-prevention-for-microsoft-cowork/)). Cowork itself for GCC High is a separate roadmap item, 583099, also targeted for January CY2027 ([briefing](/features/m365-copilot-cowork-for-gcc-high/)).

## Why it matters

DLP at the Copilot location is the Purview control that keeps labelled files and emails, and prompts carrying SITs, out of Cowork's work. Because Learn describes one location for Copilot, Copilot Chat and Cowork, the decision for a GCC High tenant is whether the rules it already runs for Copilot are right for Cowork too. Microsoft has not stated what happens to existing policies when this reaches GCC High, and no source says existing behaviour changes before an administrator acts.

The web-search protection has less to do on arrival than worldwide. Microsoft's Copilot service description says web grounding isn't enabled by default for government clouds, so the **Performing Web Searches** action only matters once an administrator turns web search on with the **Allow web search in Copilot** policy.

## Risk assessment

**Data exposure**
- A sensitivity-label rule stops Copilot and Cowork using the content of matching items, but Learn says identified items still appear in response citations, so titles of labelled files can still show. Learn says the rule covers file items and emails sent on or after January 1, 2025; calendar invites aren't supported.
- DLP checks the text typed into a prompt. Learn says it can't scan the contents of files uploaded into prompts, so sensitive data in a file a user uploads to Cowork is not evaluated.
- Learn says blocking external email isn't yet supported for Cowork, so a rule with the **Email is received from** > **External users** condition covers Copilot but not Cowork.

**Security & identity**
- Learn says all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt; DLP then excludes items from the response summary.
- Creating or editing these policies needs one of the roles Learn lists for the location. Purview Data Security AI Admin edits Copilot DLP policies and, Learn says, has no access to read prompts and responses.

**Autonomy & actions**
- No change: the sources describe policy checks on prompts and grounding content, not new actions by Cowork.

**Change & support**
- Learn says policy updates can take up to four hours to reach the Copilot and Cowork experiences, which slows tuning.
- Users blocked in Cowork see the standard **Learn about access restrictions** link, because Learn says customising it isn't yet supported for Cowork.
- Learn says SIT and sensitivity-label conditions can't be used in the same rule; each needs its own rule.

## Cost and licensing

The Microsoft Purview service description gives the licensing for the Copilot DLP location. DLP to restrict Copilot from processing files and emails is included in Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance and Office 365 E5/A5, and not included in Microsoft 365 E3/A3/A1/G3/F3/F1. DLP to safeguard prompts is available to all users of Microsoft Copilot and Copilot Chat. The Learn page for the location says the tenant must have an E5 licence to configure the sensitivity-label condition, or the SIT condition with the **Performing Web Searches** action, at the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location.

For government clouds, the Microsoft Copilot service description lists Microsoft Purview controls for Microsoft Copilot and Copilot Chat as available in GCCH, and says they require a licence for Microsoft Purview, available as part of Microsoft 365 G3/G5 or as a standalone. That differs from the Purview service description, which lists G3 as not included for the files and emails restriction. Neither service description names Cowork, and how a GCC High plan meets Learn's E5 requirement is not yet published.

Microsoft publishes no meter or separate charge for this DLP coverage at the time of writing (December 2026). The known cost is admin time: reviewing policies, testing in simulation mode and tuning SITs and labels. Cowork's own licensing in GCC High is a separate question, covered in the [Cowork for GCC High briefing](/features/m365-copilot-cowork-for-gcc-high/).

## Scope

- **Cloud and platform:** the roadmap record lists GCC High and Web. Worldwide is roadmap item 570845.
- **Who:** users of Microsoft 365 Copilot, Copilot Chat and Cowork included in a policy at the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location. Learn says scoping is based on the user who submits the prompt, not the owner of the file or email.
- **Prerequisite:** Cowork itself in the tenant, which roadmap item 583099 targets for GCC High in January CY2027.
- **Roles:** Learn lists Microsoft Entra AI Admin, Purview Data Security AI Admin, the Purview Data Security AI Admins role group, Purview Compliance Administrator, Purview Compliance Data Administrator, Purview Information Protection, Purview Information Protection Admin, Purview Security Administrator and Microsoft Entra Global Admin.
- **Policy rules:** the location is only available in the **Custom** policy template, and selecting it disables all other locations for that policy. DLP alerts, DLP notifications and policy simulation mode are supported.
- **Preview on Learn:** blocking SITs in prompts, and administrative unit scoping for the location, including Cowork.
- **Not covered for Cowork:** external email blocking, the custom Policy Tips link, and the contents of uploaded files.

## Governance guidance

### Before rollout
- List the DLP policies that use the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location (row 1) and decide whether each rule is right for Cowork as well as Copilot.
- Confirm with your Microsoft licensing contact how your GCC High plans meet the E5 requirement Learn gives for label rules and the **Performing Web Searches** action.
- Give policy authors Purview Data Security AI Admin, or another role Learn lists, rather than Global Admin.
- Decide whether to turn on **Allow web search in Copilot** (row 2), since the web-search DLP action only has work to do once web search is on.

### At rollout
- Keep SIT conditions and sensitivity-label conditions in separate rules.
- Wait up to four hours after editing a policy before testing it in Cowork.

### After rollout
- Tell Cowork users that files they upload into prompts are not checked by DLP.
- Recheck the Learn page for when external-email blocking and the custom Policy Tips link reach Cowork.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>DLP policy at the Microsoft Copilot, Copilot Chat, and Copilot Cowork location</strong><br><small>Tenant</small><br><small class="controls__note">Role such as Purview Data Security AI Admin. The reference page's example is for the Microsoft 365 Copilot location and does not mention Cowork.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &quot;&lt;policy name&gt;&quot; -Locations $loc -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot, including Cowork, can search the web</strong><br><small>Tenant</small><br><small class="controls__note">Preview TCM: mode applyOnce with resource microsoft.copilot.allowwebsearch; value 0 enables, 1 disables. Tenant-level policies only. GCC High uses config.office365.us.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Row 1 is where Cowork coverage is set: Learn documents one location that names Copilot, Copilot Chat and Cowork together. The PowerShell example on the New-DlpCompliancePolicy page creates a policy for the Microsoft 365 Copilot location (470f2276-e011-4e9d-a6ec-20768be3a4b0) and does not mention Cowork; the rule that excludes labelled content is created separately with New-DLPComplianceRule. Learn's location page signs in at purview.microsoft.com; confirm the Purview portal address for your GCC High tenant.

Row 2 decides whether Copilot, including Cowork, searches the web at all. The Cloud Policy page says GCC High customers reach the Microsoft 365 Apps admin center at https://config.office365.us, and recommends the Office Apps Administrator role. The Graph call works through Tenant Configuration Management (preview), which the resource page says supports these settings only in tenant-level policies, with AI Administrator as the least-privileged role for the signed-in user.

## Open questions

- In a GCC High tenant, will DLP policies already at the Copilot location apply to Cowork as soon as Cowork is available, or must administrators change them? Watch Message center.
- How do GCC High plans such as Microsoft 365 G5 meet the E5 licence Learn requires for label and web-search rules, given that the two service descriptions differ on G3? Watch the Purview service description.
- Will the Cowork gaps Learn lists (external-email blocking, the custom Policy Tips link, uploaded-file scanning) apply unchanged in GCC High at General Availability? Watch the Learn page for the location.
- Will blocking SITs in prompts still be preview in GCC High when this item reaches General Availability, targeted for January CY2027?

<!-- rationale
risk: Medium. The protections apply to Cowork through the shared Copilot location, but Microsoft has not stated the GCC High default, and Learn says uploaded files aren't scanned and external-email blocking isn't supported for Cowork.
cost: Low. Microsoft publishes no meter for this coverage; the known cost is admin time. Label and web-search rules need a tenant E5 licence per Learn, and how GCC High G-plans meet that is not yet published.
impact: Medium. Security and compliance admins review the shared policies, and Cowork users whose prompts match a rule get no response or lose web search for that prompt.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure, first bullet / behaviour: Titles of labelled files can still be displayed after DLP excludes their content. | Found: Searched: "Copilot" "DLP" "titles" "citations"; "Copilot" "DLP" "citations" "file names". Read location Learn page and returned excerpts. They confirm citation presence, not the title fields displayed for DLP-excluded files. | Fix: Remove the clause ', so titles of labelled files can still show'. Retain the supported statement that identified items still appear in response citations.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls, row 2 / admin-path: The Apps admin center route is Customization > Policy Management > Policy configurations > Create > Configure Settings > Allow web search in Copilot. | Found: Under **Customization**, select **Policy Management**. ... On the **Policy configurations** page, select **Create**. ... On the **Choose the scope** page ... On the **Configure Settings** page, select the policies | Fix: Use 'Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow web search in Copilot' in controls[1].ui.path and the rendered table. Keep the existing docs link: it states the final setting, while the cited Cloud Policy overview supplies the route. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
