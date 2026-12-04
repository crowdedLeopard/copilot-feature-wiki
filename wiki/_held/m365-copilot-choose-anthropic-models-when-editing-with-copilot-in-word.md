---
title: "Word: choose Anthropic (Claude) models when editing with Copilot"
slug: "m365-copilot-choose-anthropic-models-when-editing-with-copilot-in-word"
roadmapId: 558440
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Users editing a Word document with Copilot can pick Anthropic's Claude models as well as OpenAI models. Claude is on by default in most commercial regions; admins decide who gets it in the Microsoft 365 admin center."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "unknown"
  notes: "Copilot in Word is used by Microsoft 365 Copilot (Basic) users without the add-on and by holders of the Microsoft 365 Copilot add-on. Microsoft has not published which of these tiers gets the Anthropic model choice in Word."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["word","anthropic","m365-copilot","model-selector","eu-data-boundary","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 558440"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558440"
    kind: "roadmap"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "Enable Claude models only for Copilot experiences in Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps"
    kind: "learn"
  - title: "Assign AI provider access to users and groups"
    url: "https://learn.microsoft.com/copilot/implement/copilot-ai-provider-user-sec-group-access"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Get started with Word, Excel, and PowerPoint Agents in Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/manage/wordexcelppt-agents"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Which users may use Anthropic (Claude) models, including in Edit with Copilot in Word (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#opt-in-to-use-claude-models"
    kind: "learn"
  - title: "Whether Anthropic is a subprocessor for the tenant at all (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#disable-connection-to-claude-models"
    kind: "learn"
  - title: "Which users in EU, EFTA and UK tenants can access Anthropic models (options change on 9 December 2026) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps#manage-the-setting-in-the-microsoft-365-admin-center"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-extensibility-it-admins-will-be-able-to-enable-anthropic-models-by-sp","m365-copilot-edit-with-the-model-of-your-choice-in-powerpoint","m365-copilot-when-using-agent-mode-in-word-you-will-be-able-to-manually-select-which-model","m365-copilot-copilot-can-edit-your-document-by-default-in-word","data-residency"]
controls:
  - governs: "Which users may use Anthropic (Claude) models, including in Edit with Copilot in Word"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose who can access Anthropic models for Copilot and generative AI experiences"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#opt-in-to-use-claude-models"
    api: null
    note: "AI Administrator or Global Administrator. Users, security groups and nested groups; up to 999 assignments per provider. Applies at provider level, not model level."
  - governs: "Whether Anthropic is a subprocessor for the tenant at all"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > User access > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Disable Anthropic as a Microsoft subprocessor"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#disable-connection-to-claude-models"
    api: null
    note: "For regions where Anthropic is on by default. Also makes Word, Excel, and PowerPoint Agents unavailable."
  - governs: "Which users in EU, EFTA and UK tenants can access Anthropic models (options change on 9 December 2026)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models"
      docs: "https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps#manage-the-setting-in-the-microsoft-365-admin-center"
    api: null
    note: "All users for Microsoft 365 apps only (Excel, PowerPoint, Word) is removed on 9 December 2026; no selection and that option become All users."
  - governs: "Setting that allows or blocks Anthropic models in Word alone"
    scope: "tenant"
    ui: null
    api: null
    note: "The app-scoped option Microsoft documents covers Excel, PowerPoint and Word together, and is removed on 9 December 2026."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-06-02T23:00:40"
changes:
  - date: "2026-12-04"
    note: "New briefing: Claude model choice in Word editing, the Anthropic access setting, and the 9 December 2026 change for EU, EFTA and UK tenants."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 56
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "948b5f81ddd50897fe8bfb6501b3a889"
---

## What's changing

When someone edits a Word document with Copilot, they can now choose an Anthropic (Claude) model instead of an OpenAI model. Microsoft's Anthropic page says that in capabilities such as Edit with Copilot in Microsoft 365 apps, users can select **Claude**, and the Microsoft 365 Copilot release notes describe choosing Anthropic models from the model selection menu after launching Copilot in a Word document.

Whether Claude appears depends on the tenant's **AI providers operating as Microsoft subprocessors** setting. Microsoft enables Claude models by default for most customers in commercial cloud, excluding the EU, EFTA and the UK, where the setting defaults to **No users**. Each user then decides whether to pick Claude for an edit.

The roadmap item is **Launched** and **General Availability**, with a target of May CY2026, for Worldwide (Standard Multi-Tenant) on Desktop, Mac and Web. The release notes for August 11, 2026 list the Word change for **[Web]** only, so desktop and Mac availability is worth checking in your own tenant.

For EU, EFTA and UK tenants, Microsoft is changing the Anthropic setting on **December 9, 2026**: the **All users for Microsoft 365 apps only** option is removed, and tenants that chose it or made no selection move to **All users**. Microsoft points administrators to a Message center post sent on November 9, 2026 titled "Action may be required: Claude models in Microsoft Copilot".

## Why it matters

This puts a second AI provider behind a routine task: rewriting and editing documents, which often contain the organisation's most sensitive drafts. Anthropic processes that content as a Microsoft subprocessor under the Microsoft Product Terms and Data Protection Addendum, but for EU, EFTA and UK customers that processing currently sits outside the EU Data Boundary. Organisations that rely on the EU Data Boundary, or that have told staff which AI providers they use, need to decide whether Claude is in scope.

If nobody acts, users in most commercial regions already have Claude available and can choose it in Word. In the EU, EFTA and UK, tenants that never made a selection will have Claude enabled for all users from 9 December 2026, five days from now. The control is a provider-wide setting, so the decision for Word is also the decision for Copilot Chat, Researcher and the other Copilot experiences that use Anthropic.

## Risk assessment

**Data exposure**
- Text and prompts sent to Claude for a Word edit are processed by Anthropic as a Microsoft subprocessor; the Product Terms and DPA apply and the use is covered by Enterprise Data Protection, except for models labelled "Anthropic models with Data Retention".
- For EU, EFTA and UK customers, Claude processing in Word, Excel and PowerPoint occurs outside the EU Data Boundary; Microsoft states Claude is coming into the EU Data Boundary starting in December 2026.
- Anthropic models with Data Retention are off by default and need a separate admin opt-in; leaving that opt-in off keeps them out of reach.

**Security & identity**
- Access is assigned per user or Microsoft Entra ID security group, nested groups included, up to 999 combined assignments per AI provider. The assignment applies to the provider, not to individual models.

**Autonomy & actions**
- No new capability is described: the roadmap describes a choice of model when editing a Word document with Copilot, not new actions.

**Change & support**
- Users may get different edits depending on the model they pick, which can generate helpdesk questions about inconsistent results.
- Turning Anthropic off is not Word-specific: Microsoft states some features are only available when Claude models are enabled, and Word, Excel, and PowerPoint Agents become unavailable, including for users with a paid Microsoft 365 Copilot licence.

## Cost and licensing

- **Licence.** The Microsoft Copilot overview page says Microsoft 365 Copilot (Basic) users, who don't have the Microsoft 365 Copilot add-on licence, can use Copilot in Word, and that add-on holders get the full experience of Copilot in Word. The same page says Anthropic subprocessors are available only in applicable Microsoft 365 licensed experiences. Which tier gets the Anthropic model choice in Word is not yet published.
- **Meter.** Microsoft documents no meter or Copilot Credits charge for choosing Claude in Word at the time of writing (December 2026).
- **Indirect costs.** Admin time to set the provider assignment, and communication to Word users, particularly in EU, EFTA and UK tenants before 9 December 2026.

## Scope

- **Users:** people who use Copilot to edit Word documents, where the tenant's Anthropic setting gives them access.
- **Roles:** AI Administrator or Global Administrator manage the Anthropic setting.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Microsoft's Anthropic page states Claude models aren't available for federal customers in GCC or for any customers in GCC High and DoD; non-federal GCC customers have a separate setting from July 22, 2026.
- **Regions:** on by default in most commercial regions; **No users** by default in the EU, EFTA and UK, with the 9 December 2026 change described above.
- **Platforms:** the roadmap lists Desktop, Mac and Web; the August 11, 2026 release notes list Web.

## Governance guidance

### Before rollout
- Check the current Anthropic assignment under **AI providers operating as Microsoft subprocessors** in the Microsoft 365 admin center (AI Administrator or Global Administrator).
- Decide with your privacy or compliance lead whether Claude processing, outside the EU Data Boundary for EU, EFTA and UK tenants until it moves in, is acceptable for Word content.
- Confirm, in EU, EFTA and UK tenants, which option is selected before 9 December 2026, since **All users for Microsoft 365 apps only** and no selection both become **All users**.
- Build a Microsoft Entra ID security group for approved users if access is to be limited.

### At rollout
- Assign Anthropic to **Specific users and groups**, **All users** or **No users** to match the decision.
- Tell Word users that the model menu may offer Claude and what the organisation's position on it is.
- Leave the separate opt-in for Anthropic models with Data Retention off unless it has been approved.

### After rollout
- Review the Anthropic assignments when group membership or policy changes, within the 999-assignment limit.
- Check before disabling Anthropic that Word, Excel, and PowerPoint Agents are not in use, as they stop working without it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users may use Anthropic (Claude) models, including in Edit with Copilot in Word</strong><br><small>User</small><br><small class="controls__note">AI Administrator or Global Administrator. Users, security groups and nested groups; up to 999 assignments per provider. Applies at provider level, not model level.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose who can access Anthropic models for Copilot and generative AI experiences <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#opt-in-to-use-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Anthropic is a subprocessor for the tenant at all</strong><br><small>Tenant</small><br><small class="controls__note">For regions where Anthropic is on by default. Also makes Word, Excel, and PowerPoint Agents unavailable.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › User access › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Disable Anthropic as a Microsoft subprocessor <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#disable-connection-to-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users in EU, EFTA and UK tenants can access Anthropic models (options change on 9 December 2026)</strong><br><small>Tenant</small><br><small class="controls__note">All users for Microsoft 365 apps only (Excel, PowerPoint, Word) is removed on 9 December 2026; no selection and that option become All users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models <a href="https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps#manage-the-setting-in-the-microsoft-365-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Setting that allows or blocks Anthropic models in Word alone</strong><br><small>Tenant</small><br><small class="controls__note">The app-scoped option Microsoft documents covers Excel, PowerPoint and Word together, and is removed on 9 December 2026.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Anthropic setting is a provider-level control: it decides access to Claude across Microsoft Copilot experiences, Word editing included, and is enforced in the Microsoft 365 admin center, the Power Platform admin center and Copilot Studio. It does not select individual Claude models. AI Administrator or Global Administrator is required. Microsoft Learn documents no Microsoft Graph operation for this setting at the time of writing (December 2026): the Copilot policy settings API and Tenant Configuration Management list other Copilot settings but not AI providers. The EU, EFTA and UK option names change on 9 December 2026 to **All users**, **No users** and **Specific users and groups**.

## Open questions

- Is the Anthropic model choice in Word available to Microsoft 365 Copilot (Basic) users, or only to Microsoft 365 Copilot add-on holders? Watch the Microsoft Copilot overview page.
- Is Claude in Word available on desktop and Mac, as the roadmap lists, or on the web only, as the August 2026 release notes list?
- Which Claude models appear in Word's model menu, and can an Anthropic model with Data Retention appear there once that opt-in is on?
- After 9 December 2026, will EU, EFTA and UK tenants have any way to allow Claude in Word without allowing it in Copilot Chat and Researcher? Watch the Message center post of November 9, 2026.
- When will Word editing with Claude fall inside the EU Data Boundary for a given tenant? Watch the Claude models from Anthropic page.

<!-- rationale
risk: Medium. Document content sent to Claude is processed by Anthropic as a Microsoft subprocessor, and for EU, EFTA and UK tenants that processing is currently outside the EU Data Boundary; the provider-level access setting covers it.
cost: Low. Microsoft documents no meter for this choice; the cost shown by the sources is admin time and user communication. Which Copilot licence tier gets Claude in Word is not yet published.
impact: Medium. People who edit Word documents with Copilot see Anthropic models as an option in the model menu; others notice nothing.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: final sentence / applicability: The decision for Word is also the decision for Copilot Chat, Researcher and other Copilot experiences using Anthropic. | Found: When this setting is enabled and the **All users for Microsoft 365 apps only** option is selected, Claude models from Anthropic are available only in Copilot experiences in the following Microsoft 365 apps: - Excel - PowerPoint - Word | Fix: Replace the final sentence of Why it matters with: 'Until 9 December 2026, EU, EFTA and UK tenants can select All users for Microsoft 365 apps only to allow Claude in Excel, PowerPoint and Word without extending that access to other Copilot experiences.' Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Regions / default: The EU, EFTA and UK setting defaults to No users. | Found: the default is set to **No users**. These regions include the European Union (EU), the European Free Trade Association (EFTA), and the United Kingdom (UK). | Fix: After the No users statement, add: 'However, the apps-specific Learn page says its setting is enabled by default for EU, EFTA and UK tenants created after March 25, 2026; check the actual tenant setting.' Apply the same qualification in Scope. Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps#claude-model-availability-in-microsoft-365-apps. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown despite published product-level Copilot in Word entitlements. | Found: **Microsoft 365 Copilot (Basic)** refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). | Fix: Set licensing.model to 'included', retaining the existing notes naming Microsoft 365 Copilot (Basic) and the Microsoft 365 Copilot add-on and the narrower uncertainty about which tier gets Claude in Word. The standard uses the product-level entitlement for a new option inside a licensed product; https://learn.microsoft.com/copilot/plan/copilot-overview documents those entitlements. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist tells administrators to leave the separate Data Retention opt-in off, but the controls table has no row for it. | Found: Leave the separate opt-in for Anthropic models with Data Retention off unless it has been approved. ... Controls cover provider access, tenant subprocessor disabling, regional access and the absence of a Word-only setting. | Fix: Remove the At rollout checklist bullet 'Leave the separate opt-in for Anthropic models with Data Retention off unless it has been approved.' The separate opt-in has no controls-table row; retain the verified explanation in Risk assessment.
-->
