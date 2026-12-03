---
title: "Viva Learning: choose the user mapping attributes for the SAP SuccessFactors integration"
slug: "microsoft-viva-viva-learning-custom-user-mapping-for-successfactors-integration"
roadmapId: 470026
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Learning admins will be able to choose which attributes link SAP SuccessFactors learners to Microsoft Entra accounts, in the LMS setup form. Only tenants that sync SuccessFactors learner records are affected. Review fit; no action is forced."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "June CY2026"
previewDate: "September CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Microsoft Learn states a Viva Suite or Viva Learning licence is required to set up the SAP SuccessFactors integration; basic Viva Learning comes with Microsoft 365 or Office 365 Enterprise. No licence or charge specific to custom user mapping is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["viva-learning","sap-successfactors","entra-id","app-provisioning","integration"]
sources:
  - title: "Microsoft 365 Roadmap item 470026"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=470026"
    kind: "roadmap"
  - title: "Enable Learner Record Sync"
    url: "https://learn.microsoft.com/viva/learning/sfsf-enable-learning-record-sync"
    kind: "learn"
  - title: "Add SAP SuccessFactors as a content source"
    url: "https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source"
    kind: "learn"
  - title: "Overview of SAP SuccessFactors"
    url: "https://learn.microsoft.com/viva/learning/sfsf-introduction"
    kind: "learn"
  - title: "Manage permissions for SAP SuccessFactors"
    url: "https://learn.microsoft.com/viva/learning/sfsf-manage-permissions"
    kind: "learn"
  - title: "Set up Microsoft Viva Learning in the Teams admin center"
    url: "https://learn.microsoft.com/viva/learning/set-up-viva-learning"
    kind: "learn"
  - title: "Add learning management systems for Microsoft Viva Learning"
    url: "https://learn.microsoft.com/viva/learning/configure-lms"
    kind: "learn"
  - title: "Overview of Workday and Microsoft Viva Learning integration"
    url: "https://learn.microsoft.com/viva/learning/workday-intro"
    kind: "learn"
  - title: "learningProvider resource type"
    url: "https://learn.microsoft.com/graph/api/resources/learningprovider?view=graph-rest-1.0"
    kind: "learn"
  - title: "Who manages Viva Learning content sources (Knowledge Administrator role) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Which SuccessFactors and Microsoft Entra attributes link learner records to accounts"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap places this in the LMS setup form; Learn documents only the fixed PERSON_ID_EXTERNAL to employeeID match at the time of writing (December 2026)."
  - governs: "SuccessFactors provider configuration in Viva Learning (edit settings, sync status, logs)"
    scope: "tenant"
    ui:
      surface: "Viva Learning (app in Teams or on the web)"
      path: "Admin > Manage Providers > SuccessFactors Provider"
      docs: "https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source"
    api: null
    note: "Configured in the Viva Learning app's Admin tab. The Graph learningProvider resource has no SFTP, PGP or user mapping properties."
  - governs: "Who manages Viva Learning content sources (Knowledge Administrator role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Needs at least Privileged Role Administrator. The request body names the role definition and the principal."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-02-06T00:00:51"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned custom user mapping for the Viva Learning SuccessFactors integration, today's employeeID rule, licensing and who can configure it."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 45 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "7db9dba7d82dd407680296b328aaba19"
---

## What's changing

Microsoft plans to let Viva Learning administrators choose the user mapping attributes for the SAP SuccessFactors integration in the LMS (learning management system) setup form. User mapping is how Viva Learning decides which Microsoft Entra account a SuccessFactors learner's assignments and completion records belong to. Microsoft Learn does not describe this option for SuccessFactors yet, so what follows about it is the roadmap's description.

