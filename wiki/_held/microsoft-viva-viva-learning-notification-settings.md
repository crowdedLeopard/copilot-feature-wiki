---
title: "Viva Learning: tenant-wide notification settings for learning notifications"
slug: "microsoft-viva-viva-learning-notification-settings"
roadmapId: 492742
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Learning admins get a Notification Settings tab that switches learning notifications on or off for every user in the tenant. Nothing needs doing unless you want to stop a notification, such as the monthly Copilot Academy messages."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "per-user"
  notes: "Microsoft states that features in the Viva Learning Admin tab require a Viva Suite or Viva Learning licence and an admin role. No licence or price specific to the Notification Settings tab is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-learning","notifications","admin-controls","teams"]
sources:
  - title: "Microsoft Copilot Academy"
    url: "https://learn.microsoft.com/viva/learning/academy-copilot"
    kind: "learn"
  - title: "Manage providers in Viva Learning"
    url: "https://learn.microsoft.com/viva/learning/use-tabs"
    kind: "learn"
  - title: "Manage feature-level access in Viva Learning"
    url: "https://learn.microsoft.com/viva/learning/feature-access-management"
    kind: "learn"
  - title: "Set up Microsoft Viva Learning in the Teams admin center"
    url: "https://learn.microsoft.com/viva/learning/set-up-viva-learning"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Use the employee learning API to integrate with Viva Learning"
    url: "https://learn.microsoft.com/graph/api/resources/viva-learning-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Viva: Viva Learning - Notification Settings"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=492742"
    kind: "roadmap"
  - title: "Who holds the Knowledge Administrator role that can change notification settings (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-learning-copilot-academy-reports-in-viva-insights","microsoft-viva-viva-learning-custom-user-mapping-for-successfactors-integration"]
controls:
  - governs: "Which learning notifications Viva Learning sends to all users in the tenant"
    scope: "tenant"
    ui:
      surface: "Viva Learning (Teams app or web app)"
      path: "Admin > Notification Settings"
      docs: "https://learn.microsoft.com/viva/learning/academy-copilot"
    api: null
    note: "Knowledge Administrator, Knowledge Manager or delegated access required. Changes apply to all users in the tenant."
  - governs: "Who holds the Knowledge Administrator role that can change notification settings"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Requires at least Privileged Role Administrator. The request body sets roleDefinitionId and principalId."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-09-24T23:15:27"
changes:
  - date: "2026-12-07"
    note: "New briefing: the Viva Learning Notification Settings tab, who can change it, and that changes apply tenant-wide."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 43
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "a401ad68daf955cb49e51d51827ece91"
---

## What's changing

Viva Learning gains a central settings page where administrators turn learning-related notifications on or off for the whole tenant. The roadmap item states that "Admins can now enable/disable all learning-related notifications from a centralized settings page."

Microsoft Learn documents this page as the **Notification Settings** tab in the Viva Learning Admin portal. The Copilot Academy page uses it as its example: Copilot Academy notifications "can be managed at the tenant level through the Notification Settings", and an admin disables them by unchecking the option for Copilot Academy notifications. Microsoft states that any change on the tab applies to all users in the tenant. Learn does not list the other notification types on the tab at the time of writing (December 2026), and does not state how each option is set when the tab arrives.

The roadmap record lists the item as Rolling out, General Availability, with a target of July CY2025, for Worldwide (Standard Multi-Tenant) on Desktop and Web.

## Why it matters

This tab gives learning and communications teams one place to decide which Viva Learning notifications users get. The clearest case is Copilot Academy: Microsoft states that users with a Microsoft Copilot licence receive monthly personalised notifications about it in Teams, and this tab is where a tenant stops them.

The switch is all-or-nothing per notification type: Microsoft states a change applies to everyone in the tenant, so there is no documented way here to keep a notification for one group and stop it for another. Microsoft has not stated what the tab is set to on arrival, but no source says existing notification behaviour changes, so expect today's notifications to continue until someone unchecks an option.

## Risk assessment

**Data exposure**
- No change: the tab controls whether notifications are sent and reads no new data.

