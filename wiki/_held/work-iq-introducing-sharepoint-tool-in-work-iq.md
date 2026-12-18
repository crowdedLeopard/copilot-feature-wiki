---
title: "Work IQ: SharePoint Tools let custom agents and apps read and change SharePoint content"
slug: "work-iq-introducing-sharepoint-tool-in-work-iq"
roadmapId: 570156
topic: "copilot-studio"
products: ["Work IQ","Microsoft Copilot (Microsoft 365)"]
summary: "Developers' agents and apps can use the tools behind Copilot in SharePoint through Work IQ, billed in Copilot Credits. Nothing reaches users until an admin enables Work IQ and consents to the app's scopes."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "October CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft's Work IQ overview says Work IQ API access is independent of Microsoft 365 Copilot licensing and available through usage-based billing in Copilot Credits. Microsoft's Work IQ licensing announcement publishes 0.1 Copilot Credits per API call for Work IQ Tool API; query-style Chat and Context consumption is variable. No separate SharePoint Tools rate is published."
audiences: ["m365-admin","security","finops","service-owner"]
tags: ["work-iq","sharepoint","copilot-in-sharepoint","mcp","tools","write-actions","app-consent","copilot-credits","spending-policies","usage-based-billing"]
sources:
  - title: "Microsoft 365 Roadmap 570156"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570156"
    kind: "roadmap"
  - title: "SharePoint Tools for Work IQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/sharepoint-iq"
    kind: "learn"
  - title: "Work IQ API permissions reference"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/permissions"
    kind: "learn"
  - title: "Enable your tenant for Work IQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq"
    kind: "learn"
  - title: "Policy governance for Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    kind: "learn"
  - title: "Work IQ MCP tool reference"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/tool-reference"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Microsoft 365 Copilot Cost Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/overview"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Grant tenant-wide admin consent to an application"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    kind: "learn"
  - title: "SharePoint reference (preview)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/mcp-sharepoint-tools"
    kind: "learn"
  - title: "Update spendingPolicyServiceSetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-update"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Microsoft Work IQ general availability: release details and features (June 16, 2026)"
    url: "https://www.microsoft.com/licensing/news/work-iq-general-availability"
    kind: "docs"
videos: []
related: ["work-iq","m365-copilot-work-iq-apis-remote-mcp-server-support","m365-copilot-work-iq-apis-pay-as-you-go-usage","spending-policies","m365-copilot-copilot-in-sharepoint"]
controls:
  - governs: "Whether Work IQ is enabled in the tenant (Work IQ service principal created)"
    scope: "tenant"
    ui: null
    api:
      kind: "azure-cli"
      call: "az ad sp create --id fdcc1f02-fc51-4226-8753-f668596af7f7"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq"
    note: "One-time, by a Global Administrator. The page's admin-centre tab runs the same POST /v1.0/servicePrincipals request in Graph Explorer rather than through an admin centre setting."
  - governs: "Which apps may use WorkIQ.Read or WorkIQ.Act to reach SharePoint Tools"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > All applications > application > Security > Permissions > Grant admin consent"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    api:
      kind: "graph"
      call: "POST /v1.0/oauth2PermissionGrants"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    note: "Both scopes need admin consent; the body sets scope and consentType. Consent lets all users in unless the app requires user assignment. Cloud Application, Application or AI Administrator can grant it."
  - governs: "Work IQ MCP policy on or off for the tenant, including whether write operations are allowed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Policy"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    api: null
    note: "Tenant-level only in the initial release; write operations are blocked by default. Changes can take up to 24 hours to apply."
  - governs: "Whether users in a spending policy can consume Copilot Credits on Work IQ API"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Agents and services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings/{serviceId}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-update"
    note: "The request body sets state; disabled retains the service entry in a disabled state; disabling the last enabled service is refused with 409 atLeastOneServiceRequired. Auto-apply new services is on by default for new policies."
  - governs: "Monthly policy limit and per-user limit for Copilot Credits spent on Work IQ API"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Spending limits"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "The request body sets periodLimit and perUserLimit. Users who hit a limited monthly budget lose access until credits reset on the first of the month."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:55:00"
