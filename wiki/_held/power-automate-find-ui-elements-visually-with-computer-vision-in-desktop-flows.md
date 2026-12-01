---
title: "Power Automate for desktop: find UI elements by how they look with computer vision"
slug: "power-automate-find-ui-elements-visually-with-computer-vision-in-desktop-flows"
roadmapId: 581789
topic: "power-platform"
products: ["Power Automate"]
summary: "Microsoft plans computer vision in desktop flows so makers can automate remote, virtual desktop, Citrix and custom-drawn screens. Preview is targeted for January CY2027; admins should review data policies for desktop flow modules."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. Learn ties attended desktop flow runs to the Power Automate Premium licence and unattended runs to the Process plan, but no page says which licence or meter covers computer vision."
audiences: ["power-platform-admin","maker","security"]
tags: ["power-automate","desktop-flows","ui-automation","selectors","vdi","data-policies"]
sources:
  - title: "Microsoft 365 Roadmap 581789"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581789"
    kind: "roadmap"
  - title: "Automate using UI elements"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/ui-elements"
    kind: "learn"
  - title: "Automate on virtual desktops"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/virtual-desktops"
    kind: "learn"
  - title: "Fallback mechanism for UI elements"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/ui-elements-fallback-mechanism"
    kind: "learn"
  - title: "UI automation fails and element picker or recorder can't see UI elements"
    url: "https://learn.microsoft.com/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/element-picker-cant-see-elements"
    kind: "learn"
  - title: "Data loss prevention (DLP) policy creation"
    url: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    kind: "learn"
  - title: "Types of Power Automate licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types"
    kind: "learn"
  - title: "Premium RPA features"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/premium-features"
    kind: "learn"
  - title: "Tenant settings"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-settings"
    kind: "learn"
  - title: "Which desktop flow modules, including UI automation, flows in an environment may use (data policy) (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/connector-action-control"
    kind: "learn"
  - title: "Which desktop flow modules, including UI automation, flows in an environment may use (data policy) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    kind: "learn"
videos: []
related: ["power-automate-self-healing","power-automate-ai-assisted-ui-automation-repair","data-policies"]
controls:
  - governs: "Tenant-wide switch for computer vision in desktop flows"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this capability at the time of writing (December 2026)."
  - governs: "Which desktop flow modules, including UI automation, flows in an environment may use (data policy)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Data and privacy > Data policy > policy > Edit policy"
      docs: "https://learn.microsoft.com/power-platform/admin/connector-action-control"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -PolicyName <policy GUID> -Connectors <desktop flow module objects> -Classification Blocked"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    note: "The UI automation module id is providers/Microsoft.ProcessSimple/operationGroups/DesktopFlow.UIAutomation. Which module computer vision belongs to is not stated."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "New briefing on the planned computer vision capability for finding UI elements in desktop flows, with today's data policy controls for desktop flow modules."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "bde822299b51bd07a535dfcffa7cecf0"
---

## What's changing

Microsoft plans to add computer vision to UI automation in Power Automate for desktop. The roadmap item states that desktop flows will find buttons, fields and other elements by how they look on screen, not only by an application's internal structure, so makers can automate screens that were hard or impossible to reach before: remote desktop, virtual desktop and Citrix sessions, and custom-drawn interfaces. It says the capability works within the existing desktop flow designer.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether computer vision is on for every maker when it arrives, or how a maker chooses it for an element or action.

Today, desktop flows locate elements through selectors built on accessibility frameworks (UIA, UIA3 Raw and MSAA). Automating Citrix or Remote Desktop Protocol (RDP) sessions currently needs the Power Automate agent for virtual desktops running on the virtual machine, both while designing and while the flow runs. Makers can already set an image as a fallback for a UI element, which the flow uses when the selectors fail to find it.

The roadmap lists the item as In development, with preview targeted for January CY2027 and general availability targeted for March CY2027, in the Worldwide (Standard Multi-Tenant) cloud on the Desktop platform.

## Why it matters

This widens what a desktop flow can touch. Applications reached through Citrix, remote desktop or a custom-drawn interface have often been out of reach for selector-based automation, which in practice kept some line-of-business and legacy systems out of makers' flows. Once flows can act on those screens by their appearance, expect requests to automate systems that IT has not reviewed for automation, and expect flows that click and type into them on a user's or a bot's behalf.

Microsoft has not stated what happens on arrival or whether the screen images a flow examines are analysed on the machine or sent to a cloud service. No source says existing desktop flows change behaviour. The data policy controls that exist today classify desktop flow modules, so check how the UI automation module is classified in each environment before makers start using the preview.

