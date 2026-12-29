---
title: "Power Automate: replay desktop flow runs in the designer"
slug: "power-automate-replay-desktop-flow-runs-in-the-designer"
roadmapId: 582582
topic: "power-platform"
products: ["Power Automate"]
summary: "Makers will be able to open a past desktop flow run from the portal's run history and replay it read-only in the designer, with logs, variable values and any video. No admin switch is documented; check log and video settings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Viewing detailed desktop flow run logs in the Power Automate portal is a premium RPA feature of Power Automate Premium; unattended runs, the only runs with video logs, require the Power Automate Process plan. Nothing replay-specific is published."
audiences: ["power-platform-admin","maker","service-owner"]
tags: ["power-automate","desktop-flows","debugging","unattended-rpa","monitoring","desktop-flow-action-logs","gcc","gcc-high","dod"]
sources:
  - title: "Power Automate: Replay desktop flow runs in the designer"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582582"
    kind: "roadmap"
  - title: "Desktop flow action logs configuration"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs"
    kind: "learn"
  - title: "Trigger desktop flows from cloud flows"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/trigger-desktop-flows"
    kind: "learn"
  - title: "Governance in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    kind: "learn"
  - title: "Monitor run details"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/monitor-run-details"
    kind: "learn"
  - title: "Manage variables and the variables pane"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/manage-variables"
    kind: "learn"
  - title: "Premium RPA features"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/premium-features"
    kind: "learn"
  - title: "Organization table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    kind: "learn"
videos: []
related: ["power-automate-desktop-flows-debug-flows-using-variable-default-values","power-automate-remote-monitoring-and-controlling-of-unattended-machine-runs","power-automate-ai-assisted-ui-automation-repair","power-automate-build-and-visualize-desktop-flows-using-flowchart-mode"]
controls:
  - governs: "When desktop flow run action logs are captured in an environment (Enabled, On run failure, Disabled)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs"
    api:
      kind: "rest"
      call: "PATCH <organization-uri>/api/data/v9.2/organizations(<organization-id>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    note: "Activation status of run action logs is in the environment's feature section. The request body sets desktopflowrunactionlogsstatus (0 Enabled, 1 OnFailure, 2 Disabled)."
  - governs: "Default action log verbosity for desktop flows in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Desktop flow run action logs configuration > Action logs verbosity"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs"
    api:
      kind: "rest"
      call: "PATCH <organization-uri>/api/data/v9.2/organizations(<organization-id>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    note: "Makers may pick an equal or higher level per flow. The request body sets desktopflowrunactionlogverbosity (0 Full, 1 Debug, 2 Custom, 3 Warning, 4 Error)."
  - governs: "Whether video logs are recorded for unattended desktop flow runs"
    scope: "other"
    ui:
      surface: "Power Automate (maker)"
      path: "cloud flow > Run a flow built with Power Automate for desktop > Run mode > Unattended > Advanced parameters > Video logs"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/trigger-desktop-flows"
    api:
      kind: "other"
      call: "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Power Automate Desktop\\Global VideoLoggerModeOverride (DWORD) = 0"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    note: "Maker turns video logs on per action; the machine registry value (0 disable, 1 enable) governs video generation on that machine. Power Automate for desktop 2.66 or later."
  - governs: "Admin switch to turn run replay in the designer on or off"
    scope: "environment"
    ui: null
    api: null
    note: "No setting documented at the time of writing (December 2026); the log and video controls above govern what replay can show."
confidence: "medium"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:03:59"
changes:
  - date: "2026-12-29"
    note: "New briefing: replay of past desktop flow runs in the designer, with the action log and video log settings that decide what replay can show."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 62
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "09a735f868f2405fa799f86172b7f718"
---

## What's changing

Microsoft plans to let makers open a completed desktop flow run from its run history in the Power Automate portal and replay it in the Power Automate for desktop designer. According to the roadmap item, the exact flow version used for the run opens in replay mode, where the maker steps through the run with each action highlighted beside its execution log, and inspects action inputs, outputs and variable values at different points. Where video logs exist for an unattended run, the recorded screen activity plays alongside the actions and logs. The roadmap describes the replay as read-only: it does not rerun the flow or change its actions.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Replay draws on data Power Automate already captures. Desktop flow run action logs follow the environment's **Activation status of run action logs** setting, which is **Enabled** by default for existing and new environments, and the environment's **Action logs verbosity**, which defaults to **Full**. Video logs are turned on per cloud flow action: for an unattended run, Power Automate then records the last 60 seconds of on-screen activity before a failure and saves the recording locally on the machine. Microsoft has not said how the designer retrieves those recordings for replay.