changes:
  - date: "2026-12-05"
    note: "New briefing: SharePoint Tools for Work IQ in public preview, with consent, Work IQ MCP policy and spending policy controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: added Microsoft's published Work IQ Tool API rate of 0.1 Copilot Credits per call, fixed what disabling a spending-policy service does, and removed two checklist steps without a control row."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-18"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 79
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "c3298f61bde3f26cee0ab5ecbda2c0ad"
---

## What's changing

Microsoft is making the tools that power Copilot in SharePoint available to developers through Work IQ, so their own agents and applications can work with SharePoint and OneDrive content. The Learn page for SharePoint Tools for Work IQ says these tools "offer the same capabilities as Copilot in SharePoint" and lists scenarios that include searching site content, organising files and folders, maintaining list items, creating and deleting lists and libraries, running approvals, tracking e-signature requests, sharing files and removing access, restoring versions and deleted content, and managing knowledge bases.

The tools are exposed as resource paths under `/sharepoint` on the Work IQ MCP (Model Context Protocol) interface; an agent discovers the paths and their schemas at run time rather than loading a fixed catalogue. An app needs the `WorkIQ.Read` scope to read, or `WorkIQ.Act` to make changes, and a token with only `WorkIQAgent.Ask` does not see the `/sharepoint` paths. Both scopes require admin consent, and Work IQ must first be enabled in the tenant, so no agent reaches these tools until an administrator has done both.

The roadmap item is **In development**, with a preview date of October CY2026 and a general availability target of February CY2027, for the Worldwide (Standard Multi-Tenant) cloud on the Web. Microsoft Learn already documents SharePoint Tools as available in public preview, so what follows describes the preview. Copilot Studio's separate SharePoint MCP server (`mcp_SharePointRemoteServer`) is a legacy tool and is not this feature.

## Why it matters

The change matters because it puts the write side of Copilot in SharePoint within reach of code the organisation does not control: an app granted `WorkIQ.Act` can, on a user's behalf, share a file by link, remove someone's direct access or delete a document library. The guardrails sit in three places an admin owns: consent to the scopes in Microsoft Entra, the Work IQ MCP policy in the Microsoft 365 admin center, and the user's own SharePoint permissions, which the scopes never exceed.

Work IQ has to be enabled and an app's `WorkIQ.Read` or `WorkIQ.Act` scope consented before any agent can reach these paths, so a tenant that has done neither sees no change. A tenant that has already enabled Work IQ and consented one of those scopes for an app should expect that app to discover the `/sharepoint` paths. The decision point comes when a developer or vendor asks for consent to `WorkIQ.Act`. Treat that request as a request for delegated write access to SharePoint for every user of the app, and budget for it as Copilot Credit consumption.

## Risk assessment

**Data exposure**
- `WorkIQ.Read` lets an app read whatever SharePoint and OneDrive content the signed-in user can reach, including recent and shared files. Sites that are overshared today become reachable to any consented app the user runs; scopes do not widen access beyond the user's permissions.
- `WorkIQ.Act` scenarios include sharing files through links and email notifications, so an agent can extend access to content without the user opening SharePoint. The default policy's control areas include whether collection reads are bounded to reduce large-scale data extraction risk; exact policy behaviour can depend on tenant configuration.

**Security & identity**
- The scopes are permissions on behalf of the signed-in user and need admin consent. Tenant-wide consent lets all users use the app unless the app is set to require user assignment in Microsoft Entra.
- The forthcoming Work IQ CLI v2 application will carry the new scopes; its sign-in and consent guidance is still pending, so expect a consent request for it.

**Autonomy & actions**
- Write requests (create, update, delete and actions such as approving or cancelling) are blocked by default by the Work IQ MCP policy layer. Admins can enable supported write scenarios through tenant policy, which applies across the tenant; per-app or per-agent policy templates are not part of the initial release.

**Change & support**
- Microsoft says the exact paths and parameters evolve and asks developers not to hard-code them, so custom integrations may change behaviour between releases. Policy changes can take up to 24 hours to apply, which affects troubleshooting of denied requests.

## Cost and licensing

**Licence.** The Work IQ overview states that Work IQ API access is independent of Microsoft 365 Copilot licensing and available through usage-based billing. For Microsoft 365 Copilot licensed users, Work IQ is subject to usage-based billing for custom and third-party agents; users without a Copilot licence are billed on usage.

