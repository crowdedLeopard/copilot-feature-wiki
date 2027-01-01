---
title: "Microsoft Copilot: Copilot Code builds software and apps from plain-language descriptions"
slug: "m365-copilot-copilot-code"
roadmapId: 571887
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Code, a Code tab in Microsoft Copilot that builds software and publishes apps, is rolling out to general availability from mid-December 2026 (MC1587361). Usage is billed in Copilot Credits through spending policies, so check policy coverage now."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "December CY2026"
previewDate: "October CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Work accounts need an eligible Microsoft 365 Copilot licence and coverage under an enabled spending policy that includes Copilot Code, with usage billed in Copilot Credits. Running a published app needs Power Apps Premium or a spending policy that includes Copilot Managed Runtime."
audiences: ["m365-admin","security","finops","maker"]
tags: ["copilot","copilot-code","coding-agents","github","copilot-credits","spending-policies","usage-based-billing","work-iq","frontier-program","copilot-managed-runtime"]
sources:
  - title: "Microsoft 365 Roadmap 571887"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571887"
    kind: "roadmap"
  - title: "MC1587361: Microsoft Copilot Code is now rolling out"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1587361"
    kind: "message-center"
  - title: "Manage Copilot Code for your organization"
    url: "https://learn.microsoft.com/copilot/code/code-admin"
    kind: "learn"
  - title: "Copilot Code requirements"
    url: "https://learn.microsoft.com/copilot/code/code-requirements"
    kind: "learn"
  - title: "Use Copilot Code"
    url: "https://learn.microsoft.com/copilot/code/use-code"
    kind: "learn"
  - title: "Work with GitHub in Copilot Code"
    url: "https://learn.microsoft.com/copilot/code/code-github"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Manage licensing and Copilot Credits for apps on Copilot Managed Runtime"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/apps/licensing-credits"
    kind: "learn"
  - title: "Create spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Configure Microsoft Copilot policies"
    url: "https://learn.microsoft.com/windows/client-management/configure-microsoft-copilot-policies"
    kind: "learn"
  - title: "Import custom ADMX and ADML administrative templates into Microsoft Intune (public preview)"
    url: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/import-custom-admx-templates"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
videos: []
related: ["spending-policies","copilot-credits","work-iq","frontier-program","plugins"]
controls:
  - governs: "Who can use and build with Copilot Code, and their monthly Copilot Credits limit"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Define the policy scope > Identity > Specific groups > Select agents and services > Copilot Code > Set limits and alerts"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/costManagement/spendingPolicies"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create"
    note: "Beta API. Body requires displayName, periodLimit, perUserLimit and serviceSettings with a concrete @odata.type; created disabled. No Copilot Code serviceId is documented. Delegated: Billing Administrator or Global Administrator."
  - governs: "Whether the local sandbox is required for Copilot Code Local sessions, and its outbound network access"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > Windows 10 and later > Templates > Imported Administrative templates (Preview) > Create > Configuration settings > Microsoft Copilot > Code Tab > Code Tab sandbox required"
      docs: "https://learn.microsoft.com/windows/client-management/configure-microsoft-copilot-policies"
    api:
      kind: "other"
      call: "macOS: set CopilotSandboxRequired in domain com.microsoft.Copilot"
      docs: "https://learn.microsoft.com/copilot/code/code-admin"
    note: "Import the Microsoft Copilot ADMX templates first. Not configured: required, Allowlist only. Code Tab outbound network access mode is in the same location. No effect on Cloud sessions. Windows page key: CopilotDeviceCodeTabSandbox."
  - governs: "Execution location, GitHub connections, auto-approve, and Work IQ and plugin data in local Code sessions"
    scope: "tenant"
    ui: null
    api: null
    note: "Settings and defaults are named on Manage Copilot Code for your organization without a path. MC1587361 says execution location and Sandbox settings are becoming Microsoft Copilot controls."
