---
title: "Microsoft Dataverse: unlicensed Entra users as activity recipients"
slug: "microsoft-dataverse-add-users-without-licenses-to-activity-recipient-fields"
roadmapId: 574121
topic: "power-platform"
products: ["Microsoft 365 app","Dynamics 365 Sales","Dynamics 365 Customer Service","Microsoft Dataverse"]
summary: "Any active Microsoft Entra user can be added to activity recipient fields in Dynamics 365 apps without a Dataverse or Power Apps licence; the created user records stay disabled."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "October CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Recipients need no Dataverse or Power Apps licence. Disabled records cannot sign in to or run Dynamics 365 apps. Overall licensing for the feature is not yet published."
audiences: ["power-platform-admin","m365-admin","security","service-owner"]
tags: ["dataverse","dynamics-365","activities","unlicensed-users","entra-id","power-platform-admin-center"]
sources:
  - title: "Add users without licenses to activity recipient fields (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/add-unlicensed-users-activities"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 574121"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=574121"
    kind: "roadmap"
  - title: "Microsoft Entra ID (aaduser) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/aaduser"
    kind: "learn"
  - title: "Whether unlicensed Entra users can be activity recipients (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/add-unlicensed-users-activities#turn-on-the-feature-in-power-platform-admin-center"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether unlicensed Entra users can be activity recipients"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Activities for users without licenses > Add anyone with an Entra ID to an activity's recipients fields"
      docs: "https://learn.microsoft.com/power-platform/admin/add-unlicensed-users-activities#turn-on-the-feature-in-power-platform-admin-center"
    api: null
  - governs: "Tenant-wide default for the feature"
    scope: "tenant"
    ui: null
    api: null
confidence: "high"
created: "2026-11-15"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-11-15"
    note: "New briefing: unlicensed Entra users as activity recipients in Dataverse, in development."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-17"
    note: "Corrected after verification: licensing model set to not yet published, removed the unsupported portal-only claim, stated the preview status and added the Entra ID table reference."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 39 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Corrected after verification: the Autonomy & actions bullet now states that Dataverse creates an unlicensed-user record on selection, and the controls note states the Entra ID table read-permission prerequisite as Learn words it."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 38 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "c4034290695cecf79ae9fed4a7b5c943"
---

## What's changing

Microsoft Learn currently documents this feature as a preview (the page is titled "Add users without licenses to activity recipient fields (preview)"), so the behaviour and recipient licensing described here apply to that preview.

By default only users with a Dataverse or Power Apps licence can be added to activities in Dynamics 365 apps. This feature, *Activities for users without licenses*, lets any active Microsoft Entra user be a recipient: the To, Cc or Bcc fields of an email, attendees on appointments, or Call From and Call To on phone calls.

The user lookup uses the Microsoft Entra ID table, a virtual Dataverse table of active Entra users. When someone is chosen, Dataverse creates a disabled unlicensed-user record in the environment. That user cannot sign in to or run Dynamics 365 apps.

When a licence is later assigned, the record becomes a licensed user, and earlier activities stay linked to the same record. The roadmap shows a preview from October 2026 and general availability targeted for January 2027 in Worldwide.

## Why it matters

Teams previously had to license colleagues or work around the limit to log activities with them. This removes that friction, but it widens the directory data visible inside Dataverse and creates user rows that did not exist before.

Security and compliance owners should consider the effect on record counts, user reports and data retention.

## Risk assessment

**Data exposure**
- All users in the tenant need read permission on the Microsoft Entra ID table, so basic directory details become visible in the lookup.

**Security & identity**
- Created records are disabled and do not grant Dynamics 365 app access.

**Autonomy & actions**
- Dataverse creates a corresponding unlicensed-user record when someone selects a Microsoft Entra ID user for an activity.

**Change & support**
- Disabled user rows appear in the environment; reports of users may need filtering.

## Cost and licensing

