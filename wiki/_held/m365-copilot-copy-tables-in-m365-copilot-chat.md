---
title: "Microsoft 365 Copilot Chat: copy tables that Copilot creates"
slug: "m365-copilot-copy-tables-in-m365-copilot-chat"
roadmapId: 553595
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users of Microsoft 365 Copilot Chat can copy tables that Copilot creates and reuse them elsewhere. The roadmap lists it as launched. Microsoft Learn documents no admin setting for it, so there is nothing to configure."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Teams and Surface Devices","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft Learn says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that Microsoft Copilot needs a Microsoft Copilot licence and a qualifying prerequisite licence. No licensing specific to copying tables is published."
audiences: ["m365-admin","change-adoption"]
tags: ["m365-copilot","copilot-chat","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 553595"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553595"
    kind: "roadmap"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
videos: []
related: ["m365-copilot-customize-copy-behavior-on-copilot","m365-copilot-code-blocks-in-m365-copilot","m365-copilot-writing-blocks-in-m365-copilot"]
controls:
  - governs: "Tenant setting to turn table copying in Copilot Chat on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap describes copying as available to users. No admin centre or Graph policy setting for it is documented at the time of writing."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-03"
    note: "First briefing: launched roadmap-only feature; no admin setting, licence or meter specific to copying tables is documented."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 38 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 34
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "7aeaba73e1ee2c07daa9a60f2f15acef"
---

## What's changing

Users can copy tables that Copilot creates in Microsoft 365 Copilot Chat, so a table Copilot builds in a response can be reused in another document, email or app. The roadmap describes it in one line: "Users can now copy tables created in Copilot."

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The record does not say how the copy is made (a button on the table or ordinary selection), which formats reach the clipboard, or whether formatting survives a paste into Word, Excel or Outlook. The roadmap states that users can now copy tables and names no admin step, which is why this briefing records the default as on.

The roadmap shows the status Launched, the release phase General Availability and a target of June CY2026, for Desktop, Mac, Teams and Surface Devices, and Web, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft Learn now names Microsoft 365 Copilot Chat as Microsoft Copilot Chat; this briefing keeps the roadmap's wording where it reports the record.

## Why it matters

This is a convenience change with little for a service owner to govern. Copying makes Copilot output easier to move into email, documents and chats, where it no longer sits beside the Copilot response that produced it. The roadmap lists the feature as launched, so users in a tenant with Copilot Chat may already have it.

The practical effect is on user guidance rather than settings. If your AI use guidance asks people to check Copilot output before reusing it, a table pasted into a workbook or a report is the case to name, because figures in a table look finished and are easy to reuse without checking.

## Risk assessment

**Data exposure**
- Copying moves Copilot output that the user already sees in the response; the roadmap describes no new data that Copilot reads. Once pasted, the table is ordinary content in the destination app, so confirm in a pilot whether anything from the response, such as its sources or a sensitivity label, travels with it.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- No change: copying is a user action, and the roadmap describes no new action taken by Copilot.

**Change & support**
- Pasted tables carry Copilot-generated figures into workbooks and reports without the response around them. Microsoft Learn documents no admin setting for table copying, so a rule about checking Copilot output before reuse has to be carried by user guidance.
- Expect occasional service desk questions about formatting when tables are pasted into different apps.

## Cost and licensing

The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that for Microsoft Copilot users need a Microsoft Copilot licence and a qualifying prerequisite licence. Copying tables is part of Copilot Chat, so it comes under those requirements.

No licence, meter or price specific to copying tables is published, and the roadmap item names none. The indirect cost is a line in user guidance.

## Scope

- **Users:** users of Microsoft 365 Copilot Chat, per the roadmap title; the record does not say whether Copilot Chat users and Microsoft Copilot licence holders see the same behaviour.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only; no US Government cloud is listed on the record.
- **Platforms:** Desktop, Mac, Teams and Surface Devices, and Web, per the record.
- **Status and dates:** Launched, release phase General Availability, target June CY2026; no preview date is given.
- **Configuration:** no admin role or admin setting is documented for this feature.

## Governance guidance

### Before rollout
- Add a line to Copilot user guidance that tables from Copilot Chat can be copied, and that figures in them should be checked against their sources before they go into reports or workbooks.

### At rollout
- Copy a table from a Copilot Chat response with a pilot account on the web and in the Teams app, paste it into Word, Excel and Outlook, and record what formatting, sources and labels come with it.
- Brief the service desk on the result so formatting questions have an answer.

### After rollout
- Check the Copilot settings page in the Microsoft 365 admin center and Message center for a setting that governs copying from Copilot responses, the row in the controls table that is empty today.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant setting to turn table copying in Copilot Chat on or off</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap describes copying as available to users. No admin centre or Graph policy setting for it is documented at the time of writing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting and no Microsoft Graph policy setting for copying tables from Copilot Chat at the time of writing (December 2026). The Copilot settings article lists settings under User access, Data access, Copilot actions and Other settings, none of them about copying responses, and the Graph copilotPolicySetting reference lists five supported settings, none of them about copying. User guidance is the control available today.

## Open questions

- How is a table copied, and which formats does the clipboard receive: plain text, rich text or something Excel reads as cells? Watch the Microsoft 365 Copilot release notes.
- Does a copied table carry the response's citations, or a sensitivity label from a labelled source file, when it is pasted elsewhere?
- Do Copilot Chat users without a Microsoft Copilot licence and licence holders get the same copy behaviour on every platform the record lists?
- Will Microsoft add an admin or Cloud Policy setting that governs copying from Copilot responses? Watch Message center and the Copilot settings article.

<!-- rationale
risk: Low. Copying a table moves Copilot output the user can already see into other apps; the roadmap describes no new data access or actions for Copilot.
cost: Low. Copilot Chat is available to users with an eligible Microsoft 365 subscription, and no licence or meter specific to copying tables is published. The only known cost is a line of user guidance.
impact: Low. A small addition to Copilot Chat that users notice only when Copilot returns a table; administrators have nothing to change.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; What's changing / default: Table copying is on by default because users can now copy tables and the roadmap names no admin step. | Found: Searched: '"Copilot Chat" "copy" "default" "table"'; read roadmap 553595, Learn Copilot release notes, configure-copilot-admin-center, and manage-copilot-chat. None states automatic enablement or an on-by-default state for table copying. | Fix: Set defaultState to "user-opt-in". Replace the final sentence of the second paragraph of What's changing with: "The roadmap describes a capability users choose to use; no feature-specific admin switch was found in the December 2026 documentation search."
- [unsupported, major] Risk assessment: Data exposure / behaviour: Once pasted, a copied table is ordinary content in the destination app. | Found: Searched: 'Microsoft Copilot Chat table copied pasted response citations sensitivity labels ordinary content'; read Purview and architecture search excerpts and searched Learn release notes. None describes the destination representation of this table-copy feature. | Fix: Remove "Once pasted, the table is ordinary content in the destination app, so" and start the remaining sentence with "Confirm in a pilot whether anything from the response, such as its sources or a sensitivity label, travels with it."
- [unsupported, major] Why it matters; Risk assessment: Change & support / behaviour: Pasted tables are transferred without the surrounding Copilot response. | Found: Searched: 'Microsoft Copilot Chat table copied pasted response citations sensitivity labels ordinary content' and '"Copilot Chat" "copy" "tables"'; searched Learn release notes. No passage specifies which surrounding response content accompanies a copied table. | Fix: In Why it matters, replace "where it no longer sits beside the Copilot response that produced it" with "where readers may lack the context of the original conversation". In Change & support, replace the first sentence with "Check in a pilot what context accompanies a table pasted into a workbook or report."
- [contradicted, blocker] Governance controls; summary; Risk assessment: Change & support; rationale: impact / absence: User guidance is the control available today, so administrators have nothing to configure. | Found: Blocking Copilot through Integrated Apps is a tenant-wide control that you can scope to specific users or groups, including licensed users. This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. | Fix: Narrow the conclusion to the missing separate switch: replace "User guidance is the control available today" with "No separate tenant switch for copying tables was found in the December 2026 documentation search". Replace "so there is nothing to configure" in the summary with "for turning table copying on or off separately". In Change & support, replace the second sentence with "Use user guidance to explain that Copilot output should be checked before reuse." Change the impact rationale's final clause to "no feature-specific configuration is documented". Do not imply that broader Copilot access or clipboard controls are unavailable. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
-->
