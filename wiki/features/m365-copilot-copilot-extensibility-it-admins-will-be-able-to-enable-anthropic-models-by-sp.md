---
title: "Microsoft 365 Copilot: assign Anthropic model access to specific users and groups"
slug: "m365-copilot-copilot-extensibility-it-admins-will-be-able-to-enable-anthropic-models-by-sp"
roadmapId: 557371
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft Copilot (Microsoft 365)"]
summary: "Admins can limit Anthropic's Claude models in Microsoft Copilot and Copilot Studio to chosen users or Entra security groups. Launched; in most commercial regions Claude is on by default, so review who can use it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "act-now"
licensing:
  model: "included"
  notes: "Learn's requirements page says users need a Microsoft Copilot licence. Microsoft Copilot can be purchased without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use Copilot. The Anthropic pages name no separate licence or price for Claude models."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["anthropic","m365-copilot","copilot-studio","admin-controls","m365-admin-center","data-governance"]
sources:
  - title: "Assign AI provider access to users and groups"
    url: "https://learn.microsoft.com/copilot/implement/copilot-ai-provider-user-sec-group-access"
    kind: "learn"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "Enable Claude models only for Copilot experiences in Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps"
    kind: "learn"
  - title: "Allow external language models for generative responses"
    url: "https://learn.microsoft.com/power-platform/admin/allow-llm-generative-responses"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Application card: Microsoft Copilot (for organizations)"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-application-card"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Known issues for Microsoft 365 Copilot extensibility"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/known-issues"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 557371"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557371"
    kind: "roadmap"
videos: []
related: ["m365-copilot-chat-usage-based-billing-models-model-selector","m365-copilot-when-using-agent-mode-in-word-you-will-be-able-to-manually-select-which-model"]
controls:
  - governs: "Which users and security groups can use Anthropic models in Copilot and Copilot Studio"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models > Specific users and groups"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    api: null
    note: "AI Administrator or Global Administrator role. Assignment is per provider, not per model, up to 999 combined user and group assignments."
  - governs: "Whether Anthropic is available as a Microsoft subprocessor at all"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models > No users"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    api: null
    note: "For regions where Anthropic is on by default. Users then have no option to use Claude models. Copilot Studio and Power Platform have further settings in the Power Platform admin center."
confidence: "high"
created: "2026-11-24"
updated: "2026-12-10"
roadmapModified: "2026-04-27T23:15:13"
changes:
  - date: "2026-11-24"
    note: "New briefing: Learn's user and group assignment for Anthropic models, its regional defaults and the December 9, 2026 option changes."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after the independent check: default state now unknown for the assignment control, Anthropic's longer retention for flagged content added, the Agent Blocked error documented, December 9, 2026 changes restated, and the group-membership checklist step removed."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after the independent check: noted that environment groups need Managed Environments and removed the unsupported claim about which models tenants first assessed."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected after the independent check: Microsoft Copilot licensing now says it can be bought without a qualifying Microsoft 365 subscription, and the application card is cited for Anthropic and OpenAI as subprocessors."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected after the independent check: both admin paths now end under Choose which users can access Anthropic models, the December 9, 2026 EU/EFTA/UK changes are stated as taken effect, and EU Data Boundary coverage of Claude Opus 5.5 and Sonnet 5.5 is added."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "870a4f2354e2fa6ee428a9cf055991c9"
---

## What's changing

Administrators can decide which users and Microsoft Entra ID security groups may use Anthropic's Claude models in Microsoft Copilot and Copilot Studio. Microsoft Learn documents this on its page "Assign AI provider access to users and groups": assignments are made in the Microsoft 365 admin center, and individual users, security groups and nested security groups can be assigned, up to 999 combined user and group assignments per AI provider.

The assignment applies to the AI provider, not to an individual model. When access is restricted this way, Learn says only the specified users or group members can use Copilot features that rely on that provider. Users who are not assigned might be unable to use features that depend on the provider, or see agent behaviour change where a model provider is required. Learn lists the enforcement points as Microsoft Copilot apps, custom agents built in Copilot Studio and experiences managed through the Power Platform admin center.

The roadmap item describes admin controls for Anthropic as a model provider for specific users and groups. It is marked Launched, with a target of April CY2026, release phase General Availability, Worldwide (Standard Multi-Tenant) and platform Web. The roadmap record links to no Learn page; the control above is the one Learn documents that matches the description.

## Why it matters

