---
title: "Outlook: Copilot marks high-priority mail in the inbox and explains why"
slug: "outlook-prioritize-my-inbox-by-copilot"
roadmapId: 411302
topic: "m365-copilot"
products: ["Outlook","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in Outlook marks high-priority mail, summarises why it matters and lets users sort and filter by priority. Microsoft has not stated the default; the documented admin control removes all Copilot features in Outlook."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "April CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "The Microsoft Copilot requirements page says users need a Microsoft Copilot licence for Microsoft Copilot, but not for Copilot Chat. Microsoft has not published which tier, Microsoft 365 Copilot (Basic) or the add-on, includes Prioritize my inbox."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","m365-copilot","new-outlook","group-policy","privacy"]
sources:
  - title: "Outlook: Prioritize my inbox by Copilot"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=411302"
    kind: "roadmap"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft Copilot and on-premises mailboxes"
    url: "https://learn.microsoft.com/exchange/hybrid-deployment/exchange-hybrid-and-copilot-behaviour"
    kind: "learn"
videos: []
related: ["outlook-triage-your-inbox-on-the-go-with-copilot-voice-for-outlook-mobile","outlook-copilot-now-provides-concise-summaries-with-outlook-search-results","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","group-policy","licensing"]
controls:
  - governs: "Whether Microsoft Copilot features, priority marking included, are available in Outlook on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value usercontentdisabled under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy set to 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Removes all Copilot features in Outlook, not priority marking alone. Mac, iOS, Android and web use separate privacy settings pages."
  - governs: "Switch for Copilot priority marking alone, separate from other Copilot features in Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-04-21T23:00:33"
changes:
  - date: "2026-12-06"
    note: "New briefing: Copilot priority marking in Outlook, its licence tier not yet published, and the connected-experiences policy as the documented control."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "4ad80ad014f478ca340168b3bc99f895"
---

## What's changing

Copilot in Outlook marks the messages in a user's inbox that it judges to be high priority, and shows a short summary of why each one matters in the message list and the reading pane. Users can sort and filter their mail by Copilot's priority. In Outlook on the web and new Outlook for Windows, users can also choose to have Copilot mark low-priority mail.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap item does not say whether priority marking is switched on when it reaches a user or whether each user turns it on, and it does not say how Copilot decides what is high priority.

The roadmap item's status is Rolling out, with a target of April CY2025, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud, on Android, Desktop, iOS, Mac and Web.

## Why it matters

This puts Copilot's judgement into the order in which people read their mail. A user who sorts or filters by Copilot's priority reads what Copilot marked first, and may reach mail it did not mark later. The summaries are new text in the message list that users will take as an explanation, so expect questions about why a message was or was not marked.

Microsoft has not stated what happens on arrival: whether marking starts by itself for users who have the feature, or waits for them to turn it on. The control Microsoft documents that reaches this feature is the privacy policy for connected experiences that analyse content, and it removes Copilot features from Outlook as a whole. For most tenants the decision is therefore about communication rather than configuration.

## Risk assessment

**Data exposure**
- Copilot reads inbox mail to decide its priority and writes a summary of each high-priority message's importance into the user's own message list and reading pane, as the roadmap item describes. The roadmap describes nothing shown to other people.
- Microsoft Copilot supports primary mailboxes hosted in Exchange Online and is not available in group mailboxes, according to the Microsoft Copilot requirements page.

**Security & identity**
- No change described: the roadmap item names no new permission, sign-in or account.

**Autonomy & actions**
- The roadmap item describes Copilot marking and summarising mail; sorting and filtering by priority are actions the user takes. It does not describe Copilot moving, deleting or answering mail.
- A wrong mark is the realistic failure: a time-critical message left unmarked, or marked low priority in Outlook on the web or new Outlook for Windows, can be read late by a user who relies on the filter.