**Security & identity**
- Microsoft states that Knowledge Administrators, Knowledge Managers and users with delegated access through Manage Feature-level access can change the settings. Delegation is granted to Microsoft 365 groups, so anyone added to a delegated group can switch off notifications for the whole tenant.

**Autonomy & actions**
- No change: nothing acts on its own; an admin unchecks an option.

**Change & support**
- One admin's change applies to all users in the tenant, so switching off a notification (for example Copilot Academy) removes it for a learning campaign that another team may rely on. Agree ownership of the tab before anyone uses it.
- Microsoft Learn does not describe an audit record for changes on the tab at the time of writing; see Open questions.

## Cost and licensing

The Manage providers page states that features in the Viva Learning Admin tab require a Viva Suite or Viva Learning licence together with the Global admin, knowledge admin or knowledge manager role. The set-up page states that a Microsoft 365 or Office 365 Enterprise subscription includes Viva Learning with basic features, and that premium features need a Viva Learning or Viva Suite licence. Delegating Admin tab features to other users (Manage Feature Access) is available to global admins and knowledge admins who have a Viva Suite or Viva Learning licence.

No meter is documented for this feature. A licence or price specific to the Notification Settings tab is not yet published. The indirect cost is admin time to agree which notifications to keep.

## Scope

- **Who it affects:** every user in the tenant who receives Viva Learning notifications; Microsoft states changes apply to all users within the tenant.
- **Who configures it:** Knowledge Administrators, Knowledge Managers and users given delegated access through Manage Feature-level access. Knowledge admin is a Microsoft Entra role.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop and Web, as the roadmap record lists.
- **Where:** the Admin tab of Viva Learning, in the Teams app or the Viva Learning web app.

## Governance guidance

### Before rollout
- Decide who owns the Notification Settings tab, usually the learning team that runs Viva Learning, and record which notifications they intend to keep.
- Check who holds the Knowledge Administrator role in the Microsoft Entra admin center, since each holder can change notifications for the whole tenant.
- Confirm with whoever runs Copilot adoption whether the monthly Copilot Academy notifications to Copilot-licensed users should continue.

### At rollout
- Open Admin > Notification Settings in Viva Learning and record how each option is set, as Microsoft has not documented the starting state.
- Uncheck only the notifications the owner has agreed to stop, remembering that each change applies to all users.

### After rollout
- Review the members of any Microsoft 365 group given delegated access to Admin tab features, since they can also change these settings.
- Recheck the tab after Viva Learning adds notification types, as new options may appear.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which learning notifications Viva Learning sends to all users in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Knowledge Administrator, Knowledge Manager or delegated access required. Changes apply to all users in the tenant.</small></td><td data-label="Admin UI"><strong>Viva Learning (Teams app or web app)</strong><br>Admin › Notification Settings <a href="https://learn.microsoft.com/viva/learning/academy-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Knowledge Administrator role that can change notification settings</strong><br><small>Tenant</small><br><small class="controls__note">Requires at least Privileged Role Administrator. The request body sets roleDefinitionId and principalId.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft states that only users with the Knowledge Administrator or Knowledge Manager roles, or delegated access through Manage Feature-level access, can modify the notification settings, and that changes apply to all users in the tenant. Delegation is set inside Viva Learning by global admins and knowledge admins, who add Microsoft 365 groups to a feature's **Edit feature access** window; changes for newly added group members can take 24 hours. Viva Learning does not appear in the Viva feature access management (VFAM) feature table, and the Microsoft Graph employee learning API covers providers, content and course activity, not notification settings.

## Open questions

- Which notification types does the Notification Settings tab list besides Copilot Academy? Watch the Viva Learning pages on Microsoft Learn.
- How is each option set when the tab first appears in a tenant, and does a new notification type arrive checked? Watch Message center and the Copilot Academy page.
- Is a change on the tab written to the unified audit log, and under which activity name? Watch the Viva Learning documentation.
- Will Microsoft add a per-group or per-user scope, or a PowerShell or Graph setting, for these notifications?

