---
title: "Excel: Analyze Data and other Insights Services features for GCC High and DoD"
slug: "microsoft-excel-extending-support-for-insights-services-to-gcc-h-and-dod-sovereign-clouds"
roadmapId: 488142
topic: "modern-work"
products: ["Microsoft 365 app","Excel"]
summary: "Excel features run by Insights Services, including Analyze Data, are rolling out to GCC High and DoD. Workbook content goes to a Microsoft service for analysis unless admins restrict connected experiences that analyse content."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Analyze Data is part of Excel. Microsoft's Office for the web service description says editing in the desktop app needs an Office desktop suite licence such as Microsoft 365 Apps for enterprise; no separate licence or meter for Analyze Data is published."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["excel","connected-experiences","microsoft-365-apps","cloud-policy","group-policy","sensitivity-labels","privacy","gcc-high","dod"]
sources:
  - title: "Connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Office application and feature availability in Government plans"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-applications-service-description/office-application-and-feature-availability-in-government-plans"
    kind: "learn"
  - title: "Office for the web service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/office-online-service-description"
    kind: "learn"
  - title: "Excel for the web"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-online-service-description/excel-online"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 488142"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=488142"
    kind: "roadmap"
videos: []
related: ["excel-python-in-excel","cloud-policy","sensitivity-labels","group-policy","m365-copilot-edit-with-copilot-in-excel-web-win32-mac-gcc"]
controls:
  - governs: "Whether connected experiences that analyse content, Analyze Data included, are available in Office on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Also removes other analyse-content experiences such as PowerPoint Designer and Translator. If not configured, these experiences are available."
  - governs: "Whether analyse-content connected experiences, Analyze Data included, are available by group, Office for Mac included"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "Preference key OfficeExperiencesAnalyzingContentPreference set to FALSE in preference domain com.microsoft.office"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Cloud Policy: Office Apps Administrator recommended. GCC High uses config.office365.us, DoD config.apps.mil. On Mac, FALSE also makes Copilot features unavailable in certain apps."
  - governs: "Whether workbooks with a given sensitivity label are sent to connected experiences that analyse content"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Not available in the Microsoft Purview portal. Covers all analyse-content experiences on newer Windows clients and supported Mac and mobile versions; run in Security & Compliance PowerShell."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-10T23:01:27"
changes:
  - date: "2026-12-08"
    note: "New briefing: Analyze Data and Insights Services rolling out to GCC High and DoD, with the privacy policy, Mac preference and label controls that govern it."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "8d28bbc2f984297dc61b30c7b0a4b32e"
---

## What's changing

Microsoft plans to let GCC High and DoD customers use the Excel features that run on Insights Services, including **Analyze Data** on the Data tab. Microsoft Learn has no page for this rollout, so what follows about its scope is the roadmap's description; the behaviour and controls come from Microsoft's documentation of Analyze Data as a connected experience.

Microsoft lists Analyze Data among the *connected experiences that analyze your content*: experiences that use Office content to provide data insights and similar features. Workbook content is therefore sent to a Microsoft service when a user runs it. If an administrator has not configured the **Allow the use of connected experiences in Office that analyze content** policy setting, these experiences are available to users, and users signed in with a work or school account cannot turn them on or off themselves.

The roadmap item is **Rolling out**, released as General Availability, with a target of September CY2026, for Desktop, Mac and Web. The sources disagree at the time of writing (December 2026): Microsoft's *Office application and feature availability in Government plans* service description still lists Analyze Data (Ideas) as not available in GCC High and DoD.

## Why it matters

GCC High and DoD tenants often hold controlled unclassified information in workbooks. Once this lands, any user who selects Analyze Data sends that workbook's content to a Microsoft service for analysis unless the analyse-content privacy policy, the Mac preference or a sensitivity label setting already restricts it. Tenants that have relied on Microsoft listing the feature as unavailable in their cloud now need an explicit decision.

The same policy setting governs every connected experience that analyses content, with PowerPoint Designer and Translator given as examples, so turning it off to keep Analyze Data away also removes those. Expect the decision to be about which users or which labelled workbooks, not a single switch for Analyze Data.

