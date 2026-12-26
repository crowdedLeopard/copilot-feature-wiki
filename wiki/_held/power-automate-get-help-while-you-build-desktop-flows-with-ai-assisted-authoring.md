---
title: "Power Automate for desktop: AI-assisted authoring that explains errors and edits desktop flows on request"
slug: "power-automate-get-help-while-you-build-desktop-flows-with-ai-assisted-authoring"
roadmapId: 581787
topic: "power-platform"
products: ["Power Automate"]
summary: "Microsoft plans an AI assistant in the desktop flow designer that explains errors and rule violations, summarises flows and adds or changes steps for makers to review. Preview is targeted for January CY2027; admins should check the existing Copilot settings."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "April CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Power Automate desktop-flow usage rights are published; licensing specific to AI-assisted authoring is not yet published. The Power Automate licensing FAQ says Windows users have usage rights for Power Automate for desktop and Power Automate Premium gives full cloud flow and RPA features."
audiences: ["power-platform-admin","maker","security"]
tags: ["power-automate","desktop-flows","copilot-in-power-automate","ai","data-residency","power-platform-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 581787"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581787"
    kind: "roadmap"
  - title: "Get started with Copilot in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/copilot-in-power-automate-for-desktop"
    kind: "learn"
  - title: "Governance in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    kind: "learn"
  - title: "AI-assisted UI automation repair (preview)"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair"
    kind: "learn"
  - title: "Move data across regions for Copilots, AI agents, and generative AI features"
    url: "https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot"
    kind: "learn"
  - title: "Tenant settings"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-settings"
    kind: "learn"
  - title: "List tenant settings (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/list-tenantsettings"
    kind: "learn"
  - title: "Track, manage, and scale Copilot adoption in the Power Platform"
    url: "https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub"
    kind: "learn"
  - title: "Power Automate licensing FAQ"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs"
    kind: "learn"
  - title: "Whether Copilot in Power Automate is on for an environment (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature"
    kind: "learn"
  - title: "Whether prompts and outputs for generative AI features may be processed outside the environment's region (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-powerplatformgenerativeaisettings?view=pa-ps-latest"
    kind: "learn"
  - title: "Whether Copilot help in Power Automate uses Bing Search for product-documentation answers (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-tenantsettings?view=pa-ps-latest"
    kind: "learn"
videos: []
related: ["power-automate-ai-assisted-ui-automation-repair","power-automate-desktop-flows-configure-notifications-for-desktop-flow-checker-in-admin-por","data-residency","power-automate-build-and-visualize-desktop-flows-using-flowchart-mode"]
controls:
  - governs: "Whether Copilot in Power Automate is on for an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Copilot > Settings > Power Automate > Copilot in Power Automate > On"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature"
    api: null
    note: "Described as the Copilot prerequisite for AI-powered capabilities in Power Automate; not yet documented for AI-assisted authoring."
  - governs: "Tenant-wide admin switch for all Copilot capabilities in Power Automate for desktop"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn directs administrators to contact Microsoft Customer Support to disable all Copilot functionality."
  - governs: "Whether prompts and outputs for generative AI features may be processed outside the environment's region"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Generative AI features > Edit > Move data across regions"
      docs: "https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot"
    api:
      kind: "powershell"
      call: "Set-PowerPlatformGenerativeAiSettings -EnvironmentName <environment-id> -CrossGeoDataMovement $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-powerplatformgenerativeaisettings?view=pa-ps-latest"
    note: "Not shown for U.S. or government cloud environments. Microsoft's list of dependent features does not name Copilot in Power Automate for desktop."
  - governs: "Whether Copilot help in Power Automate uses Bing Search for product-documentation answers"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Tenant settings > Copilot help assistance in Power Automate via Bing"
      docs: "https://learn.microsoft.com/power-platform/admin/tenant-settings"
    api:
      kind: "powershell"
      call: "Set-TenantSettings -RequestBody <tenant settings object>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-tenantsettings?view=pa-ps-latest"
    note: "The request body sets powerPlatform.powerAutomate.disableCopilotWithBing, defined on the List tenant settings (preview) page. Governs generative answers to product questions."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "New briefing: AI-assisted authoring for desktop flows, with the existing Copilot, data movement and Bing settings that govern Copilot in Power Automate today."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected what clearing Move data across regions does, set the licensing model to the published Power Automate desktop-flow usage rights, and completed the Copilot setting path in the checklist."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 77 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 80 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 77
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "96274b652d68f2a57b23335492325e96"
---

## What's changing

Microsoft plans to add AI-assisted authoring to the desktop flow designer in Power Automate for desktop. The roadmap item states that it "points out issues early and explains errors, design problems, and rule violations in plain language, then guides makers step-by-step to fix them", and that makers can ask questions about their flow, get summaries, and add or change steps by describing them in their own words. According to the roadmap, "every change is reviewed before it is applied".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. It builds on Copilot in Power Automate for desktop, which Learn already documents: the [Get started with Copilot in Power Automate for desktop](https://learn.microsoft.com/power-automate/desktop-flows/copilot-in-power-automate-for-desktop) page (marked prerelease) describes creating flows and adding actions from natural language (preview), answering product questions, and a **Summarize actions & subflows** skill. Copilot-generated actions are marked in the designer with a comment at the start and end. Explaining errors and rule violations, and guiding fixes, are not on that page.

The roadmap item is **In development**, with preview targeted for **January CY2027** and general availability for **April CY2027**, on the Desktop platform in Worldwide (Standard Multi-Tenant). Microsoft has not stated whether the feature is on for makers when it arrives.

## Why it matters

This puts an AI assistant that can edit automation inside the tool that builds desktop flows, which act on users' desktops, files and applications. The roadmap promises review before changes apply, so the exposure depends on makers reading what the assistant proposes. Expect more makers to attempt fixes they would previously have raised with a centre of excellence, and plan for flows that were partly written by Copilot.

Microsoft has not stated what happens on arrival. No source says existing desktop flows change. The decisions an administrator can take today are the ones that already govern Copilot in Power Automate: the **Copilot in Power Automate** setting, cross-region data movement for generative AI, and the Bing-backed help setting.

## Risk assessment

**Data exposure**
- Microsoft has not described which flow content the new assistant sends for processing. Existing Copilot in Power Automate for desktop capabilities are powered by the Azure OpenAI Service, and generative answers also use Bing Search.
- For environments outside full in-region capacity, the **Move data across regions** setting decides whether prompts and outputs may be processed in another region; Microsoft's list of features that depend on it does not name Copilot in Power Automate for desktop.

**Security & identity**
- Copilot in Power Automate for desktop is available only to work or school accounts. The roadmap does not say whether the new assistant acts under the maker's identity when it reads or changes a flow; confirm this during preview.

**Autonomy & actions**
- The assistant can add or change steps on request. The roadmap says each change is reviewed before it is applied; a maker who accepts without reading can still save a flow that does the wrong thing on a desktop.
- Today's Copilot marks generated actions with start and end comments, which helps reviewers find them; Microsoft has not said whether the new assistant does the same.

**Change & support**
- Microsoft documents conflicting regional availability for Copilot in Power Automate for desktop (see Scope), so makers in some regions may see the feature and others not, which will generate support questions.

## Cost and licensing

**Licence.** Power Automate desktop-flow usage rights are published; licensing specific to AI-assisted authoring is not yet published. The [Copilot in Power Automate for desktop](https://learn.microsoft.com/power-automate/desktop-flows/copilot-in-power-automate-for-desktop) page lists region and a work or school account as prerequisites and names no licence. The [Power Automate licensing FAQ](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs) says Windows 10 and Windows Server 2016 users "have usage rights" for Power Automate for desktop, and that Windows 11 users can try desktop flows in attended RPA in the default environment, with Power Automate Premium needed for full cloud flows and RPA features.

**Meter.** Microsoft documents no meter or credit rate for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to check the Copilot settings per environment, and maker time to review AI-proposed changes.

## Scope

- **Who:** makers building desktop flows in Power Automate for desktop, signed in with a work or school account.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only.
- **Platform:** Desktop.
- **Regions:** the Copilot in Power Automate for desktop page lists many regions (including Europe, United Kingdom and United States) for answering product questions and summarising actions and subflows, and the United States only for creating flows. The same page's FAQ says "Only environments located in the United States have access to Copilot". Which list will apply to AI-assisted authoring is not yet published.
- **Language:** the page says Copilot is optimised for English.
- **Rollout:** preview targeted January CY2027, general availability April CY2027.

## Governance guidance

### Before rollout
- Check the **Copilot in Power Automate** setting for each environment where desktop flows are built (Power Platform admin center > Copilot > Settings > Power Automate > Copilot in Power Automate > On).
- Check whether **Move data across regions** is selected for environments outside the United States, and decide whether that matches your data residency position.
- Decide whether the **Copilot help assistance in Power Automate via Bing** tenant setting should stay on.
- Brief centre of excellence reviewers that desktop flows may contain AI-proposed steps that makers accepted.

### At rollout
- Test the preview in a non-production environment and confirm which settings switch the new assistant off.
- Confirm whether the assistant marks the steps it adds or changes, as today's Copilot does with comments.
- Tell makers that the assistant's proposals need reading before they accept them.

### After rollout
- Review desktop flows built during preview before promoting them to production environments.
- Watch Message center and the Copilot in Power Automate for desktop page for licensing and regional availability at general availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in Power Automate is on for an environment</strong><br><small>Environment</small><br><small class="controls__note">Described as the Copilot prerequisite for AI-powered capabilities in Power Automate; not yet documented for AI-assisted authoring.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Copilot › Settings › Power Automate › Copilot in Power Automate › On <a href="https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide admin switch for all Copilot capabilities in Power Automate for desktop</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn directs administrators to contact Microsoft Customer Support to disable all Copilot functionality.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether prompts and outputs for generative AI features may be processed outside the environment's region</strong><br><small>Environment</small><br><small class="controls__note">Not shown for U.S. or government cloud environments. Microsoft's list of dependent features does not name Copilot in Power Automate for desktop.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Generative AI features › Edit › Move data across regions <a href="https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PowerPlatformGenerativeAiSettings -EnvironmentName &lt;environment-id&gt; -CrossGeoDataMovement $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-powerplatformgenerativeaisettings?view=pa-ps-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot help in Power Automate uses Bing Search for product-documentation answers</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets powerPlatform.powerAutomate.disableCopilotWithBing, defined on the List tenant settings (preview) page. Governs generative answers to product questions.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Tenant settings › Copilot help assistance in Power Automate via Bing <a href="https://learn.microsoft.com/power-platform/admin/tenant-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-TenantSettings -RequestBody &lt;tenant settings object&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-tenantsettings?view=pa-ps-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The [AI-assisted UI automation repair](https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair) page describes **Copilot in Power Automate** as "the same Copilot prerequisite as other AI-powered capabilities in Power Automate". Microsoft has not yet documented whether AI-assisted authoring will require it.
- Microsoft Learn says that to stop users using any Copilot capability in Power Automate for desktop, administrators contact Microsoft Customer Support. The tenant setting `powerPlatform.powerAutomate.disableCopilot` is documented as disabling cloud flows copilot, not desktop flows.
- Clearing **Move data across regions** might turn off some features that require data movement, but it does not turn off all Copilots and generative AI features; use feature-dedicated controls to turn off unwanted features. Microsoft says it "isn't designed to turn off Copilots and generative AI features", and that data movement already done can't be reversed by clearing it.
- Tenant settings require the Power Platform Administrator or Dynamics 365 Administrator role; consenting to data movement requires a Power Platform administrator or Dynamics 365 administrator.

## Open questions

- Will AI-assisted authoring follow the **Copilot in Power Automate** setting in Copilot > Settings, or need its own switch? Watch the Copilot in Power Automate for desktop page.
- Which rules does it explain as "rule violations": the Flow checker rules an administrator configures, or something else?
- Will it need Power Automate Premium, or draw on a meter such as Copilot Credits, at general availability?
- Which regions will it be available in, given the conflicting lists on the current Learn page?
- Will Copilot-assisted edits to a desktop flow be recorded anywhere an administrator can audit?

<!-- rationale
risk: Medium. The assistant can add and change steps in desktop flows, which run on users' machines, but the roadmap says every change is reviewed before it is applied, and existing Copilot and data-movement settings in the Power Platform admin center govern Copilot in Power Automate today.
cost: Low. The only cost the sources show is admin and maker time; licensing for AI-assisted authoring is not yet published, and Microsoft documents no meter for it at the time of writing (December 2026).
impact: Medium. Makers who build desktop flows in Power Automate for desktop notice it; flow users and other staff do not see the designer.
-->

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] title; summary; What's changing / behaviour: The planned AI-assisted authoring assistant is located in the desktop flow designer. | Found: Searched: "AI-assisted authoring" "desktop"; "AI-assisted authoring" "Power Automate" data identity regions account Copilot. Read roadmap, Copilot for desktop and introduction; the roadmap names desktop-flow authoring but not this feature's interface. | Fix: Replace the first What's changing sentence with 'Microsoft plans AI-assisted authoring to help makers build desktop flows in Power Automate.' In the summary, replace 'an AI assistant in the desktop flow designer' with 'AI-assisted authoring'.
- [unsupported, major] What's changing / behaviour: AI-assisted authoring builds on Copilot in Power Automate for desktop. | Found: Searched: "AI-assisted authoring" "desktop"; "AI-assisted authoring" "Power Automate" data identity regions account Copilot. Opened Copilot for desktop and repair; neither these pages nor the roadmap establishes this relationship. | Fix: Replace 'It builds on Copilot in Power Automate for desktop, which Learn already documents:' with 'For background, Learn already documents Copilot in Power Automate for desktop:'.
- [unsupported, blocker] Scope: Who / availability: AI-assisted authoring is for makers signed in with a work or school account. | Found: Searched: "AI-assisted authoring" "Power Automate" data identity regions account Copilot. Read roadmap, Copilot for desktop and introduction; the account restriction is documented for existing Copilot, not this planned feature. | Fix: Replace the Who bullet with '**Who:** makers building desktop flows in Power Automate for desktop.' Keep the separately sourced account restriction in Risk assessment explicitly about existing Copilot.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment; rationale: risk / behaviour: Desktop flows automate work on desktops, files and applications. | Found: It allows you to automate both legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders. You can interact with the machine by using application UI elements, images, or coordinates. | Fix: Add https://learn.microsoft.com/power-automate/desktop-flows/introduction to sources and cite it for the desktop-flow background in Why it matters. | Source: https://learn.microsoft.com/power-automate/desktop-flows/introduction
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The cited repair page gives Power Platform admin center > Copilot > Settings > Power Automate > Copilot in Power Automate > On. | Found: In Power Platform admin center, go to Copilot > Settings. Under the Power Automate section, select Copilot in Power Automate, and then enable the On check box in the displayed pane. | Fix: Reconcile the repair page's abbreviated route with the already-cited https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub#settings, which requires selecting an environment or group and Edit setting. Use 'Copilot > Settings > Power Automate > Copilot in Power Automate > environment > Edit setting > On' in controls[0].ui, the rendered table and the Before rollout checklist. | Source: https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature
- [supported, minor] Open questions: rule violations / behaviour: Administrators can configure existing Flow checker rules. | Found: Administrators and users with the appropriate permissions can: - Enable or disable rules. - Configure severity levels (error, warning, info). - Configure custom values for rules that support parameters, such as thresholds and limits (Power Automate portal only). | Fix: Add https://learn.microsoft.com/power-automate/desktop-flows/static-analysis#rule-management to sources and link 'Flow checker rules an administrator configures' to it. | Source: https://learn.microsoft.com/power-automate/desktop-flows/static-analysis#rule-management
-->
