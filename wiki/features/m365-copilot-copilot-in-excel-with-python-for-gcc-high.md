---
title: "Copilot in Excel: Python-based advanced analysis for GCC High on Mac"
slug: "m365-copilot-copilot-in-excel-with-python-for-gcc-high"
roadmapId: 489217
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans Copilot in Excel with Python (Advanced Analysis) for GCC High on Mac. It is still in development; its default and licensing details specific to it are not yet published. Admins should check how Copilot in Excel is governed on Macs now."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Mac"]
targetDate: "June CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft 365 Copilot is available as an add-on in GCC High, and the service description says Edit with Copilot in Excel needs a Microsoft 365 Copilot licence. Licensing details specific to Copilot in Excel with Python in GCC High are not yet published."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["excel","m365-copilot","macos","cloud-policy","microsoft-365-apps","privacy","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 489217"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489217"
    kind: "roadmap"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["m365-copilot-edit-with-copilot-in-excel-web-win32-mac-gcc","m365-copilot-agent-mode-in-excel-for-desktop-apps","cloud-policy"]
controls:
  - governs: "Whether Copilot features and Python in Excel are available to users, by group, via Cloud Policy"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api: null
    note: "Broad: turning it off makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word. GCC High uses https://config.office365.us."
  - governs: "Whether connected experiences that analyse content, Copilot in Excel included, are available on a managed Mac"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Set with the defaults command or enforced by configuration profile or MDM; when enforced, users cannot change it."
  - governs: "A setting that turns off Copilot in Excel with Python on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Python-specific Copilot setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-02"
roadmapModified: "2025-11-06T00:00:20"
changes:
  - date: "2026-12-01"
    note: "New briefing: Copilot in Excel with Python for GCC High on Mac, still in development past its June CY2025 target; licence and default not yet published."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the Cloud Policy rows: both now cite the Office for Mac privacy page that names the connected-experiences setting, and the Mac row gains its Cloud Policy path; licensing narrowed to the Python-specific gap."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 46
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "2e1a4c4ea859969ed69dbaed5a89e128"
---

## What's changing

Microsoft plans to bring Copilot in Excel with Python to GCC High tenants. The roadmap item describes it as Advanced Analysis: users explore their data conversationally while Copilot uses Python to produce insights and visualisations in the spreadsheet. The record lists Mac as the platform.

Microsoft Learn has no page for this GCC High release, so what follows about its behaviour is the roadmap's description. In commercial tenants, the Microsoft 365 Copilot release notes for August 25, 2026 describe Python arriving through Edit with Copilot, which "helps you work with Python in Excel by executing Python code for advanced analysis, automation, and data transformation with results outputted directly in your workbook", and add that existing security and execution controls continue to help manage how code runs. The Microsoft 365 Copilot service description lists Edit with Copilot in Excel as "Not currently available" in GCC High, and notes that Copilot's ability to analyse structured Excel data is affected until Edit with Copilot in Excel is released in GCC, GCC High and DoD. Microsoft has not stated whether this item arrives as part of Edit with Copilot.

The roadmap record gives the status as In development, with a target of June CY2025 for General Availability. That target has passed and the item has not moved to Rolling out. Microsoft has not stated whether the feature is on by default when it arrives.

## Why it matters

This puts code execution inside a Copilot conversation: a user asks a question and Copilot writes and runs Python over the workbook's data. In GCC High tenants, service owners will want to know which policy governs that before it lands, not after. Microsoft lists Python in Excel among the connected experiences that analyse content, and turning off that class of connected experience also removes Copilot features in Excel, so the documented lever is broad.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes, so this is a capability to evaluate when Microsoft publishes the GCC High documentation and licensing.

## Risk assessment

**Data exposure**
- Copilot would run Python over whatever workbook data the user asks about. Python in Excel is a connected experience that analyses content; the privacy control for that class covers it, but switches off Copilot in Excel along with it.

**Security & identity**
- No change documented: Microsoft has not described a new identity, permission or sign-in for this feature in GCC High.

**Autonomy & actions**
- Copilot generates and runs code and writes results into the workbook. In commercial tenants Microsoft says existing security and execution controls continue to help manage how code runs; it has not described those controls for GCC High. Users should check generated analysis before relying on it.

**Change & support**
- Expect questions from Mac users about why Python output appears, or does not, when Edit with Copilot in Excel is still listed as not currently available in GCC High.

## Cost and licensing

Licensing details specific to Copilot in Excel with Python in GCC High are not yet published. What is published: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites (Microsoft 365 Copilot service description), and the [license options page](https://learn.microsoft.com/copilot/plan/copilot-license-options) says Microsoft Copilot is available as an add-on in GCC, GCC High and DoD for the eligible plans it lists. The service description also says a Microsoft 365 Copilot licence is required for Edit with Copilot in Word, Excel, PowerPoint and OneNote.

No meter or usage-based charge is documented for this feature at the time of writing (December 2026). The known cost is admin time to review the Mac policy settings below.

## Scope

- **Cloud:** GCC High, as the roadmap record lists it.
- **Platform:** Mac, per the record.
- **Release phase:** General Availability, target June CY2025, status In development.
- **Users and licences:** licensing details specific to Copilot in Excel with Python in GCC High are not yet published (see Cost and licensing).
- **Policy portal:** GCC High customers reach the Microsoft 365 Apps admin center for Cloud Policy at https://config.office365.us.
- **Prerequisites:** none published for the GCC High release.

## Governance guidance

### Before rollout
- Check whether your Mac configuration profiles or MDM set OfficeExperiencesAnalyzingContentPreference in the com.microsoft.office domain, because FALSE removes Copilot features and Python in Excel from Excel.
- Check whether a Cloud Policy configuration sets Allow the use of connected experiences in Office that analyze content for your Excel users, and for which groups.
- Decide whether the users who would get this feature handle data that should not be analysed by a Copilot-run Python session, and record the decision.

### At rollout
- Watch Message center and the Microsoft 365 Copilot service description for the GCC High entry and its licence footnote.
- Scope any Cloud Policy configuration to the groups that should keep Copilot in Excel, since the documented setting is not specific to Python.

### After rollout
- Confirm with a pilot user on Mac that the policy you set produces the expected result in Excel.
- Revisit the decision when Microsoft documents a Python-specific setting, if it does.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features and Python in Excel are available to users, by group, via Cloud Policy</strong><br><small>Group</small><br><small class="controls__note">Broad: turning it off makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word. GCC High uses https://config.office365.us.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, Copilot in Excel included, are available on a managed Mac</strong><br><small>User</small><br><small class="controls__note">Set with the defaults command or enforced by configuration profile or MDM; when enforced, users cannot change it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting that turns off Copilot in Excel with Python on its own</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Python-specific Copilot setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The connected-experiences setting is broad. On Mac, setting OfficeExperiencesAnalyzingContentPreference to FALSE makes Microsoft Copilot features unavailable in certain apps, and Microsoft's Copilot privacy page names Excel among them; Python in Excel is also in that class. If the preference is not set, those experiences are available. Users signed in with a work or school account on a Microsoft 365 subscription cannot turn them off themselves. The preference can be set with the defaults command, or enforced through a configuration profile or MDM, in which case users cannot change it. Microsoft Learn documents no setting that governs Copilot in Excel with Python on its own at the time of writing (December 2026).

## Open questions

- Will Copilot in Excel with Python reach GCC High as part of Edit with Copilot in Excel, or as a separate capability? Watch the Microsoft 365 Copilot service description.
- Which licence will a GCC High user need: Microsoft 365 Copilot, or will the Basic tier get it? Watch the service description's footnotes.
- Will it be on by default for licensed Mac users when it reaches GCC High? Watch Message center.
- Will Microsoft document an admin setting for Python execution by Copilot separately from the connected-experiences control?
- With the June CY2025 target passed, what is the new date for GCC High? Watch the roadmap item.

<!-- rationale
risk: Medium. Copilot would write and run Python against workbook data. The documented admin lever, the connected-experiences privacy control, switches off Copilot features in Excel as a whole, not Python on its own.
cost: Low. The only cost the sources show is admin time; licensing details specific to Copilot in Excel with Python in GCC High are not yet published, although Microsoft 365 Copilot itself is sold there as an add-on.
impact: Medium. Analysts and other Excel users on Mac in a GCC High tenant would notice; administrators of Mac fleets need to know which policy governs it.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Autonomy & actions; rationale: risk / behaviour: Copilot writes and runs Python code for spreadsheet analysis. | Found: Speak plain English and let Copilot write and run Python for forecasting, machine learning, and rich visuals-results land right on the grid in Excel for Mac. | Fix: Add https://learn.microsoft.com/copilot/improve/previous-year-release-notes#may-13,-2025 to sources with the title '2025 Microsoft 365 Copilot release notes' to support the statement that Copilot writes and runs Python. | Source: https://learn.microsoft.com/copilot/improve/previous-year-release-notes#may-13,-2025
- [supported, minor] Cost and licensing, first paragraph / licensing: The service description calls Microsoft 365 Copilot an add-on plan with specific licensing prerequisites. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: After this sentence add: 'The license options page also says Microsoft 365 Copilot can be purchased without a qualifying Microsoft 365 subscription, while users need licences for the Microsoft 365 apps and services they use; the pages differ on prerequisite subscriptions.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
-->
