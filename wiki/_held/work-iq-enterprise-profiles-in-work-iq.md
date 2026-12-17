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
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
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
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Microsoft Work IQ general availability: release details and features (June 16, 2026)"
    url: "https://www.microsoft.com/licensing/news/work-iq-general-availability"
    kind: "blog"
  - title: "Work IQ in Copilot Studio (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq"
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
    note: "Initial policy controls are tenant-scoped; per-user, per-app, per-agent and scenario-specific policy templates are not part of the initial surface. Changes can take up to 24 hours to apply."
  - governs: "Monthly policy and per-user Copilot Credit limits for users already covered by a Work IQ API spending policy"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Spending limits"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Select the existing policy and edit Spending limits. The request body sets periodLimit and perUserLimit. Beta API. This operation updates limits on an existing policy; it does not select users or services."
  - governs: "Blocking the /people profile paths separately from the rest of Work IQ MCP"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft has not documented a UI setting or API operation specifically for blocking these three new people paths."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-17"
roadmapModified: "2026-12-17T00:01:35"
changes:
  - date: "2026-12-12"
    note: "New briefing on the planned Work IQ MCP people paths for reading full Microsoft 365 enterprise profiles."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: spending-policy API row narrowed to limits on existing policies; consent wording now names WorkIQAgent.Ask; profile-access comparison reworded; added the published Work IQ Tool API rate."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: the Work IQ MCP policy is no longer described as on/off only; the gap is narrowed to blocking the three people paths. The spending-limit path now edits an existing policy; noted Copilot Studio's write-operations default."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Corrected: action is now Review, as no source says existing behaviour changes; the spending-policy checklist step now covers limits for users already in a Work IQ API policy; target date updated to January CY2027 to match the roadmap."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-17"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "36665645850d94266fb9830d308fd4ab"
---

## What's changing

Microsoft plans to add three resource paths to Work IQ, `/people/me`, `/people/byEmail` and `/people/byObjectId`, so that the Work IQ MCP (Model Context Protocol) server can read the full Microsoft 365 profile of enterprise users. The roadmap item says this is to "provide enhanced responses and experiences". Microsoft Learn does not describe these three paths yet, so what follows about the feature itself is the roadmap's description.

Work IQ MCP exposes a small set of generic tools, such as `fetch`, that act on resource paths, and its entity model already lists "People and profile data" as an entity category. Learn says agents discover supported paths and schemas at runtime, and that new resources are added as paths rather than as separate tools. That suggests agents already connected to Work IQ MCP could reach the new paths without being rebuilt, but Microsoft has not stated whether the paths are available on arrival or need an administrator to allow them.

The roadmap record lists the item as In development, targeted for January CY2027, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

The Microsoft 365 profile is, in Microsoft's words, the information that can be viewed by other users within the tenant about a person, and it can include HR data brought in through people data connectors, which Learn says is visible to all users in the tenant by default. Profile cards already show key people information, and Copilot already reasons and searches over complete person data. With lookups by email and object ID, an agent or coding assistant can pull the same profiles programmatically, for any colleague the signed-in user can see, which makes profile quality and what is stored in profiles a question for whoever governs Work IQ.

Microsoft has not stated what happens on arrival. Plan on the basis that agents already using Work IQ MCP may start calling these paths, and that each call is metered usage in Copilot Credits.

## Risk assessment

**Data exposure**
- Lookups by `/people/byEmail` and `/people/byObjectId` let an agent read colleagues' full profiles. Work IQ actions are user-scoped, so a request reaches only what the signed-in user may see; the risk is bulk collection through the new lookup paths.
- People data imported through Copilot connectors is stored in the Microsoft 365 profile and is visible to all users in the tenant by default, so HR fields added that way are likely in reach. Confirm which properties the "full rich enterprise profile" returns.
- Hiding a property on profile cards does not stop it appearing in other Microsoft 365 experiences, according to the profile cards page, so profile card settings are not a control over Work IQ.

**Security & identity**
- Work IQ MCP authenticates with Microsoft Entra ID and runs with the signed-in user's permissions. WorkIQ.Read and WorkIQ.Act require administrator consent; other Work IQ operations can use different permissions, including WorkIQAgent.Ask.