**Change & support**
- Users get new marks, summaries and sort and filter options. Microsoft Learn does not describe how priority is judged, so the help desk cannot explain an individual mark.
- Disabling *Allow the use of connected experiences in Office that analyze content* removes Copilot features in Outlook on Windows, Mac, iOS and Android, so using it to remove priority marking also removes drafting and summarising.

## Cost and licensing

**Licence.** The Microsoft Copilot requirements page says users need a Microsoft Copilot licence for Microsoft Copilot, and that a Microsoft Copilot licence is not required for Copilot Chat. The Microsoft Copilot service description says Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. The Microsoft Copilot overview lists the Outlook features available to users without the add-on (Microsoft 365 Copilot (Basic)) as drafting emails, summarising threads and coaching tips; neither that list nor the add-on description names priority marking. Which tier includes Prioritize my inbox is Not yet published.

**Meter.** The overview names Copilot Cowork, Copilot Code and Autopilot as the capabilities that need usage-based billing. No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Help desk time for questions about marks, and time to brief users on what the priority marks mean.

## Scope

- **Users:** people with Copilot in Outlook; the licence tier that includes this feature is not yet published. An Exchange Online mailbox is required for Copilot experiences that use mailbox data. For a user of Outlook (Microsoft 365 Apps) whose mailbox is on-premises, the Copilot icon is greyed out and no Copilot experience can be called, according to Microsoft's page on Copilot and on-premises mailboxes.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap item. GCC, GCC High and DoD are not listed on the item.
- **Platforms:** Android, Desktop, iOS, Mac and Web. Low-priority marking is described for Outlook on the web and new Outlook for Windows only.
- **Release phase:** General Availability and Targeted Release.

## Governance guidance

### Before rollout
- Check whether *Allow the use of connected experiences in Office that analyze content* is set to Disabled for any users in Group Policy, or through Cloud Policy for new Outlook for Windows; where it is, Copilot features in Outlook, this one included, are not available.
- Identify teams whose inbox triage is time-critical (incident response, legal intake, customer escalations) and decide what they should be told about relying on Copilot's priority filter.
- Prepare a short user note: the marks and summaries are Copilot's judgement, mail it does not mark still needs reading, and low-priority marking is a choice in Outlook on the web and new Outlook for Windows.

### At rollout
- Publish the user note through your usual adoption channel when the feature appears in your tenant.
- Brief the help desk that Microsoft documents no admin setting that turns off priority marking alone, and that the connected-experiences policy removes all Copilot features in Outlook.

### After rollout
- Collect examples of mis-marked mail from the teams identified before rollout, and decide whether any of them need Copilot features in Outlook removed with the connected-experiences policy.
- Watch Message center and the Microsoft 365 Copilot release notes for a setting specific to this feature or a statement of its licence tier.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft Copilot features, priority marking included, are available in Outlook on Windows</strong><br><small>User</small><br><small class="controls__note">Removes all Copilot features in Outlook, not priority marking alone. Mac, iOS, Android and web use separate privacy settings pages.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value usercontentdisabled under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy set to 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for Copilot priority marking alone, separate from other Copilot features in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Group Policy setting applies to Microsoft 365 Apps for enterprise on Windows. The privacy controls page points to separate pages for Office for Mac, Office on iOS, Office on Android and Office for the web. Microsoft's Copilot privacy page describes the effect on Copilot in Outlook for Windows, Mac, iOS and Android devices; it does not list Outlook on the web.

For new Outlook for Windows, Microsoft's policy management page says connected experiences are managed with Cloud Policy and follow the primary account added in the app.

If the policy is not configured, these connected experiences are available, and users signed in with a work or school account cannot turn them on or off themselves. Disabling *Allow the use of connected experiences in Office* also makes connected experiences that analyse content unavailable.

## Open questions