## Risk assessment

**Data exposure**
- Computer vision works from what is on the screen, which in a Citrix or remote desktop session can include data from systems outside the Power Platform. Microsoft has not said where those screen images are processed or retained; confirm this before the preview is used on screens that show regulated data.
- Data policies can classify the UI automation module of desktop flows as Business, Non-business or Blocked (see the controls table). Whether computer vision actions sit in that module is not stated.

**Security & identity**
- The roadmap item describes a new way to locate elements and names no new identity, permission or run mode. Microsoft has not described how computer vision fits attended and unattended runs; confirm this before using it in unattended flows.

**Autonomy & actions**
- A flow that finds elements by appearance can click and type into applications that previously could not be automated. A visually similar but wrong element is a plausible failure mode; Microsoft has not described how matches are confirmed, so test flows against production-like screens before scheduling unattended runs.

**Change & support**
- Flows built against virtual desktops today depend on the Power Automate agent for virtual desktops and on matching versions. Microsoft has not said whether computer vision changes that requirement, so support teams should not yet plan to retire the agent.
- Learn already warns that coordinate-based workarounds need the screen resolution, DPI settings and scaling to stay static at runtime. Microsoft has not said whether computer vision has the same sensitivity, so confirm it in testing.

## Cost and licensing

Licensing for computer vision in desktop flows is not yet published. The Types of Power Automate licenses page says the attended RPA entitlement is needed to add premium and custom actions to desktop flows and to run them in attended mode, and that the unattended RPA entitlement (Process licence) is needed to run them unattended. The Premium RPA features page does not list computer vision at the time of writing (December 2026).

Microsoft has not published whether computer vision consumes AI Builder credits, Copilot Credits or any other meter. Indirect costs are maker time to rebuild or retest flows against Citrix and remote desktop screens, and admin time to review data policy classification of desktop flow modules.

## Scope

- **Who:** makers who build desktop flows in Power Automate for desktop, per the roadmap item.
- **Surfaces named by the roadmap:** remote desktop, virtual desktop and Citrix sessions, and custom-drawn interfaces.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists them. No US Government cloud is listed on the roadmap item.
- **Platform:** Desktop.
- **Release:** Preview targeted for January CY2027; general availability targeted for March CY2027.
- **Prerequisites:** not yet published, including any minimum version of Power Automate for desktop.

## Governance guidance

### Before rollout
- Check how each environment's data policy classifies the UI automation desktop flow module, and move it explicitly into Business, Non-business or Blocked; Learn says unclassified desktop flow modules are not enforced.
- List the Citrix, remote desktop and custom-drawn applications makers are likely to target, and agree with their owners whether they may be automated.
- Confirm with Microsoft where computer vision processes screen images before allowing the preview on Citrix or remote desktop screens that show regulated data.

### At rollout
- Confirm in Power Automate for desktop how makers turn computer vision on for an element or action, and update maker guidance to match.
- Test a sample flow against each target virtual desktop at the resolution and scaling it runs at in production.

### After rollout
- Review desktop flows suspended for data policy violations after any policy change, since Learn warns that new modules in a policy can suspend flows unexpectedly.
- Watch the Learn pages for desktop flows for licensing, prerequisites and any admin setting for computer vision when general availability is announced.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for computer vision in desktop flows</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this capability at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which desktop flow modules, including UI automation, flows in an environment may use (data policy)</strong><br><small>Environment</small><br><small class="controls__note">The UI automation module id is providers/Microsoft.ProcessSimple/operationGroups/DesktopFlow.UIAutomation. Which module computer vision belongs to is not stated.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Data and privacy › Data policy › policy › Edit policy <a href="https://learn.microsoft.com/power-platform/admin/connector-action-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -PolicyName &lt;policy GUID&gt; -Connectors &lt;desktop flow module objects&gt; -Classification Blocked</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The data policy row governs desktop flow modules, not computer vision itself. Learn says desktop flow action groups appear in the data policy editor only after the **Show desktop flow actions in DLP policies** tenant setting is turned on (Power Platform admin center > Settings > Tenant settings > Desktop flow actions in DLP), that the setting cannot be changed once enabled, and that modules can instead be added with PowerShell. Only modules explicitly placed in a group are enforced, even if the default group is Blocked.

