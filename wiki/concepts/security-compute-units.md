---
kind: "concept"
title: "Security Compute Units (SCUs): what Security Copilot runs on, what it costs and who sets the capacity"
slug: "security-compute-units"
summary: "Security Compute Units are the capacity that every Microsoft Security Copilot prompt, promptbook and agent run draws on, standalone or inside Defender, Entra, Intune and Purview. Administrators use the capacity settings to decide how much is available, what overage may be billed and who can consume it."
created: "2026-12-01"
updated: "2026-12-20"
version: 2
tags: ["security-compute-units","security-copilot","purview","defender-xdr","cost-management","agents","monitoring"]
covers: []
sources:
  - title: "Microsoft Security Copilot Security Compute Units and capacity"
    url: "https://learn.microsoft.com/copilot/security/security-compute-units-capacity"
    kind: "learn"
  - title: "Manage security compute unit usage in Security Copilot"
    url: "https://learn.microsoft.com/copilot/security/manage-usage"
    kind: "learn"
  - title: "Learn about Security Copilot for Microsoft 365 E5 and E7 included customers"
    url: "https://learn.microsoft.com/copilot/security/security-copilot-inclusion"
    kind: "learn"
  - title: "Understand how Security Copilot is auto provisioned for eligible Microsoft 365 E5 and E7 customers"
    url: "https://learn.microsoft.com/copilot/security/auto-provisioning-security-copilot"
    kind: "learn"
  - title: "Onboarding to Security Copilot for non-Microsoft 365 E5 and E7 customers"
    url: "https://learn.microsoft.com/copilot/security/manual-onboarding"
    kind: "learn"
  - title: "Understand authentication in Microsoft Security Copilot"
    url: "https://learn.microsoft.com/copilot/security/authentication"
    kind: "learn"
  - title: "Configure Copilot settings with the owner role"
    url: "https://learn.microsoft.com/copilot/security/owner-settings"
    kind: "learn"
  - title: "Security Copilot agents in Microsoft Purview overview"
    url: "https://learn.microsoft.com/purview/copilot-in-purview-agents-overview"
    kind: "learn"
  - title: "Microsoft Security Copilot pricing"
    url: "https://www.microsoft.com/security/pricing/microsoft-security-copilot/"
    kind: "docs"
  - title: "Export Activity API"
    url: "https://learn.microsoft.com/copilot/security/activity-export-api"
    kind: "learn"
  - title: "Add members"
    url: "https://learn.microsoft.com/graph/api/group-post-members"
    kind: "learn"
  - title: "Navigate Security Copilot"
    url: "https://learn.microsoft.com/copilot/security/navigating-security-copilot"
    kind: "learn"
  - title: "Get started with the Microsoft Purview Triage Agent in Data Loss Prevention"
    url: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started"
    kind: "learn"
