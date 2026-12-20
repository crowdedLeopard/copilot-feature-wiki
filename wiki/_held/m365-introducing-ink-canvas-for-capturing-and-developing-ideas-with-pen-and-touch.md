---
title: "Microsoft 365: Ink Canvas, a pen and touch canvas with Copilot, stored in SharePoint Embedded"
slug: "m365-introducing-ink-canvas-for-capturing-and-developing-ideas-with-pen-and-touch"
roadmapId: 571190
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Ink Canvas lets users capture ideas with pen, touch and Copilot on desktop and web, targeted for April CY2027. Canvases live in SharePoint Embedded containers; admins should plan the InkCanvasAdmin module for data requests and leavers."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "April CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. Microsoft Learn has not published which user licence covers Ink Canvas at the time of writing (December 2026), and the roadmap item does not say which licence, or which Copilot licence or meter, covers it."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["ink-canvas","sharepoint-embedded","data-subject-requests","powershell","copilot","retention"]
sources:
  - title: "Microsoft 365 Roadmap: Introducing Ink Canvas for capturing and developing ideas with pen and touch"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571190"
    kind: "roadmap"
  - title: "Office 365 Data Subject Requests for the GDPR and CCPA"
    url: "https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365"
    kind: "learn"
  - title: "Microsoft Ink Canvas PowerShell"
    url: "https://learn.microsoft.com/powershell/inkcanvas/"
    kind: "learn"
  - title: "Overview"
    url: "https://learn.microsoft.com/powershell/inkcanvas/overview"
    kind: "learn"
  - title: "InkCanvasAdmin Module"
    url: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/"
    kind: "learn"
  - title: "Set-InkCanvasOwner"
    url: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/set-inkcanvasowner"
    kind: "learn"
  - title: "Plan security, compliance, and governance"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/plan/security-compliance-governance"
    kind: "learn"
  - title: "Choose a billing model"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/plan/choose-billing-model"
    kind: "learn"
  - title: "What is SharePoint Embedded?"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/overview"
    kind: "learn"
  - title: "Inventory of Ink Canvas canvases and the containers that hold them (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center"
    kind: "learn"
  - title: "Inventory of Ink Canvas canvases and the containers that hold them (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/get-inkcanvas"
    kind: "learn"
  - title: "Deletion of a user's canvases for an erasure request (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/remove-inkcanvas"
    kind: "learn"
  - title: "Export of a user's canvases as HTML for an access request (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/export-inkcanvas"
    kind: "learn"
  - title: "Reassignment of a leaver's canvases to another user (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/invoke-transferallinkcanvases"
    kind: "learn"
videos: []
related: ["ediscovery","auditing"]
controls:
  - governs: "Whether Ink Canvas is available in the tenant or to chosen users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no availability setting for Ink Canvas at the time of writing (December 2026)."
  - governs: "Inventory of Ink Canvas canvases and the containers that hold them"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "SharePoint Embedded > Active containers"
      docs: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center"
    api:
      kind: "powershell"
      call: "Get-InkCanvas -All"
      docs: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/get-inkcanvas"
    note: "The admin center page lists the tenant's active SharePoint Embedded containers (filter by Application name; SharePoint Embedded Administrator role). The cmdlet lists canvases; Global Administrator or SharePoint Administrator."
  - governs: "Deletion of a user's canvases for an erasure request"
    scope: "user"
    ui:
      surface: "Ink Canvas (user)"
      path: "App gallery > canvas > Delete canvas"
      docs: "https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365"
    api:
      kind: "powershell"
      call: "Remove-InkCanvas -UserId <user object GUID> -All"
      docs: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/remove-inkcanvas"
    note: "Remove-InkCanvas deletion cannot be undone; -DryRun previews it. -CanvasId deletes one canvas. The UI deletes a canvas; Microsoft does not state here that UI deletion is permanently irreversible."
  - governs: "Export of a user's canvases as HTML for an access request"
    scope: "user"
    ui:
      surface: "Ink Canvas (user)"
      path: "App gallery > Export canvas"
      docs: "https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365"
    api:
      kind: "powershell"
      call: "Export-InkCanvas -UserId <user object GUID> -OutputPath <directory>"
      docs: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/export-inkcanvas"
    note: "-All with -OutputPath exports every user's canvases; -CheckpointPath lets a bulk export resume. The UI is user-side and exports a canvas; the PowerShell call exports the specified user's canvases."
  - governs: "Reassignment of a leaver's canvases to another user"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Invoke-TransferAllInkCanvases -FromUserId <source user object GUID> -ToUserId <target user object GUID>"
      docs: "https://learn.microsoft.com/powershell/module/inkcanvasadmin/invoke-transferallinkcanvases"
    note: "Copies each canvas to the target's container, then deletes it from the source. The target must have opened Ink Canvas once. Set-InkCanvasOwner moves a single canvas."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:15:54"
