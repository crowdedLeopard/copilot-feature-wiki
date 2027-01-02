---
title: "Power Apps: Power Platform connectors in generative pages"
slug: "power-apps-use-power-platform-connectors-in-generative-pages"
roadmapId: 576283
topic: "power-platform"
products: ["Power Apps"]
summary: "Makers can bind Power Platform connector data to AI-generated pages in model-driven apps, through the page designer or the generative pages AI plugin."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "September CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Licensing specific to connectors in generative pages is not yet published. Model-driven apps already require a licence that provides Power Apps premium use rights; qualifying licences are listed in the Power Platform Licensing Guide."
audiences: ["maker","power-platform-admin","security"]
tags: ["power-apps","generative-pages","connectors","model-driven-apps","connection-references","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 576283"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576283"
    kind: "roadmap"
  - title: "Generate a page using natural language"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages"
    kind: "learn"
  - title: "Create and edit generative pages with AI code generation tools"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-page-external-tools"
    kind: "learn"
  - title: "Connector methods for generative pages"
    url: "https://learn.microsoft.com/power-apps/developer/model-driven-apps/generative-page/data-api/connector-methods"
    kind: "learn"
  - title: "Use a connection reference in a solution with Microsoft Dataverse"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference"
    kind: "learn"
  - title: "connectionreference EntityType"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/connectionreference?view=dataverse-latest"
    kind: "learn"
  - title: "Power Apps licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq"
    kind: "learn"
  - title: "Data policies"
    url: "https://learn.microsoft.com/power-platform/admin/wp-data-loss-prevention"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Connector endpoint filtering (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering"
    kind: "learn"
  - title: "Connector action control"
    url: "https://learn.microsoft.com/power-platform/admin/connector-action-control"
    kind: "learn"
  - title: "New-DlpPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy?view=pa-ps-latest"
    kind: "learn"
  - title: "Create enhanced data connectors (preview)"
    url: "https://learn.microsoft.com/connectors/custom-connectors/enhanced-connectors#structured-data"
    kind: "learn"
  - title: "Endpoint filtering for supported prebuilt connectors (preview) (PowerShell)"
    url: "https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering#powershell-support-for-endpoint-filtering"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Which connectors may be used in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Data and privacy > Data policy > New Policy > Prebuilt connectors > connector > Block"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "New-DlpPolicy -NewPolicy $NewPolicy"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy?view=pa-ps-latest"
    note: "Platform data policies can disable connections whose connectors are blocked; resources using inactive connections fail at runtime. The feature-specific enforcement sequence is not described."
  - governs: "Endpoint filtering for supported prebuilt connectors (preview)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Data and privacy > Data policy > policy > Edit policy > Prebuilt Connectors > connector > Configure connector > Connector endpoints"
      docs: "https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering"
    api:
      kind: "powershell"
      call: "New-PowerAppDlpPolicyConnectorConfigurations -TenantId $TenantId -PolicyName $PolicyName -NewDlpPolicyConnectorConfigurations $ConnectorConfigurations"
      docs: "https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering#powershell-support-for-endpoint-filtering"
    note: "Preview platform control for supported connectors and static endpoints selected at design time; rules do not apply to environment variables, custom inputs or dynamically bound runtime endpoints."
  - governs: "Connection reference the page uses"
    scope: "maker"
    ui:
      surface: "Power Apps (maker)"
      path: "Solutions > solution > New > More > Connection Reference"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference"
    api:
      kind: "rest"
      call: "PATCH [organization URI]/api/data/v9.2/connectionreferences(<connectionreferenceid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/connectionreference?view=dataverse-latest"
    note: "Updates an existing connection reference; the request body sets connectionid, the Id of the connection in API hub. Default Solution comes from the generative pages prerequisites."
  - governs: "Switch specific to connectors in generative pages"
    scope: "environment"
    ui: null
    api: null
confidence: "high"
created: "2026-11-14"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 576283 with Learn connector guidance."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected after the check: licensing model, cost and default state restated; connection reference row now uses the documented path and Dataverse API; data-policy applicability marked unconfirmed."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected after the check: New-DlpPolicy call and connection reference path now match Learn; data policy and endpoint filtering statements restated from Learn; open questions narrowed."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after the check: endpoint-filtering admin path, connection reference API call, data policy path extended to Prebuilt connectors, licensing model set to included."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected after the check: cost now notes that optional additional AI models in the designer (preview) consume GitHub AI Credits billed to the connected GitHub account."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Roadmap general availability target moved from December CY2026 to January CY2027; data policy admin path now ends at the connector's Block action, sourced to Manage data policies."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 7
verification:
  status: "held"
  date: "2027-01-02"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "c97cdf3453796bac4e33fb8d065659b5"
---

## What's changing

Makers can bring data from Power Platform connectors into generative pages. After creating and authenticating a connection and adding a connection reference to the environment, the maker selects the connector data and describes how the page should use it.

Learn describes this in the designer under Add data > Connectors, and says the page designer and the generative pages AI plugin, used from tools such as GitHub Copilot CLI, can both incorporate connector data. Learn currently labels connector use as preview.

The roadmap lists a preview target of September CY2026 and a general availability target of January CY2027, for Worldwide, GCC and GCC High, version Gen page v302, for admins or makers.

## Why it matters

Connector support lets generative pages use data outside Dataverse. A page can show or change data in SharePoint, SQL or SaaS systems, which brings connector governance into AI-assisted app building.

Because code is AI-generated, review matters more when it calls external systems.

## Risk assessment

**Data exposure**
- Connector data is shown to app users. Learn advises testing with the identities and permissions your users will have.

**Security & identity**
- Connections carry credentials: Learn describes a connection as a stored authentication credential for a connector. Consider shared versus per-user connections and who owns the connection reference.

**Autonomy & actions**
- Generated code may write through connector operations; the connector methods reference lists create, update and delete row methods. Review the plan before approving a build.

**Change & support**
- Connection failures can interrupt page operations; review generated error handling and test failed or unauthorised connections. The connector methods reference says calls reject the returned promise when, for example, the connection reference cannot be resolved, or the connection is not authorised and the user does not complete the consent prompt.

## Cost and licensing

Licensing specific to connectors in generative pages is not yet published. The Power Apps licensing FAQ says every user who runs a model-driven app needs a licence that provides Power Apps premium use rights, and lists premium connectors among the features that require premium entitlements. Because a model-driven app already requires premium rights, adding a premium connector does not by itself establish an additional licence purchase; confirm against the Power Platform Licensing Guide for your connectors.

Review and piloting take maker and admin time. Optional additional AI models in the designer (preview) consume GitHub AI Credits and are billed to the connected GitHub account ([Connect a GitHub account to use additional AI models](https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages#connect-a-github-account-to-use-additional-ai-models-preview)). Learn labels connector use in generative pages as preview.

## Scope

Makers of model-driven apps. Clouds: Worldwide, GCC and GCC High. The roadmap gives a preview target of September CY2026 and a general availability target of January CY2027; Learn currently documents connector support as preview.

## Governance guidance

### Before rollout
- Check data policies for the connectors makers are likely to use.
- Review who owns each connection reference in each environment.

### At rollout
- Pilot with a few makers and non-sensitive data sources.
- Require reviewing the agent plan and connector bindings before build approval.

### After rollout
- Audit connection references and their owners.
- Test pages under representative end-user permissions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which connectors may be used in an environment</strong><br><small>Environment</small><br><small class="controls__note">Platform data policies can disable connections whose connectors are blocked; resources using inactive connections fail at runtime. The feature-specific enforcement sequence is not described.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Data and privacy › Data policy › New Policy › Prebuilt connectors › connector › Block <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpPolicy -NewPolicy $NewPolicy</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy?view=pa-ps-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Endpoint filtering for supported prebuilt connectors (preview)</strong><br><small>Environment</small><br><small class="controls__note">Preview platform control for supported connectors and static endpoints selected at design time; rules do not apply to environment variables, custom inputs or dynamically bound runtime endpoints.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Data and privacy › Data policy › policy › Edit policy › Prebuilt Connectors › connector › Configure connector › Connector endpoints <a href="https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-PowerAppDlpPolicyConnectorConfigurations -TenantId $TenantId -PolicyName $PolicyName -NewDlpPolicyConnectorConfigurations $ConnectorConfigurations</code> <a href="https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering#powershell-support-for-endpoint-filtering" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Connection reference the page uses</strong><br><small>Maker</small><br><small class="controls__note">Updates an existing connection reference; the request body sets connectionid, the Id of the connection in API hub. Default Solution comes from the generative pages prerequisites.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Solutions › solution › New › More › Connection Reference <a href="https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [organization URI]/api/data/v9.2/connectionreferences(&lt;connectionreferenceid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/connectionreference?view=dataverse-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch specific to connectors in generative pages</strong><br><small>Environment</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The data policy row is a platform control: Microsoft's data policies page says that when a policy blocks a whole connector, its connections are set to a disabled state, and that resources attempting to use an inactive connection fail at runtime. The feature-specific enforcement sequence is not described. Connector action control, on the same data policy page, narrows which actions a permitted connector exposes.

Endpoint filtering is a preview platform control for supported connectors and static endpoints selected at design time; rules do not apply to environment variables, custom inputs or dynamically bound runtime endpoints.

A connection reference is a solution component that points to a connection; during solution import into a target environment, a connection is provided for each connection reference.

## Open questions

- Are all connectors supported at general availability?
- How are per-user connections handled when users open the page?
- What is the enforcement sequence for data-policy blocking of generative pages created in the designer and through the AI plugin?
- How are connector endpoints evaluated in the generative page designer and AI plugin?

<!-- rationale
risk: Medium. Generated pages will read external data through connections, so connection identity and permissions decide what users can see. How data policy enforcement works for these pages is not described.
cost: Low. Connector adoption needs maker and admin time for review and piloting; optional additional AI models in the designer (preview) consume GitHub AI Credits billed to the connected account. Licensing specific to this feature is not yet published; model-driven apps already need a licence with Power Apps premium use rights.
impact: Medium. Makers gain new data sources and app users see data from outside Dataverse.
-->

<!-- verifier-findings (2027-01-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The low cost rating represents indirect costs only despite the same briefing including billed GitHub AI Credits consumption. | Found: cost: "low" ... cost: Low. ... optional additional AI models in the designer (preview) consume GitHub AI Credits billed to the connected account. | Fix: Set cost to 'variable' and replace the cost rationale with 'Variable. Review and piloting take maker and admin time. Optional additional AI models in the designer (preview) consume GitHub AI Credits billed to the connected GitHub account; connector-specific licensing is not yet published, and model-driven apps already need Power Apps premium use rights.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: Connector blocking is reached through Security > Data and privacy > Data policy > New Policy > Prebuilt connectors > connector > Block. | Found: Select Security in the navigation pane. ... In the Security pane, under Settings, select Data and privacy. ... select the Data policy section. Select + New Policy. ... For connectors like SharePoint that aren't blockable, the Block action isn't available | Fix: Set controls[0].ui.path and the rendered path to 'Security > Settings > Data and privacy > Data policy > New Policy > Prebuilt connectors > connector > Block'. Settings is an omitted section heading, not a required selection. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [supported, minor] controls[0].api / command: New-DlpPolicy -NewPolicy $NewPolicy can create a policy whose supplied object classifies connectors into a blocked group. | Found: Creates a new DLP policy in the tenant by using the NewPolicy DLPPolicyDefinition object. ... New-DlpPolicy -NewPolicy $NewPolicy ... Creates a new policy with the $NewPolicy object. | Fix: Keep the call and add https://learn.microsoft.com/power-platform/admin/data-loss-prevention-sdk to sources. It documents the SDK creating policies for a single environment that classify connectors into Business, Non-business and Blocked groups. | Source: https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/new-dlppolicy?view=pa-ps-latest
- [supported, minor] controls[1].ui / admin-path: Endpoint filtering is reached through Security > Data and privacy > Data policy > policy > Edit policy > Prebuilt Connectors > connector > Configure connector > Connector endpoints. | Found: The Endpoint configurable column on the Prebuilt Connectors page in Data Policies indicates whether the endpoint filtering capability is supported for the connector. ... selecting Configure connector > Connector endpoints. | Fix: Set controls[1].ui.path and the rendered path to 'Security > Settings > Data and privacy > Data policy > policy > Edit policy > Prebuilt Connectors > connector > Configure connector > Connector endpoints'. The already-cited Manage data policies page supplies navigation and Edit Policy; Settings is an omitted heading. | Source: https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering
-->
