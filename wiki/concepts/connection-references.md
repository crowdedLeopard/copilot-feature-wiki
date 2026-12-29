---
kind: "concept"
title: "Connection references: which credentials does a solution's app, flow or agent use in each environment?"
slug: "connection-references"
summary: "A connection reference is a Dataverse solution component that points a solution-aware app or flow at a connection. Administrators use it to decide whose credentials a deployed flow, app or agent runs with in each environment."
created: "2026-12-29"
updated: "2026-12-29"
version: 2
tags: ["connection-references","solutions","connectors","power-automate","power-apps","copilot-studio","desktop-flows","power-platform-cli","service-principal","dataverse"]
covers: []
sources:
  - title: "Use a connection reference in a solution with Microsoft Dataverse"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference"
    kind: "learn"
  - title: "Pre-populate connection references and environment variables for automated deployments"
    url: "https://learn.microsoft.com/power-platform/alm/conn-ref-env-variables-build-tools"
    kind: "learn"
  - title: "pac solution"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/solution"
    kind: "learn"
  - title: "Connection Reference (connectionreference) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/connectionreference"
    kind: "learn"
  - title: "Update and delete table rows using the Web API (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/update-delete-table-rows"
    kind: "learn"
  - title: "Share desktop flows that contain connector actions"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions"
    kind: "learn"
  - title: "Cloud connectors as Power Automate for desktop actions"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/actions-reference/cloudconnectors"
    kind: "learn"
  - title: "Overview of pipelines in Power Platform"
    url: "https://learn.microsoft.com/power-platform/alm/pipelines"
    kind: "learn"
  - title: "Deploy pipelines as a service principal or pipeline owner"
    url: "https://learn.microsoft.com/power-platform/alm/delegated-deployments-setup"
    kind: "learn"
  - title: "Extend pipelines in Power Platform"
    url: "https://learn.microsoft.com/power-platform/alm/extend-pipelines"
    kind: "learn"
  - title: "Establish an application lifecycle management strategy"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/guidance/alm"
    kind: "learn"
  - title: "Manage desktop flows"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/manage"
    kind: "learn"
  - title: "Understand the benefits of solution-aware flows"
    url: "https://learn.microsoft.com/power-automate/guidance/coding-guidelines/understand-benefits-solution-aware-flows"
    kind: "learn"
  - title: "Overview of solution-aware flows"
    url: "https://learn.microsoft.com/power-automate/overview-solution-flows"
    kind: "learn"
  - title: "Power Apps and Power Automate licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq"
    kind: "learn"
related: ["power-automate-bring-your-own-connection-in-attended-unattended-cloud-triggered-runs","power-apps-use-power-platform-connectors-in-generative-pages","connectors","data-policies","managed-environments"]
controls:
  - governs: "Which connection a connection reference points at in an environment"
    scope: "environment"
    ui:
      surface: "Power Apps (maker)"
      path: "Solutions > solution > New > More > Connection Reference > New Connection Reference > Connection"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference"
    api:
      kind: "rest"
      call: "PATCH [Organization URI]/api/data/v9.2/connectionreferences(<connectionreferenceid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/connectionreference"
    note: "The request body sets connectionid. Also reachable from Power Automate."
  - governs: "Connections supplied to connection references during unattended solution import"
    scope: "environment"
    ui:
      surface: "Power Platform Build Tools"
      path: "Import Solution task > Use deployment settings file"
      docs: "https://learn.microsoft.com/power-platform/alm/conn-ref-env-variables-build-tools"
    api:
      kind: "pac-cli"
      call: "pac solution import --path <solution zip> --settings-file <settings file>"
      docs: "https://learn.microsoft.com/power-platform/developer/cli/reference/solution"
    note: "Generate the file with pac solution create-settings, then add each ConnectionId."
  - governs: "Who may use a connection so that a flow using it can be turned on"
    scope: "user"
    ui:
      surface: "Power Apps (maker)"
      path: "environment > Connections > connection > Share > Can use"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference"
    api:
      kind: "other"
      call: "Edit Connection Role Assignment action on the Power Apps for Makers connector"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference"
    note: "OAuth connections can be shared only with a user representing a service principal."
  - governs: "Whether a desktop flow's connection references are embedded for co-owners and cloud-initiated runs"
    scope: "app"
    ui:
      surface: "Power Automate (maker)"
      path: "My flows > Desktop flows > desktop flow > Details > Connection references > Manage > Embedded in desktop flow"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/actions-reference/cloudconnectors"
    api: null
    note: "Only the owner of the underlying connection can embed or remove it."
  - governs: "Owner of a connection reference"
    scope: "other"
    ui: null
    api:
      kind: "rest"
      call: "PATCH [Organization URI]/api/data/v9.2/connectionreferences(<connectionreferenceid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/connectionreference"
    note: "Assign message: the request body sets ownerid. Not transferable from the Solutions area in Power Apps."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-29"
    note: "New page: what connection references are, whose credentials they bind in each environment, and where makers and pipelines set them."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-29"
    note: "Corrected: direct-connection wording, the full maker paths for embedding, creating and sharing, and the explicit run owner exception for cloud-initiated desktop flows; two checklist items removed."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 63
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "f9eef2d518d26c6904f0d18b3722bc9a"
---