Claude models are a different processor from the OpenAI models. Learn says Microsoft enables Claude models on by default for most customers in commercial cloud. As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 with processing within the EU Data Boundary. Other Claude models are not yet covered. To keep all processing within that boundary, Microsoft says to select Models hosted within the EU and disable flex routing. Where Claude models are on by default and nobody acts, they are therefore already available to users, and the user and group control is how a service owner narrows that to an approved population. Microsoft documents these defaults for Claude model availability, but does not state the new assignment control's default enforcement state.

The All users for Microsoft 365 apps only option was removed on December 9, 2026. For EU/EFTA/UK tenants, the December 9, 2026 changes have taken effect: a previous All users for Microsoft 365 apps only selection, or no previous selection, is now All users; other selections, including No users, are unchanged. Check the tenant's actual selection.

## Risk assessment

**Data exposure**
- Where Anthropic operates as a Microsoft subprocessor, Learn says the Microsoft Product Terms and Data Protection Addendum apply. Models labelled "Anthropic models with Data Retention" are different: Learn says Anthropic stores most inputs and outputs for up to 30 days, under Anthropic's own terms. If Anthropic's trust and safety classifiers identify potential Usage Policy violations, content may be retained for up to two years and trust and safety classification scores for up to seven years. Those models are off for everyone until the tenant admin opts in and chooses which users or groups can access them.
- As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 with processing within the EU Data Boundary. Other Claude models are not yet covered. To keep all processing within that boundary, Microsoft says to select Models hosted within the EU and disable flex routing.

**Security & identity**
- Access is tied to Microsoft Entra ID users and security groups. Whoever manages those groups therefore also decides who can use Claude, so review who can edit membership of any group you assign.
- Changing the setting needs the AI Administrator or Global Administrator role.

**Autonomy & actions**
- The assignment is enforced for custom agents built in Copilot Studio as well as Copilot apps. An agent that relies on Anthropic can behave differently for a user who is not assigned, so test agents with an unassigned account.

**Change & support**
- Assignments apply to the provider, not the model, so you cannot allow one Claude model and block another with this control.
- Expect support questions from users left out: Learn says they might be unable to use features that depend on the provider.

## Cost and licensing

Learn's "Microsoft Copilot requirements" page says users need a Microsoft Copilot licence. Microsoft Copilot can be purchased without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use Copilot. The same page says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription. The Anthropic pages read for this briefing ("Claude models from Anthropic in Microsoft Online Services" and "Assign AI provider access to users and groups") describe terms and controls and name no separate licence, price or meter for Claude models at the time of writing (November 2026).

The indirect cost is admin time: choosing or building security groups, setting the assignment and answering questions from users left out. A separate admin step is needed for Copilot Studio and Power Platform: Learn says enabling a provider in Microsoft 365 does not automatically make its models available in Power Platform.

## Scope

The assignment covers individual users, Microsoft Entra ID security groups and nested security groups, up to 999 combined assignments per AI provider. It is enforced across the Microsoft 365 admin center, the Power Platform admin center and Copilot Studio, per Learn.

The roadmap lists Worldwide (Standard Multi-Tenant) only, with platform Web. Learn says Microsoft enables Claude models on by default for most customers in commercial cloud. For EU/EFTA/UK tenants, the December 9, 2026 changes have taken effect: a previous All users for Microsoft 365 apps only selection, or no previous selection, is now All users; other selections, including No users, are unchanged. Check the tenant's actual selection. Changing the setting requires the AI Administrator or Global Administrator role.

## Governance guidance

### Before rollout
- Check the current **AI providers operating as Microsoft subprocessors** setting for Anthropic in the Microsoft 365 admin center (first control in the table), and note whether your tenant is in a region where it is on or off by default.
- Decide whether Anthropic should be on for everyone, off, or limited to named users and groups, and agree it with security and compliance given the EU Data Boundary statements above.
- Build or choose Microsoft Entra ID security groups for the approved users, keeping within 999 combined user and group assignments.
- Confirm that the person making the change holds the AI Administrator or Global Administrator role.

### At rollout
- Select **Specific users and groups** under **Choose which users can access Anthropic models**, choose the approved users or groups and save.
- Tell unassigned users that Copilot features depending on Anthropic might be unavailable to them.
- Test an agent that uses Claude with an assigned and an unassigned account.