**Meter.** Usage consumes Copilot Credits from the shared tenant pool. "Work IQ API for custom apps and agents" is one of the services managed in **Copilot > Cost management** in the Microsoft 365 admin center. Enabling Work IQ requires a usage-based billing plan set up in Copilot Studio with an Azure subscription and resource group assigned.

**Rate.** Microsoft publishes a static rate of 0.1 Copilot Credits per API call for Work IQ Tool API, covering actions and tools invoked through Work IQ; query-style Chat and Context consumption is variable ([Microsoft's Work IQ general availability licensing announcement](https://www.microsoft.com/licensing/news/work-iq-general-availability)).

**Limits.** Spending policies set who can consume Work IQ API and up to how much (controls table, rows 4 and 5). When users hit a limited monthly budget they lose access to agents and services until credits reset on the first of the month. The spending policy page sets a minimum per-user monthly limit of 2,000 credits, and a policy uses prepaid credits before pay-as-you-go. The **Auto-apply new services** toggle is on by default, so existing policies may already cover Work IQ API.

**Not yet published.** No separate SharePoint Tools rate is published; the Work IQ overview says cost varies with usage and points to Microsoft's Work IQ licensing page.

## Scope

- **Who:** agents and applications built by developers or vendors, acting for signed-in users who already have SharePoint or OneDrive access to the content.
- **Roles:** a Global Administrator for the one-time Work IQ enablement; Cloud Application Administrator, AI Administrator or Application Administrator (or Privileged Role Administrator) to grant admin consent; Billing Administrators and Global Administrators to create spending policies through the API.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record.
- **Platform:** Web, per the roadmap record.
- **Status:** public preview on Learn; roadmap preview October CY2026, general availability target February CY2027.
- **Prerequisites:** Work IQ enabled in the tenant, a usage-based billing plan, and an app holding `WorkIQ.Read` or `WorkIQ.Act`.

## Governance guidance

### Before rollout
- Check whether the Work IQ service principal already exists in the tenant, and decide who may run the one-time enablement.
- List enterprise apps that already hold Work IQ scopes in Microsoft Entra, since any app granted `WorkIQ.Read` or `WorkIQ.Act` will discover the `/sharepoint` paths.
- Confirm the Work IQ MCP policy state under Agents > Tools > Work IQ MCP > Policy and keep write operations blocked unless a business case needs them.
- Review which spending policies include Work IQ API, and turn off **Auto-apply new services** where a policy should not pick it up.

### At rollout
- Grant `WorkIQ.Read` before `WorkIQ.Act`.
- Create an identity-based spending policy for the pilot group with Work IQ API selected and a monthly limit.
- Tell site owners that consented agents can share files and change lists with the user's own permissions.

### After rollout
- Re-check the Work IQ MCP policy after any change, allowing up to 24 hours for it to apply.
- Revisit consent when the Work IQ CLI v2 application and general availability arrive.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Work IQ is enabled in the tenant (Work IQ service principal created)</strong><br><small>Tenant</small><br><small class="controls__note">One-time, by a Global Administrator. The page's admin-centre tab runs the same POST /v1.0/servicePrincipals request in Graph Explorer rather than through an admin centre setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Azure CLI</strong><br><code>az ad sp create --id fdcc1f02-fc51-4226-8753-f668596af7f7</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps may use WorkIQ.Read or WorkIQ.Act to reach SharePoint Tools</strong><br><small>App</small><br><small class="controls__note">Both scopes need admin consent; the body sets scope and consentType. Consent lets all users in unless the app requires user assignment. Cloud Application, Application or AI Administrator can grant it.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › All applications › application › Security › Permissions › Grant admin consent <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/oauth2PermissionGrants</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Work IQ MCP policy on or off for the tenant, including whether write operations are allowed</strong><br><small>Tenant</small><br><small class="controls__note">Tenant-level only in the initial release; write operations are blocked by default. Changes can take up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users in a spending policy can consume Copilot Credits on Work IQ API</strong><br><small>Group</small><br><small class="controls__note">The request body sets state; disabled retains the service entry in a disabled state; disabling the last enabled service is refused with 409 atLeastOneServiceRequired. Auto-apply new services is on by default for new policies.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Agents and services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings/{serviceId}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly policy limit and per-user limit for Copilot Credits spent on Work IQ API</strong><br><small>Group</small><br><small class="controls__note">The request body sets periodLimit and perUserLimit. Users who hit a limited monthly budget lose access until credits reset on the first of the month.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Spending limits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The controls layer: Work IQ enablement and Entra consent decide which apps can reach `/sharepoint` at all; the Work IQ MCP policy decides whether those apps may write; spending policies decide who can consume credits and how many. None of them widens what the signed-in user can already reach in SharePoint.

The Work IQ MCP policy is tenant-level only in the initial release, so allowing writes for one agent allows them for all. Microsoft Learn documents no Microsoft Graph operation for the Work IQ MCP policy at the time of writing (December 2026): the Copilot policy settings API supports a fixed list of settings that does not include it. Overriding a policy's billing method needs Global Administrator or Billing Administrator. See /concepts/work-iq/ and /concepts/spending-policies/.

## Open questions

- Does turning the Work IQ MCP policy off remove the default block on write operations for `/sharepoint` paths, or only the request-time evaluation? Watch the Policy governance for Work IQ MCP page.
- Which audit records show an agent's SharePoint Tools calls, and are they distinguishable from the user's own actions? Microsoft says every Work IQ tool invocation is logged but does not say where.
- Do Restricted Content Discovery and other SharePoint site restrictions on Copilot also limit what the `/sharepoint` search paths return?
- What will the Work IQ CLI v2 application be called, and which consent will it request?

<!-- rationale
risk: Medium. With WorkIQ.Act an agent can share files, remove access and delete lists or libraries as the signed-in user; admin consent and a tenant policy that blocks write operations by default gate this, but the policy is tenant-wide only.
cost: Variable. Work IQ API usage is billed through usage-based billing in Copilot Credits, managed by spending policies in Copilot > Cost Management; Microsoft publishes a general Work IQ Tool API rate of 0.1 Copilot Credits per API call, but no separate SharePoint Tools rate.
impact: Low. Only developers and the users of apps an admin has consented to notice it; custom agents and apps reach the tools through the Work IQ MCP interface.
-->

<!-- verifier-findings (2026-12-18, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / applicability: WorkIQ.Read lets an app read whatever SharePoint and OneDrive content the signed-in user can reach. | Found: These capabilities are read-only, so `WorkIQ.Read` is enough to use them. ... Files protected by encryption can't be read, so agents don't receive content from encrypted files. | Fix: Replace the first sentence of the Data exposure bullet with: 'WorkIQ.Read lets an app read SharePoint and OneDrive information within the signed-in user's permissions and applicable tenant policies, including recent and shared files; encrypted files cannot be read.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/sharepoint-iq
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Scope; Governance controls / applicability: An administrator must separately enable Work IQ before an agent can reach these tools. | Found: An organization administrator must [enable Work IQ in your organization](enable-work-iq) before these permissions can be used by applications. | Fix: Qualify the separate enablement assertion in each named location: 'The permissions reference requires administrator enablement; the Work IQ MCP overview says the service principal is created automatically on first use, with manual provisioning needed in some cases. Both scopes require admin consent.' Cite https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview, which states: 'The Work IQ service principal is created automatically in the tenant when you use Work IQ for the first time.' Keep admin-opt-in because the scopes still require admin consent. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/permissions
- [supported, minor] controls[3].api; controls[3].note; Governance controls table / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings/{serviceId} changes service access using the state property. | Found: PATCH /copilot/costManagement/spendingPolicies/{id}/serviceSettings/{serviceId} The `state` property can be updated. APIs under the `/beta` version are subject to change. Use of these APIs in production applications is not supported. | Fix: Append to controls[3].note and the matching rendered note: 'This Microsoft Graph API is beta; Microsoft does not support its use in production applications.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-update
- [supported, minor] controls[4].api; controls[4].note; Governance controls table / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} updates policy and per-user limits using periodLimit and perUserLimit. | Found: PATCH /copilot/costManagement/spendingPolicies/{id} The following properties can be updated: `displayName`, `periodLimit`, `perUserLimit`, and `billingMethods`. Use of these APIs in production applications is not supported. | Fix: Append to controls[4].note and the matching rendered note: 'This Microsoft Graph API is beta; Microsoft does not support its use in production applications.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
-->