changes:
  - date: "2026-12-05"
    note: "New briefing: Ink Canvas stores canvases in SharePoint Embedded; covers the InkCanvasAdmin cmdlets for inventory, export, erasure and transfer."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: cost is now variable, citing SharePoint Embedded's published meters and storage-entitlement rule; fixed the Get-InkCanvas -OutputPath example; named the five cmdlets that take -ContainerTypeId."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: cites Microsoft's data subject request guide for Ink Canvas's in-app export and deletion tools, adds the user-side Export canvas path to the export row, narrows the licensing gap and drops the app-registration checklist step."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: the erasure row now gives Ink Canvas's in-app Delete canvas button as the user-side control, from Microsoft's data subject request guide, and limits 'cannot be undone' to Remove-InkCanvas."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-20"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 77
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "16f7d39baf552fc42afe2499b7b16619"
---

## What's changing

Microsoft plans Ink Canvas, a space in Microsoft 365 for capturing and developing ideas with pen, touch and Copilot. Microsoft's data subject request guide describes Ink Canvas's gallery and in-app export and deletion tools ([Office 365 Data Subject Requests for the GDPR and CCPA](https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365)); its Copilot behaviour is not yet described.

On the admin side, a PowerShell module, InkCanvasAdmin, lists Ink Canvas canvases "stored in SharePoint Embedded (SPE) containers" and returns each canvas's ID, owner, container ID, size and timestamps. Its cmdlets export, delete and transfer canvases, and Microsoft describes them as covering "GDPR/CCPA Data Subject Request (DSR) compliance operations". The transfer cmdlets copy a canvas into the target user's SharePoint Embedded container and then delete it from the source user's container.

The roadmap item is **In development**, with general availability targeted for **April CY2027** on Desktop and Web, in the Worldwide (Standard Multi-Tenant) cloud. The admin cmdlet reference is already published on Microsoft Learn while the feature itself is still in development.

## Why it matters

Ink Canvas adds a new place where users' handwritten notes and ideas are stored: SharePoint Embedded containers. Microsoft's SharePoint Embedded pages say retention and eDiscovery scoped to all SharePoint sites include those containers, so a tenant whose policies are scoped that way already covers canvases, while a policy scoped to selected sites reaches a container only when its container URL is added. Data subject requests and leaver processes will need a new step, because canvases are exported, deleted and reassigned with their own cmdlets.

Microsoft has not stated what happens on arrival: whether Ink Canvas appears for users automatically or waits for an admin. No source says existing behaviour changes. The useful work now is preparing the admin tooling, so that the first access request or leaver after launch does not find the organisation without a way to handle canvases.

## Risk assessment

**Data exposure**
- Canvases are stored in SharePoint Embedded containers. Microsoft's SharePoint Embedded planning page says retention policies "configured for all SharePoint sites apply to all SharePoint sites and all containers in SharePoint Embedded", and that eDiscovery for all SharePoint sites includes SharePoint Embedded containers. Policies scoped to selected sites will miss canvases unless their container URLs are added.
- What Copilot reads from a canvas, and where that processing happens, is not described.

