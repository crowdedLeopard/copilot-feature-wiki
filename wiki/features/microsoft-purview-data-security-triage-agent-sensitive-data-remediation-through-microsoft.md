---
title: "Microsoft Purview: Data Security Triage Agent remediation reminders in Teams"
slug: "microsoft-purview-data-security-triage-agent-sensitive-data-remediation-through-microsoft"
roadmapId: 564615
topic: "governance"
products: ["Microsoft Purview"]
summary: "The DLP Triage Agent can message the last editor of SharePoint or OneDrive files flagged Needs attention through Teams, asking them to remove sensitive data. Learn documents it as preview; admins opt in and pay in SCUs."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2027"
previewDate: "June CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Learn says the agent requires both the standard per seat licensing model and the pay-as-you-go billing model, and that the organisation must be licensed for Microsoft Data Loss Prevention (DLP). The Security Copilot capacity page also documents automatically created inclusion capacity when inclusion is enabled through Microsoft 365 E5 and E7."
audiences: ["security","compliance","m365-admin","finops"]
tags: ["purview","dlp","security-copilot","teams","sharepoint","onedrive","dspm","agents","agent-identity","usage-based-billing"]
sources:
  - title: "Microsoft 365 Roadmap 564615"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564615"
    kind: "roadmap"
  - title: "Get started with the Microsoft Purview Triage Agent in Data Loss Prevention"
    url: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started"
    kind: "learn"
  - title: "Configure Microsoft Teams for the Data Security Triage Agent remediation messages"
    url: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config"
    kind: "learn"
  - title: "Microsoft Security Copilot Security Compute Units and capacity"
    url: "https://learn.microsoft.com/copilot/security/security-compute-units-capacity"
    kind: "learn"
  - title: "App centric management to manage user access to Teams apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Which users and groups the Data Security Triage Agent Teams app is available to (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp?view=teams-ps"
    kind: "learn"
videos: []
related: ["agent-identity","microsoft-purview-data-loss-prevention-new-guided-experience-to-diagnose-and-resolve-dlp-i","microsoft-purview-dspm-copilot-readiness-and-data-explorer"]
controls:
  - governs: "Whether the agent sends remediation reminders in Teams, and the reminder duration"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Agents > Explore agents > Go to agent > Edit agent > Agent configuration > Remediation reminders in Microsoft Teams"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started"
    api: null
    note: "Preview. Agent configuration holds the remediation reminders and reminder duration settings. Settings can only be edited from the Microsoft Purview portal."
  - governs: "Which DLP policies are enabled for remediation messages"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Agents > Explore agents > Go to agent > Edit agent > Agent configuration > Set agent scope > Edit > Select policies > Remediation"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config"
    api: null
    note: "Preview. Policies enabled for remediation are always a subset of policies enabled for triage."
  - governs: "Which users and groups the Data Security Triage Agent Teams app is available to"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Data Security Triage Agent > Users and groups > Edit availability"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp?view=teams-ps"
    note: "Needs Teams admin permissions. <app-id> is the agent's Teams application ID; Everyone makes the app available to everyone. Setting availability to No one is a hard block; Teams guidance says changes can take up to 24 hours."
  - governs: "Whether Microsoft-published apps can be used in the organisation (needed for remediation messages)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Actions > Org-wide app settings > Microsoft apps"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config"
    api: null
    note: "Requires Teams admin permissions. The toggle must be On for the agent to function."
  - governs: "Whether the agent keeps triaging alerts"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Agents > Explore agents > Go to agent > ellipses (three dots) > Deactivate agent"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started"
    api: null
    note: "Deactivation can only be done from the Microsoft Purview portal, even if the agent was deployed from Defender XDR. It does not remove the agent."
  - governs: "Monitoring of the agent's SCU consumption"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Agents > Explore agents > View agent > Edit agent > Usage monitoring"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started"
    api: null
    note: "Reports consumption through the Security Copilot usage monitoring tool; it is a view, not a spending limit."
confidence: "high"
created: "2026-11-20"
updated: "2026-11-20"
roadmapModified: "2026-11-20T01:24:53"
changes:
  - date: "2026-11-20"
    note: "First briefing for this item: documents the Teams remediation reminders, their Teams prerequisites, SCU costs and the controls Learn gives."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Correction: Teams app availability now lists Update-M365TeamsApp, the reminders path ends at the switch, the 24-hour Teams caveat and E5/E7 inclusion capacity are added, and the first Before rollout item is removed."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 83 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 82
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "6995545658ec2d9daf271456eddfc168"
---

