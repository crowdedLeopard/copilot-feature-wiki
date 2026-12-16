---
title: "Dynamics 365 Contact Center in GCC: conversation orchestration with natural language playbooks"
slug: "dynamics-365-contact-center-orchestrate-conversation-distribution-with-natural-language-pl"
roadmapId: 582055
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Contact Center"]
summary: "GCC Contact Center administrators will be able to write playbooks that reprioritise, overflow and assign queued conversations. A playbook acts only once an administrator publishes it, and publishing uses Copilot Credits."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Learn says specific licensing requirements apply and points to the Dynamics 365 Licensing Guide without naming the licence. Publishing a playbook consumes Copilot Credits under consumption-based billing (prepaid capacity or pay-as-you-go)."
audiences: ["service-owner","power-platform-admin","finops","change-adoption"]
tags: ["dynamics-365","contact-center","conversation-orchestration","unified-routing","copilot-credits","pay-as-you-go","power-platform-admin-center","ai","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 582055"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582055"
    kind: "roadmap"
  - title: "Configure conversation orchestration by using natural language playbooks"
    url: "https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration"
    kind: "learn"
  - title: "Responsible AI FAQ for conversation orchestration"
    url: "https://learn.microsoft.com/dynamics365/contact-center/implement/conversation-orchestration-rai-faq"
    kind: "learn"
  - title: "Manage consumption-based billing and capacity"
    url: "https://learn.microsoft.com/dynamics365/customer-service/administer/setup-pay-as-you-go"
    kind: "learn"
  - title: "Manage Copilot Credits and capacity for Copilot Studio"
    url: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    kind: "learn"
  - title: "Dynamics 365, Power Platform, and Copilot Studio product availability"
    url: "https://learn.microsoft.com/dynamics365/get-started/product-availability"
    kind: "learn"
  - title: "Copilot Studio for US Government customers"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-gcc"
    kind: "learn"
  - title: "CC User Prompt (msdyn_ccuserprompt) table/entity reference"
    url: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_ccuserprompt"
    kind: "learn"
  - title: "Copilot Credits allocated to an environment, and whether it draws on tenant capacity once used (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    kind: "learn"
videos: []
related: ["dynamics-365-contact-center-unified-routing-orchestrate-conversation-distribution-with-nat","dynamics-365-contact-center-use-bullseye-routing-with-user-groups-to-orchestrate-conversat","dynamics-365-contact-center-unified-routing-assign-conversation-to-expert-who-engaged-with","dynamics-365-contact-center-unified-routing-handle-waiting-conversations-when-queues-close","copilot-credits"]
controls:
  - governs: "Which queues and channel a playbook applies to, and whether it is published"
    scope: "environment"
    ui:
      surface: "Copilot Service admin center"
      path: "Customer support > Conversation Orchestration > Prompt gallery > scenario category > playbook template > Queues > Edit"
      docs: "https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration"
    api: null
    note: "Needs System administrator or Omnichannel administrator. Apply to sets the queues; Publish activates. Learn names the CC User Prompt table only for moving playbooks by solution, not as a way to publish."
  - governs: "Copilot Credits allocated to an environment, and whether it draws on tenant capacity once used"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Manage Copilot Credits > environment > Capacity overages > Draw from the available capacity in my tenant"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "The request body's enforcementRules entry with ruleType TenantPool sets the overage behaviour. Needs Power Platform Administrator or Global Administrator, or an equivalent role."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:03:16"
changes:
  - date: "2026-12-16"
    note: "New briefing: conversation orchestration playbooks planned for Dynamics 365 Contact Center in GCC, with the publish-time Copilot Credits charge and the environment credit allocation control."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 86 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 84
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "70f58ee117a30df32f2d4bd2c97b7134"
---

## What's changing

Microsoft plans to bring conversation orchestration to Dynamics 365 Contact Center in the US Government Community Cloud (GCC). Administrators write natural language playbooks, built from guided templates, that act on voice and messaging conversations as conditions change. Learn documents four scenarios: dynamic prioritisation, overflow handling (including direct inward dialled calls), assignment to a preferred or previously engaged representative, and bullseye routing, which widens the pool of eligible representatives in stages through user groups.

A playbook is a trigger event plus conditions and actions. Saved, it is a draft and is not active; published, it orchestrates conversations in the queues it covers. On publish, the system uses a language model to convert the text into a structured runtime format, and Learn warns that the converted output might not fully capture the intended logic and that deviations can be identified only at runtime. Actions include changing priority, transferring to another queue or an external number, offering a callback or voicemail, keeping a conversation unassigned, ending it, and setting a representative's presence. Learn's Responsible AI FAQ says the feature supports English only and that Microsoft will introduce a human review step so administrators can review the converted output before it takes effect.

The roadmap item is In development, with a target of January CY2027, General Availability as the release phase, GCC as the cloud and Web as the platform. Microsoft Learn documents conversation orchestration as a working feature but its configuration page does not mention GCC or any government cloud, so what applies to GCC environments specifically rests on the roadmap record.

## Why it matters

This turns routing rules into text that a model interprets, in a cloud chosen for regulated data. The decisions for a service owner are who may publish playbooks, how each is tested before it goes live, and which environments may spend Copilot Credits on publishing. Learn describes a playbook acting only once it is published, and no source says routing changes for a queue without an active playbook.

Plan for the cost at publish time, not per conversation: Learn says a published playbook processes any number of conversations without consuming extra credits. The open point for GCC is the billing route, because the consumption-based billing pages Microsoft links do not name a cloud.

## Risk assessment

**Data exposure**

- Conditions use context variables; Learn names CustomerTier, Is VIP Customer, Preferred Language, Customer Region and Account Type as examples, so customer attributes drive routing. Learn does not describe what the language model receives when it converts a playbook, or where that conversion runs for a GCC environment; confirm before publishing playbooks that name regulated attributes.

**Security & identity**

- Configuring playbooks needs the System administrator or Omnichannel administrator role. Learn says the feature is not intended for decisions that affect an employee's employment, such as compensation, rewards or seniority; keep presence-setting and representative-assignment playbooks out of performance management.

**Autonomy & actions**

- A published playbook acts without per-run approval: it can end a conversation, transfer to an external number or keep a conversation unassigned. Learn says deleting an active playbook stops conversation orchestration for the corresponding queue immediately.
- The model conversion can diverge from the written intent. Learn tells administrators to test and monitor runtime behaviour and revise the playbook if orchestration does not work as intended.

**Change & support**

- Only one active playbook can exist for the same scenario and queue; a second fails to publish. Dynamic prioritisation does not apply to queues with custom prioritisation rules, which is a likely support question when priority does not change.
- Learn documents validation warnings (priority 0 to 10,000, time minimum 30 seconds, duplicate and conflicting conditions) and per-conversation diagnostics viewed with a custom query.

## Cost and licensing

**Licence.** The configuration page's prerequisites say specific licensing requirements apply to configure and use conversation orchestration in Dynamics 365 Contact Center, and point to the Dynamics 365 Licensing Guide. The page does not name the licence.

**Meter.** The same page says conversation orchestration consumes Copilot Credits only when a playbook is published; saving a draft or enabling the feature does not, and a published playbook processes any number of conversations without extra credits. Editing an active playbook uses **Save & publish**, so expect each re-publish to be charged as a publish; confirm this, as Learn does not say it in those words. Learn gives no fixed credit count per publish and points to the Copilot Credits Estimator (Contact Center Intelligence, **Service Operations Agent**, **Orchestration**). The consumption-based billing page refers to the Power Platform Licensing Guide for rates.

**Billing set-up.** Consumption-based billing is a prerequisite. Dynamics 365 supports prepaid capacity (Copilot Studio message packs bought in the Microsoft 365 admin center and assigned to a Power Platform environment) and pay-as-you-go (an Azure subscription linked to the Power Platform environment); both require linking the Dynamics 365 environment to a Power Platform environment. That page says that when the quota is depleted, the AI capability is unavailable until more capacity is added.

**Spend control.** The environment's Copilot Credits allocation and its **Draw from the available capacity in my tenant** option are the second row of the controls table. Clearing that option caps the environment at its allocation, but an environment can also continue through a pay-as-you-go billing plan if that overage option is selected. See [Copilot Credits](/concepts/copilot-credits/).

## Scope

- **Cloud and platform:** the roadmap record lists GCC and Web. Microsoft's product availability page lists Dynamics 365 Contact Center (Contact Center, Voice) in US Government – GCC.
- **Channels:** voice and messaging only.
- **Roles:** System administrator or Omnichannel administrator to configure playbooks; allocating Copilot Credits needs Power Platform Administrator or Global Administrator, or an equivalent role that can manage licensing and capacity.
- **Prerequisites (Learn):** the licensing above, consumption-based billing, unified routing enabled for the environment, at least one queue and workstream for voice or messaging, and a configured voice or messaging channel.
- **Reach of a playbook:** all queues, a list of queues, or all queues except those excluded, for the selected channel. Up to 10 conditions, each with up to two context variables.
- **Language:** English only, per the Responsible AI FAQ.

## Governance guidance

### Before rollout

- Confirm with your Microsoft account team which licence the Dynamics 365 Licensing Guide requires for conversation orchestration in your GCC tenancy.
- Decide which Power Platform environment linked to each Contact Center environment funds publishing, and set its Copilot Credits allocation and **Draw from the available capacity in my tenant** option in the Power Platform admin center.
- Limit the System administrator and Omnichannel administrator roles in Contact Center environments to the people who should publish playbooks.
- Run the Copilot Credits Estimator for the playbooks you expect to publish and re-publish.

### At rollout

- Publish a first playbook against a **List of queues** in a test environment, and run test conversations before covering production queues.
- Check for queues with custom prioritisation rules before relying on dynamic prioritisation there.
- Move tested playbooks between environments with a solution containing the **CC User Prompt** table, after creating the queues and context variables they reference.

### After rollout

- Review per-conversation diagnostics with the custom query Learn provides, and revise playbooks whose runtime behaviour differs from the text.
- Track credit use per environment under **Licensing** > **Copilot Studio** in the Power Platform admin center, and count re-publishes against the estimate.
- Delete an active playbook to stop orchestration for its queue immediately if it misroutes conversations.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which queues and channel a playbook applies to, and whether it is published</strong><br><small>Environment</small><br><small class="controls__note">Needs System administrator or Omnichannel administrator. Apply to sets the queues; Publish activates. Learn names the CC User Prompt table only for moving playbooks by solution, not as a way to publish.</small></td><td data-label="Admin UI"><strong>Copilot Service admin center</strong><br>Customer support › Conversation Orchestration › Prompt gallery › scenario category › playbook template › Queues › Edit <a href="https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Copilot Credits allocated to an environment, and whether it draws on tenant capacity once used</strong><br><small>Environment</small><br><small class="controls__note">The request body's enforcementRules entry with ruleType TenantPool sets the overage behaviour. Needs Power Platform Administrator or Global Administrator, or an equivalent role.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Manage Copilot Credits › environment › Capacity overages › Draw from the available capacity in my tenant <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Selecting **Publish** activates a playbook; the human review step for converted output is planned, per the Responsible AI FAQ. Configuring playbooks needs System administrator or Omnichannel administrator. Deleting an active playbook stops orchestration for its queue immediately (**Playbook** tab > actions menu > **Delete**). The [Responsible AI FAQ](https://learn.microsoft.com/dynamics365/contact-center/implement/conversation-orchestration-rai-faq) also says administrators can disable the feature toggle to turn off the feature; confirm where that toggle sits in your GCC environment.

The credit allocation governs every Copilot Credits consumer in the Power Platform environment, not playbooks alone. The allocation pages were read on the commercial service; Microsoft's Copilot Studio US Government page gives gcc.admin.powerplatform.microsoft.us as the GCC address of the Power Platform admin center. If an environment group rule governs **Draw from the available capacity in my tenant**, the setting cannot be overridden for one environment.

## Open questions

- Is consumption-based billing, prepaid capacity and the pay-as-you-go plan available for GCC Contact Center environments when the feature arrives? Watch Message center and the configuration page.
- Where does the language model that converts playbooks run for a GCC environment, and what customer data does it receive?
- How many Copilot Credits does one publish or re-publish consume in GCC, and does the Copilot Credits Estimator apply to GCC?
- When will the human review step for converted playbooks, which the Responsible AI FAQ says Microsoft will introduce, reach GCC?
- Which licence named in the Dynamics 365 Licensing Guide covers conversation orchestration for GCC customers?

<!-- rationale
risk: Medium. A published playbook can transfer, end or hold customer conversations without anyone approving each run, and a language model converts its text, so runtime behaviour can differ from what the administrator wrote.
cost: Variable. Copilot Credits are consumed each time a playbook is published, billed through prepaid capacity or a pay-as-you-go plan; Learn points to the Copilot Credits Estimator rather than giving a fixed number.
impact: Medium. Contact centre administrators configure it, and representatives and customers in the queues a playbook covers notice changed priority, overflow and assignment.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: deletion path / admin-path: The deletion route is Playbook tab > actions menu > Delete. | Found: In Copilot Service admin center, go to Customer support > Conversation Orchestration. ... Delete a playbook: 1. Go to the Playbook tab. 2. Select the actions menu (...) for the playbook and then select Delete. | Fix: Replace the parenthetical route with 'Copilot Service admin center > Customer support > Conversation Orchestration > Playbook > playbook > actions menu > Delete', as documented at https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration. The current route starts part-way in at a tab rather than giving navigation from the app. | Source: https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Copilot Service admin center > Customer support > Conversation Orchestration > Prompt gallery > scenario category > playbook template > Queues > Edit reaches playbook queue configuration. | Found: In Copilot Service admin center, go to Customer support > Conversation Orchestration. ... select Prompt gallery. ... select a scenario category, and then select a playbook template. ... Select Queues > Edit to open the queues pane. | Fix: The route correctly reaches the queues pane but stops before its controls. Extend it to 'Customer support > Conversation Orchestration > Prompt gallery > scenario category > playbook template > Queues > Edit > Channel > Apply to'; retain the note that Publish activates the configured playbook. | Source: https://learn.microsoft.com/dynamics365/contact-center/administer/configure-conversation-orchestration
- [supported, minor] Governance guidance: After rollout, credit monitoring / admin-path: Credit use per environment can be tracked under Licensing > Copilot Studio in the Power Platform admin center. | Found: On the navigation pane, select Licensing. ... under Products, select Copilot Studio. ... Select the Environments tab to see a list of your environments. ... Search for and select the environment you want to use | Fix: Give the monitoring route as 'Power Platform admin center > Licensing > Products > Copilot Studio > Environments > environment > Copilot Credits capacity'. The printed path stops on the right product page but omits the per-environment view. | Source: https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity
- [contradicted, minor] Governance guidance compared with Governance controls table / consistency: Every control the governance checklist asks administrators to review or change appears in the controls table. | Found: Limit the System administrator and Omnichannel administrator roles ... Check for queues with custom prioritisation rules ... Review per-conversation diagnostics ... Track credit use per environment ... [The table has only playbook configuration and credit allocation rows.] | Fix: The checklist's role-assignment restriction, custom-prioritisation review, diagnostic monitoring and credit-usage monitoring have no corresponding controls-table rows. Remove those four checklist bullets; retain the existing explanatory statements about roles, prioritisation and diagnostics in their other sections.
-->
