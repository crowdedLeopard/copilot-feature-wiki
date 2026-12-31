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
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's service description lists Edit with Copilot in Word, Excel, PowerPoint and OneNote as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot licence."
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
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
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
  - title: "Model availability in Copilot Studio (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-model-availability#ai-model-providers-and-data-processing"
    kind: "learn"
  - title: "What is the EU Data Boundary?"
    url: "https://learn.microsoft.com/privacy/eudb/eu-data-boundary-learn"
    kind: "learn"
  - title: "Which users may use Anthropic (Claude) models, including in Edit with Copilot in Word (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    kind: "learn"
  - title: "Whether Anthropic is a subprocessor for the tenant at all (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#disable-the-use-of-claude-models"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-extensibility-it-admins-will-be-able-to-enable-anthropic-models-by-sp","m365-copilot-edit-with-the-model-of-your-choice-in-powerpoint","m365-copilot-when-using-agent-mode-in-word-you-will-be-able-to-manually-select-which-model","m365-copilot-copilot-can-edit-your-document-by-default-in-word","data-residency"]
controls:
  - governs: "Which users may use Anthropic (Claude) models, including in Edit with Copilot in Word"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    api: null
    note: "AI Administrator or Global Administrator. Users, security groups and nested groups; up to 999 assignments per provider. Applies at provider level, not model level."
  - governs: "Whether Anthropic is a subprocessor for the tenant at all"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models > No users"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#disable-the-use-of-claude-models"
    api: null
    note: "For regions where Anthropic is on by default. Also makes Word, Excel, and PowerPoint Agents unavailable."
  - governs: "Which users in EU, EFTA and UK tenants can access Anthropic models (options changed on 9 December 2026)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    api: null
    note: "All users for Microsoft 365 apps only (Excel, PowerPoint, Word) was removed on 9 December 2026; no selection and that option became All users."
  - governs: "Setting that allows or blocks Anthropic models in Word alone"
    scope: "tenant"
    ui: null
    api: null
    note: "The app-scoped option Microsoft documented covered Excel, PowerPoint and Word together, and was removed on 9 December 2026."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-16"
roadmapModified: "2026-06-02T23:00:40"
changes:
  - date: "2026-12-04"
    note: "New briefing: Claude model choice in Word editing, the Anthropic access setting, and the 9 December 2026 change for EU, EFTA and UK tenants."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected Why it matters: EU, EFTA and UK tenants can limit Claude to Excel, PowerPoint and Word until 9 December 2026; noted the default for tenants created after March 25, 2026; licensing model set to included; removed a checklist step with no control row."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected for the completed 9 December 2026 changes: EU, EFTA and UK defaults, EU Data Boundary processing for Claude Opus 5.5 and Sonnet 5.5, the Microsoft 365 Copilot licence for Edit with Copilot, and the current admin paths."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected the Learn link for the EU, EFTA and UK access row to the Claude models page, noted the Copilot Studio page's differing EU/EFTA and UK default, cited the EU Data Boundary page, and shortened a Before rollout step."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected the default state to on: the August 25, 2026 Word [Web] release notes say Sonnet 5 is the default for higher reasoning tasks in Word."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 64 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 63
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "26e6439983aa8eb22f3bd28ca1752b2a"
---

## What's changing

When someone edits a Word document with Copilot, they can now choose an Anthropic (Claude) model instead of an OpenAI model. Microsoft's Anthropic page says that in capabilities such as Edit with Copilot in Microsoft 365 apps, users can select **Claude**, and the Microsoft 365 Copilot release notes describe choosing Anthropic models from the model selection menu after launching Copilot in a Word document.

