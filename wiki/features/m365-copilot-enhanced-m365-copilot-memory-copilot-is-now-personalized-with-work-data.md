---
title: "Microsoft 365 Copilot: personalised responses from Microsoft 365 work data"
slug: "m365-copilot-enhanced-m365-copilot-memory-copilot-is-now-personalized-with-work-data"
roadmapId: 551195
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot uses inferences from Microsoft 365 work data to personalise responses. It is on by default; a Graph beta control can switch it off for the tenant or a group. The roadmap target is now February CY2027."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Learn says Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence. No price or meter for this feature is published on that page."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["m365-copilot","copilot-chat","memory","personalisation","privacy","microsoft-graph","work-iq"]
sources:
  - title: "Microsoft 365 Roadmap 551195"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=551195"
    kind: "roadmap"
  - title: "MC1492154: (Updated) Enhanced M365 Copilot Memory - Copilot is now personalized with work data"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1492154"
    kind: "message-center"
  - title: "Manage Copilot personalization and memory"
    url: "https://learn.microsoft.com/copilot/manage/copilot-personalization-memory"
    kind: "learn"
  - title: "Enhanced personalization control"
    url: "https://learn.microsoft.com/graph/control-enhanced-personalization-privacy"
    kind: "learn"
  - title: "Update enhancedPersonalizationSetting"
    url: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["memory","m365-copilot-enhanced-personalization-with-memory-in-copilot","m365-copilot-updates-to-memory-and-personalization-in-m365-copilot","microsoft-purview-data-lifecycle-management-retention-for-copilot-memory","work-iq"]
controls:
  - governs: "Whether Copilot can use Enhanced personalization features such as memory, for the tenant or except one Entra group"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/settings/people/enhancedpersonalization"
      docs: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    note: "Request body sets isEnabledInOrganization (required) and disabledForGroup (Entra group ID, optional). Least privileged role: People Administrator. Beta."
confidence: "medium"
created: "2026-11-24"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:14:16"
changes:
  - date: "2026-11-24"
    note: "New briefing: Copilot uses Microsoft 365 work-data inferences for personalised responses, rolling out to the end of November 2026, with the Graph beta control to disable it."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after the independent check: memory is not covered by Purview retention, the audit claim is narrowed, the opening of Why it matters no longer says what Copilot used before, and rollout completion is described as expected."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 61 statements confirmed"
  - date: "2026-12-11"
    note: "Roadmap target moved from November CY2026 to February CY2027; data the control processes updated from Learn, and Work IQ MCP policies noted as a separate control over agent access to memory."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-29"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 72
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fcae8e126db3c2b7ed2215c5db16a4cd"
---

## What's changing

Copilot uses inferences drawn from Microsoft 365 data as extra context, so that its responses are more personalised to a user's work. The roadmap item also describes updated settings that make it easier to view and manage what Copilot remembers and the user's personalisation preferences.

Microsoft's notice MC1492154 says users can stop Copilot using inferences generated from Microsoft 365 work data ("Work insight") with the "Chat History and Work Insights" toggle in Settings > Personalization, and that administrators can disable the setting with the enhancedPersonalizationSetting control. Microsoft Learn's page on that control, Enhanced personalization, says it governs the organisation's consent to the data processing that generates memory. The data processed may include Microsoft Teams chats, Outlook emails, Microsoft meeting transcripts, user profile information such as job title, data from connectors, and chats with AI assistants such as Copilot Chat.

The roadmap item is In development with a target of February CY2027, release phase General Availability, Worldwide (Standard Multi-Tenant), on Android, Desktop, iOS, Mac and Web. Microsoft's notice, last updated 2026-10-26, says rollout would begin in early October 2026 and was expected to complete by the end of November 2026 (previously late October). The roadmap record, modified on 2026-12-11, now gives the later February CY2027 target; both dates are reported as Microsoft gives them. The notice gives no act-by date. Learn marks its Copilot personalisation and memory page as preview, while the roadmap lists General Availability.

## Why it matters

This adds inferences from Microsoft 365 work data as context for Copilot responses. Learn says Enhanced personalization is turned on by default and that no action is needed to turn Copilot memory on, only to turn it off for users or the tenant. A tenant that does nothing should expect the feature to work for its users as the rollout reaches them, whether that follows the notice's window or the roadmap's February CY2027 target.

The decision for an administrator is whether to accept that default, for whom, and with what communication. The one documented tenant switch is a Microsoft Graph beta call with no documented admin centre path, so someone holding a suitable role has to own that script before February 2027.

## Risk assessment

**Data exposure**
- Learn says the control lets Microsoft process user data connected to Microsoft 365, such as Teams chats, Outlook emails and meeting transcripts, to generate memory. The same page says only data accessible to the user is processed and generated memory is not shared with other users.
- Memories, including details inferred from chat history, are stored in the user's Exchange mailbox in a hidden folder, so mailbox protections such as Customer Lockbox and encryption at rest apply. Purview retention policies and retention labels do not apply to Copilot memory.

