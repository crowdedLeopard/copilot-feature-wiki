---
title: "Microsoft Copilot (Microsoft 365): choose whether citations are copied with a Copilot response"
slug: "m365-copilot-customize-copy-behavior-on-copilot"
roadmapId: 581795
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans a Copy with sources option on the web that lets each user choose whether citations come with copied Copilot responses. The roadmap says it is on by default. No admin setting is documented; communication is the main task."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that Microsoft Copilot needs a Microsoft Copilot licence and a qualifying prerequisite licence. No licensing specific to Copy with sources is published."
audiences: ["m365-admin","change-adoption"]
tags: ["m365-copilot","copilot-chat","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 581795"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581795"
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
related: ["m365-copilot-code-blocks-in-m365-copilot"]
controls:
  - governs: "Tenant-wide setting for whether citations are included when users copy Copilot responses"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap describes Copy with sources as a per-user choice, on by default. No admin or policy setting for it is documented at the time of writing."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "First briefing: roadmap-only feature; citations are copied by default per the roadmap, and no admin setting or licence specific to it is documented."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 31 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 35 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 35
  confirmed: 32
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "9ba0a06861df098f2bdf470c9ba87b11"
---

## What's changing

Microsoft plans to let users choose whether citations are included when they copy a Copilot response. The roadmap item names the option **Copy with sources**: kept on, copied content carries its citations; turned off, the user gets clean text to paste and reuse without removing citations by hand. The roadmap states that copy citations is on by default.

Microsoft Learn does not describe this feature yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The record does not say what a copied citation contains (a link, a file name or a web address), whether the choice is remembered between sessions, or which Copilot surfaces beyond the web get it.

The roadmap shows the status In development, the release phase General Availability, a target of December CY2026 and Web as the only platform. Learn now names the product Microsoft Copilot (formerly Microsoft 365 Copilot) and the chat experience Microsoft Copilot Chat (formerly Microsoft 365 Copilot Chat); this briefing keeps the roadmap's wording where it reports the record.

## Why it matters

This arrives as a user choice with citations included by default, according to the roadmap, so if nobody acts users simply gain an option to drop them. The governance question is attribution: once a user turns the option off, Copilot text pasted into documents, email or chats no longer shows where it came from, which matters to teams whose guidance says AI-generated content must keep its sources.

Microsoft Learn documents no tenant setting for this option, so the only lever is guidance. Plan a short note for users and the service desk before the December CY2026 target, and settle whether your AI use guidance asks people to keep sources when they reuse Copilot output.

## Risk assessment

**Data exposure**
- The option changes what is copied, not what Copilot reads. Copied citations may carry the names or links of the sources behind a response; confirm in a pilot what a copied citation contains before advising users who paste into email sent outside the organisation.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- No change: copying is a user action, and the roadmap describes no new action taken by Copilot.

**Change & support**
- Users who turn **Copy with sources** off paste Copilot text with no source references, which makes it harder for reviewers to check where a statement came from. Microsoft Learn documents no admin setting to set or lock this choice, so any rule about keeping sources has to be carried by user guidance.
- Expect service desk questions from users who find citations in pasted text, or missing from it, without knowing about the new option.

## Cost and licensing

The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that for Microsoft Copilot users need a Microsoft Copilot licence and a qualifying prerequisite licence. The roadmap lists the product as Microsoft Copilot (Microsoft 365) and does not say which of these experiences gets the option.

No licence, meter or price specific to Copy with sources is published, and the roadmap item names none. The indirect cost is updating user guidance and briefing the service desk.

## Scope

- **Users:** users of Copilot on the web, per the roadmap; which licence types (Copilot Chat or Microsoft Copilot) get the option is not stated.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only; no US Government cloud is listed on the record.
- **Platforms:** Web, per the record.
- **Status and dates:** In development, release phase General Availability, target December CY2026; no preview date is given.
- **Configuration:** the roadmap describes a choice each user makes; no admin role or admin setting is documented for it.

## Governance guidance

### Before rollout
- Decide whether your AI use guidance requires users to keep sources when they reuse Copilot output, and say so in one sentence users can follow.
- Update Copilot user guidance to name the **Copy with sources** option and state that the roadmap says it is on by default.
- Brief the service desk that citations in pasted Copilot text now depend on each user's choice.

### At rollout
- Copy a response grounded in a work file and one grounded in the web with a pilot account on the web, with **Copy with sources** on and off, paste each into Word and Outlook, and record what the citations contain.
- Check with the pilot account whether the choice is kept after signing out and back in, and add the result to user guidance.

### After rollout
- Check the Copilot settings page in the Microsoft 365 admin center and Message center for a tenant setting for copy citations, the row in the controls table that is empty today.
- Revisit the guidance if Microsoft extends the option beyond the web or publishes a default administrators can set.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide setting for whether citations are included when users copy Copilot responses</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap describes Copy with sources as a per-user choice, on by default. No admin or policy setting for it is documented at the time of writing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting and no Microsoft Graph policy setting for copy citations at the time of writing (December 2026): the Copilot settings article lists none, and the Graph copilotPolicySetting reference lists five supported settings, none of them about citations or copying. The roadmap describes the option as a choice each user makes, so user guidance is the only control available today.

## Open questions

- What exactly does a copied citation contain: a clickable link to the SharePoint or OneDrive file, the file name, or a web address? Watch the roadmap item and the Microsoft Copilot release notes.
- Will Microsoft add an admin or Cloud Policy setting to set or lock the default for the organisation? Watch Message center and the Copilot settings article.
- Is the user's choice remembered across sessions and devices, or does it reset to on?
- Does the option reach Copilot Chat in Teams and Outlook, or the desktop and mobile apps, or only the web as the record lists?
- Do both Copilot Chat users and Microsoft Copilot licence holders get the option?

<!-- rationale
risk: Low. A per-user copy option that, per the roadmap, keeps citations by default; it reads no new data, and the only exposure is users pasting text without its sources.
cost: Low. No licence or meter specific to this option is published; it sits inside Copilot, whose published licence requirements apply. The known cost is updating user guidance.
impact: Low. Users who copy Copilot responses on the web see a new option; the roadmap says citations are included unless a user turns it off.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing / licensing: Users also need a qualifying prerequisite licence for Microsoft Copilot. | Found: You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: In licensing.notes and Cost and licensing, replace the mandatory qualifying-prerequisite claim with: 'Users need a Microsoft Copilot licence. Microsoft says it can be purchased without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use Copilot.' Cite https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements. A search excerpt retains the older prerequisite wording, but the fetched requirements page and https://learn.microsoft.com/copilot/plan/copilot-license-options both explicitly permit purchase without that subscription. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The option does not change what Copilot reads and reads no new data. | Found: Searched: 'Copilot "copy citations" "reads" data'; 'Microsoft Copilot "Copy with sources" citations copy admin policy licensing data'. Read privacy and enterprise-data-protection excerpts and the roadmap. None states what data this option reads. | Fix: Replace 'The option changes what is copied, not what Copilot reads.' with 'The roadmap describes a choice about whether copied content includes citations.' Remove 'it reads no new data, and' from the risk rationale.
- [contradicted, blocker] Why it matters; Risk assessment: Change & support; Governance controls / applicability: User guidance is the only lever or control available for this feature today. | Found: Blocking Copilot through Integrated Apps is a tenant-wide control that you can scope to specific users or groups, including licensed users. This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. | Fix: Replace 'so the only lever is guidance' with 'so use guidance to communicate whether users should keep sources'. Replace 'so any rule about keeping sources has to be carried by user guidance' with 'so communicate your rule about keeping sources in user guidance'. Replace 'so user guidance is the only control available today' with 'so use user guidance for source attribution'. These changes preserve the confirmed absence of a setting for the citation-copy choice without claiming that no broader access controls exist. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
-->