No extra licence is needed for recipients. Learn says users without licences cannot use Dynamics 365 apps. Administrator effort is needed to grant the Entra ID table read permission and to enable the setting. No charge for the feature is published.

## Scope

Environments with Dynamics 365 apps such as Sales and Customer Service, in the Worldwide cloud. Setting is per environment. Requires Privileged Role Administrator for the security role step and Power Platform administrator for the toggle.

## Governance guidance

### Before rollout
- Review which directory attributes the Microsoft Entra ID table exposes.
- Plan the security role change: update existing roles or create a custom role with read on the Entra ID table.
- Agree with privacy owners on creating Dataverse rows for non-licensed staff.

### At rollout
- Enable the setting in a test environment first.
- Assign the read role to all users before turning on the feature.

### After rollout
- Review disabled user records created.
- Check reports and automations that count users.
- Confirm licence assignment converts users as expected.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether unlicensed Entra users can be activity recipients</strong><br><small>Environment</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Activities for users without licenses › Add anyone with an Entra ID to an activity's recipients fields <a href="https://learn.microsoft.com/power-platform/admin/add-unlicensed-users-activities#turn-on-the-feature-in-power-platform-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide default for the feature</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The switch is per environment. As of November 2026, Microsoft documents the admin UI but no feature-specific API or automation equivalent. `pac env update-settings` is documented for organization settings generally in the [CLI reference](https://learn.microsoft.com/power-platform/developer/cli/reference/env#pac-env-update-settings), but Learn does not name this feature's setting, so do not assume it is scriptable. Before turning on the feature, grant all users in the tenant read permission on the Microsoft Entra ID table through existing security roles or a custom security role.

## Open questions

- Does the feature cover Microsoft 365 apps beyond Dynamics 365 surfaces?
- How are the disabled records audited and cleaned up?
- Is the setting preview-only until January 2027?

<!-- rationale
risk: Medium. It needs read access to the Entra ID table for all users and creates user records in Dataverse, though the records are disabled and grant no app access.
cost: Low. The point is to avoid buying licences for recipients; cost is admin effort. A later licence assignment converts the user automatically. Overall licensing for the feature is not yet published.
impact: Medium. Sales and service users who send email or schedule meetings with colleagues gain broader recipient lookup.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: previewDate; What's changing / record: The roadmap shows a preview from October 2026. | Found: "previewDate": "October CY2026", "status": "In development" | Fix: Replace 'The roadmap shows a preview from October 2026' with 'The roadmap lists October CY2026 as the preview target'. Keep the general-availability date described as a target.
- [supported, minor] front matter: licensing.model and licensing.notes; rationale: cost / licensing: Overall licensing for the feature is not yet published, so the licensing model is unknown. | Found: Every user who runs a model-driven app needs a license that provides Power Apps premium use rights. | Fix: Set licensing.model to 'included'. Replace 'Overall licensing for the feature is not yet published' in licensing.notes and the cost rationale with 'App users still need a licence providing Power Apps premium use rights; Dynamics 365 licences include those rights within the context of and in the same environment as the licensed Dynamics 365 application. No separate feature-specific entitlement is published.' Cite https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq#licensing-compliance-for-power-apps. Keep the recipient exemption unchanged. | Source: https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq#licensing-compliance-for-power-apps
- [contradicted, minor] Governance guidance: Before rollout and At rollout; Governance controls table / consistency: The checklist instructs readers to configure security-role read access, but that control has no row in the controls table. | Found: Checklist: 'Plan the security role change: update existing roles or create a custom role with read on the Entra ID table' and 'Assign the read role to all users before turning on the feature'. Table: recipient environment switch; tenant-wide default. | Fix: Remove the 'Plan the security role change: update existing roles or create a custom role with read on the Entra ID table' and 'Assign the read role to all users before turning on the feature' checklist bullets. Keep the documented read-permission prerequisite in the Governance controls notes. Do not add a control row.
-->