**Autonomy & actions**
- The new paths are reads. The Work IQ MCP default policy blocks mutation operations, which does not apply to reads; its documented guardrails include bounding collection reads to reduce large-scale data extraction risk. The [Copilot Studio Work IQ page](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq#work-iq-key-features) separately says write operations are on by default, subject to organisational permissions and policies.

**Change & support**
- Agents that start using the new paths may give answers drawn from profile fields users did not expect, such as skills or HR attributes. Expect questions about why an agent knows a detail and how to correct it.

## Cost and licensing

- **Licence.** The Work IQ overview says Work IQ API endpoints, including the remote MCP server, are independent of Microsoft 365 Copilot licensing and available through usage-based billing. For Microsoft 365 Copilot licensed users, Work IQ is available in Microsoft 365 Copilot experiences and agents and is subject to usage-based billing for custom and third-party agents; users without that licence are billed on usage.
- **Meter.** Work IQ API usage consumes Copilot Credits shared with other eligible services, such as Copilot Cowork and Copilot Studio agents (Plan licensing and cost page). A Microsoft 365 Copilot licence does not replenish the Work IQ API credit balance. See [Copilot Credits](/concepts/copilot-credits/).
- **Limits.** Spending policies in the Microsoft 365 admin center set which users can use Work IQ API and their monthly and per-user limits (see the controls table). Learn says retries will not resolve an exhausted spending limit, and that spending limits still apply when pay-as-you-go billing lets usage continue after prepaid credits run out.
- **Prerequisites.** Enabling Work IQ needs a usage-based billing plan with an Azure subscription and resource group assigned, and a Global Administrator for the one-time setup.
- **Rate.** Microsoft publishes a general Work IQ Tool API rate of 0.1 Copilot Credits per API call ([Work IQ general availability announcement](https://www.microsoft.com/licensing/news/work-iq-general-availability)); no billing documentation specific to the three new people paths is published at the time of writing (December 2026).

## Scope

- **Who:** users of agents, apps and coding assistants connected to Work IQ MCP; the profiles reached are those of enterprise users in the tenant that the signed-in user can see.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant), Web, as the roadmap record lists them.
- **Prerequisites:** Work IQ enabled in the tenant (the Work IQ service principal, created automatically on first use), an app with admin consent for WorkIQ.Read or WorkIQ.Act, and users covered by a spending policy that includes Work IQ API.
- **Roles:** Global Administrator for the one-time Work IQ setup; the Work IQ MCP policy page asks for an account with permission to manage tenant-level Work IQ or Copilot settings and names no specific role.
- **Rollout:** In development, targeted for January CY2027.

## Governance guidance

### Before rollout
- Check the Work IQ MCP policy state in the Microsoft 365 admin center (Agents > Tools > Work IQ MCP > Policy) and decide whether the tenant-wide policy should be on.
- Set monthly and per-user Copilot Credit limits for users already covered by a Work IQ API spending policy.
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
<tr><td data-label="Control"><strong>Whether the Work IQ MCP policy layer is on for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Initial policy controls are tenant-scoped; per-user, per-app, per-agent and scenario-specific policy templates are not part of the initial surface. Changes can take up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Monthly policy and per-user Copilot Credit limits for users already covered by a Work IQ API spending policy</strong><br><small>Group</small><br><small class="controls__note">Select the existing policy and edit Spending limits. The request body sets periodLimit and perUserLimit. Beta API. This operation updates limits on an existing policy; it does not select users or services.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Spending limits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Blocking the /people profile paths separately from the rest of Work IQ MCP</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft has not documented a UI setting or API operation specifically for blocking these three new people paths.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Initial policy controls are tenant-scoped; per-user, per-app, per-agent and scenario-specific policy templates are not part of the initial surface. The policy evaluates the resource path of each request, including people resource paths, but Microsoft has not documented a UI setting or API operation specifically for blocking these three new people paths. Policy never grants access beyond what the signed-in user can already reach.

Spending policies govern credits, not data: to stop a group's direct Work IQ API usage, exclude Work IQ API from every applicable spending policy, including the default policy; excluding it from one policy does not exclude it from others. WorkIQ.Read and WorkIQ.Act require administrator consent; other Work IQ operations can use different permissions, including WorkIQAgent.Ask. See [App consent](/concepts/app-consent/). Profile card visibility settings do not govern what Work IQ returns.

## Open questions

- Does the default Work IQ MCP policy allow the `/people/me`, `/people/byEmail` and `/people/byObjectId` paths on arrival, or must an administrator allow them? Watch Message center and the Policy governance for Work IQ MCP page.
- Which profile properties make up the "full rich enterprise profile", and does it include attributes imported through people data connectors?
- Will the Work IQ MCP policy gain a setting to block the people paths, or lookups of other users, separately from the rest of Work IQ MCP?
- Does the general Work IQ Tool API rate apply unchanged to the new people paths?
- Where do the logged Work IQ tool invocations appear for audit, and do they record which profile was looked up?

<!-- rationale
risk: Medium. Agents can look up any colleague's full profile by email or object ID; access is limited to what the signed-in user may see, but Microsoft has not documented a UI setting or API operation specifically for blocking these three new people paths.
cost: Variable. Work IQ API usage, including the remote MCP server, is billed in Copilot Credits through usage-based billing; Microsoft publishes a general Work IQ Tool API rate of 0.1 Copilot Credits per API call, but no billing documentation specific to the people paths.
impact: Medium. Makers and users of agents and coding assistants connected to Work IQ MCP notice richer people answers; other users see no change.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Scope: Prerequisites / role: Using the new people paths requires an app with administrator consent for WorkIQ.Read or WorkIQ.Act. | Found: Searched: Work IQ people WorkIQ.Read permissions; Work IQ fetch WorkIQ.Read; Work IQ MCP quickstart required delegated permissions entity tools. Read permissions reference, MCP overview and tool reference; none assigns required scopes to these new people paths. | Fix: Remove 'an app with admin consent for WorkIQ.Read or WorkIQ.Act' from Scope prerequisites. Retain the general, documented statements about administrator consent in Security & identity and Governance controls; do not present them as confirmed prerequisites for the three new paths.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / default: The separate Copilot Studio Work IQ page says write operations are on by default, subject to organizational permissions and policies. | Found: [This article is prerelease documentation and is subject to change.] ... Write operations are on by default, subject to those permissions and policies. | Fix: Replace the final sentence of Autonomy & actions with: 'The prerelease Copilot Studio Work IQ documentation separately says write operations are on by default, subject to organisational permissions and policies.' Keep its existing link. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq
- [supported, minor] Scope: Prerequisites / licensing: Users need coverage under a spending policy that includes Work IQ API. | Found: Set up usage-based billing for Copilot Credits and assign the migration users to a spending policy that includes Work IQ API. | Fix: Narrow the final Scope prerequisite to 'for direct Work IQ API callers, users covered by a spending policy that includes Work IQ API.' The already cited https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq separately states 'A separate spending policy isn't required for Work IQ.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/migrate-retrieval-api
-->