confidence: "high"
created: "2026-11-18"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:12:30"
changes:
  - date: "2026-11-18"
    note: "New briefing: Copilot Code, documented on Learn as a Frontier preview that needs a spending policy, with the roadmap's In development status and December CY2026 target."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 83 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: default state is now Not stated, because spending policies auto-apply new services by default; added the Premium licence statement and trimmed checklist steps that had no controls-table row."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 108 statements confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 104 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected the admin paths for the spending policy wizard and the Intune sandbox policies, shortened the Graph call, and narrowed the sandbox default to managed devices."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 101 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 93 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Removed the unsupported statement that usage-based billing requires a Microsoft 365 Copilot (Premium) licence, and added the Define the policy scope step to the spending policy path."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 101 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 113 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the spending policy role statement: Billing Administrator or Global Administrator applies to delegated Graph access, and application calls must pass the application authorization checks."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 114 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Removed Pre-install Copilot Code components from the settings said to have no documented location, since it is a device policy, and dropped the consumption-review step from After rollout."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 121 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 107 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Sandbox row now ends at Code Tab sandbox required, uses the current macOS keys and notes the key disagreement between Learn pages; licence, platform, Work IQ and Frontier statements updated to current Learn pages and MC1587361."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 126 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the shared-app data access, work-account sign-in and default permission-prompt statements, removed the unsupported claim that publishing is in preview, and set the action to act-now for the MC1587361 rollout."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 112 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 116 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Default state is now On (cloud-only execution for users covered by a spending policy that includes Code, which Auto-apply can provide); corrected publishing: the first build publishes automatically; replaced the Auto-apply open question with documented behaviour."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 125 statements confirmed"
  - date: "2026-12-16"
    note: "Status moved to Rolling out with the MC1587361 general availability rollout; GitHub settings renamed to match Learn, added the outbound network default, the 2,000-credit per-user minimum and a row for Code settings with no documented path yet."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 122 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 136 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 141 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 10
verification:
  status: "held"
  date: "2027-01-01"
  version: 10
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 141
  confirmed: 139
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "e5d008a31a193f093fc33439368ca165"
---

## What's changing

Copilot Code is a **Code** tab in Microsoft Copilot where a person describes the software they want and Copilot Code builds it, shows a live preview and iterates with them. Microsoft Learn lists apps and interactive tools, dashboards, static websites, data transforms and scripts, and internal tools as examples. With a work account, and when the applicable policies allow it, Copilot Code can use the user's Microsoft 365 documents, emails, meetings and calendar as context, which the roadmap item describes as grounding by Work IQ (see [Work IQ](/concepts/work-iq/)). Sessions run Local (on the user's device) or Cloud.

In a Cloud session, apps can be published to Copilot Managed Runtime and shared with people or groups in the organisation, or with everyone if the IT admin allows it. The first time Code builds an app it is published automatically; later changes stay private until the user publishes again. Connecting GitHub is optional; once connected, users can work with existing repositories, ask questions about the code and make changes through pull requests.

The roadmap item is now **Rolling out**, with a preview target of October CY2026 and a General Availability target of December CY2026, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS, Mac and Web. Microsoft's notice MC1587361 says Copilot Code is reaching general availability, expanding access beyond Frontier to more eligible Microsoft 365 Copilot customers, with a phased Standard Release rollout beginning in mid-December 2026 and a Deferred Release rollout beginning in mid-January 2027; not all eligible customers receive access at the start of each rollout. It sets no act-by date.

The notice also says Code-specific execution location, automatic approval in local session and Sandbox settings will become Microsoft Copilot controls, that Work IQ is enabled by default for cloud coding sessions, and that organisations using local plugins must configure the separate plugins policy before the transition or existing local plugin functionality may be interrupted.

## Why it matters

Copilot Code puts a coding agent in front of people who do not usually build software, and it can reach Microsoft 365 content, files on the device, the network and GitHub. The spend is new as well: Code is listed among the services managed by usage-based billing, and the Copilot licence does not include Code usage, so the first decision is who is covered by a spending policy that includes Code, and with what limit.

What happens on arrival depends on existing spending policies. Microsoft Learn says there is no separate "enable the Code tab" prerequisite, and documents the default execution location as cloud only once billing for Copilot Code is configured. Spending policies have **Auto-apply new services** selected by default, which adds newly supported services to them automatically, so an existing policy can already cover Code. Review every existing policy before assuming users cannot build.

## Risk assessment

**Data exposure**

- Copilot Code can use Microsoft 365 documents, emails, meetings and calendar as context when policies allow it. MC1587361 says Work IQ is enabled by default for cloud coding sessions; the Learn admin page lists **Work IQ data in local Code sessions** as On by default and **Plugin data in local Code sessions** as Off.
- Sharing a published app gives access to it, not to its data: each person running it also needs permissions and connections for the app's underlying data.