## What's changing

The Data Security Triage Agent in Microsoft Purview Data Loss Prevention (DLP) gains a remediation function. For SharePoint and OneDrive alerts that the agent triages as Needs attention, it sends a Microsoft Teams chat to the user who last modified the file, asking them to remove the sensitive information found in it.

Microsoft Learn documents this as **Remediation reminders in Microsoft Teams** (Preview). Reminders are sent once daily to the last modifier of the file, combining up to 10 files if several need remediation. Each message includes the file name and a description of what sensitive information requires attention. Once the user remediates a file, it drops out of the next day's reminder; if no files remain, no reminder is sent. Enabling the setting also enables the bot in Microsoft Teams for the tenant.

Progress is shown in two places in the DLP solution: on the Triage Agent alert queue (fully remediated, In progress, or Error when the Teams message could not be sent) and in each alert's Related assets section, which shows each file's remediation status. The roadmap item also says admins get visibility through the Data Security Posture Management dashboard; the Learn page read does not describe that view.

The roadmap record gives status In development, a preview date of June CY2026 and a target of December CY2027, with release phases General Availability and Preview, for Worldwide (Standard Multi-Tenant) on the web. Those dates are Microsoft's targets. Learn already documents the remediation reminders as a preview feature (at the time of writing, November 2026), and Learn's documented behaviour is the preview's, not necessarily the final design.

## Why it matters

This moves part of DLP clean-up from Purview admins to the people who last touched the files. That can shorten the backlog of Needs attention alerts, but it also means end users start receiving messages from a Microsoft-published Teams app about sensitive content in their files, so the security team should brief them before reminders are switched on.

The feature is opt-in: in the one-click setup the remediation reminder is turned off, and a Teams admin must also allow the app before any message can be delivered. If nobody acts, no reminders are sent. The cost question is the SCU consumption of the triage agent itself, which is metered whether or not remediation is enabled.

## Risk assessment

**Data exposure**
- Each Teams message includes the file name and a description of what sensitive information requires attention (Learn). Recipients are the last modifiers of the files, who may not be the data owners; scope remediation to policies whose alerts you are content to surface to those users.
- Policies enabled for remediation are always a subset of the policies enabled for triage, so the policy scope list is the main way to limit which files generate reminders.

**Security & identity**
- Learn says the agent is assigned an Agent Identity, which allows it to access data and take actions, or can be set up with the identity of the user who sets it up. Review which identity you chose when deploying (see [Agent identity](/concepts/agent-identity/)).
- Microsoft Purview automatically installs the Teams app for a specific user at the moment a remediation message is sent. The app only needs to be available, not blocked, in your organisation.

**Autonomy & actions**
- The agent decides which alerts are Needs attention and then contacts users on its own schedule, once daily. The user, not the agent, removes the sensitive data; the page describes the agent as asking users to do so.
- The agent triages only alerts from DLP policies in active mode, not simulation mode, so remediation reminders arise only from policies already enforcing.

**Change & support**
- Two Teams admin centre settings must both be correct for delivery. Learn calls out a common misconfiguration: org-wide Microsoft apps on but the Data Security Triage Agent app individually blocked. Expect help-desk questions from users who receive an unexpected message.
- A Purview admin who configures the agent may not have Teams admin permissions, so plan for two teams to coordinate.

## Cost and licensing

Learn's setup page says the agent requires both the standard per seat licensing model and the pay-as-you-go billing model, and that your organisation must be licensed for Microsoft Data Loss Prevention (DLP) to use the DLP triage agent.

The meter is the security compute unit (SCU). The agent consumes SCUs as it performs its tasks, you must have SCUs provisioned for it to work, and the number consumed depends on the number and type of alerts processed. Learn states that the remediation capability does not cost anything extra and that the only costs are the SCUs needed to triage the DLP alert first. The Security Copilot capacity page says provisioned capacity is billed by the hour and overage capacity is billed on usage, and that overage units can be set as unlimited or a maximum amount. The same page also documents automatically created inclusion capacity when Security Copilot inclusion is enabled through Microsoft 365 E5 and E7. Track consumption under Usage monitoring in the agent's settings (controls table).