**Security & identity**
- The InkCanvasAdmin module needs an app registration with the Microsoft Graph application permissions Sites.FullControl.All and FileStorageContainer.Selected, and supports client-credentials sign-in with a client secret. Treat that app and its secret as a privileged credential: limit its owners and where the secret is kept.
- The module can only be run by users with the Global Administrator or SharePoint Administrator role. The SharePoint admin center container pages use the SharePoint Embedded Administrator role, or Global Administrator.

**Autonomy & actions**
- What Copilot can do on a canvas without the user approving it is not described.
- Remove-InkCanvas deletes permanently and "cannot be undone"; the transfer cmdlets delete each canvas from the source container after copying it. Each offers -DryRun to preview the change.

**Change & support**
- Users with pen and touch devices will ask how Ink Canvas relates to the inking tools they already use, so brief the help desk before the April CY2027 target.
- The module bundles a command-line tool that runs on Node.js 20 or later, so the admin workstation needs Node.js installed.

## Cost and licensing

**Licence:** not yet published. Microsoft Learn has not published which user licence covers Ink Canvas at the time of writing (December 2026), and the roadmap item names only "Microsoft 365". Because the roadmap description includes Copilot, check whether any part of Ink Canvas needs a Microsoft 365 Copilot licence or draws on a meter when Microsoft publishes it.

