---
title: "Power Automate for desktop: AI creates and updates test cases for desktop flows"
slug: "power-automate-automatically-create-and-maintain-tests-for-desktop-flows-with-ai-assisted"
roadmapId: 581788
topic: "power-platform"
products: ["Power Automate"]
summary: "Microsoft plans an AI feature that writes and maintains test cases for desktop flows as makers build and change them, starting in US environments. Preview is targeted for January CY2027; admins should confirm how it is switched on."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "per-user"
  notes: "Test cases for desktop flows list a Power Automate Premium licence as a prerequisite, and Power Automate Premium is licensed per user. Licensing specific to AI-assisted testing is not yet published."
audiences: ["power-platform-admin","maker","service-owner"]
tags: ["power-automate","desktop-flows","copilot-in-power-automate","quality-assurance","ai"]
sources:
  - title: "Microsoft 365 Roadmap 581788"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581788"
    kind: "roadmap"
  - title: "Create and manage test cases for desktop flows"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/test-desktop-flows"
    kind: "learn"
  - title: "Testing actions"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/actions-reference/testing"
    kind: "learn"
  - title: "AI-assisted UI automation repair (preview)"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair"
    kind: "learn"
  - title: "Governance in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    kind: "learn"
  - title: "List tenant settings (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/list-tenantsettings"
    kind: "learn"
  - title: "Power Platform licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq"
    kind: "learn"
  - title: "Types of Power Automate licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types"
    kind: "learn"
  - title: "Move data across regions for Copilots, AI agents, and generative AI features"
    url: "https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot"
    kind: "learn"
  - title: "Whether Copilot capabilities in Power Automate are available in an environment (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature"
    kind: "learn"
videos: []
related: ["power-automate-ai-assisted-ui-automation-repair","power-automate-self-healing","power-automate-desktop-flows-debug-flows-using-variable-default-values","power-automate-desktop-flows-configure-notifications-for-desktop-flow-checker-in-admin-por","data-residency"]
controls:
  - governs: "Whether Copilot capabilities in Power Automate are available in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Copilot > Settings > Power Automate > Copilot in Power Automate > On"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature"
    api: null
    note: "Documented as the Copilot prerequisite for AI-powered capabilities in Power Automate; not yet confirmed to apply to AI assisted testing."
  - governs: "Switch for AI assisted testing of desktop flows specifically"
    scope: "tenant"
    ui: null
    api: null
    note: "The feature is in development; Microsoft Learn documents no setting for it at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "New briefing on AI assisted testing for desktop flows, preview targeted for January CY2027."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "0ad814fed465af4e8b71b5443cc86c81"
---

## What's changing

