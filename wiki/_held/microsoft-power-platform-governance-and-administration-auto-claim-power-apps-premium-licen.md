---
title: "Power Platform: auto-claim assigns Power Apps Premium licences for Copilot Managed Runtime app launches"
slug: "microsoft-power-platform-governance-and-administration-auto-claim-power-apps-premium-licen"
roadmapId: 583236
topic: "power-platform"
products: ["Microsoft Power Platform governance and administration"]
summary: "Where a Power Apps Premium auto-claim policy is on, launching a Copilot Managed Runtime app will assign a licence to unlicensed users outside a runtime spending policy. It is automatic; check the policy before the February CY2027 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Running an app on Copilot Managed Runtime needs a Power Apps Premium licence or Copilot Credits through a spending policy that includes Copilot Managed Runtime, at 0.1 Copilot Credits per API call. This change assigns Premium licences from the tenant's pool."
audiences: ["m365-admin","power-platform-admin","finops"]
tags: ["power-apps","copilot-managed-runtime","auto-claim-policies","licensing","spending-policies","copilot-credits","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 583236"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583236"
    kind: "roadmap"
  - title: "Manage licensing and Copilot Credits for apps on Copilot Managed Runtime"
    url: "https://learn.microsoft.com/copilot/managed-runtime/admin/apps/licensing-credits"
    kind: "learn"
  - title: "Auto-claim policies for Power Apps licenses"
    url: "https://learn.microsoft.com/power-platform/admin/auto-claim-licensing"
    kind: "learn"
  - title: "Manage auto-claim policies in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-auto-claim-policies"
    kind: "learn"
  - title: "Microsoft 365 Copilot Cost Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/overview"
    kind: "learn"
  - title: "Create spendingPolicyServiceSetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
videos: []
related: ["spending-policies","copilot-credits","licensing","managed-environments"]
controls:
  - governs: "Whether a Power Apps auto-claim policy assigns licences, including on Copilot Managed Runtime app launches"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Auto-claim policy > policy > Turn this policy on or off"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-auto-claim-policies"
    api: null
    note: "Turning a policy off stops new claims; users who already claimed a licence keep it. Applies to launches per the roadmap item."
  - governs: "Whether users can auto-claim licences at all in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > User owned apps and services > Let users auto-claim licenses the first time they sign in"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-auto-claim-policies"
    api: null
    note: "Turns the auto-claim policy feature off for the organisation."
  - governs: "Which users a Copilot Managed Runtime spending policy covers, and so are not assigned a licence by auto-claim"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Configuration > + Add spending policy > Select agents and services > Copilot Managed Runtime"
      docs: "https://learn.microsoft.com/copilot/managed-runtime/admin/apps/licensing-credits"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "Adds a service to an existing spending policy; the request body sets serviceId and state. Beta API, subject to change."
  - governs: "Whether auto-claim also assigns licences to users covered by a Copilot Managed Runtime spending policy"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap item states this setting will be available at release."
  - governs: "Which users were assigned a licence by an auto-claim policy"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Auto-claim policy > View report"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-auto-claim-policies"
    api: null
    note: "The report lists licences assigned from each policy in the last 90 days."
confidence: "medium"
created: "2026-12-19"
updated: "2026-12-19"
roadmapModified: "2026-12-18T23:15:16"
changes:
  - date: "2026-12-19"
    note: "New briefing: auto-claim of Power Apps Premium licences extends to Copilot Managed Runtime app launches, targeted for February CY2027."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-19"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 61
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "39b95d203cb661023e6388faf1125a2e"
---

## What's changing

Microsoft plans to extend the Power Apps Premium auto-claim policy so that it also assigns a licence when a user launches an app on Copilot Managed Runtime. The roadmap item states that this applies only to organisations that have an auto-claim policy for Power Apps Premium turned on in the Microsoft 365 admin center. When it is on, a user who launches such an app with no licence, and who is not covered by a spending policy for Copilot Managed Runtime, is assigned a licence by the auto-claim policy.

Users covered by a Copilot Managed Runtime spending policy are not assigned a licence: the roadmap item states that their app launches continue to consume Copilot Credits, and that a setting to also assign available licences to these users will be available at release. Building apps on Copilot Managed Runtime is not affected. The roadmap states that the change happens automatically and that no admin action is required.

Microsoft Learn does not describe this change yet, so what is said here about its behaviour is the roadmap's description. Learn does document the two routes it sits between. To run an app on Copilot Managed Runtime, each user needs either a Power Apps Premium licence or inclusion in a spending policy with Copilot Managed Runtime ([Manage licensing and Copilot Credits for apps on Copilot Managed Runtime](https://learn.microsoft.com/copilot/managed-runtime/admin/apps/licensing-credits)). Learn also documents that an auto-claim policy titled **Auto-Created Policy for Power Apps** is generated automatically in some tenants: from December 2023 in tenants with managed environments, and from February 2024 in tenants that have a new Power Apps premium licence ([Auto-claim policies for Power Apps licenses](https://learn.microsoft.com/power-platform/admin/auto-claim-licensing)).

The roadmap item is In development, targeted for February CY2027, for general availability in the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

This makes Power Apps Premium licences the organisation has already bought the default way to pay for Copilot Managed Runtime app launches by users outside a runtime spending policy. Learn states that users who don't meet the credit requirements to run an app see a warning banner; after this change, the roadmap's rule means such a user is assigned a licence instead, from whatever the tenant has available. Licences held back for planned Power Apps users can therefore go to people who opened a shared app once.

If nobody acts, the roadmap states the change applies automatically wherever a Power Apps Premium auto-claim policy is on, and Learn documents that such a policy is created without admin action in some tenants, so administrators may not know they have one. Tenants that follow Microsoft's recommended start, one Copilot Managed Runtime spending policy for all users, should see little difference: those users are covered by a spending policy, so the roadmap says they keep consuming Copilot Credits until the setting promised at release is used.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a change to licence assignment only. Learn states that each person running an app still needs permissions and connections for the app's underlying data.

**Security & identity**
- Licences are assigned without an administrator approving each user. The auto-claim policy report in the Microsoft 365 admin center lists licences assigned from each policy in the last 90 days, which is where to see who received one.
- Learn's two pages give different roles for managing auto-claim policies (see the notes under the controls table), so confirm who in the organisation can change the policy.

**Autonomy & actions**
- In a tenant that uses Microsoft's Restricted approach (runtime spending policies for specific groups only), Learn states that users outside the groups are blocked. Under the roadmap's rule, those users would instead be assigned a Power Apps Premium licence when one is available, which undoes the restriction unless the auto-claim policy is turned off.
- Turning a policy off stops new claims, but users who already claimed a licence keep it.

**Change & support**
- Expect fewer blocked-user tickets from people without runtime coverage, and questions from the owner of the Power Apps Premium budget as available licences fall.
- Microsoft has not yet documented the setting the roadmap promises for users covered by a spending policy, so its name and default are unknown until release.

## Cost and licensing

**Licence a user needs.** The licensing page for Copilot Managed Runtime states that running an app, wherever it was built, needs a Power Apps Premium licence or Copilot Credits through a spending policy that includes Copilot Managed Runtime. Power Apps use rights included with Microsoft 365 or Dynamics 365 don't cover apps on Copilot Managed Runtime, and a Microsoft 365 Copilot licence on its own doesn't cover runtime ([Manage licensing and Copilot Credits for apps on Copilot Managed Runtime](https://learn.microsoft.com/copilot/managed-runtime/admin/apps/licensing-credits)).

**Meter.** Without a licence, runtime is billed at 0.1 Copilot Credits per API call (1 credit covers 10 API calls), and US$1 buys 100 Copilot Credits, per the same page. With a Power Apps Premium licence, the page states nothing is billed for normal use; API calls count toward the daily Power Platform request limits for the licence, usage above them is billed through Copilot Credits, and specialised services such as Work IQ are still charged.

**What this change does to cost.** Per the roadmap, launches by unlicensed users outside a runtime spending policy are covered by a Power Apps Premium licence from the auto-claim policy rather than by nothing. The Power Apps auto-claim page describes the auto-created policy as assigning a licence if one is available in the tenant. The roadmap item names no new charge.

**Limits.** A spending policy's per-user limit ends that user's Copilot Credit use for the month: Learn states that a user who reaches the limit doesn't fall back to another policy and can request more credits. The auto-claim policy can be turned off (controls table).

**Indirect costs.** Admin time to review the auto-claim report and to reclaim licences assigned to occasional app users.

## Scope

- **Who is affected:** per the roadmap, users in organisations with a Power Apps Premium auto-claim policy turned on who launch an app on Copilot Managed Runtime with no licence and no Copilot Managed Runtime spending policy. App building is out of scope.
- **Roles:** the Microsoft 365 page states that a Global Administrator manages auto-claim policies at the organisation level, and that User, License and Global admins can create and manage them on the **Auto-claim policy** tab; the Power Apps page states that global admin privileges are needed.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. Learn states that auto-claim policies aren't supported in US Sovereign Clouds (GCC, GCC-H, DOD).
- **Platforms:** Web.
- **Environments:** Learn documents a Power Platform admin center choice between **All Environments** and **Only Managed Environments** for the Power Apps auto-claim policy.
- **Group-based assignment:** a policy can add users to a security group instead of assigning licences directly; Learn notes this can take up to 24 hours.

## Governance guidance

### Before rollout
- Check whether the tenant has a Power Apps auto-claim policy, including one named Auto-Created Policy for Power Apps, under Billing > Licenses > Auto-claim policy in the Microsoft 365 admin center.
- Decide whether spare Power Apps Premium licences should be spent on Copilot Managed Runtime launches, and turn the policy off if not.
- Cover users who should run apps on Copilot Credits with a spending policy that selects Copilot Managed Runtime (Copilot > Cost management > Configuration).
- Tell the owners of the Power Apps Premium and Copilot Credits budgets that the two routes will interact from the February CY2027 target.

### At rollout
- Review the auto-claim policy report to see which users received licences.
- Look for the setting the roadmap promises at release for users covered by a spending policy, and decide its value.
- Tell makers that sharing an app may now assign a licence to colleagues outside the runtime spending policy.

### After rollout
- Compare licences assigned through auto-claim with Copilot Managed Runtime consumption in Copilot > Cost management, and move frequent app users to whichever route costs less.
- Reclaim licences from users who launched an app once; turning a policy off does not remove licences already claimed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Power Apps auto-claim policy assigns licences, including on Copilot Managed Runtime app launches</strong><br><small>Tenant</small><br><small class="controls__note">Turning a policy off stops new claims; users who already claimed a licence keep it. Applies to launches per the roadmap item.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Auto-claim policy › policy › Turn this policy on or off <a href="https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-auto-claim-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can auto-claim licences at all in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Turns the auto-claim policy feature off for the organisation.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › User owned apps and services › Let users auto-claim licenses the first time they sign in <a href="https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-auto-claim-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users a Copilot Managed Runtime spending policy covers, and so are not assigned a licence by auto-claim</strong><br><small>User</small><br><small class="controls__note">Adds a service to an existing spending policy; the request body sets serviceId and state. Beta API, subject to change.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Configuration › + Add spending policy › Select agents and services › Copilot Managed Runtime <a href="https://learn.microsoft.com/copilot/managed-runtime/admin/apps/licensing-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether auto-claim also assigns licences to users covered by a Copilot Managed Runtime spending policy</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap item states this setting will be available at release.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users were assigned a licence by an auto-claim policy</strong><br><small>Tenant</small><br><small class="controls__note">The report lists licences assigned from each policy in the last 90 days.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Auto-claim policy › View report <a href="https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-auto-claim-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Roles differ between pages.** The Microsoft 365 page says a Global Administrator manages auto-claim policies at the organisation level and that User, License and Global admins can manage them on the Auto-claim policy tab; the Power Apps page says global admin privileges are needed.
- **The spending policy decides who auto-claim skips.** Per the roadmap, users covered by a Copilot Managed Runtime spending policy are not assigned a licence, so the scope of that policy is in practice the scope of this change. Learn states that a user with both a Premium licence and spending-policy coverage uses Premium first.
- **Turning off is not a reclaim.** When a policy is turned off, no more users can claim a licence, but users who already claimed one keep it.
- **Cost Management API.** The Microsoft Graph Cost Management API is under /beta and subject to change; with delegated access, only Billing Administrators and Global Administrators can create spending policies.
- **Environment scope.** Learn documents a Power Platform admin center setting (Settings > Auto-claim policies) that applies the Power Apps auto-claim policy to all environments or only managed environments; see Open questions.

## Open questions

- What will the release setting that assigns licences to users covered by a Copilot Managed Runtime spending policy be called, where will it sit, and what is its default? Watch the Copilot Managed Runtime licensing page and Message center.
- When no Power Apps Premium licence is available, is a launching user without spending-policy coverage blocked, or does a backup product on the auto-claim policy apply?
- Does the Power Platform admin center choice between All Environments and Only Managed Environments govern Copilot Managed Runtime app launches?
- Does a user who has reached their Copilot Managed Runtime spending limit still count as covered, or can auto-claim then assign a licence?

<!-- rationale
risk: Medium. Licences are assigned on app launch, with no per-user approval, to users outside a Copilot Managed Runtime spending policy; the change grants no new data access.
cost: Medium. Each qualifying launch draws a Power Apps Premium licence from the tenant's available pool instead of leaving the user without runtime coverage; the roadmap item names no new charge.
impact: Medium. Users of shared Copilot Managed Runtime apps with neither a licence nor spending-policy coverage notice, as do licence and budget owners; users already covered by a spending policy see no change, per the roadmap.
-->

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api and governs; Governance controls table / command: POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings configures which users a spending policy covers. | Found: Create a new spendingPolicyServiceSetting object to add a service to an existing spending policy. The collection merges by serviceId: only the setting in the request body is touched, and settings absent from it are preserved. | Fix: Keep the verified call and its serviceId/state note, but narrow controls[2].governs and the rendered row label to 'Whether a spending policy includes Copilot Managed Runtime for its covered users'. The operation sets service inclusion, not the audience. Audience assignment is separately documented at https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/selectedgroupsspendingpolicy-post-assignedgroups. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Copilot > Cost management > Configuration > + Add spending policy > Select agents and services > Copilot Managed Runtime reaches runtime service selection. | Found: Go to Copilot > Cost management > Configuration and select + Add spending policy. 2. Name the policy, for example "CMR apps runtime for all users". Keep All users selected as the scope. 3. In Select agents and services, select Copilot Managed Runtime. | Fix: Include the omitted audience choice in the documented broad-policy route: 'Copilot > Cost management > Configuration > + Add spending policy > All users > Select agents and services > Copilot Managed Runtime'. This is the all-users example, not instructions for choosing a specific group. | Source: https://learn.microsoft.com/copilot/managed-runtime/admin/apps/licensing-credits
- [supported, minor] Governance controls: Environment scope / admin-path: Power Platform admin center > Settings > Auto-claim policies reaches the environment-scope control's pane. | Found: In the Power Platform admin center, go to Settings and click the Auto-claim policies option. 2. In the Auto-claim policies pane, select whether the policy should be applicable to All Environments or Only Managed Environments. | Fix: Finish the prose path at the documented options: 'Power Platform admin center > Settings > Auto-claim policies > All Environments or Only Managed Environments'. Retain the existing question about applicability to Copilot Managed Runtime. | Source: https://learn.microsoft.com/power-platform/admin/auto-claim-licensing
- [contradicted, minor] Governance guidance: After rollout, first bullet / consistency: The checklist directs readers to review runtime consumption, but no controls row covers runtime-consumption monitoring. | Found: Compare licences assigned through auto-claim with Copilot Managed Runtime consumption in Copilot > Cost management, and move frequent app users to whichever route costs less. | Fix: The After rollout instruction to review Copilot Managed Runtime consumption has no matching controls row. Remove that checklist instruction; do not add an unverified row.
- [contradicted, minor] Governance guidance: After rollout, second bullet / consistency: The checklist directs readers to reclaim licences, but no controls row covers removing an assigned user licence. | Found: Reclaim licences from users who launched an app once; turning a policy off does not remove licences already claimed. | Fix: The After rollout instruction to reclaim licences has no matching controls row. Remove 'Reclaim licences from users who launched an app once'; retain the supported warning that turning a policy off does not remove licences already claimed.
-->