The roadmap item lists the feature as In development, targeted for general availability in January CY2027, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, on the Desktop platform.

## Why it matters

Replay changes who sees what in one place more than what is collected. Action logs sit in Dataverse and video recordings on the machine; replay puts them, with variable values, in front of whoever can open the run. For RPA teams this should shorten triage of failed unattended runs. For administrators, the environment's action log settings now decide how useful replay is: an environment set to **On run failure** keeps logs only for runs with a runtime error, and one set to **Disabled** keeps none. Expect makers who want fuller replays to ask for higher verbosity or for video logs, which cost Dataverse capacity and capture screen content.

Microsoft Learn documents no admin switch for replay at the time of writing (December 2026), and the roadmap describes it as something makers open from run history, so plan on it being available to makers once it ships. No source says existing flows, runs or log settings change.

## Risk assessment

**Data exposure**
- Replay shows action inputs, outputs and variable values together. Values of variables marked sensitive are not stored in the portal run history when the flow runs through the console or cloud flows under an organisation premium account, and secure inputs and outputs show only {} on the run details page. Variables makers have not marked sensitive do not get that protection.
- Video logs record on-screen activity of the unattended session, so whatever an application showed in the 60 seconds before a failure becomes reviewable alongside the run. By default recordings are saved under %localappdata%\Microsoft\Power Automate Desktop\VideoLogs on the machine; a machine registry value turns video log generation off (controls table).

**Security & identity**
- Desktop flow action logs use Dataverse role-based access control and inherit permissions from their parent flow session record. Microsoft has not described which permission opens a run in replay mode; confirm it matches access to the flow session before release.

**Autonomy & actions**
- No change: the roadmap describes replay as read-only, analysing previous executions without rerunning the flow or changing its actions.

**Change & support**
- A maker can set a flow's action log verbosity only at or above the environment default, so the environment setting is the floor for log volume, not the ceiling. Expect requests to raise verbosity per flow for richer replays.
- Microsoft cautions that changing the action log settings can significantly affect run failure troubleshooting and auditing; the same settings decide what replay has to show.

## Cost and licensing

**Licence.** Microsoft has published no licence specific to replay. The Premium RPA features page lists "Centralized flow management and reporting" (managing desktop flows and viewing their detailed run logs centrally from the Power Automate portal) among the features of the Power Automate Premium user licence. The same page states that unattended desktop flow executions require the Power Automate Process plan, and that Power Automate Premium covers all premium RPA features except unattended RPA and hosted RPA. Video logs need the run mode Unattended, so runs with video to replay are runs already licensed under Process.

**Meter.** Microsoft publishes no meter or charge for replay at the time of writing (December 2026).

**Storage.** Replay reads action logs, which consume Dataverse capacity: logs V1 consume Dataverse file capacity and logs V2 consume Dataverse log capacity. Microsoft's sizing table assumes about 3 KB per action, giving about 29.3 MB for a 10,000-action run; it labels these figures estimates. The **FlowLogs entity time to live in minutes** value decides how long V2 logs are kept, so expect it to bound how far back a run can be replayed. Video recordings use the machine's local disk.

**Admin time.** Configuring the log settings requires a Premium Power Automate licence and administrative privileges, according to the action logs configuration page.

## Scope

- **Who:** makers who can open desktop flow runs in the Power Automate portal and the Power Automate for desktop designer. Video replay applies to unattended runs where video logs were turned on; video logs need Power Automate for desktop version 2.66 or later.
- **Configured by:** environment administrators, for action log settings in the Power Platform admin center; makers, for per-flow verbosity and video logs; machine administrators, for registry values.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Platform:** Desktop.
- **Release:** general availability, targeted for January CY2027; status In development.

## Governance guidance

### Before rollout
- Check the **Activation status of run action logs** and **Action logs verbosity** for each environment that runs desktop flows (Power Platform admin center > Manage > Environments > environment > Settings > Product > Features), so the logs replay depends on are captured where makers will need them.
- Decide which unattended flows may turn on **Video logs** in the Run a flow built with Power Automate for desktop action, since recordings capture what the screen showed before a failure.
- Set the VideoLoggerModeOverride registry value to 0 on machines where screen recording of unattended sessions is not acceptable.