Microsoft plans an AI assisted testing feature that creates test cases for desktop flows in Power Automate for desktop. According to the roadmap item, as makers create or change flows, AI monitors the flow and either creates new tests or updates existing ones to match the latest logic, and makers review the tests it creates and stay in control of what is applied.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. It builds on the existing [test cases for desktop flows](https://learn.microsoft.com/power-automate/desktop-flows/test-desktop-flows): a maker opens **Tests** in Power Automate for desktop, creates a test case for one desktop flow, and adds actions that run the flow or one of its subflows and then **Assert** that outputs match expected values. Microsoft has not stated whether the AI-generated tests use the same Tests console and actions.

The roadmap item is **In development**, with preview targeted for **January CY2027** and general availability targeted for **May CY2027**. It lists the Worldwide (Standard Multi-Tenant) cloud and the Desktop platform, and says the feature will initially be available for environments in the United States region.

## Why it matters

Tests that keep pace with flow changes reduce the chance that an edited desktop flow breaks a production process unnoticed, which is a support load Power Platform teams carry today. The trade-off is that an AI service reads each flow's logic as makers edit it, and that generated assertions can encode whatever the flow currently does, including a bug, as the expected result. Makers still need to read what is generated.

Microsoft has not stated what happens on arrival: whether the feature starts monitoring flows on its own, waits for a maker to turn it on, or needs an admin setting. No source says existing desktop flows or existing test cases change unless a maker accepts an update.

## Risk assessment

**Data exposure**
- The feature reads flow logic to write tests. Microsoft has not documented which model or service processes it, or what is sent. For Power Platform generative AI features in general, Microsoft's data-movement page says the **Move data across regions** checkbox isn't displayed for environments in U.S. regions, and the roadmap limits the first release to US environments.

**Security & identity**
- No change documented. A test case runs the desktop flow it tests, and the testing actions reference says the called flow runs in the same Windows session as the parent flow, so a test has the access of whoever runs it.

**Autonomy & actions**
- The roadmap says the AI creates or updates tests without manual upkeep but that makers review them and stay in control of what is applied. Whether an update to an existing test is applied before a maker accepts it is not yet documented. Running a test executes the real flow, so a generated test against a flow that writes to live systems will write to them.

**Change & support**
- Expect makers to ask why tests appeared or changed. Generated assertions that mirror current behaviour can pass a flow that is wrong; treat them as a draft.

## Cost and licensing

- **Licence:** the [test cases page](https://learn.microsoft.com/power-automate/desktop-flows/test-desktop-flows) lists a Power Automate Premium licence and Power Automate for desktop version 2.54 or later as prerequisites for test cases. The [Power Platform licensing FAQs](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq) describe Power Automate Premium as licensed per user, with a list price of $15 per user/month (USD).
- **Meter:** no meter or credit consumption for AI-generated tests is published.
- **Indirect costs:** maker time to review generated tests, and machine time when tests run.
- **Not yet published:** whether AI assisted testing needs anything beyond the licence test cases already require.

## Scope

- **Who:** makers of desktop flows in Power Automate for desktop. Existing test cases need a Power Automate Premium licence.
- **Where:** the roadmap lists Worldwide (Standard Multi-Tenant) and says the feature is initially available for environments in the United States region. US government clouds are not listed on the roadmap item.
- **Platform:** Desktop.
- **Existing test limits:** the subflow test action supports only local subflows; global subflows aren't supported.
- **Prerequisites for the AI part:** not yet published, including the minimum Power Automate for desktop version.

## Governance guidance

### Before rollout
- Identify which environments hosting desktop flows are in the United States region, since the roadmap limits the first release to them.
- Check the **Copilot in Power Automate** setting under Copilot > Settings in the Power Platform admin center for those environments, and decide whether AI features should be available to their makers.
- Agree with makers that generated tests must be read before they are relied on, and that tests for flows that write to live systems run only against test data.

### At rollout
- Read the Learn page for AI assisted testing when it is published, and record its default, its prerequisites and whether it honours the Copilot in Power Automate setting.
- Pilot the preview with a small maker group in a non-production US environment before general availability.

### After rollout
- Sample generated tests for assertions that simply restate the flow's current output.
- Watch Message center for a notice on general availability, targeted for May CY2027, and for any change to region availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot capabilities in Power Automate are available in an environment</strong><br><small>Environment</small><br><small class="controls__note">Documented as the Copilot prerequisite for AI-powered capabilities in Power Automate; not yet confirmed to apply to AI assisted testing.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Copilot › Settings › Power Automate › Copilot in Power Automate › On <a href="https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for AI assisted testing of desktop flows specifically</strong><br><small>Tenant</small><br><small class="controls__note">The feature is in development; Microsoft Learn documents no setting for it at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **Copilot in Power Automate** setting is documented on the AI-assisted UI automation repair page as the Copilot prerequisite shared by AI-powered capabilities in Power Automate; Microsoft has not yet documented AI assisted testing, so whether this setting governs it is to be confirmed when its page appears. The tenant setting `powerPlatform.powerAutomate.disableCopilot` is described in Microsoft's tenant settings list as disabling cloud flows copilot, not desktop flows. For desktop flows, Microsoft's governance page says that to prevent users from using any copilot capability, admins contact Microsoft Customer Support to disable all copilot functionality in the tenant.

## Open questions

- Does AI assisted testing start monitoring flows by default, or does a maker or admin turn it on? Watch Message center and the [test cases page](https://learn.microsoft.com/power-automate/desktop-flows/test-desktop-flows).
- Does the **Copilot in Power Automate** setting in the Power Platform admin center switch it off for an environment?
- What flow content is sent to the AI service, which model processes it, and is it logged?
- Are updates to existing tests applied only after a maker accepts them?
- Does it need any licence beyond Power Automate Premium, and when will regions outside the United States get it?

<!-- rationale
risk: Low. The roadmap item says makers review the tests the feature creates and stay in control of what is applied, and test cases already exist as a maker tool; what flow content goes to the AI service is not yet documented.
cost: Low. The existing test case feature lists a Power Automate Premium licence as a prerequisite; no separate licence or meter for the AI-generated tests is published, so the known cost is admin and maker time.
impact: Medium. Makers who build desktop flows in Power Automate for desktop notice it; end users of the automations and other admins see no change.
-->

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: trade-off; Risk assessment: Data exposure / behaviour: An AI service reads each flow's logic as makers edit it to write tests. | Found: Searched: '"Power Automate" "AI assisted testing" flow logic model service data review approval'; read roadmap record, test-desktop-flows and geographical-availability-copilot. The roadmap says AI monitors the flow, not that a service reads each flow's logic. | Fix: Replace 'The trade-off is that an AI service reads each flow's logic as makers edit it' with 'The roadmap says AI monitors flows as makers create or change them'. Replace 'The feature reads flow logic to write tests' in Data exposure with 'The roadmap says AI monitors flows to create or update tests'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / behaviour: A locally run test has the Windows user rights of the user who starts Power Automate for desktop. | Found: Power Automate for desktop runs with the same user rights as the user who starts it. | Fix: Cite https://learn.microsoft.com/power-automate/desktop-flows/how-to/enable-ui-access for the statement about the running user's rights; the testing reference supports only the shared Windows session. | Source: https://learn.microsoft.com/power-automate/desktop-flows/how-to/enable-ui-access
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The repair documentation gives Power Platform admin center > Copilot > Settings > Power Automate > Copilot in Power Automate > On. | Found: In Power Platform admin center, go to Copilot > Settings. Under the Power Automate section, select Copilot in Power Automate, and then enable the On check box in the displayed pane. | Fix: Use 'Copilot > Settings > Power Automate > Copilot in Power Automate > environment > Edit setting > On' in controls[0].ui and the table. Also cite https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub#settings, which says to select the environment and Edit setting before configuring the control. | Source: https://learn.microsoft.com/power-automate/desktop-flows/ai-assisted-ui-automation-repair#how-to-turn-on-and-use-the-feature
- [supported, minor] controls[0].scope and governs; Governance controls table; Governance guidance: Before rollout / applicability: Copilot hub settings can be configured at environment scope. | Found: You can configure settings at the environment level, with most settings also configurable through environment groups and rules. | Fix: Cite https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub#settings for environment scope. Retain the existing distinction between this general control and the unconfirmed AI-testing-specific applicability. | Source: https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub#settings
-->
