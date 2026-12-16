---
title: "Power Automate: watch and remotely control unattended desktop flow runs"
slug: "power-automate-remote-monitoring-and-controlling-of-unattended-machine-runs"
roadmapId: 579909
topic: "power-platform"
products: ["Power Automate"]
summary: "Microsoft plans to let users watch unattended desktop flow runs live and interact with the machine from Power Automate. Preview targeted for January CY2027; decide who may watch and take control of bot machines."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft documents that unattended desktop automation needs the Power Automate Process plan (process or unattended RPA capacity on the machine). Nothing specific to remote monitoring and control is published."
audiences: ["power-platform-admin","security","service-owner","maker"]
tags: ["power-automate","desktop-flows","monitoring","unattended-rpa"]
sources:
  - title: "Microsoft 365 Roadmap 579909"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579909"
    kind: "roadmap"
  - title: "Run unattended desktop flows"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/run-unattended-desktop-flows"
    kind: "learn"
  - title: "Manage machines"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/manage-machines"
    kind: "learn"
  - title: "Trigger desktop flows from cloud flows"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/trigger-desktop-flows"
    kind: "learn"
  - title: "Governance in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    kind: "learn"
  - title: "Monitor desktop flow runs"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/monitor-desktop-flow-runs"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "Flow Machine (flowmachine) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/flowmachine"
    kind: "learn"
  - title: "GrantAccess Action"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/grantaccess"
    kind: "learn"
  - title: "Who can run desktop flows on, share or edit a machine (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/web-api-functions-actions-sample"
    kind: "learn"
videos: []
related: ["power-automate-bring-your-own-connection-in-attended-unattended-cloud-triggered-runs","security-roles","power-automate-self-healing"]
controls:
  - governs: "Whether remote monitoring and control of unattended runs is available"
    scope: "environment"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
  - governs: "Who can run desktop flows on, share or edit a machine"
    scope: "other"
    ui:
      surface: "Power Automate"
      path: "Monitor > Machines > machine > Manage access > Add people > Co-owner or User"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/manage-machines"
    api:
      kind: "rest"
      call: "POST [Organization Uri]/api/data/v9.2/GrantAccess"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/web-api-functions-actions-sample"
    note: "Dataverse GrantAccess lists Flow Machine (flowmachine) among its tables; the request sets Target and PrincipalAccess. Not documented as governing remote monitoring."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:10:56"
changes:
  - date: "2026-12-16"
    note: "New briefing on the planned live view and remote control of unattended desktop flow runs."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 51
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "0114207efdc7d9d4151442e8c269311b"
---

## What's changing

Microsoft plans to let users watch an unattended desktop flow run live from Power Automate and, when needed, interact remotely with the machine it runs on. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description: users can view the live execution of a desktop flow and remotely interact with the machine, to troubleshoot and manage unattended automations without requiring direct access to the machine.

This changes how unattended runs are seen today. Microsoft documents that Power Automate uses the selected desktop flow connection to sign in to the machine, creates a remote desktop (RDP) session for the run, and that unattended desktop flows keep the screen of the target machine locked so no one can see them running. Today's visual troubleshooting aid is video logs, which record the last 60 seconds of on-screen activity before a failure and save the recording on the machine. Microsoft has not stated whether remote monitoring will be on when it arrives, who will be able to use it, or how it relates to these existing behaviours.

The roadmap item is In development, with a preview targeted for January CY2027 and general availability targeted for March CY2027. It lists the Worldwide (Standard Multi-Tenant) cloud and the Desktop platform.

## Why it matters

Unattended machines typically run under service accounts with access to line-of-business applications, and the locked screen is part of why nobody sees what those sessions display. A live view puts that screen content in front of whoever is allowed to open it, and remote interaction lets that person act inside a Windows session signed in as the connection's account. For RPA teams this should cut the time spent reproducing failures; for security and service owners it is a new way to reach a bot machine's session that, by the roadmap's description, does not depend on direct access to the machine.

Microsoft has not stated what happens on arrival. No source says existing unattended runs change, so treat this as a capability to assess: decide before the January CY2027 preview who should be allowed to watch and take control of which machines, and look for a setting in the preview documentation.

## Risk assessment

**Data exposure**
- A live view shows whatever the unattended session displays, where Microsoft documents today that unattended runs keep the screen locked so no one can see them. Who can open the view, and whether it is recorded or stored, is not yet documented.
- Video logs already capture the last 60 seconds before a failure and save them by default under %localappdata%\Microsoft\Power Automate Desktop\VideoLogs; registry keys on the machine change their behaviour (Desktop flows governance page). Microsoft has not said whether any registry entry affects the live view.

**Security & identity**
- Unattended runs sign in with the desktop flow connection, whose user must have permissions to create a remote desktop session on the machine. Expect that whoever interacts remotely acts inside a session signed in as that account; confirm this when the preview is documented.
- Machine access today is shared as Co-owner or User, and environment admins can restrict machine actions through security roles. Which permission or role will allow viewing or control is not yet documented.