Today, the [learner record sync page](https://learn.microsoft.com/viva/learning/sfsf-enable-learning-record-sync) documents one fixed rule: Viva Learning takes the **PERSON_ID_EXTERNAL** attribute from the SuccessFactors package and tries to match it with the **employeeID** attribute in Microsoft Entra ID. The Workday integration already documents custom user mapping, based on Workday Username, Email_address or employee_ID and the Entra attributes UPN alias, UPN, employee ID and custom Entra attributes ([Workday overview](https://learn.microsoft.com/viva/learning/workday-intro)). That is a neighbouring integration; Microsoft has not said the SuccessFactors form will offer the same attributes.

The roadmap item is **In development**, with a preview date of September CY2025 and a general availability target of June CY2026, for Worldwide (Standard Multi-Tenant) on desktop and web. The target month has passed and the record, last modified in February 2026, still shows In development. Microsoft has not stated what happens to existing SuccessFactors mappings on arrival.

## Why it matters

The fixed employeeID rule forces organisations to populate a unique employeeID in Microsoft Entra ID, which Learn says needs inbound user provisioning from SuccessFactors or an equivalent sync. Choosing the attributes could let tenants whose identifiers live elsewhere sync learner records without reshaping Entra ID. The flip side is that the mapping decides whose training records each person sees: Learn already warns that duplicate employeeId values can map a learner record to the wrong user, and a freely chosen attribute widens the room for that mistake.

Microsoft has not stated whether existing integrations keep the employeeID rule if nobody touches the new fields; no source says existing behaviour changes. Tenants not using SuccessFactors learner record sync are not affected.

## Risk assessment

**Data exposure**
- A mapping attribute that is empty or shared by several Entra accounts can attach one learner's assignments and completions to another account. Learn documents this for duplicate employeeId values.
- Learn states that LMS user information is used only for user mapping and does not remain in storage.

**Security & identity**
- The configuration is held by whoever can manage Viva Learning content sources, including the Knowledge Administrator role (row 3). Anyone holding it could redirect record matching.

**Autonomy & actions**
- No change: the sync already runs on a schedule (twice a day for SuccessFactors) and the option adds no new action.

**Change & support**
- Microsoft has not described what happens to records already matched when the mapping on a live integration changes, so plan to check learners' **My learning** tabs, which show assigned and completed courses from the LMS.

## Cost and licensing

- **Licence.** The [catalogue permissions page](https://learn.microsoft.com/viva/learning/sfsf-manage-permissions) states that a Viva Suite or Viva Learning licence is required to set up SAP SuccessFactors integration with Viva Learning, and the [SuccessFactors overview](https://learn.microsoft.com/viva/learning/sfsf-introduction) refers to organisations with a Viva Learning Premium licence. The [set-up page](https://learn.microsoft.com/viva/learning/set-up-viva-learning) says Microsoft 365 or Office 365 Enterprise includes Viva Learning with basic features, with premium features needing a Viva Learning or Viva Suite licence.
- **Meter.** No meter is documented for the integration or this option.
- **Indirect costs.** Admin time to audit and clean the chosen attribute in Microsoft Entra ID, and possibly SuccessFactors administrator time.
- **Not yet published.** A licence or charge specific to custom user mapping.

## Scope

- **Who:** tenants that have added SAP SuccessFactors as a provider in Viva Learning and enabled learner record sync. Learn states learning management systems are not enabled by default.
- **Roles:** the set-up page lists Microsoft Teams admin, Microsoft 365 global admin or SharePoint admin (to configure SharePoint as a learning content source), and Knowledge admin for setting up learning content sources; SuccessFactors-side work needs Learning Administration access in SAP SuccessFactors.
- **Clouds:** Worldwide (Standard Multi-Tenant) only, as the record lists.
- **Platforms:** Desktop and Web.
- **Prerequisites today:** inbound user provisioning from SuccessFactors so that Entra users carry the right employeeID. Whether custom mapping relaxes this is not stated.

## Governance guidance

### Before rollout
- Check that the Entra attribute you would map is populated and unique for every learner; Learn warns duplicate employeeId values mis-map records.
- Review who holds the Knowledge Administrator role and other roles that can edit Viva Learning providers.
- Agree with the SuccessFactors owner which SuccessFactors attribute and Entra attribute pair identifies each person.

### At rollout
- Open Viva Learning > Admin > Manage Providers > SuccessFactors provider and confirm the mapping fields are present before changing anything.
- Record the current mapping and the attributes you choose, so a wrong choice can be reversed.
- Ask Microsoft support whether changing the mapping on a live integration needs a new full sync package from SuccessFactors.

### After rollout
- Review the sync status and error logs on the Manage Providers dashboard after the next syncs.
- Spot-check several learners' **My learning** tabs against their SuccessFactors assignments and completions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which SuccessFactors and Microsoft Entra attributes link learner records to accounts</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap places this in the LMS setup form; Learn documents only the fixed PERSON_ID_EXTERNAL to employeeID match at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>SuccessFactors provider configuration in Viva Learning (edit settings, sync status, logs)</strong><br><small>Tenant</small><br><small class="controls__note">Configured in the Viva Learning app's Admin tab. The Graph learningProvider resource has no SFTP, PGP or user mapping properties.</small></td><td data-label="Admin UI"><strong>Viva Learning (app in Teams or on the web)</strong><br>Admin › Manage Providers › SuccessFactors Provider <a href="https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who manages Viva Learning content sources (Knowledge Administrator role)</strong><br><small>Tenant</small><br><small class="controls__note">Needs at least Privileged Role Administrator. The request body names the role definition and the principal.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The custom mapping fields are not yet documented on Microsoft Learn, so the first row has no path or API. The SuccessFactors provider is configured from the Admin tab of the Viva Learning app (in Teams or on the web); the provider configuration is the documented place to check and edit the integration. The Microsoft Graph learningProvider resource carries a display name, logos, a login URL and isCourseActivitySyncEnabled, and no user mapping property. Assigning Entra roles needs at least Privileged Role Administrator.

## Open questions

- Which SuccessFactors attributes and which Microsoft Entra attributes will the SuccessFactors form offer, and will custom Entra attributes be allowed as they are for Workday? Watch the [learner record sync page](https://learn.microsoft.com/viva/learning/sfsf-enable-learning-record-sync).
- Do existing SuccessFactors integrations keep PERSON_ID_EXTERNAL to employeeID unless an admin changes the form?
- Does changing the mapping trigger a full re-sync, and what happens to records already matched to accounts?
- Is inbound user provisioning from SuccessFactors still a prerequisite once custom mapping is available?
- With the target of June CY2026 passed and the item still In development, when will it reach general availability? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. It is an option in the SuccessFactors provider setup, and no source says existing mappings change. The exposure is a wrong or non-unique attribute showing one learner's assignments and completions on another account.
cost: Low. The SuccessFactors integration already needs a Viva Learning or Viva Suite licence; no separate charge for this option is published. The cost is admin time to check attributes in Microsoft Entra ID.
impact: Low. Viva Learning and SuccessFactors administrators set it. Learners notice only if their assigned and completed courses start or stop appearing because the mapping changed.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; Why it matters: last sentence; Scope: Who / applicability: Only tenants using SuccessFactors learner record sync are affected. | Found: Searched: "Viva Learning" "SuccessFactors" "custom user mapping" "permissions"; read roadmap, learner sync and Manage permissions for SAP SuccessFactors. The roadmap states no such exclusion; catalog permissions also use user mapping. | Fix: Replace the summary's 'Only tenants that sync SuccessFactors learner records are affected' with 'Review this if you integrate SuccessFactors with Viva Learning.' Remove 'Tenants not using SuccessFactors learner record sync are not affected.' Replace Scope's Who sentence with 'Tenants integrating SAP SuccessFactors with Viva Learning should review fit; Microsoft has not detailed the new mapping option's scope.'
- [unsupported, major] Risk assessment: Data exposure, first bullet / behaviour: An empty mapping attribute can attach one learner's assignments and completions to another account. | Found: Searched: "Viva Learning" "SuccessFactors" "mapping" "empty"; read Enable Learner Record Sync and SuccessFactors onboarding. Learn describes wrong-user matches for duplicate employeeId values, not the matching behavior of empty attributes. | Fix: Replace the first Data exposure bullet with 'Duplicate employeeId values in Microsoft Entra ID can map a SuccessFactors learner record to the wrong user, according to Learn.' Keep the advice to check attribute population, but do not assert undocumented empty-value matching behavior.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Existing SuccessFactors synchronization runs twice a day. | Found: Synchronization occurs twice a day. Sync status and error logs can be reviewed on the dashboard. | Fix: Replace the parenthetical 'twice a day for SuccessFactors' with 'the SuccessFactors setup page says twice a day, while the general LMS page describes a refresh every 24 hours'. Keep both cited sources: https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source and https://learn.microsoft.com/viva/learning/configure-lms. | Source: https://learn.microsoft.com/viva/learning/successfactors-integration-add-as-content-source
- [supported, minor] controls[2].api; controls[2].note; Governance controls table / command: POST /v1.0/roleManagement/directory/roleAssignments assigns an Entra role, with the principal and role definition in the request body. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments {"@odata.type":"#microsoft.graph.unifiedRoleAssignment","principalId":"<Object ID of user or group>","roleDefinitionId":"<ID of role definition>","directoryScopeId":"/"} | Fix: Keep the call unchanged. Replace the note's second sentence with 'The request body sets roleDefinitionId and principalId, with directoryScopeId set to / for tenant scope.' Apply the same note in the rendered table. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
-->
