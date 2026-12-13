---
kind: "concept"
title: "Conditional Access: which sign-ins does Microsoft Entra allow, and what must users do first?"
slug: "conditional-access"
summary: "Conditional Access is the Microsoft Entra policy engine that decides, after first-factor sign-in, whether to block access or require MFA, a compliant device or another control. Needs Microsoft Entra ID P1."
created: "2026-11-24"
updated: "2026-12-13"
version: 4
tags: ["conditional-access","entra-id","identity","authentication","device-compliance","account-recovery"]
covers: []
sources:
  - title: "What is Conditional Access?"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/overview"
    kind: "learn"
  - title: "Build a Conditional Access policy"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-policies"
    kind: "learn"
  - title: "Block legacy authentication with Conditional Access"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/policy-block-legacy-authentication"
    kind: "learn"
  - title: "Analyze Conditional Access Policy Impact"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-report-only"
    kind: "learn"
  - title: "Plan a Conditional Access deployment"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/plan-conditional-access"
    kind: "learn"
  - title: "Microsoft-managed Conditional Access policies"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/managed-policies"
    kind: "learn"
  - title: "Conditional Access: Target resources"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-cloud-apps"
    kind: "learn"
  - title: "Require identity verification with Conditional Access"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/policy-require-identity-verification"
    kind: "learn"
  - title: "Microsoft Entra licensing"
    url: "https://learn.microsoft.com/entra/fundamentals/licensing"
    kind: "learn"
  - title: "Create and manage custom Conditional Access authentication strengths"
    url: "https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strength-advanced-options"
    kind: "learn"
  - title: "Microsoft Entra authentication strengths API overview"
    url: "https://learn.microsoft.com/graph/api/resources/authenticationstrengths-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create conditionalAccessPolicy"
    url: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update conditionalaccesspolicy"
    url: "https://learn.microsoft.com/graph/api/conditionalaccesspolicy-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "conditionalAccessPolicy resource type"
    url: "https://learn.microsoft.com/graph/api/resources/conditionalaccesspolicy?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create authenticationStrengthPolicy"
    url: "https://learn.microsoft.com/graph/api/authenticationstrengthroot-post-policies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create or Update authenticationContextClassReference"
    url: "https://learn.microsoft.com/graph/api/authenticationcontextclassreference-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update conditionalAccessSettings (Conditional Access)"
    url: "https://learn.microsoft.com/graph/api/conditionalaccesssettings-update?view=graph-rest-beta"
    kind: "learn"
related: ["microsoft-teams-granular-conditional-access-for-teams-meetings","microsoft-entra-conditional-access-support-for-entra-id-account-recovery","microsoft-entra-id-passkey-support-for-b2b-users","authentication","guest-access","agent-identity","adaptive-protection"]
controls:
  - governs: "Whether a Conditional Access policy exists, who and what it targets, and its grant or block control"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Conditional Access > Policies > New policy > Access controls > Grant > Block access"
      docs: "https://learn.microsoft.com/entra/identity/conditional-access/policy-block-legacy-authentication"
    api:
      kind: "graph"
      call: "POST /v1.0/identity/conditionalAccess/policies"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0"
    note: "At least Conditional Access Administrator in the admin centre; Graph supports Security Administrator or Conditional Access Administrator. Needs Entra ID P1."
  - governs: "Whether a policy is enforced (On), only evaluated and logged (Report-only), or off"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Conditional Access > Policies > New policy > Enable policy"
      docs: "https://learn.microsoft.com/entra/identity/conditional-access/policy-block-legacy-authentication"
    api:
      kind: "graph"
      call: "PATCH /v1.0/identity/conditionalAccess/policies/{id}"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccesspolicy-update?view=graph-rest-1.0"
    note: "The state property takes enabled, disabled or enabledForReportingButNotEnforced. Setting a Microsoft-managed policy to Off opts out of it."
  - governs: "Which authentication method combinations a custom authentication strength accepts"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Authentication methods > Authentication strengths > New authentication strength"
      docs: "https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strength-advanced-options"
    api:
      kind: "graph"
      call: "POST /v1.0/policies/authenticationStrengthPolicies"
      docs: "https://learn.microsoft.com/graph/api/authenticationstrengthroot-post-policies?view=graph-rest-1.0"
    note: "The request body sets allowedCombinations. Up to 15 custom strengths; built-in strengths are read-only."
  - governs: "Authentication contexts that apps can attach to resources and that policies can target"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Conditional Access > Authentication context > New authentication context"
      docs: "https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-cloud-apps"
    api:
      kind: "graph"
      call: "PATCH /v1.0/identity/conditionalAccess/authenticationContextClassReferences/{id}"
      docs: "https://learn.microsoft.com/graph/api/authenticationcontextclassreference-update?view=graph-rest-1.0"
    note: "Creates the context if the ID does not exist. Publish to apps corresponds to the isAvailable property."
  - governs: "Whether All resources policies skip the Account onboarding and recovery user action"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Conditional Access > Settings (Preview) > Global exclusions > Account onboarding and recovery (Preview)"
      docs: "https://learn.microsoft.com/entra/identity/conditional-access/policy-require-identity-verification"
    api:
      kind: "graph"
      call: "PATCH /beta/identity/conditionalAccess/settings"
      docs: "https://learn.microsoft.com/graph/api/conditionalaccesssettings-update?view=graph-rest-beta"
    note: "Preview; beta endpoint. The request body sets exclusions. Needs Policy.ReadWrite.ConditionalAccess."