### After rollout
- Check the tenant's current selection after the December 9, 2026 removal of All users for Microsoft 365 apps only.
- Watch Message center for Anthropic changes, including any move of Claude models into the EU Data Boundary.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and security groups can use Anthropic models in Copilot and Copilot Studio</strong><br><small>Group</small><br><small class="controls__note">AI Administrator or Global Administrator role. Assignment is per provider, not per model, up to 999 combined user and group assignments.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models › Specific users and groups <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Anthropic is available as a Microsoft subprocessor at all</strong><br><small>Tenant</small><br><small class="controls__note">For regions where Anthropic is on by default. Users then have no option to use Claude models. Copilot Studio and Power Platform have further settings in the Power Platform admin center.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models › No users <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both rows are set by the AI Administrator or Global Administrator role. The assignment row limits who can use Anthropic; the disable row removes the Claude option for everyone, and Learn says you can enable Claude models again later.

Copilot Studio and Power Platform have a second layer. After a provider is enabled in Microsoft 365, a Power Platform system admin allows its models in an environment (Power Platform admin center > Manage > Environments > environment > Settings > Product > Features > applicable model provider setting (On or Off)) or through environment group rules, per the Power Platform page "Allow external language models for generative responses". For the environment-group route, environments in the group must be Managed Environments. Learn says the Microsoft 365 setting is the first step and does not by itself make models available there.

Anthropic models with Data Retention have their own opt-in in the Microsoft 365 admin center, off for all scenarios until the tenant admin enables them and chooses which users or groups may use them.

## Open questions

- Is there a Microsoft Graph or PowerShell call for assigning Anthropic access to users and groups? Microsoft Learn documents none at the time of writing; watch the Microsoft 365 Copilot admin settings API reference.
- Does Microsoft publish a licence or price specific to Claude models in Copilot? None is documented on the pages read; watch the Microsoft Copilot requirements page and Message center.
- Does the roadmap item correspond exactly to the Specific users and groups option? The record has no more-info link, so watch the roadmap entry and the Learn page "Assign AI provider access to users and groups".
- How will the December 9, 2026 option changes, documented on the EU, EFTA and UK page, apply to tenants outside those regions? Watch the Message center post Learn names.
- What do unassigned users see across other Copilot experiences? The known-issues page documents an "Agent Blocked" error for Copilot Studio agents added to Microsoft 365 Copilot or Teams.

<!-- rationale
risk: Medium. Learn says Claude models are on by default for most commercial customers, and as of December 9, 2026 only Claude Opus 5.5 and Sonnet 5.5 are covered by EU Data Boundary processing for eligible customers; Learn does not state the default for the new user and group assignment control.
cost: Low. The Learn pages read name no separate licence, price or meter for Anthropic models; the known cost is admin time and the Copilot licence users already need.
impact: Medium. Only users left out of an assignment notice, because Copilot features that depend on Anthropic may be unavailable to them or behave differently; admins make the change.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Why it matters; Scope; rationale: risk / default: Microsoft enables Claude models on by default for most customers in commercial cloud. | Found: Microsoft enables Claude models on by default for most customers in commercial cloud. | Fix: After the commercial-default statement, add: 'The Copilot overview qualifies availability to applicable Microsoft 365 licensed experiences and says Anthropic subprocessors are not available to all users by default; verify the tenant's setting and user entitlement.' Cite https://learn.microsoft.com/copilot/plan/copilot-overview, which says 'Anthropic subprocessors are available only in applicable Microsoft 365 licensed experiences and aren't available to all users by default.' Keep the provider page's commercial-default statement attributed to that page. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [supported, minor] Why it matters; Risk assessment: Data exposure; rationale: risk / availability: As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Sonnet 5.5 with processing within that boundary. | Found: As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 models from Anthropic with processing within the EU Data Boundary. | Fix: After the EU Data Boundary statement, add: 'The Power Platform guidance still says Anthropic models in Copilot Studio are currently excluded from EU Data Boundary commitments; confirm the applicable processing commitment before using Claude in Copilot Studio.' Cite https://learn.microsoft.com/power-platform/admin/allow-llm-generative-responses, which states 'Anthropic models in Copilot Studio are currently excluded from EU Data Boundary commitments.' | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [supported, minor] Why it matters; Scope / default: For eligible tenants with no previous selection, the December 9, 2026 migration set the option to All users. | Found: The following changes took effect on December 9, 2026: If you hadn't previously made any selection, the option is now set to All users. | Fix: After the migration paragraph, add: 'The extensibility known-issues page still says Anthropic access is off by default in the EU, unlike the dated December 9 guidance for eligible tenants with no previous selection; verify the tenant's current setting.' Cite https://learn.microsoft.com/microsoft-365/copilot/extensibility/known-issues, which states 'In the EU, access is off by default.' Keep the dated migration facts. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
-->