- Which licence includes Prioritize my inbox: Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on? Watch the Microsoft Copilot overview and service description.
- Is priority marking on for users when the feature reaches them, or does each user turn it on? Watch Message center.
- Will Microsoft add a setting for this feature alone, in Exchange Online PowerShell or Cloud Policy, separate from the connected-experiences policy?
- Does priority marking work in shared and delegate mailboxes, and does a mark made in one Outlook client appear in the others?
- Is priority marking counted in the Microsoft Copilot usage report or recorded in the audit log?

<!-- rationale
risk: Medium. Copilot's judgement now ranks users' inbox mail, and Microsoft documents no setting for this feature alone: the connected-experiences policy that reaches it removes every Copilot feature in Outlook.
cost: Low. The known cost is communication and support time. Which Copilot licence tier includes priority marking is not yet published.
impact: Medium. Users who have Copilot in Outlook see new priority marks, summaries and sort and filter options in the message list; how many users that is depends on a licence rule Microsoft has not published.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; summary; What's changing; Why it matters; Open questions / default: Microsoft has not stated whether priority marking starts automatically or requires the user to turn it on. | Found: From there Copilot walks you through turning on Prioritize. You'll need to give it at least one high priority instruction to get it started. | Fix: Set defaultState to user-opt-in. Replace the default-state uncertainty in the summary and body with 'Users turn on Prioritize and provide at least one high-priority instruction during setup.' Remove the default-state open question and cite https://support.microsoft.com/Outlook/copilot-outlook/prioritize-my-inbox. | Source: https://support.microsoft.com/Outlook/copilot-outlook/prioritize-my-inbox
- [unsupported, major] Risk assessment: Change & support / behaviour: Because Microsoft Learn does not describe how priority is judged, the help desk cannot explain an individual mark. | Found: Searched: 'Outlook Copilot prioritize my inbox enable turn on importance judged default settings'. Opened Prioritize support and Outlook FAQ. Support describes factors and per-message reasoning; no source establishes that the help desk cannot explain a mark. | Fix: Remove 'Microsoft Learn does not describe how priority is judged, so the help desk cannot explain an individual mark.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: second paragraph; Risk assessment: Change & support / absence: Microsoft Learn does not describe this feature or its prioritisation criteria yet. | Found: Searched: '"Prioritize my inbox"'; 'Outlook Copilot prioritize my inbox enable turn on importance judged default settings'. Opened Learn release notes and searched 411302 and inbox-priority terms; no feature entry. Microsoft Support does document the feature. | Fix: Replace the roadmap-only framing with 'Microsoft Support documents Prioritize my inbox, including user setup and prioritisation criteria.' Cite https://support.microsoft.com/Outlook/copilot-outlook/prioritize-my-inbox; do not imply that the roadmap is the only published explanation.
- [supported, minor] Risk assessment: Data exposure / behaviour: Copilot reads inbox emails to determine their priority. | Found: Copilot reviews your emails as they arrive in your inbox and assigns a priority (high, low, normal) to them based on a list of factors | Fix: Cite https://support.microsoft.com/Outlook/copilot-outlook/prioritize-my-inbox for the statement that Copilot reads inbox mail to determine priority. | Source: https://support.microsoft.com/Outlook/copilot-outlook/prioritize-my-inbox
- [supported, minor] front matter: licensing.model; notes; Cost and licensing; Scope; Open questions; rationales / licensing: The licensing model is unknown because Microsoft has not published which Copilot tier specifically includes Prioritize my inbox. | Found: Searched: '"Prioritize my inbox" Copilot license default priority criteria'; 'Outlook Copilot prioritize inbox metered Copilot credits licensing'. Opened requirements, overview, service description, license options and Prioritize support; found general licensing, not a feature-tier statement. | Fix: Set licensing.model to included under the standard's rule for an option inside a licensed product. Retain the narrower gap and use notes: 'Microsoft Copilot requires a Microsoft Copilot licence. Which tier specifically includes Prioritize my inbox is not yet published.' The general requirement is at https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements.
-->