confidence: "high"
dependents: 26
changes:
  - date: "2026-11-24"
    note: "New concept page: how Conditional Access policies work, their licensing, limits and the controls that set them."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected: authentication contexts no longer described as inert without a policy; Preview wording for agent targeting, c1-c99 versus c1-c25 and agent licensing added; two checklist items without table rows removed."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 119 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected: an app is no longer said to get no Conditional Access decision when no policy targets it; the policy-creation path now ends at Access controls > Grant > Block access."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 131 statements confirmed"
  - date: "2026-12-13"
    note: "Rewritten to the concept standard: adds Microsoft-managed policies, Entra Suite and E7 licensing, the Account onboarding and recovery global exclusion control, and a v1.0 Graph call for authentication contexts."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 116 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-13"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 116
  confirmed: 115
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "33cbac07c33ba1dc270119a1a65134bc"
---

## What it is

Conditional Access is Microsoft Entra's policy engine for access decisions. Each policy is an if-then statement: if a user wants to reach a resource, then they must complete an action, such as multifactor authentication (MFA), or they are blocked.

A policy has **Assignments** (who, what and where) and **Access controls** (what happens). Assignments cover users, groups, directory roles, guests and agents (agent targeting is in preview); target resources (apps, user actions or authentication contexts); network locations; and conditions such as sign-in risk, device platform, client apps and device filters. Access controls are **Block access** or **Grant access** with one or more required controls (MFA, authentication strength, compliant device, hybrid joined device, approved client app, app protection policy, password change, terms of use), plus optional session controls. To be enforced, a policy needs a name, users or groups, target resources and a grant or block control.

Three behaviours decide most outcomes:

- **Everything that applies must be satisfied.** Several policies can apply to one user at once, and all must be met. Assignments inside one policy are combined with AND; by default, several grant controls in one policy are all required.
- **Evaluation comes after first-factor sign-in.** Conditional Access is not a front line against attacks such as denial of service, though it can use signals from them.
- **A block wins.** If an applicable policy uses the block control, enforcement stops and the user is blocked.

### Pieces briefings refer to

- **Authentication strength**: a grant control naming which combinations of authentication methods satisfy the policy. Three built-in strengths (MFA, passwordless MFA, phishing-resistant MFA) are read-only; administrators can add custom ones. The methods themselves are explained on [Authentication methods](/concepts/authentication/).
- **Authentication context**: a tag (c1 to c99) that apps such as SharePoint, line-of-business apps or Privileged Identity Management attach to sensitive data or actions, so a policy can demand more for them.
- **User actions**: targets such as account onboarding and recovery, used instead of an app.
- **Report-only**: a policy state that evaluates and logs a policy without enforcing it.
- **Microsoft-managed policies**: policies Microsoft creates in eligible tenants in Report-only state.

## Why it matters

Conditional Access is where an identity rule becomes an enforced one: who must use MFA, which apps need a compliant device, which locations are blocked. Policies can target All resources, user actions and agents, so a policy written for one purpose can change what a newly released feature asks of users; briefings such as [Conditional Access for selected Teams meetings](/features/microsoft-teams-granular-conditional-access-for-teams-meetings/) show this at work.

It is also where mistakes are costly. A badly scoped block policy can lock out administrators. Conditional Access applies to the resources a client requests, so an app can meet a policy written for Exchange or SharePoint; the Coverage tab shows which apps had policy coverage in the past seven days. Microsoft-managed policies are switched on by Microsoft no less than 30 days after they arrive if left in Report-only, so they change sign-in behaviour unless an administrator turns them off.

## Cost and licensing

