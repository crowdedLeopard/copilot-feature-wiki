---
title: "Work IQ: real-time Teams meeting transcripts for apps and agents"
slug: "work-iq-real-time-transcripts"
roadmapId: 570651
topic: "copilot-studio"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)","Work IQ"]
summary: "Apps and agents can read Teams meeting transcripts while the meeting runs, through Work IQ, billed in Copilot Credits. A Teams setting that is off by default controls it, so nothing flows until an admin turns it on."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "December CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Work IQ API access is independent of Microsoft 365 Copilot licensing and available through usage-based billing in Copilot Credits. Enabling Work IQ needs a usage-based billing plan with the user assigned to it. No transcript-specific rate is published."
audiences: ["m365-admin","security","compliance","finops"]
tags: ["work-iq","teams","meeting-transcripts","real-time","transcript-api","agents","privacy","copilot-credits","spending-policies","app-consent","mcp"]
sources:
  - title: "Microsoft 365 Roadmap item 570651"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570651"
    kind: "roadmap"
  - title: "Manage transcript API access for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    kind: "learn"
  - title: "Work IQ real-time transcripts developer guide (preview)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/real-time-transcripts"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Enable your tenant for Work IQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq"
    kind: "learn"
  - title: "Policy governance for Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Connect and use Work IQ in Claude"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/claude"
    kind: "learn"
  - title: "Set up Work IQ in ChatGPT"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/chatgpt-plugin"
    kind: "learn"
  - title: "Grant tenant-wide admin consent to an application"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Whether apps and agents can receive real-time meeting transcripts through Work IQ (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access#manage-work-iq-access-to-real-time-transcripts"
    kind: "learn"
  - title: "Whether apps and agents can receive real-time meeting transcripts through Work IQ (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration"
    kind: "learn"
  - title: "Which apps hold admin consent for the Work IQ delegated permission (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent#grant-admin-consent-in-app-registrations-pane"
    kind: "learn"
  - title: "Monthly Copilot Credit limits for users of Work IQ API (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["microsoft-teams-work-iq-real-time-transcription-for-meetings-and-calls","work-iq","meeting-transcripts","spending-policies","m365-copilot-work-iq-apis-remote-mcp-server-support"]
controls:
  - governs: "Whether apps and agents can receive real-time meeting transcripts through Work IQ"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting settings > Transcript API access > WorkIQ access"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access#manage-work-iq-access-to-real-time-transcripts"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingConfiguration -Identity Global -EnableWorkIQTranscriptAccess $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration"
    note: "Off by default. The organiser's organisation's setting applies. The parameter needs the latest Teams PowerShell module."
  - governs: "Which apps hold admin consent for the Work IQ delegated permission"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > App registrations > All applications > app > Manage > API permissions > Grant admin consent"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent#grant-admin-consent-in-app-registrations-pane"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/v1.0/oauth2PermissionGrants"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    note: "The permission is WorkIQAgent.Ask. The request body sets clientId, consentType, resourceId and scope. Programmatic grants are not subject to review or confirmation and take effect immediately."
  - governs: "Work IQ MCP policy on or off for the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Policy"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    api: null
    note: "Transcript subscriptions use the create_entity, do_action and delete_entity tools, which the policy must allow. Changes can take up to 24 hours."
  - governs: "Monthly Copilot Credit limits for users of Work IQ API"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Define the policy scope > Identity > Select agents and services > Work IQ API for custom apps and agents > Set limits and alerts"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Select Work IQ API for custom apps and agents in the policy's services. The request body sets periodLimit and perUserLimit. This Microsoft Graph API is beta, is subject to change, and is not supported for production applications."
  - governs: "Whether organisers and users can transcribe meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Work IQ does not start transcription; an app receives a transcript only while transcription is running."
confidence: "high"
created: "2026-11-15"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-11-15"
    note: "New briefing: Work IQ real-time Teams transcripts, with setting effective 14 November 2026."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected the Entra app-permissions control (path, link, Graph consent call), narrowed the licensing statement, and updated the action to act-now now that 14 November 2026 has passed."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-16"
    note: "Corrected after the check: licensing model set to consumption, and the Entra consent note now says that programmatically granted permissions take effect immediately without review."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Corrected after the check: noted the public preview label, added the Work IQ API spending-policy step, completed the Entra and Teams transcription paths, trimmed the Graph call to its endpoint, and updated the general availability target to December 2026."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-04"
    note: "Preview target moved to December CY2026; action now review since WorkIQ access took effect on 14 November and stays off by default; added Work IQ MCP policy and spending-policy controls and corrected the transcription path."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 78 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the spending-policy path to include the Identity scope and the Work IQ API for custom apps and agents service selection before Set limits and alerts."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
  - date: "2026-12-09"
    note: "General availability target moved to January CY2027; the spending-policy Graph call now notes it is a beta API not supported in production; removed a consumption-review step that had no control row."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 92 statements not yet confirmed"
version: 8
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 92
  confirmed: 92
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "d1a04ba314319d42394ec9452fa11ba5"
---

## What's changing

Work IQ lets agents and apps, including ones an organisation builds, receive the transcript of a Teams meeting or call while it is still in progress. The roadmap item describes it as giving applications and agents access to Teams meeting transcripts in real time for assistance and insights.

The [developer guide](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/real-time-transcripts) describes the mechanism: an app signs in a user, connects to the Work IQ MCP server (Model Context Protocol, the interface agents use to call Work IQ tools), subscribes to a live meeting and receives each caption segment with the speaker, text, language and capture time. Segments typically arrive 15 seconds to one minute after they are spoken. Access is delegated only: unattended, app-only capture is not supported. An app gets a transcript only while the meeting is live, transcription is running (Work IQ does not start it) and the user it acts for has joined.

A **WorkIQ access** setting in the Teams admin centre controls this. It is separate from Microsoft Graph transcript access and off by default. Microsoft's [admin page](https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access#manage-work-iq-access-to-real-time-transcripts) says the setting takes effect on 14 November 2026, and that organisations whose apps already received real-time transcripts had to turn it on before then to keep them working.

The roadmap lists the item as In development, with preview targeted for December CY2026 and general availability for January CY2027. Microsoft Learn already documents the capability as available in public preview, and warns that features, schemas and payload fields can change before general availability.

## Why it matters

Real-time access lets an agent act on what is said while the meeting is still going, and speaker names are always included: the **Include speaker attribution** setting applies only to Microsoft Graph. The guide tells developers to store the segments their app receives if they want a transcript after the meeting, subject to their organisation's compliance requirements, so plan for those copies separately from Teams transcript storage and retention.

If nobody acts, nothing flows: WorkIQ access is off by default and Work IQ requests are denied. The setting that applies is the organiser's organisation's, not that of the app's organisation or of the user the app acts for, so turning it on decides for every meeting your users organise. Use of the Work IQ MCP server is Work IQ API usage billed in Copilot Credits, which makes the switch a spending decision as well as a privacy one.

## Risk assessment

**Data exposure**
- Live transcript text, the speaker's display name and Teams identifier go to the app during the meeting, and the app keeps whatever it stores. WorkIQ access (off by default) and Entra consent for each app are the controls.
- The organiser's organisation's setting decides, so enabling it covers meetings your users organise whichever organisation the app comes from.

**Security & identity**
- Apps act for a signed-in user who has joined the meeting, using the delegated Work IQ permission **WorkIQAgent.Ask** with admin consent. Tenant-wide admin consent lets all users access the app unless it is set to require user assignment.

**Autonomy & actions**
- Receiving a transcript does not itself change anything. What an agent then does depends on its design and on the Work IQ MCP policy, which by default does not allow mutation operations such as sending email.

**Change & support**
- Turning WorkIQ access off does not stop transcripts apps are already receiving; they continue until the meeting or call ends, and changes take some time to reach new requests.
- The capability is in public preview, so app owners should expect schema changes before general availability.

## Cost and licensing

**Licence.** Work IQ API access is independent of Microsoft 365 Copilot licensing and available through usage-based billing; for Microsoft 365 Copilot licensed users it is subject to usage-based billing for custom and third-party agents ([Work IQ overview](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/)). Enabling Work IQ requires a usage-based billing plan set up in Copilot Studio with an Azure subscription and resource group assigned, and the user assigned to the billing plan ([Enable your tenant for Work IQ](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq)).

**Meter.** Work IQ API usage consumes Copilot Credits shared with other eligible services, and its cost varies with usage. A Copilot Credit rate specific to real-time transcript subscriptions is not yet published on Microsoft Learn at the time of writing (December 2026).

**Limit.** An identity-based spending policy that includes the **Work IQ API for custom apps and agents** service sets a monthly limit for the policy and, optionally, per user (controls table, row 4). When users hit the limit they lose access to the policy's agents and services for the rest of the month, and they do not fall back to another policy ([Managing AI experiences enabled by usage-based billing](https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits)).

**Indirect costs.** Transcription must be running in the meeting, and admin time goes on reviewing app consent, the MCP policy and spending.

## Scope

- **Meetings and calls:** scheduled Teams meetings, ad hoc group calls and 1:1 calls. Ad hoc and 1:1 calls need a call-events subscription to identify the call. The admin page lists meetings, not events, as what it applies to.
- **Users:** apps acting for a signed-in user who has joined the meeting or call.
- **Roles:** a Teams admin turns on WorkIQ access; a Global Administrator does the one-time Work IQ setup; a Cloud Application Administrator, AI Administrator or Application Administrator can grant consent for any permission except Microsoft Graph app roles.
- **Clouds and platforms:** the roadmap lists Worldwide (Standard Multi-Tenant) and Web.
- **Not affected:** turning WorkIQ access off does not turn off transcription or change Microsoft Graph access; Microsoft 365 Copilot, Facilitator and intelligent recap keep working as configured.

## Governance guidance

### Before rollout
- Decide which apps or agents, if any, should receive live transcripts, and name an owner for each.
- Create or update an identity-based spending policy that includes Work IQ API for custom apps and agents, scoped to a pilot security group with a per-user monthly limit.
- Review the Work IQ MCP policy in the Microsoft 365 admin center and confirm it permits the create_entity, do_action and delete_entity requests that subscriptions use.
- Update privacy notices so participants know an approved app may read the transcript, with speaker names, during the meeting.

### At rollout
- Turn on WorkIQ access in the Teams admin center, or run Set-CsTeamsMeetingConfiguration with -EnableWorkIQTranscriptAccess $true.
- Grant admin consent for WorkIQAgent.Ask only to the approved app registrations.
- Check that transcription is allowed in the meeting policies of the pilot's organisers.

### After rollout
- Re-check which app registrations hold consent for WorkIQAgent.Ask.
- Turn WorkIQ access off to withdraw access quickly, expecting transcripts in progress to continue until each meeting ends.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether apps and agents can receive real-time meeting transcripts through Work IQ</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. The organiser's organisation's setting applies. The parameter needs the latest Teams PowerShell module.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting settings › Transcript API access › WorkIQ access <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access#manage-work-iq-access-to-real-time-transcripts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingConfiguration -Identity Global -EnableWorkIQTranscriptAccess $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps hold admin consent for the Work IQ delegated permission</strong><br><small>App</small><br><small class="controls__note">The permission is WorkIQAgent.Ask. The request body sets clientId, consentType, resourceId and scope. Programmatic grants are not subject to review or confirmation and take effect immediately.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › App registrations › All applications › app › Manage › API permissions › Grant admin consent <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent#grant-admin-consent-in-app-registrations-pane" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/v1.0/oauth2PermissionGrants</code> <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Work IQ MCP policy on or off for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Transcript subscriptions use the create_entity, do_action and delete_entity tools, which the policy must allow. Changes can take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Monthly Copilot Credit limits for users of Work IQ API</strong><br><small>Group</small><br><small class="controls__note">Select Work IQ API for custom apps and agents in the policy's services. The request body sets periodLimit and perUserLimit. This Microsoft Graph API is beta, is subject to change, and is not supported for production applications.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Define the policy scope › Identity › Select agents and services › Work IQ API for custom apps and agents › Set limits and alerts <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers and users can transcribe meetings</strong><br><small>User</small><br><small class="controls__note">Work IQ does not start transcription; an app receives a transcript only while transcription is running.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

WorkIQ access is an organisation-level setting (the documented command uses `-Identity Global`); the per-app boundary is Entra consent for **WorkIQAgent.Ask**. For apps not registered in your tenant, [Grant tenant-wide admin consent](https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent) gives Entra ID > Enterprise apps > All applications > app > Security > Permissions > Grant admin consent. The **Allow AI in all meetings** setting must also be on, or no transcript is available. In its initial release the Work IQ MCP policy is tenant-level; per-user, per-app and per-agent policy templates are not part of it, and a change can take up to 24 hours to apply.

## Open questions

- Does the default Work IQ MCP policy, which does not allow create, update, delete and action requests, block the create_entity call that subscribes to a transcript? Watch [Policy governance for Work IQ MCP](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp).
- What Copilot Credit rate applies to a transcript subscription and its stream? Watch the Work IQ overview and Message center.
- Where do the logged Work IQ tool invocations for transcript subscriptions appear for administrators, and do they identify the meeting and the app?
- Will WorkIQ access gain per-app or per-group scoping at general availability, or stay organisation-wide?

<!-- rationale
risk: Medium. Nothing flows until a Teams admin turns on WorkIQ access, which is off by default; once on, live speech with speaker names reaches consented apps, and the organiser's organisation's setting decides.
cost: Variable. Work IQ API usage is billed in Copilot Credits through usage-based billing; a rate specific to transcript subscriptions is not yet published.
impact: Low. Until an admin enables it nobody notices; afterwards it reaches the users of the specific apps the organisation consents to and the transcribed meetings they join.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Limit / cost: Users who hit the spending limit lose access to the policy's agents and services for the rest of the month. | Found: When users hit the limit, they lose access to agents and services for the rest of the month until credits reset on the first of the month. | Fix: Add: 'Microsoft's monitoring guidance also says that a running task which exceeds the per-user limit can complete without interruption.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending#consumption-tab, which states: 'If a running task exceeds the per-user limit, it can complete without interruption.' | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits
-->