Whether Claude appears depends on the tenant's **AI providers operating as Microsoft subprocessors** setting. Microsoft enables Claude models by default for most customers in commercial cloud. Since December 9, 2026, EU, EFTA and UK tenants that previously made no selection or selected All users for Microsoft 365 apps only are set to All users. Other existing selections, including No users, are unchanged; check the actual tenant setting. Microsoft's [Copilot Studio model-availability page](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-model-availability#ai-model-providers-and-data-processing) still lists the Anthropic subprocessor setting as not on by default in EU/EFTA and the UK, whereas the [retirement notice](https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps) says previously unselected tenants moved to All users on December 9, 2026; check the actual tenant setting. Users can choose a model, but the August 25, 2026 [release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) for Word [Web] say Sonnet 5 is the default for higher reasoning tasks.

The roadmap item is **Launched** and **General Availability**, with a target of May CY2026, for Worldwide (Standard Multi-Tenant) on Desktop, Mac and Web. The release notes for August 11, 2026 list the Word change for **[Web]** only, so desktop and Mac availability is worth checking in your own tenant.

For EU, EFTA and UK tenants, Microsoft changed the Anthropic setting on **December 9, 2026**: the **All users for Microsoft 365 apps only** option was removed, and tenants that chose it or made no selection moved to **All users**. Microsoft points administrators to a Message center post sent on November 9, 2026 titled "Action may be required: Claude models in Microsoft Copilot".

## Why it matters

This puts a second AI provider behind a routine task: rewriting and editing documents, which often contain the organisation's most sensitive drafts. Anthropic processes that content as a Microsoft subprocessor under the Microsoft Product Terms and Data Protection Addendum. Since December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 with processing within the boundary. Other Claude models are not covered. For all processing to remain inside the boundary, select **Models hosted within the EU** and disable flex routing. UK tenants and customers that purchased Multi-Geo Capabilities are not in scope for the EU Data Boundary. Organisations that rely on the EU Data Boundary, or that have told staff which AI providers they use, need to decide whether Claude is in scope.

If nobody acts, users in most commercial regions already have Claude available; the Word [Web] release notes also describe Sonnet 5 as the default for higher reasoning tasks. In the EU, EFTA and UK, tenants that never made a selection were set to All users on December 9, 2026. The former All users for Microsoft 365 apps only option was removed on December 9, 2026; tenants that selected it were changed to All users.

## Risk assessment

**Data exposure**
- Text and prompts sent to Claude for a Word edit are processed by Anthropic as a Microsoft subprocessor; the Product Terms and DPA apply and the use is covered by Enterprise Data Protection, except for models labelled "Anthropic models with Data Retention".
- Since December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 with processing within the boundary. Other Claude models are not covered. For all processing to remain inside the boundary, select **Models hosted within the EU** and disable flex routing. UK tenants and customers that purchased Multi-Geo Capabilities are not in scope for the EU Data Boundary.
- Anthropic models with Data Retention are off by default and need a separate admin opt-in; leaving that opt-in off keeps them out of reach.

**Security & identity**
- Access is assigned per user or Microsoft Entra ID security group, nested groups included, up to 999 combined assignments per AI provider. The assignment applies to the provider, not to individual models.

**Autonomy & actions**
- No new capability is described: the roadmap describes a choice of model when editing a Word document with Copilot, not new actions.

**Change & support**
- Users may get different edits depending on the model they pick, which can generate helpdesk questions about inconsistent results.
- Turning Anthropic off is not Word-specific: Microsoft states some features are only available when Claude models are enabled, and Word, Excel, and PowerPoint Agents become unavailable, including for users with a paid Microsoft 365 Copilot licence.

## Cost and licensing

- **Licence.** Microsoft's service description lists Edit with Copilot in Word, Excel, PowerPoint and OneNote as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot licence. Separately, and about Copilot in Word in general rather than editing, the Microsoft Copilot overview page says Microsoft 365 Copilot (Basic) users, who don't have the Microsoft 365 Copilot add-on licence, can use Copilot in Word, and that add-on holders get the full experience of Copilot in Word. The same page says Anthropic subprocessors are available only in applicable Microsoft 365 licensed experiences.
- **Meter.** Microsoft documents no meter or Copilot Credits charge for choosing Claude in Word at the time of writing (December 2026).
- **Indirect costs.** Admin time to set the provider assignment, and communication to Word users, particularly in EU, EFTA and UK tenants.

## Scope

- **Users:** people who use Copilot to edit Word documents, where the tenant's Anthropic setting gives them access.
- **Roles:** AI Administrator or Global Administrator manage the Anthropic setting.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Microsoft's Anthropic page states Claude models aren't available for federal customers in GCC or for any customers in GCC High and DoD; non-federal GCC customers have a separate setting from July 22, 2026.
- **Regions:** on by default in most commercial regions. Since December 9, 2026, EU, EFTA and UK tenants that previously made no selection or selected All users for Microsoft 365 apps only are set to All users. Other existing selections, including No users, are unchanged; check the actual tenant setting.
- **Platforms:** the roadmap lists Desktop, Mac and Web; the August 11, 2026 release notes list Web.

## Governance guidance

### Before rollout
- Check the current Anthropic assignment under **AI providers operating as Microsoft subprocessors** in the Microsoft 365 admin center (AI Administrator or Global Administrator).
- Decide with your privacy or compliance lead whether Claude processing is acceptable for Word content. Since December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 with processing within the boundary; other Claude models are not covered.
- Check the current Anthropic access selection: tenants that previously made no selection or selected All users for Microsoft 365 apps only were changed to All users on December 9, 2026.
- Build a Microsoft Entra ID security group for approved users if access is to be limited.

### At rollout
- Assign Anthropic to **Specific users and groups**, **All users** or **No users** to match the decision.
- Tell Word users that the model menu may offer Claude and what the organisation's position on it is.

### After rollout
- Review the Anthropic assignments when group membership or policy changes, within the 999-assignment limit.
- Check before disabling Anthropic that Word, Excel, and PowerPoint Agents are not in use, as they stop working without it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users may use Anthropic (Claude) models, including in Edit with Copilot in Word</strong><br><small>User</small><br><small class="controls__note">AI Administrator or Global Administrator. Users, security groups and nested groups; up to 999 assignments per provider. Applies at provider level, not model level.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Anthropic is a subprocessor for the tenant at all</strong><br><small>Tenant</small><br><small class="controls__note">For regions where Anthropic is on by default. Also makes Word, Excel, and PowerPoint Agents unavailable.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models › No users <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#disable-the-use-of-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users in EU, EFTA and UK tenants can access Anthropic models (options changed on 9 December 2026)</strong><br><small>Tenant</small><br><small class="controls__note">All users for Microsoft 365 apps only (Excel, PowerPoint, Word) was removed on 9 December 2026; no selection and that option became All users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Setting that allows or blocks Anthropic models in Word alone</strong><br><small>Tenant</small><br><small class="controls__note">The app-scoped option Microsoft documented covered Excel, PowerPoint and Word together, and was removed on 9 December 2026.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Anthropic setting is a provider-level control: it decides access to Claude across Microsoft Copilot experiences, Word editing included, and is enforced in the Microsoft 365 admin center, the Power Platform admin center and Copilot Studio. It does not select individual Claude models. AI Administrator or Global Administrator is required. Microsoft Learn documents no Microsoft Graph operation for this setting at the time of writing (December 2026): the Copilot policy settings API and Tenant Configuration Management list other Copilot settings but not AI providers. The EU, EFTA and UK option names changed on 9 December 2026 to **All users**, **No users** and **Specific users and groups**.

## Open questions

- Is Claude in Word available on desktop and Mac, as the roadmap lists, or on the web only, as the August 2026 release notes list?
- Which Claude models appear in Word's model menu, and can an Anthropic model with Data Retention appear there once that opt-in is on?
- After 9 December 2026, will EU, EFTA and UK tenants have any way to allow Claude in Word without allowing it in Copilot Chat and Researcher? Watch the Message center post of November 9, 2026.
- Which Claude models and hosting selection are enabled for this tenant, and is flex routing disabled where all processing must remain within the EU Data Boundary?

<!-- rationale
risk: Medium. Document content sent to Claude is processed by Anthropic as a Microsoft subprocessor; for eligible EU Data Boundary customers, Claude Opus 5.5 and Sonnet 5.5 are the models processed within the boundary since December 9, 2026. The provider-level access setting covers it.
cost: Low. Microsoft documents no meter for this choice; the cost shown by the sources is admin time and user communication. Microsoft's service description lists Edit with Copilot in Word as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot licence.
impact: Medium. People who edit Word documents with Copilot see Anthropic models as an option in the model menu; others notice nothing.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing, final paragraph / behaviour: Microsoft identifies the notice by the title Action may be required: Claude models in Microsoft Copilot. | Found: with a title that starts with "Action may be required: Claude models in Microsoft Copilot." | Fix: Replace the final sentence with: Microsoft points administrators to a Message center post sent on November 9, 2026 with a title that starts with "Action may be required: Claude models in Microsoft Copilot". | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
- [supported, minor] Why it matters; Risk assessment: Data exposure; Governance guidance: Before rollout; rationale: risk / availability: Since December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Sonnet 5.5 with processing within the boundary. | Found: As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 models from Anthropic with processing within the EU Data Boundary. | Fix: After the EU Data Boundary discussion in Why it matters, add: Microsoft's Copilot Studio model-availability page separately says "Claude models are currently processed outside the EU Data Boundary", differing from the Claude models page's December 9, 2026 commitment for eligible customers using Opus 5.5 and Sonnet 5.5. Link this sentence to https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-model-availability#eu-data-boundary. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
-->