Conditional Access requires Microsoft Entra ID P1 licences. Microsoft Entra Suite includes all Conditional Access features, Microsoft 365 E7 includes them through the Entra Suite, and Microsoft 365 Business Premium customers also have access to them.

Risk-based policies (sign-in risk and user risk) require Microsoft Entra ID Protection, a Microsoft Entra ID P2 feature. Products that interact with policies, such as Microsoft Entra Workload ID, Microsoft Intune and Microsoft Purview, need their own licences. Conditional Access for agents requires a Microsoft Agent 365 licence: either Microsoft 365 E7, or Agent 365 paired with at least Microsoft Entra P1 or Microsoft 365 E3.

When the licences expire, policies are not automatically disabled or deleted; they can be viewed and deleted but not updated. Security defaults are available to all customers, including those without Conditional Access. The Conditional Access Optimization Agent needs at least Entra ID P1 and Microsoft Security Copilot [security compute units](/concepts/security-compute-units/). Microsoft publishes no separate meter or per-policy charge for Conditional Access; the [Microsoft Entra licensing](https://learn.microsoft.com/entra/fundamentals/licensing) page is the reference for budgets.

## Risks and limits

- **Lockout.** A block policy can lock out every administrator. Microsoft recommends excluding emergency access (break-glass) accounts from policies.
- **Report-only is not a full dry run.** Users are not prompted for MFA or terms of use, and User Actions policies cannot be evaluated in report-only. Report-only policies that require a compliant device can still prompt users on macOS, iOS and Android to pick a device certificate; exclude those platforms from such policies.
- **Group and role changes lag.** Policies targeting roles or groups are evaluated only when a token is issued, so a user added to a group is not covered until they get a new token.
- **User policies do not cover service principals.** Calls made by service principals are not blocked by policies scoped to users; Conditional Access for workload identities targets them.
- **Device platform is weak evidence.** Platform comes from unverified sources such as user agent strings, which can be changed.
- **Client apps are all included unless configured.** New policies apply to all client app types even when the client apps condition is not set.
- **App enforced restrictions are narrow.** The session control works only with Exchange Online and SharePoint Online.
- **All resources reaches account recovery.** Policies targeting All resources also apply to onboarding and account recovery unless the global exclusion (preview) is enabled, and may demand credentials users cannot yet supply. See [Conditional Access for Entra ID account recovery](/features/microsoft-entra-conditional-access-support-for-entra-id-account-recovery/).
- **Microsoft-managed policies switch on.** Left in Report-only, they are enabled no less than 30 days after introduction, sometimes sooner.
- **Policy ceiling.** A tenant can hold at most 240 policies, counting report-only, on and off.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Conditional Access policy exists, who and what it targets, and its grant or block control</strong><br><small>Tenant</small><br><small class="controls__note">At least Conditional Access Administrator in the admin centre; Graph supports Security Administrator or Conditional Access Administrator. Needs Entra ID P1.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Policies › New policy › Access controls › Grant › Block access <a href="https://learn.microsoft.com/entra/identity/conditional-access/policy-block-legacy-authentication" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/identity/conditionalAccess/policies</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a policy is enforced (On), only evaluated and logged (Report-only), or off</strong><br><small>Tenant</small><br><small class="controls__note">The state property takes enabled, disabled or enabledForReportingButNotEnforced. Setting a Microsoft-managed policy to Off opts out of it.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Policies › New policy › Enable policy <a href="https://learn.microsoft.com/entra/identity/conditional-access/policy-block-legacy-authentication" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/identity/conditionalAccess/policies/{id}</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccesspolicy-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which authentication method combinations a custom authentication strength accepts</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets allowedCombinations. Up to 15 custom strengths; built-in strengths are read-only.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Authentication methods › Authentication strengths › New authentication strength <a href="https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strength-advanced-options" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/policies/authenticationStrengthPolicies</code> <a href="https://learn.microsoft.com/graph/api/authenticationstrengthroot-post-policies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Authentication contexts that apps can attach to resources and that policies can target</strong><br><small>Tenant</small><br><small class="controls__note">Creates the context if the ID does not exist. Publish to apps corresponds to the isAvailable property.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Authentication context › New authentication context <a href="https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-cloud-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/identity/conditionalAccess/authenticationContextClassReferences/{id}</code> <a href="https://learn.microsoft.com/graph/api/authenticationcontextclassreference-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether All resources policies skip the Account onboarding and recovery user action</strong><br><small>Tenant</small><br><small class="controls__note">Preview; beta endpoint. The request body sets exclusions. Needs Policy.ReadWrite.ConditionalAccess.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Settings (Preview) › Global exclusions › Account onboarding and recovery (Preview) <a href="https://learn.microsoft.com/entra/identity/conditional-access/policy-require-identity-verification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/identity/conditionalAccess/settings</code> <a href="https://learn.microsoft.com/graph/api/conditionalaccesssettings-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Admins with at least Security Reader can view Conditional Access and policy impact. Creating policies needs at least Conditional Access Administrator; the Graph create call supports Security Administrator or Conditional Access Administrator. Custom authentication strengths are created as at least Security Administrator in the admin centre. The settings call needs the Policy.ReadWrite.ConditionalAccess permission.

**How the controls interact.** The policy state decides whether anything in a policy is enforced. Authentication strengths and authentication contexts do nothing until a policy references them, and a context unpublished from apps is unavailable to downstream resources. Authentication context works with users or workload identities, but not in the same policy. The global exclusion removes only the onboarding and recovery user action from All resources policies; policies that target the user action still apply. Microsoft-managed policies are opted out by setting their state to Off.

**Watching it.** Report-only and enforced results appear in the Conditional Access and Report-only tabs of sign-in log details, at Entra ID > Monitoring & health > Sign-in logs. The Conditional Access Insights and Reporting workbook needs Microsoft Entra ID P1 and a Log Analytics workspace receiving sign-in logs. For guests and agents, see [Guest access](/concepts/guest-access/) and [Agent identity](/concepts/agent-identity/).

## What to check

- List every policy under Entra ID > Conditional Access > Policies by state: On, Report-only or Off, including Microsoft-managed policies.
- Confirm emergency access accounts are excluded from every blocking policy.
- Count policies against the 240-per-tenant limit before adding new ones.
- Review which custom authentication strengths and published authentication contexts exist, and which policies reference them.
- Decide whether to enable the Account onboarding and recovery global exclusion before All resources policies meet recovering users.
- Confirm which licences (P1, P2, Workload ID, Agent 365) cover the identities your policies target.

## Open questions

- Which apps consume authentication contexts for their own actions, and does each document how? Microsoft names SharePoint, line-of-business apps, apps protected by Defender for Cloud Apps and PIM as examples.
- When do agent targeting, the Account onboarding and recovery exclusion and its Settings API reach general availability? Microsoft marks them as preview and gives no date.

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: How the controls interact / behaviour: Authentication contexts do nothing until a policy references them. | Found: if there are no Conditional Access policies in the tenant that target authentication context configured in PIM settings, during PIM role activation, the multifactor authentication feature in Microsoft Entra ID is required | Fix: Remove 'and authentication contexts' from 'Authentication strengths and authentication contexts do nothing until a policy references them'. Do not describe an unreferenced context as inert: the cited PIM documentation specifies backup MFA when no policy targets the configured context, and https://learn.microsoft.com/entra/identity-platform/developer-guide-conditional-access-authentication-context says an explicitly requested context claim may still be issued without an assigned policy. | Source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-resource-roles-configure-role-settings
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risks and limits: Microsoft-managed policies switch on / date: Managed policies left in Report-only are enabled no less than 30 days after introduction, sometimes sooner. | Found: Microsoft enables these policies no less than 30 days after they're introduced in your tenant if they're left in the Report-only state. In some cases, policies might be enabled faster than 30 days. | Fix: Replace the timing wording in both sections with: 'Microsoft normally enables managed policies left in Report-only no less than 30 days after introduction, but some policies can be enabled sooner, as stated in tenant notifications and policy details.' The source states both the normal timing and this exception. | Source: https://learn.microsoft.com/entra/identity/conditional-access/managed-policies
- [supported, minor] controls[0].api; Governance controls table / command: POST /v1.0/identity/conditionalAccess/policies creates a policy with its targeting and grant controls. | Found: POST https://graph.microsoft.com/v1.0/identity/conditionalAccess/policies Content-type: application/json | Fix: Append to controls[0].note and the rendered row note: 'The request body sets conditions for targeting and grantControls for grant or block requirements.' Both properties appear in the cited v1.0 create example and conditionalAccessPolicy reference; leave the call unchanged. | Source: https://learn.microsoft.com/graph/api/conditionalaccessroot-post-policies?view=graph-rest-1.0
- [supported, minor] Governance controls: Roles / role: Admins with at least Security Reader can view policy impact. | Found: The policy impact view of Conditional Access lets admins with at least the Security Reader role see a snapshot of the potential or existing impacts of policies on interactive sign-ins in your organization. | Fix: Change 'view Conditional Access and policy impact' to 'view Conditional Access and policy impact (preview)'. The cited page lists Policy impact (preview) under Reviewing results. | Source: https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-report-only
-->