Indirect costs are Purview admin time to configure the agent and scope, Teams admin time for the two Teams settings, and user communication. Security Copilot's pricing pages carry the SCU rates.

## Scope

Remediation reminders apply to SharePoint and OneDrive alerts triaged as Needs attention; the triage agent as a whole covers alerts from Exchange, Devices, SharePoint, OneDrive and Teams. The recipient is the user who last modified the file. The roadmap lists Worldwide (Standard Multi-Tenant) and the web platform only; the record does not list US Government clouds.

Prerequisites on the Learn pages: the tenant must be onboarded to Microsoft Security Copilot, Microsoft 365 data sharing must be enabled in Security Copilot, the Microsoft Purview plug-in must be enabled in Security Copilot, and the Teams Admin Center must be configured to allow the Data Security Triage Agent app to send messages. Learn says there can be only one instance of each agent in a tenant. The agent can be deployed from either the Microsoft Purview or Defender XDR portal but is managed, edited and deactivated only from the Microsoft Purview portal.

## Governance guidance

### Before rollout
- Decide which DLP policies should drive remediation and list them; only active-mode policies are triaged.
- Ask a Teams admin to review the two Teams settings, org-wide Microsoft apps and the app's availability, and decide whether specific users or groups, such as executives, should be excluded.
- Brief the users who will receive reminders so a Teams message about sensitive data is not a surprise.

### At rollout
- Enable Remediation reminders in Microsoft Teams in the agent's configuration and set the reminder duration.
- Turn on the Remediation toggle only for the chosen policies in the policy scope panel.
- Allow the Data Security Triage Agent app in the Teams admin centre, and restrict availability to specific users or groups if needed.

### After rollout
- Watch the remediation status on the Triage Agent alert queue and in each alert's Related assets for In progress and Error states.
- Check SCU consumption in Usage monitoring and compare it with your provisioned and overage capacity.
- Deactivate the agent from the Microsoft Purview portal if you need to stop triage; set the app's availability to No one in the Teams admin centre to stop all remediation messages. The feature's Teams page says this stops them immediately, while general Teams app-centric management guidance says UI or PowerShell availability changes can take up to 24 hours to apply to all users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the agent sends remediation reminders in Teams, and the reminder duration</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Agent configuration holds the remediation reminders and reminder duration settings. Settings can only be edited from the Microsoft Purview portal.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Agents › Explore agents › Go to agent › Edit agent › Agent configuration › Remediation reminders in Microsoft Teams <a href="https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which DLP policies are enabled for remediation messages</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Policies enabled for remediation are always a subset of policies enabled for triage.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Agents › Explore agents › Go to agent › Edit agent › Agent configuration › Set agent scope › Edit › Select policies › Remediation <a href="https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups the Data Security Triage Agent Teams app is available to</strong><br><small>User</small><br><small class="controls__note">Needs Teams admin permissions. &lt;app-id&gt; is the agent's Teams application ID; Everyone makes the app available to everyone. Setting availability to No one is a hard block; Teams guidance says changes can take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Data Security Triage Agent › Users and groups › Edit availability <a href="https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft-published apps can be used in the organisation (needed for remediation messages)</strong><br><small>Tenant</small><br><small class="controls__note">Requires Teams admin permissions. The toggle must be On for the agent to function.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Actions › Org-wide app settings › Microsoft apps <a href="https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the agent keeps triaging alerts</strong><br><small>Tenant</small><br><small class="controls__note">Deactivation can only be done from the Microsoft Purview portal, even if the agent was deployed from Defender XDR. It does not remove the agent.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Agents › Explore agents › Go to agent › ellipses (three dots) › Deactivate agent <a href="https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Monitoring of the agent's SCU consumption</strong><br><small>Tenant</small><br><small class="controls__note">Reports consumption through the Security Copilot usage monitoring tool; it is a view, not a spending limit.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Agents › Explore agents › View agent › Edit agent › Usage monitoring <a href="https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No automation operation was found for remediation reminders, remediation policy scope, agent deactivation, SCU usage monitoring or the org-wide Microsoft apps toggle at the time of writing (November 2026). Teams app availability can be changed with Update-M365TeamsApp.