**Security & identity**

- For work accounts, a Microsoft Entra work account is the default and only required sign-in. **GitHub account connection in Code** is Off by default; once enabled, code can go to GitHub repositories. **GitHub connection options** defaults to Both (GitHub.com and GHE.com), and both connection types are for GitHub Enterprise Cloud, limited to enterprises or hostnames the admin lists.

**Autonomy & actions**

- By default, Copilot Code asks before certain actions, such as running a command, connecting to the network or accessing files outside the Local project. The **Auto-approve setting** is On by default, so users can turn on **Always allow**, which stays on across sessions until they turn it off; it does not override admin policy or Sandbox restrictions.
- On managed devices with no policy set, the local sandbox is required and outbound access is limited to approved hosts. It does not apply to Cloud sessions, and it does not restrict an app a user runs outside a Copilot Code session.

**Change & support**

- Learn lists base Sandbox support on Windows 11 versions 24H2, 25H2, 26H2 and 26H1; Windows 10 is not supported. Users on unsupported devices can use Cloud only if their work account and organisation policy permit Cloud sessions.
- Expect support requests from people who open a shared app and cannot run it: Microsoft Learn says Power Apps use rights included with Microsoft 365 or Dynamics 365 don't cover Copilot Managed Runtime.

## Cost and licensing