**Meter and storage:** SharePoint Embedded publishes storage, archived storage, API transaction and egress meters ([Choose a billing model](https://learn.microsoft.com/sharepoint/dev/embedded/plan/choose-billing-model)). Which tenant pays for Ink Canvas's container type is not yet published. SharePoint Embedded storage does not count against Microsoft 365 storage entitlements ([What is SharePoint Embedded?](https://learn.microsoft.com/sharepoint/dev/embedded/overview)).

**Indirect costs:** admin time to register the app the InkCanvasAdmin module needs, install the module and Node.js, and add canvas steps to data subject request and leaver procedures.

## Scope

- **Users:** not stated. The roadmap item gives no licence or user group.
- **Platforms:** Desktop and Web, according to the roadmap item.
- **Cloud:** Worldwide (Standard Multi-Tenant), according to the roadmap item.
- **Release:** General Availability, targeted for April CY2027; status In development.
- **Admin roles:** Global Administrator or SharePoint Administrator to run the InkCanvasAdmin cmdlets; SharePoint Embedded Administrator or Global Administrator for the SharePoint admin center container pages.
- **Prerequisites for the admin tools:** Node.js 20 or later, and an app registration with Sites.FullControl.All and FileStorageContainer.Selected application permissions. A user must have opened Ink Canvas at least once before canvases can be transferred to them.

## Governance guidance

### Before rollout
- Install the module (Install-Module -Name InkCanvasAdmin) and Node.js 20 or later on the workstation of the Global Administrator or SharePoint Administrator who will run it.
- Add Export-InkCanvas to the data subject access procedure and Remove-InkCanvas, run first with -DryRun, to the erasure procedure.
- Add Invoke-TransferAllInkCanvases to the leaver checklist, noting that the receiving user must have opened Ink Canvas once.

### At rollout
- Watch Message center for the post on this roadmap item, which should state whether Ink Canvas is on by default and whether an admin setting exists.
- Open SharePoint admin center > SharePoint Embedded > Active containers and use the Application name filter to find the containers Ink Canvas creates.
- Run Get-InkCanvas -All -OutputPath <JSON file path> to take a first inventory of canvases, owners and sizes.

### After rollout
- Re-run Get-InkCanvas -All on a schedule to track canvas count and storage growth.
- Run Invoke-TransferAllInkCanvases with -DryRun, then without it, for each leaver whose canvases the business needs to keep.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Ink Canvas is available in the tenant or to chosen users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no availability setting for Ink Canvas at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Inventory of Ink Canvas canvases and the containers that hold them</strong><br><small>Tenant</small><br><small class="controls__note">The admin center page lists the tenant's active SharePoint Embedded containers (filter by Application name; SharePoint Embedded Administrator role). The cmdlet lists canvases; Global Administrator or SharePoint Administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>SharePoint Embedded › Active containers <a href="https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-InkCanvas -All</code> <a href="https://learn.microsoft.com/powershell/module/inkcanvasadmin/get-inkcanvas" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Deletion of a user's canvases for an erasure request</strong><br><small>User</small><br><small class="controls__note">Remove-InkCanvas deletion cannot be undone; -DryRun previews it. -CanvasId deletes one canvas. The UI deletes a canvas; Microsoft does not state here that UI deletion is permanently irreversible.</small></td><td data-label="Admin UI"><strong>Ink Canvas (user)</strong><br>App gallery › canvas › Delete canvas <a href="https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-InkCanvas -UserId &lt;user object GUID&gt; -All</code> <a href="https://learn.microsoft.com/powershell/module/inkcanvasadmin/remove-inkcanvas" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Export of a user's canvases as HTML for an access request</strong><br><small>User</small><br><small class="controls__note">-All with -OutputPath exports every user's canvases; -CheckpointPath lets a bulk export resume. The UI is user-side and exports a canvas; the PowerShell call exports the specified user's canvases.</small></td><td data-label="Admin UI"><strong>Ink Canvas (user)</strong><br>App gallery › Export canvas <a href="https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Export-InkCanvas -UserId &lt;user object GUID&gt; -OutputPath &lt;directory&gt;</code> <a href="https://learn.microsoft.com/powershell/module/inkcanvasadmin/export-inkcanvas" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Reassignment of a leaver's canvases to another user</strong><br><small>User</small><br><small class="controls__note">Copies each canvas to the target's container, then deletes it from the source. The target must have opened Ink Canvas once. Set-InkCanvasOwner moves a single canvas.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Invoke-TransferAllInkCanvases -FromUserId &lt;source user object GUID&gt; -ToUserId &lt;target user object GUID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/inkcanvasadmin/invoke-transferallinkcanvases" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns Ink Canvas on or off, for the whole tenant or for chosen users, at the time of writing (December 2026). The documented controls act on canvases once they exist.

- The InkCanvasAdmin cmdlets need the Global Administrator or SharePoint Administrator role and an app registration with Sites.FullControl.All and FileStorageContainer.Selected application permissions. Get-InkCanvas, Export-InkCanvas, Remove-InkCanvas, Set-InkCanvasOwner and Invoke-TransferAllInkCanvases take -ContainerTypeId, which the reference describes as "The SharePoint Embedded container type ID for Ink Canvas".
- The SharePoint admin center pages work on whole containers, not single canvases, and need the SharePoint Embedded Administrator or Global Administrator role.
- Purview applies to canvases through SharePoint Embedded: retention policies and eDiscovery searches scoped to all SharePoint sites include SharePoint Embedded containers, and SharePoint Embedded operations are recorded in the unified audit log with ContainerTypeId, which lets an auditor separate Ink Canvas activity. See [/concepts/auditing/](/concepts/auditing/) and [/concepts/ediscovery/](/concepts/ediscovery/).
- Whether Remove-InkCanvas respects a retention policy or hold on the container is not stated.

## Open questions

- Will Ink Canvas be on by default for users when it reaches general availability, and will Microsoft add a tenant or per-user switch in the Microsoft 365 admin center or Cloud Policy? Watch Message center for this roadmap item.
- Which licence covers Ink Canvas, and does its Copilot part need a Microsoft 365 Copilot licence or consume Copilot Credits?
- Is the Ink Canvas container type billed to the tenant?
- What happens to a user's canvases when the account is deleted without a transfer?
- Does Remove-InkCanvas honour a Purview retention policy or eDiscovery hold on the user's container?

<!-- rationale
risk: Medium. Canvases are new user content in SharePoint Embedded containers, and Microsoft Learn documents no switch to turn Ink Canvas off; the documented admin tools list, export, transfer and delete canvases after they exist.
cost: Variable. SharePoint Embedded publishes storage, archived storage, API transaction and egress meters. Which tenant pays for Ink Canvas and which user licence covers it are not yet published.
impact: Medium. The roadmap targets desktop and web, and the people who notice are those who take notes with a pen or touch screen; Microsoft has not stated whether it appears for them by default.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Ink Canvas's Copilot behaviour is not yet described. | Found: Use Text Generation to turn canvas content into text and use Copilot to help understand and shape selected canvas content. | Fix: Replace 'its Copilot behaviour is not yet described' with 'Microsoft's Surface training describes Text Generation for turning canvas content into text and Copilot for understanding and shaping selected canvas content'. Cite https://learn.microsoft.com/training/modules/surface-ink-canvas/2-what-is-ink-canvas. | Source: https://learn.microsoft.com/training/modules/surface-ink-canvas/2-what-is-ink-canvas
- [contradicted, blocker] front matter: licensing.model and notes; Cost and licensing; Open questions; rationale: cost / licensing: Ink Canvas licensing is unknown and Microsoft has not published which user licence covers it. | Found: Inking and non-AI features are available without a Microsoft 365 subscription. Copilot-powered features require an eligible Microsoft 365 subscription, and AI usage limits apply. | Fix: Set licensing.model to 'mixed'. Replace the licensing notes and Licence paragraph with: 'Inking and non-AI features are available without a Microsoft 365 subscription. Copilot-powered features require an eligible Microsoft 365 subscription, and AI usage limits apply. Confirm the intended account and subscription provide AI access; installing the app alone does not establish eligibility.' Cite https://learn.microsoft.com/training/modules/surface-ink-canvas/2-what-is-ink-canvas. In Open questions replace 'Which licence covers Ink Canvas, and does its Copilot part need a Microsoft 365 Copilot licence or consume Copilot Credits?' with 'Which Microsoft 365 subscriptions are eligible for Ink Canvas Copilot-powered features, and what AI usage limits apply?' In the cost rationale replace 'which user licence covers it' with 'the specific eligible subscriptions and AI usage limits'. | Source: https://learn.microsoft.com/training/modules/surface-ink-canvas/2-what-is-ink-canvas
- [contradicted, blocker] Risk assessment: Data exposure / absence: What Copilot reads from a canvas is not described. | Found: Use Text Generation to turn canvas content into text and use Copilot to help understand and shape selected canvas content. | Fix: Replace 'What Copilot reads from a canvas, and where that processing happens, is not described' with 'Microsoft's Surface training describes Copilot working with selected canvas content; the processing location is not documented for Ink Canvas.' Cite https://learn.microsoft.com/training/modules/surface-ink-canvas/2-what-is-ink-canvas. | Source: https://learn.microsoft.com/training/modules/surface-ink-canvas/2-what-is-ink-canvas
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: status; What's changing; Scope / record: The roadmap status is In development. | Found: "status": "In development" | Fix: Keep the roadmap status and add: 'The roadmap still lists In development, while Microsoft's Surface training already describes Ink Canvas as preinstalled on Surface Pro 12-inch (2nd Edition) and downloadable on other supported Windows devices.' Cite https://learn.microsoft.com/training/modules/surface-ink-canvas/3-accessing-ink-canvas.
- [supported, minor] controls[4].note; What's changing; Governance controls / behaviour: Set-InkCanvasOwner moves a single canvas to another user. | Found: Transfers ownership of a single Ink Canvas canvas from a source user to a target user. The canvas is copied to the target user's SharePoint Embedded container and then deleted from the source user's container. | Fix: After the transfer description, add: 'The data subject request guide describes adding an owner with Set-InkCanvasOwner, whereas the cmdlet reference describes copying the canvas and deleting the source.' Both pages are already cited: https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-office365 and https://learn.microsoft.com/powershell/module/inkcanvasadmin/set-inkcanvasowner. | Source: https://learn.microsoft.com/powershell/module/inkcanvasadmin/set-inkcanvasowner
-->