**Autonomy & actions**
- The feature adds human input to runs designed to proceed without it. An operator who clicks or types during a run can change what the flow does next; the roadmap item describes no approval step or record of that interaction.

**Change & support**
- Expect RPA support to move from signing in to bot machines towards the Power Automate portal. Runbooks built on video logs, Monitor > Desktop flow runs or direct sign-in to machines will need revising once the preview is documented.

## Cost and licensing

Microsoft documents that unattended desktop automation needs the Power Automate Process plan (Run unattended desktop flows). The Manage machines page adds that triggering desktop flows from cloud flows needs a premium per-user plan with attended RPA, and that running them in unattended mode also needs process or unattended RPA capacity, allocated to the machine as unattended bots. Remote monitoring applies to unattended runs, so tenants that run them already hold this licensing.

A licence, meter or charge specific to remote monitoring and control is not yet published, nor is whether the person watching a run needs a licence of their own. The cost the sources show is indirect: admin time to decide who may watch and interact with bot machines, to revise RPA support runbooks and to brief security teams.

## Scope

- **Who**: users of Power Automate who monitor unattended desktop flow runs, as the roadmap item describes them. The permission or role needed is not yet documented.
- **Machines**: machines registered to an environment through Power Automate machine runtime; registering one needs the Environment Maker or Desktop Flow Machine Owner role. Unattended runs need unattended bots, created by allocating process or unattended RPA capacity to the machine.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platforms**: Desktop.
- **Timing**: preview targeted for January CY2027, general availability targeted for March CY2027.

## Governance guidance

### Before rollout
- List the machines and machine groups that run unattended desktop flows (Power Automate > Monitor > Machines) and mark those whose sessions display sensitive data.
- Review who holds Co-owner and User access on each of those machines under Manage access, and remove deactivated users it flags.
- Agree with security which operators, if any, should watch or take control of unattended sessions, so the decision is ready when Microsoft documents the permission model.
- Record which accounts the desktop flow connections on those machines use, since a remote operator would work inside that account's session.

### At rollout
- Read the preview documentation for an environment or tenant setting and its default, and set it before makers use the preview against production machines.
- Confirm which machine permission or security role lets a user open the live view and take control, and compare it with the access lists above.
- Brief RPA operators that input during a live run can change the flow's outcome.

### After rollout
- Find out whether remote sessions are logged and where, and add that source to the RPA support runbook.
- Re-check machine access after the general availability target of March CY2027 in case permissions or defaults change between preview and release.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether remote monitoring and control of unattended runs is available</strong><br><small>Environment</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can run desktop flows on, share or edit a machine</strong><br><small class="controls__note">Dataverse GrantAccess lists Flow Machine (flowmachine) among its tables; the request sets Target and PrincipalAccess. Not documented as governing remote monitoring.</small></td><td data-label="Admin UI"><strong>Power Automate</strong><br>Monitor › Machines › machine › Manage access › Add people › Co-owner or User <a href="https://learn.microsoft.com/power-automate/desktop-flows/manage-machines" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST [Organization Uri]/api/data/v9.2/GrantAccess</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/web-api-functions-actions-sample" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for remote monitoring or remote control of unattended runs at the time of writing (December 2026): none appears among the Power Platform admin center feature settings for desktop flows or the Power Automate for desktop registry entries. Machine sharing is today's control over who can run desktop flows on a machine; Co-owners can also share, edit and delete it. Environment admins can also restrict actions on machines and machine groups through the Flow Machine and Flow Machine Group permissions of a security role, or the three built-in roles Desktop Flows Machine Owner, Desktop Flows Machine User and Desktop Flows Machine User Can Share. Microsoft has not said whether remote monitoring will follow any of these.

## Open questions

- Will remote monitoring and control be available by default when the preview starts in January CY2027, and will there be an environment or tenant setting to turn it off? Watch the Power Platform admin center feature settings page and Message center.
- Which machine permission (Co-owner or User) or security role will a user need to view a live run, and is taking control a separate permission from viewing?
- Will a live session or a remote interaction be recorded in the desktop flow run details or an audit log?
- Does it work with machine groups and hosted machine groups as well as standalone machines?
- Does the person watching a run need a licence of their own?

