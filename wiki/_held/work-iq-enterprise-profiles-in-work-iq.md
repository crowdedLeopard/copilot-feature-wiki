---
title: "Work IQ: Work IQ MCP reads full Microsoft 365 enterprise profiles through new people paths"
slug: "work-iq-enterprise-profiles-in-work-iq"
roadmapId: 579901
topic: "copilot-studio"
products: ["Work IQ","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans /people/me, /people/byEmail and /people/byObjectId paths so agents using Work IQ MCP can read rich Microsoft 365 profiles. Admins should check the Work IQ MCP policy and spending policies before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "consumption"
  notes: "The Work IQ overview says Work IQ API endpoints, including the remote MCP server, are independent of Microsoft 365 Copilot licensing and available through usage-based billing that consumes Copilot Credits."
audiences: ["m365-admin","security","service-owner","finops"]
tags: ["work-iq","mcp","mcp-server","user-profiles","copilot-credits","spending-policies","usage-based-billing","privacy"]
sources:
  - title: "Microsoft 365 Roadmap item 579901"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579901"
    kind: "roadmap"
  - title: "Policy governance for Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    kind: "learn"
  - title: "Work IQ MCP entity model"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/entity-model"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Work IQ MCP overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview"
    kind: "learn"
  - title: "Work IQ API permissions reference"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/permissions"
    kind: "learn"
  - title: "Enable your tenant for Work IQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq"
    kind: "learn"
  - title: "Plan licensing and cost"
    url: "https://learn.microsoft.com/plugins/cost-considerations"
    kind: "learn"
  - title: "Migrate agentic retrieval workflows to Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/migrate-retrieval-api"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "People and workplace intelligence in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/social-intel-concept-overview"
    kind: "learn"
  - title: "Use people data connectors with Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/graph/peopleconnectors"
    kind: "learn"
  - title: "Enriching and customizing your organization's profile cards"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards"
    kind: "learn"
  - title: "Which users can use Work IQ API, and their monthly and per-user Copilot Credit limits (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["work-iq","m365-copilot-work-iq-apis-remote-mcp-server-support","user-profiles","spending-policies","m365-copilot-work-iq-apis-pay-as-you-go-usage"]
controls:
  - governs: "Whether the Work IQ MCP policy layer is on for the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Policy"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    api: null
    note: "Tenant-wide on/off only in the initial release; changes can take up to 24 hours to apply."
  - governs: "Which users can use Work IQ API, and their monthly and per-user Copilot Credit limits"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > Add spending policy"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "In the wizard, select the agents and services and set limits. The request body sets periodLimit and perUserLimit. Beta API."
  - governs: "Blocking the /people profile paths separately from the rest of Work IQ MCP"
    scope: "tenant"
    ui: null
    api: null
    note: "The Work IQ MCP policy evaluates resource paths, but only a tenant-wide on/off state is documented for administrators."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-12-12"
    note: "New briefing on the planned Work IQ MCP people paths for reading full Microsoft 365 enterprise profiles."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 56
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "d5108e5a652784cd2ea4d3981ccfcf5c"
---

## What's changing

Microsoft plans to add three resource paths to Work IQ, `/people/me`, `/people/byEmail` and `/people/byObjectId`, so that the Work IQ MCP (Model Context Protocol) server can read the full Microsoft 365 profile of enterprise users. The roadmap item says this is to "provide enhanced responses and experiences". Microsoft Learn does not describe these three paths yet, so what follows about the feature itself is the roadmap's description.

Work IQ MCP exposes a small set of generic tools, such as `fetch`, that act on resource paths, and its entity model already lists "People and profile data" as an entity category. Learn says agents discover supported paths and schemas at runtime, and that new resources are added as paths rather than as separate tools. That suggests agents already connected to Work IQ MCP could reach the new paths without being rebuilt, but Microsoft has not stated whether the paths are available on arrival or need an administrator to allow them.

The roadmap record lists the item as In development, targeted for December CY2026, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

The Microsoft 365 profile is, in Microsoft's words, the information that can be viewed by other users within the tenant about a person, and it can include HR data brought in through people data connectors, which Learn says is visible to all users in the tenant by default. Today a person sees that on a profile card one colleague at a time. With lookups by email and object ID, an agent or coding assistant can pull the same profiles programmatically, for any colleague the signed-in user can see, which makes profile quality and what is stored in profiles a question for whoever governs Work IQ.

Microsoft has not stated what happens on arrival. Plan on the basis that agents already using Work IQ MCP may start calling these paths, and that each call is metered usage in Copilot Credits.

## Risk assessment

**Data exposure**
- Lookups by `/people/byEmail` and `/people/byObjectId` let an agent read colleagues' full profiles. Work IQ actions are user-scoped, so a request reaches only what the signed-in user may see; the risk is bulk collection of data that is visible one profile at a time today.
- People data imported through Copilot connectors is stored in the Microsoft 365 profile and is visible to all users in the tenant by default, so HR fields added that way are likely in reach. Confirm which properties the "full rich enterprise profile" returns.
- Hiding a property on profile cards does not stop it appearing in other Microsoft 365 experiences, according to the profile cards page, so profile card settings are not a control over Work IQ.

**Security & identity**
- Work IQ MCP authenticates with Microsoft Entra ID and runs with the signed-in user's permissions. Apps need the WorkIQ.Read or WorkIQ.Act delegated permission, both marked as requiring admin consent, so admin consent remains the gate for which apps can call Work IQ at all.

**Autonomy & actions**
- The new paths are reads. The Work IQ MCP default policy blocks mutation operations, which does not apply to reads; its documented guardrails include bounding collection reads to reduce large-scale data extraction risk.

**Change & support**
- Agents that start using the new paths may give answers drawn from profile fields users did not expect, such as skills or HR attributes. Expect questions about why an agent knows a detail and how to correct it.

## Cost and licensing

- **Licence.** The Work IQ overview says Work IQ API endpoints, including the remote MCP server, are independent of Microsoft 365 Copilot licensing and available through usage-based billing. For Microsoft 365 Copilot licensed users, Work IQ is available in Microsoft 365 Copilot experiences and agents and is subject to usage-based billing for custom and third-party agents; users without that licence are billed on usage.
- **Meter.** Work IQ API usage consumes Copilot Credits shared with other eligible services, such as Copilot Cowork and Copilot Studio agents (Plan licensing and cost page). A Microsoft 365 Copilot licence does not replenish the Work IQ API credit balance. See [Copilot Credits](/concepts/copilot-credits/).
- **Limits.** Spending policies in the Microsoft 365 admin center set which users can use Work IQ API and their monthly and per-user limits (see the controls table). Learn says retries will not resolve an exhausted spending limit, and that spending limits still apply when pay-as-you-go billing lets usage continue after prepaid credits run out.
- **Prerequisites.** Enabling Work IQ needs a usage-based billing plan with an Azure subscription and resource group assigned, and a Global Administrator for the one-time setup.
- **Not yet published.** A credit rate for calls to the people paths.

## Scope

- **Who:** users of agents, apps and coding assistants connected to Work IQ MCP; the profiles reached are those of enterprise users in the tenant that the signed-in user can see.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant), Web, as the roadmap record lists them.
- **Prerequisites:** Work IQ enabled in the tenant (the Work IQ service principal, created automatically on first use), an app with admin consent for WorkIQ.Read or WorkIQ.Act, and users covered by a spending policy that includes Work IQ API.
- **Roles:** Global Administrator for the one-time Work IQ setup; the Work IQ MCP policy page asks for an account with permission to manage tenant-level Work IQ or Copilot settings and names no specific role.
- **Rollout:** In development, targeted for December CY2026.