<!-- rationale
risk: Low. This is a new control: it changes nothing until an admin unchecks an option, and Microsoft has not stated that any existing notification behaviour changes when it arrives.
cost: Low. The only cost the sources show is admin time; Microsoft states Viva Learning Admin tab features need a Viva Suite or Viva Learning licence for the admin using them.
impact: Low. Only Knowledge Administrators, Knowledge Managers and delegated admins see the tab, although any change they make applies to all users in the tenant.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The Notification Settings tab reads no new data. | Found: Searched: 'Viva Learning notifications data processing new data'; '"Viva Learning" "Notification Settings" groups data automatic'. Read academy-copilot, Viva privacy and the Viva Learning overview excerpt; none states what data this new tab reads. | Fix: Replace 'No change: the tab controls whether notifications are sent and reads no new data' with 'The tab controls whether learning notifications are sent.' Remove the unsupported assertion about data reads.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts on its own as a result of this change. | Found: Searched: '"Viva Learning" "Notification Settings" groups data automatic'; '"Notification Settings" "Viva Learning" automatic rollout default'. Read roadmap and academy-copilot; they describe an administrator's action, not a guarantee excluding automatic behaviour. | Fix: Replace 'No change: nothing acts on its own; an admin unchecks an option' with 'An administrator disables Copilot Academy notifications by unchecking its option.'
- [unsupported, blocker] rationale: risk; Why it matters / default: The new control changes nothing until an administrator unchecks an option. | Found: Searched: '"Viva Learning" "Notification Settings" default enabled notifications'; '"Notification Settings" "Viva Learning" automatic rollout default'. Read roadmap and academy-copilot; neither states that existing behaviour remains unchanged until an administrator acts. | Fix: Replace the risk rationale with 'Low. Microsoft has not stated this control's starting state; the assessment assumes today's notification behaviour continues, because no source says existing behaviour changes on arrival.' Keep defaultState as unknown. In Why it matters, replace 'so expect today's notifications to continue until someone unchecks an option' with 'check the starting state of each option in your tenant before deciding which notifications to stop.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; What's changing; Scope; Governance guidance; rendered controls table / admin-path: Viva Learning in Teams or the web app exposes notification controls under Admin > Notification Settings. | Found: Navigate to the Viva Learning Admin portal: Admin | Viva Learning. Open the Notification Settings tab. Uncheck the option for Copilot Academy notifications. | Fix: The path reaches the correct settings page but stops before the documented option. For the Copilot Academy example, give the full route 'Admin > Notification Settings > Copilot Academy notifications' and retain the instruction to uncheck it. The cited use-tabs page independently documents opening Viva Learning in Teams or its web app and selecting Admin. | Source: https://learn.microsoft.com/viva/learning/academy-copilot
- [supported, minor] front matter: licensing.model / licensing: The Viva Learning or Viva Suite licence required for the Admin tab is licensed per user. | Found: Microsoft Viva Learning $4.00 user/month, paid yearly (Annual commitment) ... Microsoft Viva Suite $12.00 user/month, paid yearly (Annual commitment) | Fix: Add 'Microsoft Viva Learning' at https://www.microsoft.com/microsoft-viva/learning?rtc=1 to sources to support the per-user licensing model. No price needs to be added to the briefing. | Source: https://www.microsoft.com/microsoft-viva/learning?rtc=1
- [unsupported, minor] rationale: impact / role: Only Knowledge Administrators, Knowledge Managers and delegated admins see the tab. | Found: Searched: '"Viva Learning" "Notification Settings" groups data automatic'. Read academy-copilot and use-tabs; the former restricts who can modify notification settings, not who can see the tab, and the latter also lists Global admin access to the Admin tab. | Fix: Replace the impact rationale with 'Low. This is an administrator-facing control: Knowledge Administrators, Knowledge Managers and users with delegated access can modify notification settings, although each change applies to all users in the tenant.' Do not equate modification permissions with exclusive visibility.
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist asks readers to review delegated Microsoft 365 group membership, but the controls table has no row for that control. | Found: Review the members of any Microsoft 365 group given delegated access to Admin tab features ... [The table contains only notification settings and Knowledge Administrator role assignment.] | Fix: Remove the After rollout bullet 'Review the members of any Microsoft 365 group given delegated access to Admin tab features, since they can also change these settings.' This resolves the checklist/table mismatch without adding an unverified control row.
-->