**Licence.** For a work account, [Copilot Code requirements](https://learn.microsoft.com/copilot/code/code-requirements) lists an eligible Microsoft 365 Copilot license and coverage under an enabled Copilot Credits spending policy that includes Copilot Code. The [Copilot Managed Runtime licensing page](https://learn.microsoft.com/microsoft-365/admin/manage/apps/licensing-credits) says the licence doesn't include Code usage, which is billed through Copilot Credits.

**Meter.** Building is billed in Copilot Credits through the spending policy (controls table, row 1; see [Copilot Credits](/concepts/copilot-credits/) and [Spending policies](/concepts/spending-policies/)). When users hit a policy's limit, they lose access to its agents and services for the rest of the month until credits reset on the first of the month. The policy uses prepaid credits first, through capacity packs or pre-purchase plans, before moving to pay-as-you-go. Spending policies are limit-based controls and don't reserve or allocate credits. The spending policy page asks for a monthly budget limit for users of at least 2,000 credits per user per month. The licensing page says building is the most credit-intensive part of the app lifecycle, so size build limits separately from runtime limits.

**Running published apps.** Each person running an app needs a Power Apps Premium license or Copilot Credits through a spending policy that includes Copilot Managed Runtime, billed at 0.1 Copilot Credits per API call. Apps that use specialised services such as Work IQ APIs are charged separately at their own rates.

**Not yet published.** Microsoft Learn publishes no Copilot Credits rate for building with Copilot Code at the time of writing (December 2026); the usage-based billing overview refers readers to the Copilot Credits Guide for licensing details.

## Scope

**Users and licences.** Work accounts with an eligible Microsoft 365 Copilot licence and coverage under an enabled spending policy that includes Copilot Code. Personal Microsoft accounts on an eligible personal plan get desktop Local sessions only, without Cloud sessions, plugins, data connectors or app publishing. MC1587361 says general availability expands access beyond Frontier.

**Platforms.** The record lists Android, Desktop, iOS, Mac and Web. Learn lists Windows desktop (x64 and Arm) for Local and Cloud sessions, Mac desktop for Cloud sessions with Local depending on device support and policy, the web at https://copilot.cloud.microsoft for Cloud sessions, and iOS, iPadOS and Android for Cloud sessions only. Intune app protection policies for the Microsoft Copilot app apply to Code.

**Clouds.** The record lists Worldwide (Standard Multi-Tenant) only.

**Rollout.** Standard Release from mid-December 2026 and Deferred Release from mid-January 2027, phased, per MC1587361.

**Prerequisites.** Learn asks admins to add Copilot Code to the Copilot allow list and make Microsoft 365 services reachable to Copilot.

## Governance guidance

### Before rollout

- Open every existing spending policy in Copilot > Cost Management > Configuration and check its selected agents and services and its **Auto-apply new services** toggle (controls table, row 1); policies with it on include newly supported services automatically.
- Create a spending policy for Copilot Code scoped to a pilot security group, select Copilot Code, and set a monthly per-user limit and policy alerts (row 1).
- Decide whether pilot users who share apps will be covered for running them through Power Apps Premium or a spending policy that includes Copilot Managed Runtime.

### At rollout

- Deploy the Code Tab sandbox policies through Intune on Windows, or in the com.microsoft.Copilot domain on macOS, if the defaults (sandbox required, allowlist-only network) do not fit (row 2).
- Tell pilot makers that the first build publishes automatically, that later changes need publishing again, and that people they share with need run coverage.
- Brief makers on the permission prompts and on **Always allow**, which stays on across sessions until they turn it off.

### After rollout

- Compare build consumption with run consumption and size build limits separately from runtime limits (row 1).
- Check the Copilot Code settings in the Microsoft Copilot controls as MC1587361 moves them there, starting with execution location and Work IQ data in local Code sessions (row 3).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can use and build with Copilot Code, and their monthly Copilot Credits limit</strong><br><small>User</small><br><small class="controls__note">Beta API. Body requires displayName, periodLimit, perUserLimit and serviceSettings with a concrete @odata.type; created disabled. No Copilot Code serviceId is documented. Delegated: Billing Administrator or Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Define the policy scope › Identity › Specific groups › Select agents and services › Copilot Code › Set limits and alerts <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/costManagement/spendingPolicies</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the local sandbox is required for Copilot Code Local sessions, and its outbound network access</strong><br><small>User</small><br><small class="controls__note">Import the Microsoft Copilot ADMX templates first. Not configured: required, Allowlist only. Code Tab outbound network access mode is in the same location. No effect on Cloud sessions. Windows page key: CopilotDeviceCodeTabSandbox.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › Windows 10 and later › Templates › Imported Administrative templates (Preview) › Create › Configuration settings › Microsoft Copilot › Code Tab › Code Tab sandbox required <a href="https://learn.microsoft.com/windows/client-management/configure-microsoft-copilot-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>macOS: set CopilotSandboxRequired in domain com.microsoft.Copilot</code> <a href="https://learn.microsoft.com/copilot/code/code-admin" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Execution location, GitHub connections, auto-approve, and Work IQ and plugin data in local Code sessions</strong><br><small>Tenant</small><br><small class="controls__note">Settings and defaults are named on Manage Copilot Code for your organization without a path. MC1587361 says execution location and Sandbox settings are becoming Microsoft Copilot controls.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Copilot Code admin page names further policy settings and their defaults: **Copilot Code execution location** (On, cloud only), **Auto-approve setting** (On), **GitHub account connection in Code** (Off), **GitHub connection options** (Both), **Work IQ data in local Code sessions** (On) and **Plugin data in local Code sessions** (Off). At the time of writing (December 2026) Microsoft Learn gives no admin centre path or API for them, and the Copilot settings page in the Microsoft 365 admin center lists no Code setting; MC1587361 says execution location and Sandbox settings are becoming Microsoft Copilot controls.

On Windows, import the Microsoft Copilot policy templates (copilotapp.admx) into Intune before the Code Tab policies appear. Microsoft's pages disagree on the policy keys: [Manage Copilot Code for your organization](https://learn.microsoft.com/copilot/code/code-admin) names CopilotSandboxRequired and CopilotSandboxOutboundNetworkAccessMode, while [Configure Microsoft Copilot policies](https://learn.microsoft.com/windows/client-management/configure-microsoft-copilot-policies) names CopilotDeviceCodeTabSandbox and CopilotDeviceCodeTabOutboundNetworkAccessMode. The admin page says the sandbox policies cover local code execution in Copilot Code, Cowork and Autopilot. None of the sandbox policies affects Cloud sessions, which are governed through the spending policy and the execution location setting.

For the Graph call, delegated access needs the Billing Administrator or Global Administrator directory role; application calls must pass the application authorization checks. The Graph reference documents no serviceId value for Copilot Code at the time of writing; its examples use cowork and workIQ.

Learn says IT administrators can access audit logs of generated code, commands run and files read or written, but gives no location or event names.

## Open questions

- Where in the Microsoft 365 admin center, and by which API, will execution location, GitHub, Work IQ and plugin settings for Copilot Code be configured once MC1587361's move to Microsoft Copilot controls lands? Watch [Manage Copilot Code for your organization](https://learn.microsoft.com/copilot/code/code-admin).
- What Copilot Credits rate applies to building with Copilot Code, and which serviceId represents Code in the spending policy API?
- Which macOS and registry keys are current for the sandbox policies, given the two Learn pages name different ones?
- Where are Copilot Code audit logs read, and which event names do they use?

<!-- rationale
risk: Medium. Copilot Code can run commands, use Microsoft 365 content as context and work with GitHub repositories, but Microsoft documents permission prompts, a local sandbox that is required by default, and organisation policies over each.
cost: Variable. Building is billed in Copilot Credits through a spending policy that includes Copilot Code, on top of an eligible Microsoft 365 Copilot licence; running shared apps uses Power Apps Premium or Copilot Credits at 0.1 per API call.
impact: Medium. Makers covered by a spending policy that includes Code notice it, and anyone who opens an app they share needs Power Apps Premium or Copilot Managed Runtime spending policy coverage to run it.
-->

<!-- verifier-findings (2027-01-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Users and licences / availability: The stated work-account scope is accounts with an eligible Microsoft 365 Copilot licence and an enabled spending policy including Code, without a tenant-type restriction. | Found: Copilot Code isn't currently available to Microsoft 365 Education tenants or Government Community Cloud (GCC) tenants, even if a Copilot Credits spending policy that includes Code is configured. | Fix: Replace the first sentence under Scope: Users and licences with: 'Work accounts in supported tenants need an eligible Microsoft 365 Copilot licence and coverage under an enabled spending policy that includes Copilot Code. Copilot Code is not currently available to Microsoft 365 Education or GCC tenants, even when such a spending policy is configured.' Cite https://learn.microsoft.com/copilot/code/code-requirements. | Source: https://learn.microsoft.com/copilot/code/code-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Meter / cost: The general spending-policy page asks for at least 2,000 credits per user per month. | Found: Monthly budget limit for users: Set at least 2,000 credits per user per month | Fix: Keep the attributed minimum and add: 'The Copilot Managed Runtime licensing page separately recommends a runtime baseline of 100 credits per user per month; its runtime guidance differs from the general spending-policy minimum.' Cite https://learn.microsoft.com/microsoft-365/admin/manage/apps/licensing-credits, Key steps for admins and Step 2. | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits
- [supported, minor] Scope: Users and licences / availability: Personal-account Code supports desktop Local sessions only. | Found: Personal account, Local | Build projects using files on your desktop device and use supported repository workflows. | Desktop only, in preview. | Fix: Replace the sentence's start with 'Personal-account Code is in preview and, on an eligible personal plan, supports desktop Local sessions only'. Keep the existing exclusions. Add https://learn.microsoft.com/copilot/code/overview to sources. | Source: https://learn.microsoft.com/copilot/code/overview
- [supported, minor] controls[0].ui; Governance controls: first table row / admin-path: The printed spending-policy path reaches the page for Code access and monthly user credit limits. | Found: In the Microsoft 365 admin center, go to Copilot > Cost Management. Select the Configuration tab and then select + Add spending policy. Define the policy scope; Select agents and services; Set limits and alerts. Select monthly budget limits for users (optional). | Fix: End the path at the user-limit control: 'Copilot > Cost Management > Configuration > + Add spending policy > Define the policy scope > Identity > Specific groups > Select agents and services > Copilot Code > Set limits and alerts > Monthly budget limits for users'. Copilot Code selection is corroborated by the already-cited https://learn.microsoft.com/microsoft-365/admin/manage/apps/licensing-credits. | Source: https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits
- [contradicted, minor] Governance guidance: After rollout / consistency: The instruction to compare build and run consumption points to a controls row that provides policy configuration, not consumption reporting. | Found: After rollout: 'Compare build consumption with run consumption and size build limits separately from runtime limits (row 1).' Row 1: 'Who can use and build with Copilot Code, and their monthly Copilot Credits limit', with an Add spending policy path and a create-policy POST. | Fix: Replace the first After rollout bullet with 'Size build limits separately from runtime limits (row 1).' This retains the documented advice without a reporting instruction lacking a controls-table row.
-->