<!-- rationale
risk: Medium. It opens a live view of, and input into, Windows sessions that unattended runs keep locked today, and Microsoft has not yet documented who may use it or how to turn it off.
cost: Low. Unattended runs already need the Power Automate Process plan or unattended RPA capacity; no licence or meter specific to remote monitoring is published, so the known cost is admin time.
impact: Medium. Noticed by makers, RPA operators and support teams who run or troubleshoot unattended desktop flows; no change for other users is described.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Unattended machines typically run under service accounts with access to line-of-business applications. | Found: Searched: 'Power Automate unattended service accounts line of business applications' and '"unattended" "service account" "desktop flows" best practices'; read Run unattended desktop flows and Best practices results. No passage establishes this typical account arrangement. | Fix: Replace the opening clause with 'Unattended runs use the selected desktop flow connection to sign in to the machine', as documented at https://learn.microsoft.com/power-automate/desktop-flows/run-unattended-desktop-flows.
- [unsupported, blocker] Why it matters; Risk assessment: Security & identity; Governance guidance: Before rollout / behaviour: A remote operator will work inside a Windows session signed in as the desktop-flow connection's account. | Found: Searched: '"Power Automate" "remote control" "session" "account" unattended'; opened Run unattended desktop flows, Manage machines and Monitor desktop flow runs. Existing unattended sign-in is documented, but the planned remote operator's execution identity is not. | Fix: Replace 'remote interaction lets that person act inside a Windows session signed in as the connection's account' with 'confirm which Windows identity and permissions remote interaction uses before granting access'. Replace the expectation in Security & identity with that same confirmation, and remove 'since a remote operator would work inside that account's session' from Before rollout. Do not infer the remote operator's security context from the existing unattended sign-in mechanism.
- [contradicted, blocker] Cost and licensing; Open questions: viewer licence / absence: Microsoft has not published whether the person watching a run needs a licence of their own. | Found: The attended RPA entitlement is needed to perform most of the RPA related operations: register a machine, access RPA management portal pages | Fix: Replace the blanket viewer-licensing gap with 'Microsoft documents an attended RPA entitlement for accessing RPA management portal pages. Any additional licence requirement specific to the planned live view or remote control is not yet published.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types. Narrow the final Open questions bullet to 'Will the new live view or remote control require an entitlement beyond the documented requirement for accessing RPA management portal pages?' | Source: https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Machine sharing permissions are set in Power Automate at Monitor > Machines > machine > Manage access > Add people > Co-owner or User. | Found: Select Add people, and enter the name of the person in your organization with whom you want to share the machine. 5. Select the name of the person to choose which permissions they can access the machine with. | Fix: Include the omitted selection of the person receiving access: 'Monitor > Machines > machine > Manage access > Add people > person > Co-owner or User'. The cited page explicitly documents both permission choices, so the pre-check's missing phrase is not a wrong label. | Source: https://learn.microsoft.com/power-automate/desktop-flows/manage-machines
- [supported, minor] controls[1].api; Governance controls table / command: POST [Organization Uri]/api/data/v9.2/GrantAccess grants record access through the Dataverse Web API. | Found: POST [Organization Uri]/api/data/v9.2/GrantAccess HTTP/1.1 "PrincipalAccess": { "AccessMask": "DeleteAccess", | Fix: Keep the call unchanged. In the row note, name the deciding property: 'The request sets Target and PrincipalAccess; PrincipalAccess.AccessMask specifies the access rights granted.' | Source: https://learn.microsoft.com/power-apps/developer/data-platform/webapi/web-api-functions-actions-sample
- [supported, minor] What's changing; Risk assessment: Data exposure / behaviour: Video logs record the last 60 seconds of on-screen activity before an unattended run fails. | Found: When enabled, Power Automate records the last 60 seconds of on-screen activity before the failure | Fix: Qualify both occurrences as 'When enabled, video logs capture on-screen activity before a failure, with a default duration of 60 seconds.' The cited governance page documents VideoLogDurationInSeconds as configurable with a default of 60 seconds. | Source: https://learn.microsoft.com/power-automate/desktop-flows/trigger-desktop-flows
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: Microsoft documents a Power Automate Process plan requirement for unattended desktop automation. | Found: For unattended desktop automation, you need the Power Automate Process plan. | Fix: Keep the attribution to the unattended-runs page, but qualify the assumption that all existing unattended tenants already hold Process capacity: 'The unattended-runs page names the Power Automate Process plan; the licensing overview also documents pay-as-you-go as an alternative for running desktop flows unattended.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types, whose introduction explicitly gives both alternatives. This does not establish a separate charge for remote monitoring. | Source: https://learn.microsoft.com/power-automate/desktop-flows/run-unattended-desktop-flows
- [supported, minor] Cost and licensing / licensing: The Manage machines page requires a premium per-user plan with attended RPA to trigger desktop flows from cloud flows. | Found: To trigger desktop flows from cloud flows, you need a premium per-user plan with attended RPA. | Fix: Retain the attributed requirement and add the current plan name: 'The current licensing overview names Power Automate Premium (or another user licence with desktop flows entitlement) for the user whose connection triggers desktop flows from cloud flows operating under the Process licence.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types. | Source: https://learn.microsoft.com/power-automate/desktop-flows/manage-machines
-->