## Risk assessment

**Data exposure**
- Running Analyze Data sends the selected workbook content to Microsoft for analysis. Microsoft has not published where Insights Services processes GCC High and DoD content; see Open questions. The analyse-content policy setting (rows 1 and 2) or a label with BlockContentAnalysisServices (row 3) keeps content from being sent.

**Security & identity**
- No change to sign-in or permissions is described. Users signed in with work or school accounts cannot opt out themselves, so the decision rests with the administrator's policy settings and labels.

**Autonomy & actions**
- No change: Analyze Data runs when a user selects it and returns suggestions in Excel; no unattended action is described.

**Change & support**
- Where policy disables the experience, the ribbon or menu command is greyed out or users get an error message, which will generate helpdesk calls if not communicated.
- Disabling the analyse-content setting also removes other experiences in the same class, and on Mac setting the preference to FALSE makes Microsoft Copilot features unavailable in certain apps.

## Cost and licensing

**Licence.** Analyze Data is an Excel feature. The Office for the web service description says that editing in the desktop app needs an Office desktop suite licence, such as a Microsoft 365 Apps for enterprise subscription, and editing in Office for the web needs a suite licence such as Office 365 Enterprise E1.

**Meter.** Microsoft publishes no separate licence, meter or charge for Analyze Data in the service descriptions at the time of writing (December 2026).

**Indirect costs.** Admin time to decide policy per group, configure Cloud Policy or Group Policy and Mac preferences, and communicate the change.

## Scope

- **Clouds:** GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop, Mac and Web, per the record.
- **Who:** Excel users in those tenants; signed-in work or school users cannot change the connected-experience choice themselves.
- **Admin roles:** Cloud Policy can be managed by Office Apps Administrator (recommended), Security Administrator or Global Administrator.
- **Prerequisites for Cloud Policy:** for government customers, Microsoft 365 Apps on Windows must be Version 2402 or later for policies to be delivered. GCC High uses the Microsoft 365 Apps admin center at https://config.office365.us and DoD at https://config.apps.mil.
- **Status:** Rolling out, target September CY2026.

## Governance guidance

### Before rollout
- Decide, with the compliance owner, which users may send workbook content to Insights Services through Analyze Data.
- Check whether **Allow the use of connected experiences in Office that analyze content** is already set in Group Policy or Cloud Policy (rows 1 and 2), and which other experiences a change would remove.
- Set the Mac preference OfficeExperiencesAnalyzingContentPreference for groups that must not use it (row 2).
- Consider adding BlockContentAnalysisServices to the sensitivity labels used for controlled information (row 3), noting Microsoft documents that Microsoft 365 Copilot then won't work as designed for that content.

### At rollout
- Confirm on a pilot device in each platform that Analyze Data appears or is greyed out as the policy intends.
- Confirm Windows clients are on Version 2402 or later so Cloud Policy settings are delivered.
- Tell users where Analyze Data is and why it may be unavailable to them.

### After rollout
- Recheck the Government plans availability service description and Message center for Microsoft's updated status.
- Review Cloud Policy priority order where users sit in several groups with conflicting settings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, Analyze Data included, are available in Office on Windows</strong><br><small>User</small><br><small class="controls__note">Also removes other analyse-content experiences such as PowerPoint Designer and Translator. If not configured, these experiences are available.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether analyse-content connected experiences, Analyze Data included, are available by group, Office for Mac included</strong><br><small>Group</small><br><small class="controls__note">Cloud Policy: Office Apps Administrator recommended. GCC High uses config.office365.us, DoD config.apps.mil. On Mac, FALSE also makes Copilot features unavailable in certain apps.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference key OfficeExperiencesAnalyzingContentPreference set to FALSE in preference domain com.microsoft.office</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether workbooks with a given sensitivity label are sent to connected experiences that analyse content</strong><br><small class="controls__note">Not available in the Microsoft Purview portal. Covers all analyse-content experiences on newer Windows clients and supported Mac and mobile versions; run in Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No setting specific to Analyze Data or Insights Services is documented; the controls act on the whole class of connected experiences that analyse content. Where one policy turns a connected experience on and another turns that type off, the experience is off. Cloud Policy settings take precedence over Group Policy. Microsoft Learn's Office for the web privacy page documents only the optional connected experiences setting, so whether the analyse-content setting reaches Excel for the web is not yet documented (December 2026). The sensitivity label setting covers all analyse-content experiences only on newer Windows clients and supported Mac and mobile versions.