## Governance guidance

### Before rollout
- Check the Work IQ MCP policy state in the Microsoft 365 admin center (Agents > Tools > Work IQ MCP > Policy) and decide whether the tenant-wide policy should be on.
- Review which security groups are covered by spending policies that include Work IQ API, and set monthly and per-user Copilot Credit limits for them.
- Ask the owners of people data connectors which HR attributes they write into Microsoft 365 profiles, since agents may now read them in full.

### At rollout
- Confirm with Microsoft or in Message center whether the default Work IQ MCP policy allows the `/people` paths before telling makers they are available.
- Allow up to 24 hours for a Work IQ MCP policy change to apply across the tenant before testing.
- Tell makers of Work IQ-connected agents that the people paths return richer profile data and should be used for single lookups, not directory exports.

### After rollout
- Watch Copilot Credit consumption against Work IQ API spending policies for a rise after agents adopt the people paths.
- Review user questions about what agents reveal from profiles, and route corrections to the source system for each property.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Work IQ MCP policy layer is on for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Tenant-wide on/off only in the initial release; changes can take up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can use Work IQ API, and their monthly and per-user Copilot Credit limits</strong><br><small>Group</small><br><small class="controls__note">In the wizard, select the agents and services and set limits. The request body sets periodLimit and perUserLimit. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › Add spending policy <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Blocking the /people profile paths separately from the rest of Work IQ MCP</strong><br><small>Tenant</small><br><small class="controls__note">The Work IQ MCP policy evaluates resource paths, but only a tenant-wide on/off state is documented for administrators.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Work IQ MCP policy is tenant-wide in its initial release: Learn says per-user, per-app, per-agent and scenario-specific policy templates are not part of the initial control surface. It evaluates the resource path of each request, including people resource paths, but the admin center documents only an on/off state, so a setting that blocks the `/people` paths alone is not documented. Policy never grants access beyond what the signed-in user can already reach.