Learn also documents Group Policy objects for Power Automate for desktop, which can restrict it to a set of environments or regions ([Data loss prevention (DLP) policy creation](https://learn.microsoft.com/power-automate/prevent-data-loss)). Microsoft Learn documents no setting specific to computer vision at the time of writing (December 2026).

## Open questions

- Will computer vision be on for every maker when the preview arrives, or does an admin or maker have to turn it on? Watch Message center and the desktop flows pages on Learn.
- Are screen images analysed on the machine, or sent to a Microsoft cloud service, and in which region?
- Which desktop flow module will computer vision actions belong to for data policy classification?
- Does computer vision on Citrix and remote desktop screens still need the Power Automate agent for virtual desktops?
- Is computer vision a premium RPA feature, and does it consume AI Builder credits or Copilot Credits?

<!-- rationale
risk: Medium. The roadmap item says desktop flows will reach remote desktop, virtual desktop and Citrix screens that were hard to automate, and Microsoft has not yet said where screen images are analysed or documented a switch for the capability.
cost: Low. The only cost the sources show is admin and maker time; licensing for computer vision in desktop flows is not yet published.
impact: Medium. Makers who build desktop flows notice it; end users are affected only through the automations those makers build.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Risk assessment: Change & support / behaviour: Automating Citrix or RDP sessions currently requires the Power Automate agent for virtual desktops during design and execution. | Found: To solve this issue, build your desktop flow manually, with surface automation instead. Common surface automation technics include Image Recognition, Mouse and Keyboard automation, and Wait for text on screen (OCR). | Fix: Replace the agent-requirement sentence with 'For selector-based UI automation in Citrix or RDP sessions, Microsoft documents the Power Automate agent for virtual desktops running on the virtual machine during both design and execution.' In Change & support, replace 'Flows built against virtual desktops today depend on' with 'Selector-based flows built with the virtual-desktop agent depend on'. Keep the existing virtual-desktops citation; it documents that specific method rather than all automation. | Source: https://learn.microsoft.com/troubleshoot/power-platform/power-automate/desktop-flows/cannot-record-in-vdi-environments
- [contradicted, blocker] Cost and licensing / licensing: The attended RPA entitlement is required to run desktop flows in attended mode. | Found: The Power Automate Free license includes creating and running cloud flows (without sharing), as well as authoring and running desktop flows locally (attended). | Fix: Replace the sentence beginning 'The Types of Power Automate licenses page says' with 'The Types of Power Automate licenses page says the attended RPA entitlement is needed to add premium and custom actions to desktop flows and to trigger attended runs through an attended bot. The Free licence includes authoring and running desktop flows locally in attended mode.' Keep the following unattended-entitlement statement as a separate sentence. | Source: https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: Licensing is unknown because no feature-specific computer vision entitlement has been published. | Found: With a Power Automate Premium user license, users gain the full set of capabilities for cloud and desktop automation including premium connectors, process and task mining, AI Builder, use of managed environments, and Microsoft Dataverse storage. | Fix: Set licensing.model to 'included'. Replace the licensing notes and the first Cost and licensing sentence with 'Power Automate Premium provides cloud and desktop automation capabilities. Microsoft has not published a computer-vision-specific entitlement or meter.' In the cost rationale, replace 'licensing for computer vision in desktop flows is not yet published' with 'computer-vision-specific licensing and metering details are not yet published'. The cited licensing page supplies the product-level entitlement, while searches found no feature-specific requirement. | Source: https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The data policy control is reached through Security > Data and privacy > Data policy > policy > Edit policy. | Found: On the Data protection and privacy page, select Data policy. Select an existing policy on the command bar and then select Edit policy | Fix: Keep the path, which correctly ends at the policy editor, and add this clause to controls[1].note: 'In the policy editor, explicitly move each desktop flow module into Business, Non-business or Blocked to enforce its classification.' This completes the early-stopping path using https://learn.microsoft.com/power-automate/prevent-data-loss, which is already cited. | Source: https://learn.microsoft.com/power-platform/admin/connector-action-control
- [supported, minor] Governance controls: tenant setting path / admin-path: The desktop flow visibility setting is under Power Platform admin center > Settings > Tenant settings > Desktop flow actions in DLP. | Found: On the left side panel, select Settings. On the Tenant settings page, select Desktop flow actions in DLP. | Fix: The cited DLP page supports this route, but the already-cited https://learn.microsoft.com/power-platform/admin/tenant-settings instead documents Manage > Tenant settings. Replace the prose path with 'Power Platform admin center > Manage > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies', and add 'The DLP creation page still describes the older Settings route.' | Source: https://learn.microsoft.com/power-automate/prevent-data-loss
-->