**Security & identity**
- Learn says admins can't restrict what type of information is added to Copilot memory; the documented choice is to turn the control off for the tenant or a group.
- Learn says the Enhanced personalization control does not, by itself, determine which agents can access memory through Work IQ MCP; that access can be subject to additional organisational policies.

**Autonomy & actions**
- The documented effect is on the context Copilot uses for responses and recommendations. Learn does not describe this feature taking actions on its own.

**Change & support**
- Learn says memory and personalisation actions don't generate audit log entries in Purview.
- Turning the control off does not delete stored items: Learn says saved memories and custom instructions are kept but not applied, and details from chat history are deleted after 30 days.
- Where the admin control is off, Learn says the user-level controls in Settings > Personalization show as off and users can't turn them on, which is likely to prompt helpdesk questions.

## Cost and licensing

Microsoft Learn says Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence (page: Manage Copilot personalization and memory). That page publishes no separate price or meter for memory, and Microsoft publishes no price or meter for this feature at the time of writing (December 2026).

The costs known today are indirect: administrator time to decide on the control and script it through Microsoft Graph, and communication to users and the helpdesk before the February CY2027 target. A licence requirement specific to the work-data inferences is not stated in the roadmap item or the notice.

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant) and the platforms Android, Desktop, iOS, Mac and Web. Microsoft's notice MC1492154 applies to Microsoft Copilot (Microsoft 365).

Learn says Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence. The control can be disabled for the organisation or for specific groups of users; the Graph update operation takes one Microsoft Entra group ID for which the control is disabled. The control overview names tenant administrators such as the Global Administrator role, and the Graph update operation lists People Administrator as the least privileged supported role, with the PeopleSettings.ReadWrite.All permission. That operation is marked beta and is listed for the Global service only.

## Governance guidance

### Before rollout
- Decide whether Copilot should use Microsoft 365 inferences for the whole tenant, or be disabled for one Microsoft Entra group, using the Enhanced personalization control in the table.
- Assign a person holding the People Administrator role to own the Graph script, since no admin centre path is documented.
- Brief users, the helpdesk and the data protection team on what the control draws on (Teams chats, Outlook emails, meeting transcripts, connector data) and on the user toggle in Settings > Personalization.
- Tell your compliance team that Learn says memory actions are not audited in Purview and that retention policies and labels don't apply to memory.

### At rollout
- Apply the decision with the PATCH call in the controls table before the February CY2027 target.
- Check Message center notice MC1492154 and the roadmap item for further timeline changes, since the two now give different dates.
- Confirm with a pilot user in any disabled group that the personalisation toggles show as off.

### After rollout
- Plan for stored items that survive switching the control off: Learn says saved memories and custom instructions are kept, and chat history details are deleted after 30 days.
- Use Microsoft Purview eDiscovery or Content Search for data subject requests about memory, noting that custom instructions aren't yet discoverable there.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot can use Enhanced personalization features such as memory, for the tenant or except one Entra group</strong><br><small>Tenant</small><br><small class="controls__note">Request body sets isEnabledInOrganization (required) and disabledForGroup (Entra group ID, optional). Least privileged role: People Administrator. Beta.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/settings/people/enhancedpersonalization</code> <a href="https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The documented tenant control is one Graph operation. Its request body sets isEnabledInOrganization (required) and disabledForGroup (a Microsoft Entra group ID, optional); the operation is marked beta, which Microsoft says is subject to change and not supported in production applications. Microsoft Learn documents no Microsoft 365 admin center path for this control at the time of writing (December 2026).

Users have their own toggles in Settings > Personalization; while the admin control is off for them, they can't turn these on. Learn describes Work IQ MCP policies as a separate mechanism that governs agent access to memory, while the Enhanced personalization control governs consent to generate memory. Retention policies are not a control over memory, and Learn describes eDiscovery as a way to search and delete memory data, not as a switch.

## Open questions

- Does the enhancedPersonalizationSetting control switch off the "Work insight" inferences in the notice completely, or only the dependent features Learn lists (Memory in Work IQ and personalised recommendations)? Watch the Enhanced personalization control page on Learn.
- Which date applies: the notice's rollout to the end of November 2026, or the roadmap's February CY2027 target? Watch MC1492154 for an update.
- Will Microsoft add a Microsoft 365 admin center path for the Enhanced personalization control, and will the Graph operation move from beta to v1.0?
- Is any licence or meter specific to work-data inferences planned? None is published, and the notice says no additional work is required from the admin.

<!-- rationale
risk: Medium. Learn says the Enhanced personalization control is on by default and lets Microsoft process Teams chats, Outlook emails and meeting transcripts to generate memory, with one documented tenant switch (Graph beta) and no Purview audit entries.
cost: Low. Learn says Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence and publishes no price or meter for it; the known cost is admin and communication time.
impact: High. Microsoft's notice MC1492154 says inferences from Microsoft 365 data will be used to personalise Copilot responses, and Learn says the control is on by default, so most Copilot users see changed behaviour unless it is turned off.
-->
