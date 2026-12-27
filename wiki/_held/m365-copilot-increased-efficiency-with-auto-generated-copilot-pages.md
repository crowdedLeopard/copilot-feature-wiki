---
title: "Microsoft Copilot: Copilot Chat creates and opens a Page automatically when it suits the request"
slug: "m365-copilot-increased-efficiency-with-auto-generated-copilot-pages"
roadmapId: 497161
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat on the web can create a Copilot Page and open it beside the chat when it detects a relevant scenario. Launched. No separate switch is documented; the Copilot Pages Cloud Policy setting governs Page creation."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Copilot Pages requirements page lists a OneDrive licence and an active OneDrive site for Copilot Pages; Pages keep working if the licence is later removed. No licence, meter or charge specific to automatic Page creation is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["copilot-pages","copilot-chat","m365-copilot","cloud-policy","onedrive","sensitivity-labels","information-barriers"]
sources:
  - title: "Microsoft 365 Roadmap 497161"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497161"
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
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Create and Collaborate with Copilot Pages"
    url: "https://learn.microsoft.com/training/modules/work-smarter-with-microsoft-365-copilot-chat/3-create-collaborate-with-copilot-pages"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-permission"
    kind: "learn"
  - title: "Microsoft Copilot Chat Privacy and Protections"
    url: "https://learn.microsoft.com/copilot/plan/privacy-and-protections"
    kind: "learn"
  - title: "Get started with Microsoft Copilot Pages"
    url: "https://support.microsoft.com/topic/get-started-with-microsoft-365-copilot-pages-6674bd51-9ff5-42c4-9256-44d9428a726f"
    kind: "docs"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks, including Pages Copilot Chat creates (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","m365-copilot-build-interactive-reports-and-dashboards-with-pages","sensitivity-labels","microsoft-purview-ediscovery-enhancement-of-loop-and-copilot-pages-in-review-and-export"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks, including Pages Copilot Chat creates"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Blocks creating Pages generally, not just automatic creation. UI scopes to all users or a group. API is preview TCM applyOnce, tenant-level policies only; baseline sets properties.value (\"0\" disables, \"1\" enables)."
  - governs: "Whether Copilot Chat creates and opens Pages automatically, separately from Page creation"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-12-27"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-11-29"
    note: "First briefing for this roadmap item: automatic Page creation in Copilot Chat, with the Copilot Pages Cloud Policy setting and its Graph route."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: default state is now Not stated (action moved to prepare), removed claims that Pages are created without the user asking, removed checklist steps with no control row, and added three source pages."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: replaced the claim that a shared Page reaches whoever it is shared with by what the permissions page says about Page sharing and guests, and removed the Copilot Notebooks licence comparison."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 82 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-27"
    note: "Corrected after the independent check: the triggers sentence now gives Microsoft's documented trigger (asking Copilot to \"Create a page\" or \"Generate a page\") and the open question is narrowed; clarified access to existing Pages when creation is disabled."
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-27"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 73
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "c72f10ab6c4fcb67793ecd8cebda0332"
---

## What's changing

Copilot Chat can now create a Copilot Page on its own and open it beside the conversation. The roadmap item states that Copilot Chat "can automatically create and open a Page side-by-side when it detects a relevant scenario, enabling instant editing, steering, and sharing." Microsoft Learn does not describe the automatic behaviour itself, such as whether the user is asked first, so what follows about it is the roadmap's description.

A Copilot Page is a `.page` file that the user can edit, keep refining with Copilot and share. The Copilot Pages storage page says Pages are stored in OneDrive for Business and count against the user's OneDrive storage limit, while Pages created before November 2025 remain in a user-owned SharePoint Embedded container. The admin policy and requirements pages still describe Pages as stored in that SharePoint Embedded container, so Microsoft's pages differ on this; check where your users' Pages land.

The roadmap record lists the item as Launched, at General Availability, with a target of October CY2025, for the web, in the Microsoft 365 app and Microsoft Copilot (Microsoft 365). The Microsoft 365 Copilot release notes for August 25, 2026 separately describe auto-triggering of pages on mobile (Android and iOS) (a separate change from this web item).

## Why it matters

Copilot Chat may now take the step of creating a Page for the user. What was a passing chat answer can become a persistent file in the user's storage that can be edited and shared, and so falls under your retention, labelling and eDiscovery arrangements for Copilot Pages. Expect more Pages, more storage use and questions from users.

Microsoft has not stated the default of automatic Page creation. Copilot Pages creation and integration are available by default, but that does not establish when automatic creation runs. Microsoft documents no setting that switches off the automatic creation while keeping Pages, so the decision available today is whether each group of users may create Pages at all.

## Risk assessment

**Data exposure**
- An automatically created Page holds content Copilot produced in chat, which can draw on work data. Page sharing grants access to the specific page with edit or read-only permissions, based on organisational sharing settings. External users (guests) cannot access shared Copilot Pages directly via link, according to the [Copilot Pages permissions page](https://learn.microsoft.com/microsoft-365/loop/cpcn-permission). Sensitivity labels are available for Copilot Pages and DLP rules are enforced with policy tips, according to the Copilot Pages compliance summary.
- Information Barriers are not supported for content in SharePoint Embedded containers, which the compliance summary says Copilot Pages use. Where Information Barriers are a requirement, that page points to the admin policy to disable Copilot Pages.

**Security & identity**
- Conditional Access applies only at app level, to the whole Microsoft Copilot app, not to Pages separately (compliance summary). The roadmap item describes no new permission or identity.

**Autonomy & actions**
- Copilot decides when a scenario is "relevant" and creates the Page. Microsoft documents automatic Page creation when a user explicitly asks "Create a page" or "Generate a page" while drafting something durable, such as a project brief ([Get started with Microsoft Copilot Pages](https://support.microsoft.com/topic/get-started-with-microsoft-365-copilot-pages-6674bd51-9ff5-42c4-9256-44d9428a726f)); it does not state whether a separate confirmation appears before saving. The control that reaches it is the Cloud Policy creation setting in the controls table, which blocks Page creation altogether.

**Change & support**
- Users may find Pages they do not remember creating. Brief the help desk on where Pages are stored and how they are shared.

## Cost and licensing

The Copilot Pages requirements page lists a OneDrive licence and an active OneDrive site as the licence for Copilot Pages; if a OneDrive site exists and the licence is later removed, Copilot Pages continue to work.

No meter is documented for automatic Page creation at the time of writing (November 2026), and Microsoft publishes no separate licence or charge for it. The indirect cost is storage: the storage page says Pages count against the user's OneDrive storage limit, and legacy Pages (created before November 2025) count against the organisation's SharePoint storage quota. Plan for admin time to set the Cloud Policy and brief users.

## Scope

- **Users:** those allowed to create Copilot Pages under the Cloud Policy setting, with a OneDrive licence and an active OneDrive site. If OneDrive creation is disabled for users, they cannot create Copilot Pages whatever the policy says. Full features such as @mentions need an Exchange Online mailbox.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; the Graph route needs AI Administrator (see the controls notes).
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only. That is a record fact, not a statement that other clouds are excluded.
- **Platforms:** web, according to the record.
- **Sharing as live components:** Pages are interactive in Teams, Outlook, Whiteboard, OneNote or the Loop app only when Loop components are enabled.

## Governance guidance

### Before rollout
- Decide which groups may create Copilot Pages, knowing that the roadmap describes automatic creation when Copilot detects a relevant scenario.
- Check the Cloud Policy setting Create and view Copilot Pages and Copilot Notebooks for each group, and set it to Disabled where Pages are not wanted (see the controls table).
- Consider disabling Copilot Pages for users subject to Information Barriers, as the compliance summary suggests.

### At rollout
- Tell Copilot Chat users on the web that Copilot may open a Page beside the chat, where Pages are saved and that sharing a Page grants access to that specific page with edit or read-only permissions.
- Confirm where new Pages are stored in your tenant (OneDrive or SharePoint Embedded), since Microsoft's pages differ.

### After rollout
- Re-read the Copilot Pages admin policies page for a setting that governs automatic creation alone, and add it if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks, including Pages Copilot Chat creates</strong><br><small>Tenant</small><br><small class="controls__note">Blocks creating Pages generally, not just automatic creation. UI scopes to all users or a group. API is preview TCM applyOnce, tenant-level policies only; baseline sets properties.value (&quot;0&quot; disables, &quot;1&quot; enables).</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot Chat creates and opens Pages automatically, separately from Page creation</strong><br><small>Tenant</small><br><small class="controls__note">No setting is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting blocks creation and integration of Copilot Pages and Copilot Notebooks together; it is not a switch for automatic creation alone. When it is disabled, existing Pages are not deleted. Users can still view and edit existing Pages in the Loop application if they have permission; the [Graph resource documentation](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type) separately says that when the setting is disabled, Copilot Chat doesn't provide live access to view or edit shared Loop files. A change takes up to 90 minutes to apply where policy configurations already existed, or up to 24 hours where none did. Disabling Pages does not stop Loop from creating the shared SharePoint Embedded container; to prevent the container, disable both this policy and Create Loop workspaces in Loop for the same user.

Office Apps Administrator is the recommended role for Cloud Policy. The Graph call is Tenant Configuration Management (TCM), in preview under /beta. It applies a baseline resource of type microsoft.copilot.copilotpagesnotebooks in applyOnce mode, with properties.value "0" to disable or "1" to enable. TCM supports the setting only in tenant-level Cloud Policy policies and fails if the setting is configured in a group-level policy. The signed-in user needs AI Administrator; the calling app needs delegated ConfigurationMonitoring.ReadWrite.All and the TCM service principal delegated CopilotPolicySettings.ReadWrite.

Sensitivity labels, DLP and retention policies for all SharePoint sites apply to Copilot Pages according to the [compliance summary](https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary); their paths are on the Purview pages it links.

## Open questions

- Beyond a user explicitly asking Copilot to "Create a page" or "Generate a page" while drafting something durable, which scenarios trigger automatic Page creation, and does a separate confirmation appear before a Page is saved? Watch the Copilot Pages pages on Microsoft Learn and Microsoft Support.
- Will Microsoft add a setting that turns off automatic Page creation while leaving Pages available? Watch the Copilot Pages admin policies page and Message center.
- Are automatically created Pages saved even if the user never edits them, and where: OneDrive or SharePoint Embedded? Watch the Copilot Pages storage page.
- Does the automatic behaviour extend to Copilot Chat outside the web? The August 2026 release notes describe a mobile version; watch the release notes.

<!-- rationale
risk: Medium. Chat answers can become saved, shareable .page files when Copilot Chat detects a relevant scenario; sensitivity labels, DLP and retention cover Copilot Pages, but Information Barriers do not and no switch for the automatic behaviour alone is documented.
cost: Low. Copilot Pages need a OneDrive licence and an active OneDrive site, and new Pages count against the user's OneDrive storage limit; the cost the sources show is storage and admin time.
impact: High. It changes Copilot Chat behaviour on the web: users may see a Page open beside the chat when Copilot Chat detects a relevant scenario.
-->

<!-- verifier-findings (2026-12-27, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: first paragraph / absence: Microsoft Learn does not describe the automatic behaviour itself, such as whether the user is asked first. | Found: **From a prompt:** Ask Chat to "create a page" or "generate a page" when you're drafting something durable. The page opens beside your conversation. Changes are saved automatically. | Fix: Replace the final sentence of the first What's changing paragraph with: 'Microsoft Learn describes creating a Page by asking Chat to "create a page" or "generate a page" while drafting something durable. Microsoft has not stated which other scenarios trigger automatic creation or whether a separate confirmation appears before saving.' The training page is already cited; retain the existing Microsoft Support trigger sentence. | Source: https://learn.microsoft.com/training/modules/work-smarter-with-microsoft-365-copilot-chat/3-create-collaborate-with-copilot-pages
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; Scope; rationale: cost / licensing: The requirements page lists a OneDrive licence as the licence requirement for Copilot Pages. | Found: ### Copilot Pages Users need a OneDrive license and an active OneDrive site. | Fix: Keep the attributed requirements-page statement and add: 'Microsoft Support separately says Copilot Pages is available to work or school users with SharePoint or OneDrive storage, including users without a Microsoft 365 Copilot licence.' Cite https://support.microsoft.com/topic/get-started-with-microsoft-365-copilot-pages-6674bd51-9ff5-42c4-9256-44d9428a726f. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
-->