related: ["copilot-credits","role-groups","agent-identity","microsoft-purview-data-security-triage-agent-in-dlp-is-generally-available-worldwide","microsoft-purview-role-group-changes-in-purview","microsoft-purview-compliance-portal-ediscovery-generate-keyword-query-language-from-natura"]
controls:
  - governs: "Number of provisioned SCUs available each hour"
    scope: "tenant"
    ui:
      surface: "Security Copilot portal"
      path: "Settings > Security compute units > Change"
      docs: "https://learn.microsoft.com/copilot/security/manage-usage"
    api: null
    note: "Azure capacity owner or contributor who is also a Security Copilot owner. Also changeable in the Azure portal. Takes effect within 30 minutes."
  - governs: "Overage units allowed beyond provisioned capacity, as a maximum or unlimited"
    scope: "tenant"
    ui:
      surface: "Security Copilot portal"
      path: "Settings > Number of overage units > Change"
      docs: "https://learn.microsoft.com/copilot/security/manage-usage"
    api: null
    note: "Same roles as provisioned SCUs. Overage is billed on use."
  - governs: "Creating a provisioned Security Copilot capacity as an Azure resource"
    scope: "tenant"
    ui:
      surface: "Azure portal"
      path: "Microsoft Security compute capacities > Resource groups > Plan > Microsoft Security Copilot > Create"
      docs: "https://learn.microsoft.com/copilot/security/manual-onboarding"
    api: null
    note: "Azure Contributor or Owner on the subscription or resource group, plus Security Administrator or higher. Billing begins as soon as the capacity is created."
  - governs: "Deleting the tenant's active capacity"
    scope: "tenant"
    ui:
      surface: "Security Copilot portal"
      path: "Home menu > Owner settings > units section > Change > overflow menu (...) > Delete the capacity"
      docs: "https://learn.microsoft.com/copilot/security/manage-usage"
    api: null
    note: "At least Security Administrator. Permanent; deletes the capacity and its internal data."
  - governs: "Who can use Security Copilot and so consume SCUs (Copilot owner or Copilot contributor)"
    scope: "user"
    ui:
      surface: "Security Copilot portal"
      path: "Home menu > Role assignment > Add members > person or group > Copilot owner or Copilot contributor"
      docs: "https://learn.microsoft.com/copilot/security/authentication"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{group-id}/members/$ref"
      docs: "https://learn.microsoft.com/graph/api/group-post-members"
    note: "Graph adds a member to a role-assignable group already given a Copilot role; it does not assign the role. Plugin data access still depends on each product's own roles."
  - governs: "Size of the Default Security Copilot Capacity included with Microsoft 365 E5 and E7"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states this capacity cannot be modified."
confidence: "high"
dependents: 6
changes:
  - date: "2026-12-01"
    note: "New concept page explaining Security Compute Units: the provisioned, overage and E5/E7 inclusion models, how each is billed, and where capacity and access are set."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 104 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected: the access row now gives the Microsoft Graph call for adding members to a Copilot role-assignable group and the full role-assignment path; capacity-path navigation caveat added; three What to check items that had no control row revised or removed."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 119 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 123 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 123
  confirmed: 123
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9fb2b717c1658f446e9e504c06e09df6"
---

## What it is

A Security Compute Unit (SCU) is Microsoft's unit of compute for Microsoft Security Copilot. Every Security Copilot workload draws SCUs from a **capacity**: use of the standalone Security Copilot portal, the embedded experiences in other products, Microsoft-developed and partner-developed agents, and other Security Copilot features.

That includes the Security Copilot agents in Microsoft Purview, which Microsoft says run on SCUs and need SCUs provisioned before they can run.

### Three ways a tenant gets SCUs

| Model | Who it is for | How it behaves |
|---|---|---|
| Provisioned | Tenants without the Microsoft 365 E5 or E7 inclusion | A fixed number of SCUs each clock hour (minimum one), billed hourly; unused SCUs expire at the end of the hour |
| Overage | Added on top of provisioned | Consumed only when provisioned SCUs run out; billed on use, with a maximum or unlimited |
| Inclusion (Default Security Copilot Capacity) | Eligible Microsoft 365 E5 and E7 tenants | A monthly allocation created automatically; it cannot be modified |

A capacity is attached to a **workspace**, the container that sets where data is stored, which capacity powers the experience and who has access. Embedded experiences in Defender, Entra, Purview and Intune use the default workspace. A provisioned capacity is an Azure resource in a subscription and resource group, so Azure role-based access control governs who can change it.

## Why it matters

SCUs are where Security Copilot spend and availability are decided. Under the provisioned model, the hourly SCU count is paid for whether or not it is used, and the overage setting decides whether a busy hour carries on at extra cost or stops. When provisioned and overage SCUs are both used up, analysts see an error, cannot submit more prompts, and capacity returns in the next hour. Embedded experiences draw on the same capacity, and Microsoft shows the capacity-limit notifications in them too.

Under the E5 and E7 inclusion, one monthly allocation is shared across all users and experiences in the tenant. Agents that run on a schedule, such as the [Purview DLP triage agent](/features/microsoft-purview-data-security-triage-agent-in-dlp-is-generally-available-worldwide/), consume from the same allocation as analysts' prompts, so who may deploy agents and who may use Security Copilot both shape how fast it runs down.