The policy scope is the routine control over which files trigger reminders. Blocking the app in the Teams admin centre is a hard block: the page says a generated message is not sent to users for whom the app is blocked. Learn describes Teams blocking as a further safeguard and policy scoping as the routine control. Configuring Teams needs Teams admin permissions, which a Purview admin may not hold.

## Open questions

- When will remediation reminders leave preview, and will the December CY2027 target on the roadmap item change what Learn documents? Watch the roadmap item and the Learn page.
- Will the Data Security Posture Management dashboard show remediation progress, as the roadmap item describes? Watch the Learn page and Message center.
- Will remediation have its own licence or SCU rate at general availability, or stay within the SCUs for triage?
- Will alerts from policies other than SharePoint and OneDrive ones gain reminders? Watch the Learn page.

<!-- rationale
risk: Medium. Once enabled, the agent sends Teams messages that name files and describe the sensitive information found to the user who last modified each file; reminders are off in the one-click default setup.
cost: Variable. The agent consumes Security Copilot security compute units (SCUs) billed pay-as-you-go; Learn says the remediation capability costs nothing extra beyond the SCUs needed to triage the alert.
impact: Medium. Purview and Teams admins configure it, and end users who last modified files in policy scope receive the Teams reminders; it is not aimed at all users.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].note; Why it matters; Risk assessment: Change & support; Governance guidance / applicability: The feature's Teams documentation requires both app availability and an On org-wide Microsoft apps toggle for delivery. | Found: Two settings must be correctly configured ... This toggle must be set to **On** for the Data Security Triage Agent to function. | Fix: Retain the feature-specific prerequisite and append to controls[3].note: 'General Teams app-centric guidance says org-wide settings do not apply to apps whose availability was individually saved; this differs from the feature-specific prerequisite.' Cite https://learn.microsoft.com/microsoftteams/app-centric-management#default-settings-for-app-availability. | Source: https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config
- [supported, minor] Cost and licensing / cost: Microsoft's Security Copilot pricing page publishes SCU rates. | Found: You’ll be charged for 4 SCUs (at $4 per provisioned SCU) plus 3.2 SCUs (at $6 per overage SCU), totaling $35.20 for that hour. | Fix: Add https://www.microsoft.com/security/pricing/microsoft-security-copilot/ to sources and link 'Security Copilot's pricing pages' to it. Do not add rates to the briefing. | Source: https://www.microsoft.com/security/pricing/microsoft-security-copilot/
- [supported, minor] controls[2].note; Governance guidance: After rollout / behaviour: General Teams guidance says UI or PowerShell availability changes can take up to 24 hours to apply to all users. | Found: It takes up to 24 hours for the availability changes to take effect. In rare cases, it might take up to six days for the changes to reflect in the client. | Fix: Append 'In rare cases, changes can take up to six days to appear in the client' to controls[2].note and the After rollout propagation sentence, citing https://learn.microsoft.com/microsoftteams/app-centric-management. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
- [supported, minor] controls[2].ui; Governance controls; Governance guidance: At rollout / admin-path: App availability is at Teams admin center > Teams apps > Manage apps > Data Security Triage Agent > Users and groups > Edit availability. | Found: Go to **Teams apps** > **Manage apps**. ... Search for **Data Security Triage Agent** and select it. ... Go to the **Users and groups** tab. ... Select **Edit availability**. | Fix: The cited feature page supports the path, but https://learn.microsoft.com/microsoftteams/app-centric-management additionally requires selecting Availability. Replace the path with 'Teams apps > Manage apps > Data Security Triage Agent > Users and groups > Availability > Edit availability' and note that general Teams guidance includes that selector. | Source: https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-teams-config
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist instructs readers to monitor remediation status, but that monitoring control has no corresponding table row. | Found: Watch the remediation status on the Triage Agent alert queue and in each alert's Related assets ... The table lists reminders, policy scope, app availability, Microsoft apps, deactivation and SCU monitoring, but not remediation-status monitoring. | Fix: Remove the first After rollout checklist bullet, 'Watch the remediation status on the Triage Agent alert queue and in each alert's Related assets for In progress and Error states.' The verified description remains in What's changing; do not add a control row.
-->