## What it is

A **connection reference** is a solution component that holds a pointer to a connection for one specific connector. A **connection** is the stored credential itself, for example the OAuth sign-in a maker uses for SharePoint. Solution-aware canvas apps and the actions in solution-aware flows bind to the connection reference rather than directly to a connection, so the credential can be swapped without editing the app or flow.

### How it works

- **Created implicitly or by hand.** A connection reference is created automatically when a maker creates a new connection in the flow designer or Power Apps Studio, or explicitly in a solution with **New > More > Connection Reference**. When an action is added to a solution flow, Power Automate tries to reuse an existing connection reference from the current or another solution before creating a new one.
- **Flows and canvas apps differ.** Flows use connection references for all connectors; canvas apps use them only for implicitly shared (non-OAuth) connections such as SQL Server Authentication.
- **Swapped at import.** When a solution is imported into a target environment, a connection is supplied for every connection reference, so that referencing flows can be turned on after import. For unattended deployments, a deployment settings file pre-populates the connection IDs.
- **Stored in Dataverse.** Each reference is a user-owned row in the `connectionreference` table; its `connectionid` column holds the ID of the connection.

Copilot Studio agents moved in solutions depend on the same component: the connections that connection references bind to are not solution-aware and need setting in each downstream environment. Desktop flows add a variant, the **embedded** connection reference, described under Risks and limits.

What a connector is, and how data policies restrict connectors, is explained at [/concepts/connectors/](/concepts/connectors/) and [/concepts/data-policies/](/concepts/data-policies/).

## Why it matters

The connection reference decides whose identity and permissions a deployed automation uses in each environment. Whoever supplies the connection at import, or edits the reference later, determines which account a flow acts as in production. A flow can be turned on only by someone who owns or has permission to use every connection it uses; once the connection owner has turned it on, any co-owner can turn it on again.

Flows and canvas apps built outside a solution keep direct connections and are not upgraded automatically, so an environment can hold both patterns. Until converted, those items use connections directly rather than connection references.

## Cost and licensing

Not yet published: no Microsoft page sets a licence or meter for the connection reference component itself. It is a row in a Dataverse solution, so it exists only in environments with Dataverse. What the app, flow or agent pays for, including premium connectors, is licensed by the product that uses the reference: see [/concepts/connectors/](/concepts/connectors/). For desktop flows, Microsoft states that premium connector actions need an Attended RPA licence.

## Risks and limits