### At rollout
- Test which role or sharing level lets a user open a run in replay mode, and compare it with who can read the flow session record today.
- Confirm where the designer reads replayed video from before allowing video logs on machines that handle regulated data.
- Tell RPA makers that replay is read-only and opens the flow version used during the run, so fixes still go into the current version.

### After rollout
- Review Dataverse file and log capacity in environments where makers raised verbosity to get fuller replays.
- Check who can read the VideoLogs folder on unattended machines, since recordings are saved locally.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>When desktop flow run action logs are captured in an environment (Enabled, On run failure, Disabled)</strong><br><small>Environment</small><br><small class="controls__note">Activation status of run action logs is in the environment's feature section. The request body sets desktopflowrunactionlogsstatus (0 Enabled, 1 OnFailure, 2 Disabled).</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features <a href="https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH &lt;organization-uri&gt;/api/data/v9.2/organizations(&lt;organization-id&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default action log verbosity for desktop flows in an environment</strong><br><small>Environment</small><br><small class="controls__note">Makers may pick an equal or higher level per flow. The request body sets desktopflowrunactionlogverbosity (0 Full, 1 Debug, 2 Custom, 3 Warning, 4 Error).</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Desktop flow run action logs configuration › Action logs verbosity <a href="https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH &lt;organization-uri&gt;/api/data/v9.2/organizations(&lt;organization-id&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether video logs are recorded for unattended desktop flow runs</strong><br><small class="controls__note">Maker turns video logs on per action; the machine registry value (0 disable, 1 enable) governs video generation on that machine. Power Automate for desktop 2.66 or later.</small></td><td data-label="Admin UI"><strong>Power Automate (maker)</strong><br>cloud flow › Run a flow built with Power Automate for desktop › Run mode › Unattended › Advanced parameters › Video logs <a href="https://learn.microsoft.com/power-automate/desktop-flows/trigger-desktop-flows" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Power Automate Desktop\Global VideoLoggerModeOverride (DWORD) = 0</code> <a href="https://learn.microsoft.com/power-automate/desktop-flows/governance" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch to turn run replay in the designer on or off</strong><br><small>Environment</small><br><small class="controls__note">No setting documented at the time of writing (December 2026); the log and video controls above govern what replay can show.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns replay itself on or off at the time of writing (December 2026); the controls above govern the data replay shows. The environment's verbosity is a floor: makers can choose an equal or higher level for a flow, and logs follow the higher of the two. Setting **Activation status of run action logs** to **On run failure** or **Disabled** reduces or removes logs for every desktop flow in the environment, which also affects troubleshooting and auditing. On individual machines, the DisableFlowExecutionActionLogging registry value stops Power Automate for desktop uploading detailed action logs to the run history. Configuring the environment log settings requires a Premium Power Automate licence and administrative privileges. The Dataverse columns behind the environment settings are desktopflowrunactionlogsstatus and desktopflowrunactionlogverbosity on the Organization table.

## Open questions

- Does replay need desktop flow logs V2 (the Flow Logs table), or does it also work with V1 logs held in the Flow Session table? Watch the action logs configuration page on Microsoft Learn.
- Where does the designer read video from, given video logs are saved locally on the machine: does replay upload recordings to Dataverse or another store, and does that consume capacity?
- Which permission opens a run in replay mode: access to the flow session record, co-owner or user access to the desktop flow, or something else?
- Will Microsoft add an environment or tenant setting to turn replay off? Watch Message center for a notice before January CY2027.
- Does replay show variable values beyond what action logs hold today, and are sensitive variables masked in replay as they are in run history?

