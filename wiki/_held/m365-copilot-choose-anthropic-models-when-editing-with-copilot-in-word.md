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
  model: "included"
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
  - date: "2026-12-04"
    note: "Corrected Why it matters: EU, EFTA and UK tenants can limit Claude to Excel, PowerPoint and Word until 9 December 2026; noted the default for tenants created after March 25, 2026; licensing model set to included; removed a checklist step with no control row."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 51
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "4ee4f8e12f5bca28e6b579245a176209"
---

## What's changing

When someone edits a Word document with Copilot, they can now choose an Anthropic (Claude) model instead of an OpenAI model. Microsoft's Anthropic page says that in capabilities such as Edit with Copilot in Microsoft 365 apps, users can select **Claude**, and the Microsoft 365 Copilot release notes describe choosing Anthropic models from the model selection menu after launching Copilot in a Word document.

Whether Claude appears depends on the tenant's **AI providers operating as Microsoft subprocessors** setting. Microsoft enables Claude models by default for most customers in commercial cloud, excluding the EU, EFTA and the UK, where the setting defaults to **No users**. However, the apps-specific Learn page says its setting is enabled by default for EU, EFTA and UK tenants created after March 25, 2026; check the actual tenant setting. Each user then decides whether to pick Claude for an edit.

The roadmap item is **Launched** and **General Availability**, with a target of May CY2026, for Worldwide (Standard Multi-Tenant) on Desktop, Mac and Web. The release notes for August 11, 2026 list the Word change for **[Web]** only, so desktop and Mac availability is worth checking in your own tenant.

For EU, EFTA and UK tenants, Microsoft is changing the Anthropic setting on **December 9, 2026**: the **All users for Microsoft 365 apps only** option is removed, and tenants that chose it or made no selection move to **All users**. Microsoft points administrators to a Message center post sent on November 9, 2026 titled "Action may be required: Claude models in Microsoft Copilot".

## Why it matters

This puts a second AI provider behind a routine task: rewriting and editing documents, which often contain the organisation's most sensitive drafts. Anthropic processes that content as a Microsoft subprocessor under the Microsoft Product Terms and Data Protection Addendum, but for EU, EFTA and UK customers that processing currently sits outside the EU Data Boundary. Organisations that rely on the EU Data Boundary, or that have told staff which AI providers they use, need to decide whether Claude is in scope.

If nobody acts, users in most commercial regions already have Claude available and can choose it in Word. In the EU, EFTA and UK, tenants that never made a selection will have Claude enabled for all users from 9 December 2026, five days from now. Until 9 December 2026, EU, EFTA and UK tenants can select All users for Microsoft 365 apps only to allow Claude in Excel, PowerPoint and Word without extending that access to other Copilot experiences.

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
- **Regions:** on by default in most commercial regions; **No users** by default in the EU, EFTA and UK, with the 9 December 2026 change described above. However, the apps-specific Learn page says its setting is enabled by default for EU, EFTA and UK tenants created after March 25, 2026; check the actual tenant setting.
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

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing, second paragraph; Scope: Regions / default: The EU, EFTA and UK are currently excluded from the commercial default and the setting defaults to No users there. | Found: For customers who had this option selected, or who hadn't selected an option, Claude models are now enabled for all users. | Fix: Replace the current regional No users assertion in What's changing and Scope with: 'Since December 9, 2026, EU, EFTA and UK tenants that previously made no selection or selected All users for Microsoft 365 apps only are set to All users. Other existing selections, including No users, are unchanged; check the actual tenant setting.' Cite https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure; Governance guidance; Open questions; rationale: risk / availability: Claude processing for EU, EFTA and UK customers currently occurs outside the EU Data Boundary and entry into the boundary is still pending. | Found: As of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Claude Sonnet 5.5 models from Anthropic with processing within the EU Data Boundary. | Fix: Replace the blanket outside-boundary assertion and pending-entry premise throughout with: 'Since December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Sonnet 5.5 with processing within the boundary. Other Claude models are not covered. For all processing to remain inside the boundary, select Models hosted within the EU and disable flex routing. UK tenants and customers that purchased Multi-Geo Capabilities are not in scope for the EU Data Boundary.' Cite https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor and https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps. Replace the final open question with 'Which Claude models and hosting selection are enabled for this tenant, and is flex routing disabled where all processing must remain within the EU Data Boundary?' | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; Open questions; rationale: cost / absence: Microsoft has not published whether Basic users or only add-on holders are entitled to the Word editing model choice. | Found: Edit with Copilot in Word, Excel, PowerPoint, and OneNote^2^ ^2^Microsoft 365 Copilot (Premium) features: A Microsoft 365 Copilot license is required to access this feature. | Fix: Replace the unpublished-tier statement in licensing.notes, Cost and licensing and the cost rationale with: 'Microsoft's service description lists Edit with Copilot in Word, Excel, PowerPoint and OneNote as a Microsoft 365 Copilot (Premium) feature requiring a Microsoft 365 Copilot licence.' Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot and remove the Basic-versus-add-on open question. Keep the general Basic-versus-Premium overview statements explicitly separate from the editing prerequisite. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [contradicted, blocker] controls[0].ui; Governance controls: first row / admin-path: The access path ends at Choose who can access Anthropic models for Copilot and generative AI experiences. | Found: Under Choose which users can access Anthropic models, select All users, or specify users and groups, and then select Save. | Fix: In controls[0].ui and the rendered first row, replace the path with 'Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models'. Change docs and the matching source URL to https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models. The current fetched page supersedes the older labels still returned in some search excerpts. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] controls[1].ui; Governance controls: second row / admin-path: Disablement uses Copilot > Settings > User access and a Disable Anthropic as a Microsoft subprocessor control. | Found: select Copilot > Settings > View all. Select AI providers operating as Microsoft subprocessors. ... select Anthropic. Under Choose which users can access Anthropic models, select No users | Fix: In controls[1].ui and the rendered second row, replace the path with 'Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models > No users'. Change docs and the matching source URL to https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#disable-the-use-of-claude-models. The current fetched page supersedes the older disablement route still returned in some search excerpts. | Source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
- [contradicted, blocker] Why it matters, second paragraph; Cost and licensing: Indirect costs; Governance guidance: Before rollout / date: December 9, 2026 is still five days away and administrators can act before that forthcoming change. | Found: On December 9, 2026, the following setting changes took effect | Fix: For the December 11 run, replace 'will have Claude enabled for all users from 9 December 2026, five days from now' with 'were set to All users on December 9, 2026'. Describe the December 9 changes as completed throughout. Remove the expired 'before 9 December 2026' timing from Indirect costs. Replace the before-rollout confirmation step with 'Check the current Anthropic access selection: tenants that previously made no selection or selected All users for Microsoft 365 apps only were changed to All users on December 9, 2026.' | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
- [contradicted, blocker] Why it matters, second paragraph / applicability: EU, EFTA and UK administrators can still select All users for Microsoft 365 apps only to limit Claude to those apps. | Found: The All users for Microsoft 365 apps only option is no longer available as of December 9, 2026. | Fix: Replace 'Until 9 December 2026, EU, EFTA and UK tenants can select All users for Microsoft 365 apps only to allow Claude in Excel, PowerPoint and Word without extending that access to other Copilot experiences' with 'The former All users for Microsoft 365 apps only option was removed on December 9, 2026; tenants that selected it were changed to All users.' Cite https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps. | Source: https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps
-->