## Open questions

- Where does Insights Services process GCC High and DoD workbook content, and does it stay inside those cloud boundaries? Watch the Government plans service description.
- Does the analyse-content policy setting govern Analyze Data in Excel for the web, and if not, what does?
- When will Microsoft update the Government plans availability table, which still lists Analyze Data (Ideas) as not available?
- Which other Excel features does "Insights Services" cover beyond Analyze Data?

<!-- rationale
risk: Medium. Analyze Data sends workbook content to Microsoft for analysis and is available unless the analyse-content privacy setting is configured, but existing Office privacy policies and sensitivity labels cover it.
cost: Low. Microsoft's service descriptions treat Analyze Data as an Excel feature and publish no separate licence or meter for it; the cost is admin time to decide and set the privacy policy.
impact: Medium. Excel users in GCC High and DoD tenants who analyse tables gain a new option; helpdesks may field questions where policy greys it out.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: opening sentence / behaviour: GCC High and DoD tenants often hold controlled unclassified information in workbooks. | Found: Searched: 'GCC High DoD controlled unclassified information Microsoft 365'; read Office 365 GCC High and DoD and GCC High/DoD deployment guidance. Microsoft describes CUI customers, not the claimed frequency of CUI in workbooks. | Fix: Remove the sentence 'GCC High and DoD tenants often hold controlled unclassified information in workbooks.'
- [contradicted, blocker] Why it matters: second paragraph; Governance controls: whole-class assertion / applicability: The same privacy policy governs every connected experience that analyzes content. | Found: Starting with Version 2406 of Microsoft 365 Apps, these connected experiences are no longer managed by privacy controls for connected experiences. Instead, these connected experiences can be managed by using existing security controls available in Microsoft Purview portals. | Fix: Replace the sentence beginning 'The same policy setting governs every connected experience' with 'The analyse-content policy setting governs Analyze Data, PowerPoint Designer and Translator, so disabling it removes those experiences.' In Governance controls, replace 'the controls act on the whole class of connected experiences that analyse content' with 'the controls shown govern Analyze Data on supported desktop clients'. The exceptions in footnote 3 include automatic labeling and Microsoft Purview DLP policy tips. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Risk assessment; rationale: risk / behaviour: Using Analyze Data sends workbook content to Microsoft for processing. | Found: As you use a connected experience, data is sent to and processed by Microsoft to provide you that connected experience. | Fix: Add https://learn.microsoft.com/microsoft-365-apps/privacy/overview-privacy-controls to sources for the explanation of content processing. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/overview-privacy-controls
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Analyze Data is invoked by a user and returns suggestions or visuals in Excel. | Found: Simply select a cell in a data range, then on the Home tab, select the Analyze Data button. Analyze Data in Excel will analyze your data, and return interesting visuals about it in a task pane. | Fix: Add https://support.microsoft.com/office/3223aab8-f543-4fda-85ed-76bb0295ffc4 to sources for the description of user invocation and results. Keep the Data-tab statement attributed to the roadmap. | Source: https://support.microsoft.com/office/3223aab8-f543-4fda-85ed-76bb0295ffc4
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing / licensing: Analyze Data is included as an Excel feature rather than a separately licensed add-on. | Found: Analyze Data is available to Microsoft 365 subscribers in English, French, Spanish, German, Simplified Chinese, and Japanese. | Fix: In licensing.notes and the Licence paragraph, replace the general desktop/web editing-license explanation with 'Microsoft documents Analyze Data as available to Microsoft 365 subscribers.' Cite https://support.microsoft.com/office/3223aab8-f543-4fda-85ed-76bb0295ffc4; retain licensing.model as included. | Source: https://support.microsoft.com/office/3223aab8-f543-4fda-85ed-76bb0295ffc4
-->