<!-- rationale
risk: Low. The roadmap describes replay as read-only over logs and video Power Automate already captures, which keep their existing Dataverse permissions and environment log settings.
cost: Low. No licence or meter specific to replay is published; run logs in the portal come with Power Automate Premium, and the indirect cost is Dataverse capacity if makers raise log verbosity.
impact: Medium. RPA makers who troubleshoot desktop flows notice it; end users and other workloads see no change.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: first paragraph; rationale: risk / applicability: Anyone who can open the run can see its combined replay data, with replay retaining existing Dataverse permission boundaries. | Found: Searched: "Power Automate" "replay" "Dataverse" "permissions"; "desktop flow" "replay" "video" permissions. Read the roadmap, configure-desktop-flow-logs, monitor-run-details and manage access excerpts. Log RBAC is documented; replay authorization is not. | Fix: Replace 'replay puts them, with variable values, in front of whoever can open the run' with 'the roadmap brings these together with variable values in replay; Microsoft has not documented who can open replay mode'. In the risk rationale, remove 'which keep their existing Dataverse permissions and environment log settings' and replace it with 'although Microsoft has not documented replay access permissions'. Keep the separately supported statement that action logs inherit flow-session permissions.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].governs; What's changing; Governance controls / behaviour: The environment's Activation status of run action logs setting controls when desktop flow action logs are captured. | Found: The Activation status of run action logs setting defines when desktop flow run action logs should be captured and even allows you to turn them off completely. | Fix: Add this qualification: 'The governance page still labels environment-level action log configuration as preview, although the dedicated configuration page does not.' The differing label is at https://learn.microsoft.com/power-automate/desktop-flows/governance#configure-or-disable-desktop-flow-action-logs-per-environment-preview. | Source: https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs
- [supported, minor] Cost and licensing: Storage / behaviour: The FlowLogs entity time to live in minutes value determines V2 action log retention. | Found: The time-to-live (TTL) setting only applies to log records created after the configuration change. Existing log records retain their original TTL value and are not affected by subsequent changes to this setting. | Fix: After the sentence about the FlowLogs time-to-live value, add: 'Changes apply only to newly created log records; existing records keep their original TTL.' Keep the replay lookback statement explicitly as an expectation, not a documented replay limit. | Source: https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: Unattended executions, including runs with video logs, require the Power Automate Process plan. | Found: Unattended desktop flow executions require the Power Automate Process plan (previously named Power Automate per flow). | Fix: In licensing.notes and the Licence paragraph, qualify the Process requirement as the statement on the Premium RPA features page. Replace 'so runs with video to replay are runs already licensed under Process' with 'The Premium RPA features page names Process for unattended execution; Microsoft also documents per-run billing for unattended runs in pay-as-you-go environments.' Cite https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters#power-automate-meters-preview, which says Process capacity is ignored in those environments. | Source: https://learn.microsoft.com/power-automate/desktop-flows/premium-features
- [supported, minor] controls[0].ui; Governance guidance: Before rollout; Governance controls table / admin-path: Power Platform admin center > Manage > Environments > environment > Settings > Product > Features reaches the action log activation control's page. | Found: In the Manage section, select Environments and then select the environment where your desktop flows run. Select Settings. Expand Product and select Features. | Fix: Extend controls[0].ui.path and its rendered counterpart to 'Manage > Environments > environment > Settings > Product > Features > Desktop flow run action logs configuration > Activation status of run action logs'. Apply the same full route to the activation check in Before rollout. | Source: https://learn.microsoft.com/power-automate/desktop-flows/configure-desktop-flow-logs
- [supported, minor] controls[0].api; controls[0].note; Governance controls table and prose / command: PATCH <organization-uri>/api/data/v9.2/organizations(<organization-id>) updates desktopflowrunactionlogsstatus with 0 Enabled, 1 OnFailure or 2 Disabled. | Found: `Update`Event: True | `PATCH` /organizations(*organizationid*) LogicalName | `desktopflowrunactionlogsstatus` | 0 | Enabled | | 1 | OnFailure | | 2 | Disabled | | Fix: Keep the call and property values. Add https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/organization?view=dataverse-latest to sources; that reference explicitly gives '[organization URI]/api/data/v9.2/organizations' and the desktopflowrunactionlogsstatus property. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization
- [supported, minor] controls[1].api; controls[1].note; Governance controls table and prose / command: PATCH <organization-uri>/api/data/v9.2/organizations(<organization-id>) updates desktopflowrunactionlogverbosity with 0 Full, 1 Debug, 2 Custom, 3 Warning or 4 Error. | Found: `Update`Event: True | `PATCH` /organizations(*organizationid*) LogicalName | `desktopflowrunactionlogverbosity` | 0 | Full | | 1 | Debug | | 2 | Custom | | 3 | Warning | | 4 | Error | | Fix: Keep the call and property values. The same source addition identified for controls[0].api also supports this versioned endpoint and property: https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/organization?view=dataverse-latest. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist asks readers to check VideoLogs folder access, but the controls table has no folder-access row. | Found: Check who can read the VideoLogs folder on unattended machines, since recordings are saved locally. | The table lists log activation, verbosity, video generation and the absent replay switch, not folder access. | Fix: The 'Check who can read the VideoLogs folder' checklist step has no corresponding controls-table row. Remove that checklist step; this correction does not require adding a new control.
-->
