---
title: "Power Automate for desktop: Invoke computer use action drives UI automation with your own AI model"
slug: "power-automate-power-automate-for-desktop-invoke-computer-use-action-in-public-preview"
roadmapId: 582056
topic: "power-platform"
products: ["Power Automate"]
summary: "A new desktop flow action, planned for public preview, lets an AI model you host decide and perform clicks and keystrokes. Model use is billed by your model host. Admins should check data policy and endpoint rules before makers adopt it."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "April CY2027"
previewDate: "January CY2027"
risk: "high"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The roadmap item states the action introduces no additional Power Automate for desktop licensing charges and that customers pay for model consumption and hosting. Attended and unattended desktop flow runs need the RPA entitlements in Types of Power Automate licenses."
audiences: ["power-platform-admin","maker","security","finops"]
tags: ["power-automate","desktop-flows","computer-use","ui-automation","microsoft-foundry","data-policies","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 582056"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582056"
    kind: "roadmap"
  - title: "Data loss prevention (DLP) policy creation"
    url: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    kind: "learn"
  - title: "Data loss prevention (DLP) policies"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/data-loss-prevention"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "List tenant settings (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/list-tenantsettings"
    kind: "learn"
  - title: "Types of Power Automate licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types"
    kind: "learn"
  - title: "Power Automate sign-up FAQ"
    url: "https://learn.microsoft.com/power-automate/organization-q-and-a"
    kind: "learn"
  - title: "Whether desktop flow action groups can be classified in data policies (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-tenantsettings"
    kind: "learn"
videos: []
related: ["power-automate-invoke-llm-with-expanded-model-and-tool-support-in-desktop-flows","power-automate-find-ui-elements-visually-with-computer-vision-in-desktop-flows","power-automate-self-healing","power-automate-ai-assisted-ui-automation-repair"]
controls:
  - governs: "Whether desktop flow action groups can be classified in data policies"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Settings > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies"
      docs: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Set-TenantSettings -RequestBody <Object>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-tenantsettings"
    note: "Cannot be changed once enabled. The tenant setting property is powerPlatform.governance.policy.enableDesktopFlowDataPolicyManagement (List tenant settings, preview)."
  - governs: "Which desktop flow modules flows in an environment may use (data policy)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > + New Policy"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -Connectors <desktop flow module objects> -PolicyName <policy name> -Classification Blocked"
      docs: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    note: "Covers the listed desktop flow modules; no module for Invoke computer use is listed at the time of writing (December 2026). Only explicitly classified modules are enforced."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:04:00"
changes:
  - date: "2026-12-11"
    note: "New briefing on the planned Invoke computer use action for Power Automate for desktop, with the data policy controls that exist for desktop flows today."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 59
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "3eb14ac24fb237a5f5dcf00a5a45db0b"
---

## What's changing

Microsoft plans a new Power Automate for desktop action, **Invoke computer use**, in which a maker describes a task in natural language and an AI computer use agent (CUA) model works out and performs the user interface (UI) interactions. Microsoft Learn does not describe this action yet, so what follows about its behaviour is the roadmap's description.

The roadmap item says makers bring their own model, connecting through Microsoft Foundry (supported OpenAI models from the GPT-5.6, GPT-6, GPT-6.1 and GPT-6.2 families, on the customer's own Foundry deployment) or through an OpenAI-compatible API endpoint hosted locally, on-premises or in the cloud. Makers configure the endpoint and credentials, pick a model and write the instructions. Two execution modes are planned: **Pure vision**, which uses the model's visual capabilities, and **Automation framework**, which uses Power Automate for desktop's own automation for faster runs and lower token use. The action can run in attended or unattended desktop flows, with the UI interactions performed on the machine running the flow, and includes in-action testing and a prompt gallery.

The item is **In development**, with public preview targeted for January CY2027 and general availability targeted for April CY2027. The record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This moves the decision about what to click, type and read on a screen from a maker's fixed selectors to a model's judgement at run time, and sends the work to a model endpoint the maker configures. For a service owner that is two new questions: which model endpoints are acceptable destinations for what appears on those screens, and what a model may do inside line-of-business applications when no person is watching an unattended run.

Microsoft has not stated whether the action is available to every maker on arrival or behind an admin setting. No source says existing desktop flows change; the exposure starts when a maker adds the action. Because spend lands on the model host's bill rather than on Power Automate, finance owners of Foundry subscriptions may see consumption from flows they did not know about.

## Risk assessment

**Data exposure**
- The roadmap says Pure vision mode uses the model's visual capabilities; confirm what screen content is sent to the endpoint before allowing flows that touch sensitive applications.
- The roadmap says OpenAI-compatible endpoints can be hosted locally, on-premises or in the cloud, so content may leave the organisation's Foundry boundary. The **Desktop flow modules in DLP** list on the Power Automate data policy page names no module for this action at the time of writing (December 2026).

**Security & identity**
- The roadmap says makers configure the model endpoint and credentials; confirm where those credentials are kept and who can see them before preview.
- In unattended mode, Microsoft documents that the unattended bot signs into the machine on the user's behalf and executes the desktop flow actions, so the model acts inside that user's session and permissions.

**Autonomy & actions**
- The model decides the UI interactions rather than following recorded steps, so a misread screen can lead to an unintended click or entry in a business application, including in unattended runs with no one watching.
- Data policies can block desktop flow modules, and a flow that violates a policy is suspended; whether this action can be classified is open.

**Change & support**
- Run behaviour may differ between runs as models or screens change, which complicates troubleshooting for RPA support teams. Preview behaviour is not the final design.

## Cost and licensing

**Licence.** The roadmap item states that the action introduces no additional Power Automate for desktop licensing charges. Running desktop flows still needs the RPA entitlements described on [Types of Power Automate licenses](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types): the attended RPA entitlement (one attended bot with the Premium user licence or the Trial user licence) to add premium and custom actions and trigger attended runs, and the unattended RPA entitlement (one unattended bot with the Process licence, allocated to a machine) for unattended runs. The [Power Automate sign-up FAQ](https://learn.microsoft.com/power-automate/organization-q-and-a) says one Process licence is needed per machine used for unattended desktop flows. Whether Invoke computer use counts as a premium action is not yet published.

**Meter.** Customers are responsible for model consumption and associated infrastructure or hosting costs, according to the roadmap item. That charge appears with the model host (the customer's Microsoft Foundry deployment, or whoever runs the OpenAI-compatible endpoint), not on a Power Automate bill. The roadmap notes that Automation framework mode lowers token consumption compared with Pure vision.

**Caps.** The roadmap item names no Power Automate-side budget or token limit for this action; plan any spending limit with the model host.

**Indirect costs.** Admin time to agree approved endpoints, and maker time to test prompts.

## Scope

- **Who:** desktop flow makers in Power Automate for desktop; runs can be attended or unattended.
- **Models:** Microsoft Foundry (GPT-5.6, GPT-6, GPT-6.1 and GPT-6.2 families, customer's own deployment) or OpenAI-compatible endpoints, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Platforms:** Desktop.
- **Prerequisites:** a configured model endpoint and credentials, and a compatible model (roadmap item).
- **Timing:** public preview targeted for January CY2027, general availability targeted for April CY2027.

## Governance guidance

### Before rollout
- Turn on **Show desktop flow actions in DLP policies** in the Power Platform admin center tenant settings if it is off, noting that it cannot be turned off again.
- Check which desktop flow modules each data policy explicitly classifies, because only explicitly classified modules are enforced.
- Agree with security which model endpoints (your Foundry deployments, or named on-premises hosts) makers may use for this action, and tell makers before preview.
- Tell Foundry subscription owners which deployments desktop flows will call, so model consumption can be attributed to flows.

### At rollout
- Check the **Desktop flow modules in DLP** list on the Power Automate data policy page for a module covering this action, and classify it in each data policy once it appears.
- Pilot the action in a test environment with attended runs until the screen content sent to the model is understood.

### After rollout
- Review Foundry consumption for deployments used by desktop flows each month.
- Review suspended desktop flows after changing data policies, since policy changes can suspend flows unexpectedly.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether desktop flow action groups can be classified in data policies</strong><br><small>Tenant</small><br><small class="controls__note">Cannot be changed once enabled. The tenant setting property is powerPlatform.governance.policy.enableDesktopFlowDataPolicyManagement (List tenant settings, preview).</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Settings › Tenant settings › Desktop flow actions in DLP › Show desktop flow actions in DLP policies <a href="https://learn.microsoft.com/power-automate/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-TenantSettings -RequestBody &lt;Object&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-tenantsettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which desktop flow modules flows in an environment may use (data policy)</strong><br><small>Environment</small><br><small class="controls__note">Covers the listed desktop flow modules; no module for Invoke computer use is listed at the time of writing (December 2026). Only explicitly classified modules are enforced.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › + New Policy <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -Connectors &lt;desktop flow module objects&gt; -PolicyName &lt;policy name&gt; -Classification Blocked</code> <a href="https://learn.microsoft.com/power-automate/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The data policy controls govern desktop flow modules that Microsoft lists; at the time of writing (December 2026) that list has no module for Invoke computer use, so neither row is shown to govern this action yet. The tenant setting only makes desktop flow action groups visible in data policies; enforcement comes from classifying modules in a policy, and desktop flow modules left unclassified are not enforced even if the default group is **Blocked**.

Power Automate for desktop also supports [desktop UI automation endpoint filtering](https://learn.microsoft.com/power-automate/desktop-flows/data-loss-prevention), which validates any action in the UI automation group against allowed applications; Microsoft has not said whether Invoke computer use belongs to that group.

## Open questions

- Will Invoke computer use appear as its own module or action in data policies, so it can be blocked per environment? Watch the Power Automate data policy page.
- Is the action available to every maker on arrival, or is there a tenant or environment setting to switch it on or off?
- What screen content and metadata does Pure vision mode send to the model endpoint, and is any of it retained by Power Automate?
- Does the action count as a premium action needing the attended RPA entitlement?
- Will UI automation endpoint filtering apply to interactions performed by the model?

<!-- rationale
risk: High. The AI model chooses and performs UI actions on the machine, including in unattended runs, and makers point it at a model endpoint of their choice; no data policy module for this action is listed yet.
cost: Variable. The roadmap item says the action adds no Power Automate for desktop licensing charges, but customers pay model consumption on their own Microsoft Foundry deployment or other endpoint, plus hosting.
impact: Medium. Desktop flow makers choose to use it; the people who notice are RPA makers and the owners of the applications and machines the flows operate.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; Why it matters; Cost and licensing: Meter / cost: Model consumption is billed by the model host, not on a Power Automate bill. | Found: Searched: Power Automate Invoke computer use model billing host costs. Read roadmap, Billing and metering questions, and Foundry billing excerpts. These establish customer costs or other services' meters, not this action's invoice placement across all supported endpoints. | Fix: Replace the summary's billing sentence with 'Customers are responsible for model consumption and hosting costs, according to the roadmap.' Replace 'Because spend lands on the model host's bill rather than on Power Automate' with 'Because customers are responsible for model consumption costs'. Remove 'That charge appears with the model host (the customer's Microsoft Foundry deployment, or whoever runs the OpenAI-compatible endpoint), not on a Power Automate bill.' The roadmap establishes responsibility for costs, not the invoicing arrangement.
- [contradicted, blocker] licensing.notes; Cost and licensing: Licence / licensing: Running desktop flows, including attended runs generally, requires the listed Premium/Trial attended RPA or Process unattended RPA entitlements. | Found: The Power Automate Free license includes creating and running cloud flows (without sharing), as well as authoring and running desktop flows locally (attended). | Fix: Replace 'Running desktop flows still needs the RPA entitlements described on' with 'Premium RPA operations and bot-based runs use the entitlements described on', and qualify 'trigger attended runs' as 'trigger attended runs through an attended bot'. In licensing.notes replace the final sentence with 'Premium RPA operations and bot-based desktop flow runs use the entitlements in Types of Power Automate licenses.' The cited page also permits locally attended runs with Power Automate Free; the action's premium classification remains unpublished. | Source: https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls: second row / admin-path: Security > Settings > Data and privacy > Data policy > + New Policy reaches data policy creation in the Power Platform admin center. | Found: Select Security in the navigation pane. 3. In the Security pane, under Settings, select Data and privacy. 4. In the Data protection and privacy screen, select the Data policy section. Select + New Policy. | Fix: The route stops at policy creation rather than module classification. Extend controls[1].ui.path and its rendered counterpart to 'Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > desktop flow module > Block'. The cited Manage data policies page names the Pre-built connectors page and Block action; https://learn.microsoft.com/power-automate/prevent-data-loss states desktop modules are managed the same way as cloud connectors. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [supported, minor] Governance controls: desktop UI automation endpoint filtering / applicability: Desktop UI automation endpoint filtering validates any action in the UI automation group against permitted applications. | Found: Validation is performed on any action within the UI automation group by checking the Process and/or Name attributes in the selector of the targeted screen | Fix: The cited overview supports this, but https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering qualifies it. Replace the clause with 'which checks Process and/or Name selector attributes to determine whether interaction is permitted; filtering is not enforced if those attributes are absent and does not support certain Windows UI elements, including desktop icons, taskbar buttons and Start menu components'. Identify endpoint filtering as preview and add that reference to sources. Retain the separate uncertainty about Invoke computer use membership. | Source: https://learn.microsoft.com/power-automate/desktop-flows/data-loss-prevention
-->
