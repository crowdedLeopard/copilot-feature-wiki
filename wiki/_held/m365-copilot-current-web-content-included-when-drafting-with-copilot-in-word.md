---
title: "Word for the web: Draft with Copilot adds current web content from Bing search"
slug: "m365-copilot-current-web-content-included-when-drafting-with-copilot-in-word"
roadmapId: 380839
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans for Draft with Copilot in Word for the web to draw on Bing search results. Administrators should decide on the Allow web search in Copilot policy before it lands, and confirm whether that policy reaches drafting."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview lists \"Word: Draft, rewrite, and summarize documents\" among the in-app features of Microsoft 365 Copilot (Basic), and Premium includes everything in Basic. Nothing specific to web content in drafting is published."
audiences: ["m365-admin","compliance","security"]
tags: ["m365-copilot","word","web-search","web-grounding","cloud-policy","privacy"]
sources:
  - title: "Microsoft 365 Roadmap item 380839"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=380839"
    kind: "roadmap"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Whether Microsoft Copilot can use Bing web search, for all users or chosen groups (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    kind: "learn"
videos: []
related: ["web-search","m365-copilot-domain-exclusion-web-grounding","cloud-policy","enterprise-data-protection"]
controls:
  - governs: "Whether Microsoft Copilot can use Bing web search, for all users or chosen groups"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    note: "Policy named for Microsoft Copilot and Copilot Chat, not Draft with Copilot. API is preview: mode applyOnce with the microsoft.copilot.allowwebsearch resource, tenant-level only; AI Administrator signs in."
  - governs: "A setting for web content in Draft with Copilot separately from other Copilot web search"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no drafting-specific setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-04-30T23:15:03"
changes:
  - date: "2026-12-02"
    note: "New briefing: web content from Bing in Draft with Copilot for Word on the web, with the Allow web search in Copilot policy and its preview Graph route."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 53
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "7cdd836de65ba72d2176b9e19d3c8bd3"
---

## What's changing

Microsoft plans for **Draft with Copilot** in Word to include information from Bing search, so that drafted content is "as current as what you would find when searching with Bing on the web", in the roadmap's words. Microsoft Learn does not describe this drafting change yet, so what follows about its behaviour is the roadmap's description.

Microsoft does document how web search works across Microsoft Copilot. Copilot generates a short search query from terms in the user's prompt and sends it to the Bing search service. When a user prompts Copilot inside a Microsoft 365 app, such as Word with a relevant document open, that query may be informed by data within the document, although entire files are not included. Copilot also sends the user's client IP address so Bing can localise results. See [Data, privacy, and security for web search](https://learn.microsoft.com/copilot/plan/manage-public-web-access).

The roadmap item is **In development**, with a target of **December CY2025** for general availability, on the web, in the Worldwide (Standard Multi-Tenant) cloud. That target has passed and the record still shows In development, so the arrival date is uncertain. Microsoft has not stated whether web content in drafting arrives on by default.

## Why it matters

Draft with Copilot works inside documents people are writing, which may be confidential. Once drafting uses web search, terms derived from those documents can leave the Microsoft 365 service boundary as Bing queries. Microsoft's web search page says the Data Protection Addendum (DPA) doesn't apply to generated web search queries, and that HIPAA compliance and the EU Data Boundary don't apply to them either; instead the Product Terms add commitments on Microsoft as a data controller. Organisations that have kept Copilot web search on without reviewing it may find drafting now falls under the same terms.

Microsoft has not stated what happens on arrival. For web search generally, the page says that where the **Allow web search in Copilot** policy is not configured, web search is available in Microsoft Copilot and Copilot Chat unless optional connected experiences are disabled. Expect drafts to start citing or reflecting public web content, and plan for users asking where facts in a draft came from.

## Risk assessment

**Data exposure**
- Generated Bing queries may be informed by the open Word document. Microsoft states the DPA, HIPAA compliance and the EU Data Boundary don't apply to generated search queries. The **Allow web search in Copilot** policy turns web search off for users or groups; whether it governs Draft with Copilot is not documented.
- Prompts and responses themselves stay within Microsoft 365 under Enterprise data protection, according to the same page.

**Security & identity**
- Microsoft says queries go to Bing with identifying information based on the user's Microsoft Entra ID removed, but the user's client IP address is sent. No other identity change is described.

**Autonomy & actions**
- No change: drafting writes into the document only when a user asks Copilot to draft; the roadmap describes no new actions.

**Change & support**
- Microsoft's page says web search query citations aren't available in the Copilot pane within a Microsoft 365 app such as Word, so users may not see which queries were sent. Whether the drafting experience shows them is not documented.
- Web content in a draft can be out of date or wrong in ways the user's own files are not; expect review effort and questions from authors.

## Cost and licensing

- **Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) lists "Word: Draft, rewrite, and summarize documents" among in-app features for Microsoft 365 Copilot (Basic), meaning users without the Copilot add-on licence who have Copilot inside apps. Microsoft 365 Copilot (Premium), the add-on, includes everything in Basic. The page notes some features are subject to fair use limits.
- **Meter.** No meter for web content in drafting is published at the time of writing (December 2026).
- **Not yet published.** A licence, charge or limit specific to web content in Draft with Copilot.
- **Indirect costs.** Admin time to decide and set the web search policy, and to brief compliance teams on how Bing queries are handled.

## Scope

- **Users:** people who use Draft with Copilot in Word; Microsoft lists drafting in Word for both Microsoft 365 Copilot (Basic) and Premium users.
- **Platforms:** web, as the record lists.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Release phase:** General Availability, targeted for December CY2025; status In development.
- **Configures the web search policy:** Office Apps Administrator is the recommended role for Cloud Policy service; Security Administrator and Global Administrator can also manage it.
- **Prerequisites:** none published for this change.

## Governance guidance

### Before rollout
- Check whether a Cloud Policy configuration sets **Allow web search in Copilot**, and for which groups, in the Microsoft 365 Apps admin center.
- Decide with your privacy or compliance lead whether Bing queries derived from documents are acceptable, given the DPA and EU Data Boundary do not apply to them.
- Choose a policy value: enabled, disabled, or disabled in Microsoft Copilot Work mode only, scoped to the groups that handle sensitive drafts.

### At rollout
- Test Draft with Copilot in Word for the web with an account covered by a disabling policy, to confirm whether the policy stops web content in drafts.
- Tell authors that drafts may include public web content and need fact-checking before use.

### After rollout
- Ask your Purview administrator to include Copilot web search queries in audit and eDiscovery reviews, as Microsoft's web search page describes (see [/concepts/auditing/](/concepts/auditing/)).
- Revisit the policy scope if the Learn page later names Draft with Copilot.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft Copilot can use Bing web search, for all users or chosen groups</strong><br><small>Group</small><br><small class="controls__note">Policy named for Microsoft Copilot and Copilot Chat, not Draft with Copilot. API is preview: mode applyOnce with the microsoft.copilot.allowwebsearch resource, tenant-level only; AI Administrator signs in.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&amp;preserve-view=true" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting for web content in Draft with Copilot separately from other Copilot web search</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no drafting-specific setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Allow web search in Copilot** policy is the documented admin control for web search in Microsoft Copilot and Copilot Chat; Microsoft says it is available only in Cloud Policy service. Its page does not name Draft with Copilot, so test before relying on it for drafting. If the policy is not configured, Microsoft says web search stays available unless **Allow the use of additional optional connected experiences in Office** is set to **Disabled**, which also restricts Copilot and many other Microsoft 365 experiences. The users' own optional connected experiences privacy setting has no effect on web search. Users can switch off the **Web content** toggle for themselves where an admin has enabled web search; whether drafting honours it is not documented. The Graph route is preview, works only for tenant-level Cloud Policy settings, and fails if the setting is also in a group-level policy.

## Open questions

- Does the **Allow web search in Copilot** policy, and the user's **Web content** toggle, govern web content in Draft with Copilot? Watch the [web search page](https://learn.microsoft.com/copilot/plan/manage-public-web-access).
- Is web content in drafting on by default when it arrives, and will Microsoft send a Message center post?
- Will drafts show the Bing queries used or cite web sources inline?
- Is the feature available to Microsoft 365 Copilot (Basic) users, or only to Premium licence holders?
- With the December CY2025 target passed, when will the roadmap item move to Rolling out?

<!-- rationale
risk: Medium. Copilot's web search sends Bing generated queries that can be informed by the open document, and Microsoft's page says the Data Protection Addendum and EU Data Boundary don't apply to them; a policy exists but is not documented as covering drafting.
cost: Low. Microsoft lists drafting in Word under Microsoft 365 Copilot (Basic), which Premium includes; no licence or meter for web content in drafting is published, so the cost is admin time to set the web search policy.
impact: Medium. People who draft with Copilot in Word for the web notice it: drafts can carry content from the public web rather than only the prompt and referenced files.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].ui; Governance controls table / admin-path: The path is Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow web search in Copilot. | Found: Searched: "Allow web search in Copilot" "Configure Settings". Read overview-cloud-policy and manage-public-web-access. The scope/settings wizard follows Create; the existing-configuration instructions do not establish the printed route. | Fix: Use the documented creation route: 'Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow web search in Copilot'. The existing-configuration editing instructions do not give the wizard route currently printed. Retain the Cloud Policy source for navigation and cite https://learn.microsoft.com/copilot/plan/manage-public-web-access for the setting's exact name.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: The documented drafting workflow starts with a user submitting a prompt before generated content is added to the document. | Found: 4. Submit the prompt. 5. Review the draft and select Keep it, Regenerate, or Discard. | Fix: Cite https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot for the user-initiated drafting workflow. | Source: https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot
- [supported, minor] controls[0].api; controls[0].note; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the web-search setting using an applyOnce baseline. | Found: Create a new configurationMonitor object that runs periodically in the background at a scheduled frequency to detect configuration drift in monitorOnly mode, or applies a desired-state baseline once in applyOnce mode. | Fix: Keep the call. Add to the row note: 'Set mode to applyOnce and the microsoft.copilot.allowwebsearch baseline resource properties.value to "0" to enable search, "1" to disable it, or "2" to disable Work-mode search only.' The value property and values are documented at https://learn.microsoft.com/graph/utcm-copilot-resources#allowwebsearch-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist asks administrators to use audit and eDiscovery controls that have no corresponding controls-table row. | Found: Ask your Purview administrator to include Copilot web search queries in audit and eDiscovery reviews ... The controls table lists only general web search and the absence of a drafting-specific setting. | Fix: Remove the After rollout checklist bullet asking the Purview administrator to include web-search queries in audit and eDiscovery reviews; those controls have no table row.
- [unsupported, minor] rationale: impact / behaviour: Before this change drafts could use only the prompt and referenced files. | Found: Searched: "Draft with Copilot" "Bing" "license" "meter"; "Draft with Copilot" "web" "citations" "policy". Read Word drafting training, including selected-content and email/meeting references, and roadmap; none establishes the claimed exclusive prior sources. | Fix: Replace the impact rationale with: 'Medium. People who draft with Copilot in Word for the web notice it: Microsoft plans for drafts to include information from Bing search.'
-->