Spending policies govern credits, not data: removing Work IQ API from a group's spending policy stops that group's Work IQ usage altogether. Admin consent to the WorkIQ.Read and WorkIQ.Act permissions decides which apps can call Work IQ at all; see [App consent](/concepts/app-consent/). Profile card visibility settings do not govern what Work IQ returns.

## Open questions

- Does the default Work IQ MCP policy allow the `/people/me`, `/people/byEmail` and `/people/byObjectId` paths on arrival, or must an administrator allow them? Watch Message center and the Policy governance for Work IQ MCP page.
- Which profile properties make up the "full rich enterprise profile", and does it include attributes imported through people data connectors?
- Will the Work IQ MCP policy gain a setting to block the people paths, or lookups of other users, separately from the rest of Work IQ MCP?
- How many Copilot Credits does a call to a people path consume?
- Where do the logged Work IQ tool invocations appear for audit, and do they record which profile was looked up?

<!-- rationale
risk: Medium. Agents can look up any colleague's full profile by email or object ID; access is limited to what the signed-in user may see, but the documented Work IQ MCP policy control is a tenant-wide on or off.
cost: Variable. Work IQ API usage, including the remote MCP server, is billed in Copilot Credits through usage-based billing; no rate specific to the people paths is given.
impact: Medium. Makers and users of agents and coding assistants connected to Work IQ MCP notice richer people answers; other users see no change.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} sets which users can use Work IQ API as well as their limits. | Found: The following properties can be updated: displayName, periodLimit, perUserLimit, and billingMethods. | Fix: Narrow controls[1].governs and the matching rendered row to 'Monthly policy and per-user Copilot Credit limits for users already covered by a Work IQ API spending policy'. Keep the PATCH call, and add to its note: 'This operation updates limits on an existing policy; it does not select users or services.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
- [contradicted, blocker] Risk assessment: Security & identity; Governance controls / applicability: Consent to WorkIQ.Read or WorkIQ.Act decides which apps can call Work IQ at all. | Found: Add the delegated WorkIQAgent.Ask permission to the existing client application. Grant tenant-wide admin consent. | Fix: Replace the broad app-access statements in Risk assessment and Governance controls with 'WorkIQ.Read and WorkIQ.Act require administrator consent; other Work IQ operations can use different permissions, including WorkIQAgent.Ask.' The permissions reference already cited documents all three. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/migrate-retrieval-api
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure / behaviour: Today the profile data is visible one colleague at a time, in contrast to the new programmatic access. | Found: Copilot uses this complete person data for reasoning and searching for people based on the full set of person data known in Microsoft 365. | Fix: Replace 'Today a person sees that on a profile card one colleague at a time' with 'Profile cards already show key people information, and Copilot already reasons and searches over complete person data.' In Risk assessment replace 'the risk is bulk collection of data that is visible one profile at a time today' with 'the risk is bulk collection through the new lookup paths'. | Source: https://learn.microsoft.com/graph/social-intel-concept-overview
- [contradicted, blocker] Cost and licensing: Not yet published; Open questions; rationale: cost / absence: No published credit rate covers calls to the new people paths. | Found: Work IQ API consumption consists of two parts: variable charge for query-style consumption (grounding, retrieval, and reasoning) and a static usage component for actions and tools invoked through Work IQ. Static | Work IQ Tool API | 0.1 Copilot Credits per API call | Fix: Replace the unpublished-rate bullet with 'Microsoft publishes a general Work IQ Tool API rate of 0.1 Copilot Credits per API call; no documentation specifically describing billing for the three new people paths was found.' Cite https://www.microsoft.com/licensing/news/work-iq-general-availability. Use the same qualification in the cost rationale, and change the rate question to 'Does the general Work IQ Tool API rate apply unchanged to the new people paths?' | Source: https://www.microsoft.com/licensing/news/work-iq-general-availability
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Copilot > Cost Management > Configuration > Add spending policy in the Microsoft 365 admin center leads to the spending-policy configuration workflow. | Found: In the Microsoft 365 admin center, go to Copilot > Cost Management. Select the Configuration tab and then select + Add spending policy. | Fix: Extend the path to 'Copilot > Cost Management > Configuration > Add spending policy > Identity > Select agents and services > Set limits and alerts' to show the identity-policy choice and the configuration steps documented at https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits. | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits
- [supported, minor] Governance controls / applicability: Removing Work IQ API from a group's spending policy stops that group's Work IQ usage altogether. | Found: To stop Work IQ usage for only the migration cohort, remove Work IQ API from that cohort's spending policy or remove the cohort from the policy. | Fix: Qualify the sentence as 'To stop a group's direct Work IQ API usage, exclude Work IQ API from every applicable spending policy, including the default policy; excluding it from one policy does not exclude it from others.' Cite https://learn.microsoft.com/plugins/cost-considerations, whose shared-credit controls explicitly give this qualification. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/migrate-retrieval-api
-->