## Cost and licensing

**Provisioned and overage.** Tenants without the inclusion need an Azure subscription to buy SCUs, with a minimum of one provisioned SCU and a maximum of 100. Provisioned capacity is billed in whole clock-hour blocks with a one-hour minimum, and usage in an hour is billed as a full SCU for provisioned capacity. Overage is billed for the exact units consumed, to one decimal place. Billing for a capacity created in the Azure portal starts as soon as it exists, whether or not it is attached. Microsoft gives the per-SCU rates on its [Security Copilot pricing page](https://www.microsoft.com/security/pricing/microsoft-security-copilot/) and the Azure pricing calculator.

**Microsoft 365 E5 and E7 inclusion.** Eligible tenants get 400 SCUs a month for every 1,000 paid user licences, up to 10,000 SCUs a month, at no additional cost; the allocation scales below 1,000 licences (400 licences give 160 SCUs). It resets monthly and does not roll over. Cost values shown for the Default Security Copilot Capacity are informational, not charges. At the time of writing (December 2026) Microsoft states that usage beyond the allocation will be throttled at a future date, with an option to scale at $6 USD per SCU pay-as-you-go and 30 days' notice before that option is available. The inclusion does not cover, among other things, Azure Logic Apps charges, Microsoft Sentinel data lake compute or storage, or partner agent licences bought through Security Store.

**By release stage.** SCUs are charged for generally available and public preview capabilities, not for private preview.

## Risks and limits

- **Provisioned SCUs do not carry over.** Unused units expire each hour, so a count set for peak use is paid for in every quiet hour.
- **Unlimited overage is an open-ended bill.** Overage can be set to a maximum or to unlimited; with unlimited, overage spend in a busy hour has no set maximum.
- **Exhausted capacity stops work.** Once provisioned and overage SCUs are used up, analysts cannot submit prompts until the next hour.
- **Changing units mid-hour costs more.** Deprovisioning and reprovisioning within one hour is charged as two units; Microsoft advises making changes at the start of the hour. Changes take effect within 30 minutes.
- **The included capacity cannot be resized.** The Default Security Copilot Capacity cannot be modified, and every user, experience and agent in the tenant shares it.
- **Deleting a capacity is permanent.** It removes the capacity and its internal data and cannot be undone. Microsoft advises existing customers who qualify for the inclusion not to delete capacity they provisioned earlier.
- **Preview features are billed.** Public preview capabilities consume chargeable SCUs.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Number of provisioned SCUs available each hour</strong><br><small>Tenant</small><br><small class="controls__note">Azure capacity owner or contributor who is also a Security Copilot owner. Also changeable in the Azure portal. Takes effect within 30 minutes.</small></td><td data-label="Admin UI"><strong>Security Copilot portal</strong><br>Settings › Security compute units › Change <a href="https://learn.microsoft.com/copilot/security/manage-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Overage units allowed beyond provisioned capacity, as a maximum or unlimited</strong><br><small>Tenant</small><br><small class="controls__note">Same roles as provisioned SCUs. Overage is billed on use.</small></td><td data-label="Admin UI"><strong>Security Copilot portal</strong><br>Settings › Number of overage units › Change <a href="https://learn.microsoft.com/copilot/security/manage-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Creating a provisioned Security Copilot capacity as an Azure resource</strong><br><small>Tenant</small><br><small class="controls__note">Azure Contributor or Owner on the subscription or resource group, plus Security Administrator or higher. Billing begins as soon as the capacity is created.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Microsoft Security compute capacities › Resource groups › Plan › Microsoft Security Copilot › Create <a href="https://learn.microsoft.com/copilot/security/manual-onboarding" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Deleting the tenant's active capacity</strong><br><small>Tenant</small><br><small class="controls__note">At least Security Administrator. Permanent; deletes the capacity and its internal data.</small></td><td data-label="Admin UI"><strong>Security Copilot portal</strong><br>Home menu › Owner settings › units section › Change › overflow menu (...) › Delete the capacity <a href="https://learn.microsoft.com/copilot/security/manage-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can use Security Copilot and so consume SCUs (Copilot owner or Copilot contributor)</strong><br><small>User</small><br><small class="controls__note">Graph adds a member to a role-assignable group already given a Copilot role; it does not assign the role. Plugin data access still depends on each product's own roles.</small></td><td data-label="Admin UI"><strong>Security Copilot portal</strong><br>Home menu › Role assignment › Add members › person or group › Copilot owner or Copilot contributor <a href="https://learn.microsoft.com/copilot/security/authentication" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{group-id}/members/$ref</code> <a href="https://learn.microsoft.com/graph/api/group-post-members" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Size of the Default Security Copilot Capacity included with Microsoft 365 E5 and E7</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states this capacity cannot be modified.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Capacity management and the usage dashboard are open to Security Copilot owners, not contributors. Changing units in the Azure portal needs the Azure capacity owner or contributor role; in the Security Copilot portal the person must also be a Security Copilot owner. Provisioning needs Azure Contributor or Owner on the subscription or resource group and Security Administrator or higher in the tenant. Default roles such as Global Administrator and Security Administrator inherit owner access, and Security Copilot always keeps two owners who cannot be removed.

For the two capacity-update rows, Microsoft's [navigation overview](https://learn.microsoft.com/copilot/security/navigating-security-copilot#use-the-home-menu) instead lists Owner settings in the Home menu's Owner section and describes Settings as theme, time-zone and language preferences.

The Microsoft Graph call in the access row adds a member to a role-assignable group already assigned Copilot owner or Copilot contributor; it does not assign the group to a Copilot role. The body sets @odata.id to the member reference. Role-assignable groups additionally require RoleManagement.ReadWrite.Directory; Privileged Role Administrator is the least privileged supported calling-user role.

The **Usage monitoring** dashboard (Home menu > Owner settings > Usage monitoring) shows SCUs used by session, user, category (prompt, promptbook, agent), type, Copilot experience and plugin, keeps up to 90 days and exports to Excel. Users are notified as usage nears the limit.

In Purview, who can deploy Security Copilot agents is a Purview role group question; see [Purview role groups](/concepts/role-groups/) and [the Purview Agent Deployment change](/features/microsoft-purview-role-group-changes-in-purview/).

## What to check

- Confirm which model your tenant uses: a Default Security Copilot Capacity from the E5 or E7 inclusion, provisioned capacity, or both.
- Review the provisioned SCU count in Settings > Security compute units > Change.
- Check whether overage is set to a maximum or unlimited, and set the maximum your budget allows.
- Review who holds Copilot owner and Copilot contributor in Role assignment, and whether the Everyone group is still assigned.

## Open questions

- When will usage beyond the E5 and E7 inclusion allocation be throttled, and how will the $6 pay-as-you-go option be switched on and capped?
- Can an administrator reserve part of a capacity for, or cap, a single agent, plugin or user?
- How do included and provisioned capacities combine in a tenant that has both, and which do embedded experiences draw on first?

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Azure capacity creation starts at Microsoft Security compute capacities > Resource groups > Plan > Microsoft Security Copilot > Create. | Found: Under Plan, select Microsoft Security Copilot. Then select Create. Confirm that you acknowledge and have read the terms and conditions, then select Review + create. Verify that all the information is correct, then select Create. | Fix: Extend controls[2].ui.path and the corresponding rendered path to 'Microsoft Security compute capacities > Resource groups > Plan > Microsoft Security Copilot > Create > Review + create > Create'. The existing route reaches the creation wizard but stops before resource creation. | Source: https://learn.microsoft.com/copilot/security/manual-onboarding
- [supported, minor] controls[4].api; Governance controls table / command: POST /v1.0/groups/{group-id}/members/$ref adds a member to a group already assigned a Copilot role. | Found: POST https://graph.microsoft.com/v1.0/groups/{group-id}/members/$ref | Fix: Append 'The request body sets @odata.id to the member reference.' to controls[4].note and the corresponding rendered table note. The endpoint and its version are correct; the existing prose already describes this property. | Source: https://learn.microsoft.com/graph/api/group-post-members
-->