- **Ownership is fixed in the maker UI.** Ownership of a connection reference cannot be transferred from the Solutions area in Power Apps; the classic solution explorer can change privileges including sharing. A leaver's references can keep a production flow tied to their account.
- **OAuth connections share narrowly.** OAuth connections can be explicitly shared only with a user representing a service principal, so the person turning a flow on often has to own the connections.
- **Import validation.** During import, connection references are validated so that the connections in them are usable by the reference's owner. A connection the owner neither owns nor has been shared fails that check.
- **Pipelines cannot fill an empty reference.** Connection references without a value in the solution or target environment cannot be updated during a pipeline deployment. Deploying as a pipeline stage owner cannot deploy solutions with connection references for OAuth connections.
- **Custom connectors.** Canvas apps do not recognise connection references on custom connectors; custom connectors must be imported in a separate solution first; and after copying an environment a new connection reference must be created to the new custom connector.
- **Desktop flows.** Embedding a connection reference gives other co-owners access to the data behind it, both to modify and run the flow. The [cloud-connectors reference](https://learn.microsoft.com/power-automate/desktop-flows/actions-reference/cloudconnectors) says shared cloud-initiated desktop flows need embedded connection references. The [sharing guide](https://learn.microsoft.com/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions#cloud-initiated-runs-with-an-explicit-run-owner) documents an exception: a desktop flow connection with an explicit run owner can use non-embedded references when that run owner has access to each underlying connection. Embedded references are dropped when a solution is imported through a pipeline or by someone who does not own all the connections, and the connection owner must embed them again.
- **No reference limit.** Microsoft no longer limits how many flows can reference the same connection reference, so one credential can sit behind many flows.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which connection a connection reference points at in an environment</strong><br><small>Environment</small><br><small class="controls__note">The request body sets connectionid. Also reachable from Power Automate.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Solutions › solution › New › More › Connection Reference › New Connection Reference › Connection <a href="https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [Organization URI]/api/data/v9.2/connectionreferences(&lt;connectionreferenceid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/connectionreference" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Connections supplied to connection references during unattended solution import</strong><br><small>Environment</small><br><small class="controls__note">Generate the file with pac solution create-settings, then add each ConnectionId.</small></td><td data-label="Admin UI"><strong>Power Platform Build Tools</strong><br>Import Solution task › Use deployment settings file <a href="https://learn.microsoft.com/power-platform/alm/conn-ref-env-variables-build-tools" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform CLI</strong><br><code>pac solution import --path &lt;solution zip&gt; --settings-file &lt;settings file&gt;</code> <a href="https://learn.microsoft.com/power-platform/developer/cli/reference/solution" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who may use a connection so that a flow using it can be turned on</strong><br><small>User</small><br><small class="controls__note">OAuth connections can be shared only with a user representing a service principal.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>environment › Connections › connection › Share › Can use <a href="https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Edit Connection Role Assignment action on the Power Apps for Makers connector</code> <a href="https://learn.microsoft.com/power-apps/maker/data-platform/create-connection-reference" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a desktop flow's connection references are embedded for co-owners and cloud-initiated runs</strong><br><small>App</small><br><small class="controls__note">Only the owner of the underlying connection can embed or remove it.</small></td><td data-label="Admin UI"><strong>Power Automate (maker)</strong><br>My flows › Desktop flows › desktop flow › Details › Connection references › Manage › Embedded in desktop flow <a href="https://learn.microsoft.com/power-automate/desktop-flows/actions-reference/cloudconnectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Owner of a connection reference</strong><br><small class="controls__note">Assign message: the request body sets ownerid. Not transferable from the Solutions area in Power Apps.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [Organization URI]/api/data/v9.2/connectionreferences(&lt;connectionreferenceid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/connectionreference" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents these settings in the maker portals, Build Tools and the Dataverse Web API; no Power Platform admin center setting for connection references is documented. Only the owner of a connection can embed or remove it in a desktop flow; co-owners manage only references they added. Pipelines can run as a service principal through delegated deployment, and a pre-approval step can update connection references before approval ([extend pipelines](https://learn.microsoft.com/power-platform/alm/extend-pipelines)). Which apps and flows use a connection appears on the connection's details page, under **Apps using this connection** and **Flows using this connection**.

## What to check

- Review which account owns the connections behind connection references in production solutions, and whether any belongs to a departed user.
- Check that deployment settings files, or the pipeline's pre-approval step, supply a connection for every connection reference before import.
- List shared desktop flows run from the cloud and confirm which connection references are embedded, and by whom.

## Open questions

- Does Microsoft offer an admin-centre view or report of all connection references in an environment and the accounts behind them?
- Is there a documented API for embedding a connection reference in a desktop flow?
- What does the `promptingbehavior` value Skip change during import, and when should it be set?
- Which audit events record a change to the connection a reference points at?

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] What to check: deployment settings files or the pipeline's pre-approval step / consistency: Every control that the checklist asks readers to check appears in the controls table. | Found: The checklist says "deployment settings files, or the pipeline's pre-approval step"; the table documents deployment settings files but has no row for the pre-approval step. | Fix: Replace the second checklist item with: "Check that deployment settings files supply a connection for every connection reference before import."
-->
