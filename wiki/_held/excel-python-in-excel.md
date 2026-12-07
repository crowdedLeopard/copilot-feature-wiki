---
title: "Excel: Python in Excel for GCC High runs Python formulas in the Microsoft Cloud"
slug: "excel-python-in-excel"
roadmapId: 526786
topic: "modern-work"
products: ["Excel"]
summary: "GCC High users of Excel on Windows, Mac and the web can write Python formulas that Microsoft runs in a cloud container. It is a connected experience that analyses content, so admins decide through the privacy policy settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Desktop","Mac","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "unknown"
  notes: "Not yet published. Microsoft Learn names no licence for Python in Excel, and the Government plans availability page for Excel does not mention it."
audiences: ["m365-admin","security","compliance"]
tags: ["excel","microsoft-365-apps","connected-experiences","cloud-policy","group-policy","sensitivity-labels","privacy","macos","gcc-high"]
sources:
  - title: "Connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "Office application and feature availability in Government plans"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-applications-service-description/office-application-and-feature-availability-in-government-plans"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Excel: Python in Excel"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526786"
    kind: "roadmap"
videos: []
related: ["m365-copilot-copilot-in-excel-with-python-for-gcc-high","microsoft-purview-use-sensitivity-labels-to-block-all-connected-experiences-that-analyze-c","cloud-policy","sensitivity-labels","group-policy"]
controls:
  - governs: "Whether connected experiences that analyse content, Python in Excel among them, are available to a group of users"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api: null
    note: "Cloud Policy; applies to Windows and Mac. GCC High uses https://config.office365.us. Turning it off also removes other content-analysis features."
  - governs: "Whether connected experiences that analyse content, Python in Excel among them, are available on Windows devices"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Not configured means the experiences are available."
  - governs: "Whether connected experiences that analyse content, Python in Excel among them, are available in Office for Mac"
    scope: "user"
    ui: null
    api:
      kind: "other"
      call: "Preference OfficeExperiencesAnalyzingContentPreference set to FALSE in domain com.microsoft.office"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Set with the defaults command or enforced by configuration profile or MDM. FALSE also makes Copilot features unavailable in certain apps. Cloud Policy (first row) also covers Mac."
  - governs: "Whether files with a given sensitivity label are sent to connected experiences that analyse content"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Affects all such experiences in Word, Excel and PowerPoint on newer Windows clients and supported macOS and mobile clients."
  - governs: "A setting that turns off Python in Excel alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents only class-wide connected-experience controls at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-18T00:00:38"
changes:
  - date: "2026-12-07"
    note: "New briefing: Python in Excel launched for GCC High; covers the connected-experience privacy controls that govern it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 10 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 53
  unconfirmed: 0
  contradicted: 10
  attempts: 1
  hash: "a840e88f171d16316e7d3c13fb70cbec"
---

## What's changing

Python in Excel lets users write Python formulas directly in the Excel grid. The roadmap item states that no installation is needed and that Excel runs the formulas "in a secure container on the Microsoft Cloud with enterprise-level security as a compliant Microsoft 365 connected experience". This item brings it to GCC High tenants, in Excel on Windows (desktop), Mac and the web.

Microsoft Learn has no page describing Python in Excel for administrators. It does list Python in Excel among the **connected experiences that analyze your content**: Office features that use a user's content to provide insights. For that class, Microsoft's privacy documentation states that if the policy setting is not configured, the experiences are available to users. Users signed in with a work or school account cannot turn them off themselves.

The roadmap record shows the item as **Launched** (General Availability), with a target of January CY2026.

## Why it matters

Python formulas take workbook data out of the user's device to a Microsoft cloud container to run. In a GCC High tenant, where workbooks may hold controlled unclassified or export-controlled data, that is a data-handling decision the service owner should take on purpose rather than discover. Because the item has launched and the connected-experience class it belongs to is available unless a policy says otherwise, users in tenants that have not set the policy can use it now.

The controls Microsoft documents are blunt. Turning off connected experiences that analyse content removes Python in Excel together with features such as Analyze Data, PowerPoint Designer and Translator, and on Mac also Microsoft Copilot features in certain apps. Expect to weigh Python in Excel against those features rather than switch it off on its own.

## Risk assessment

**Data exposure**
- Python formulas run on workbook content in the Microsoft Cloud, according to the roadmap item. Microsoft Learn does not describe for GCC High where that processing happens or what the container can reach; see Open questions.
- A sensitivity label with the *BlockContentAnalysisServices* advanced setting stops labelled files in Word, Excel and PowerPoint from being sent to connected experiences that analyse content, on newer Windows clients and supported macOS and mobile clients.

**Security & identity**
- Users write and run code inside workbooks. Microsoft Learn does not describe how Python in Excel treats Python formulas in workbooks received from outside the organisation.

**Autonomy & actions**
- No change: Python formulas run when a user enters or recalculates them; nothing in the sources describes the feature acting on its own.

**Change & support**
- Blocking the connected-experience class to stop Python in Excel also removes other content-analysis features, which will generate questions from users who relied on them.
- Cloud Policy settings take effect after the Office app restarts, so a change does not reach users mid-session.

## Cost and licensing

- **Licence:** Not yet published. Microsoft Learn names no licence or plan for Python in Excel. The [Government plans availability page](https://learn.microsoft.com/office365/servicedescriptions/office-applications-service-description/office-application-and-feature-availability-in-government-plans) lists the Excel features that are not available in GCC High, and Python in Excel is not among them; it does not say which plans include it.
- **Meter:** Microsoft Learn documents no meter or compute charge for Python in Excel at the time of writing (December 2026).
- **Indirect costs:** admin time to decide on the connected-experience policy, and to explain to users which other features go if it is turned off.
- Cloud Policy, one of the places to set the control, supports most Microsoft 365 subscription plans that include Microsoft 365 Apps, according to its [overview page](https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy).

## Scope

- **Cloud:** GCC High, as the roadmap record lists it.
- **Platforms:** Desktop, Mac and Web, per the roadmap record.
- **Users:** anyone whose Excel can use connected experiences that analyse content; Microsoft Learn publishes no licence condition for the feature.
- **Who configures it:** the Office Apps Administrator role (recommended), Security Administrator or Global Administrator can manage Cloud Policy. GCC High tenants use the Microsoft 365 Apps admin center at https://config.office365.us.
- **Prerequisite for policy delivery:** for GCC, GCC High and DoD, Cloud Policy is delivered to Microsoft 365 Apps on Windows from Version 2402 or later.

## Governance guidance

### Before rollout
- Decide, with the compliance owner, whether workbook data in this tenant may be processed by Python in Excel in the Microsoft Cloud.
- Check whether the tenant already sets *Allow the use of connected experiences in Office that analyze content* in Group Policy, Cloud Policy or Mac configuration profiles, because that already decides whether Python in Excel is available.
- List the other connected experiences that analyse content your users rely on, so the effect of turning the class off is known in advance.

### At rollout
- Set *Allow the use of connected experiences in Office that analyze content* in the Microsoft 365 Apps admin center (https://config.office365.us) for the groups that should not use Python in Excel, if that is the decision.
- Set OfficeExperiencesAnalyzingContentPreference in the com.microsoft.office domain for managed Macs that are not covered by Cloud Policy.
- Apply the *BlockContentAnalysisServices* advanced setting to the sensitivity labels whose files must never reach connected experiences that analyse content.

### After rollout
- Test in Excel for the web whether the policy you set removes Python in Excel there, since Microsoft Learn does not say.
- Recheck the Cloud Policy priority order when users sit in several groups with conflicting settings.
- Watch Message center and the [connected experiences list](https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences) for a setting specific to Python in Excel.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, Python in Excel among them, are available to a group of users</strong><br><small>Group</small><br><small class="controls__note">Cloud Policy; applies to Windows and Mac. GCC High uses https://config.office365.us. Turning it off also removes other content-analysis features.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, Python in Excel among them, are available on Windows devices</strong><br><small>User</small><br><small class="controls__note">Not configured means the experiences are available.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, Python in Excel among them, are available in Office for Mac</strong><br><small>User</small><br><small class="controls__note">Set with the defaults command or enforced by configuration profile or MDM. FALSE also makes Copilot features unavailable in certain apps. Cloud Policy (first row) also covers Mac.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Preference OfficeExperiencesAnalyzingContentPreference set to FALSE in domain com.microsoft.office</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether files with a given sensitivity label are sent to connected experiences that analyse content</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Affects all such experiences in Word, Excel and PowerPoint on newer Windows clients and supported macOS and mobile clients.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting that turns off Python in Excel alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents only class-wide connected-experience controls at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that governs Python in Excel alone at the time of writing (December 2026); every documented control works on the whole class of connected experiences that analyse content. Cloud Policy settings take precedence over Group Policy on Windows, and where one setting turns on a connected experience and another turns that type off, it is off. The label setting acts per file, not per user, and the label page lists its full effect for newer Windows clients and supported macOS and mobile clients. Microsoft Learn's page on privacy controls for Office for the web covers only the optional connected experiences setting, so whether these controls remove Python in Excel from Excel for the web is not documented.

## Open questions

- Will Microsoft provide a setting that turns off Python in Excel without turning off other connected experiences that analyse content? Watch the connected experiences page on Microsoft Learn.
- Does *Allow the use of connected experiences in Office that analyze content*, set through Cloud Policy, remove Python in Excel from Excel for the web in GCC High?
- Where, for GCC High tenants, is the Python container hosted and what network access does it have? Watch Message center and Microsoft Learn.
- Which licences in GCC High include Python in Excel, and is there any charge for its compute? Watch the Office applications service description.

<!-- rationale
risk: Medium. Workbook data is sent to the Microsoft Cloud for Python to run on it, and the documented controls are the connected-experience privacy settings and a label setting, which also switch off other Office features.
cost: Low. The only cost the sources show is admin time to decide on and set the privacy policy; Microsoft Learn publishes no licence or meter for Python in Excel.
impact: Medium. Analysts and other users who write Python formulas notice it; Excel users who never type a Python formula see no change to their work.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Scope: Users / availability: Anyone whose Excel permits content-analysis connected experiences can use Python in Excel now. | Found: Python in Excel isn't supported for Microsoft 365 subscriptions that are device-based (assigned to a device instead of to a user) or use shared computer activation | Fix: Replace the unrestricted user-scope statement and the last sentence of Why it matters' first paragraph with 'Availability also depends on a qualifying Microsoft 365 subscription and a supported Excel client; device-based subscriptions and shared computer activation are not supported.' Cite https://support.microsoft.com/en-us/office/python-in-excel-availability-781383e6-86b9-4156-84fb-93e786f7cab0. | Source: https://support.microsoft.com/en-us/office/python-in-excel-availability-781383e6-86b9-4156-84fb-93e786f7cab0
- [contradicted, blocker] Risk assessment: Data exposure; Open questions / absence: What the Python container can reach, including its network access, is not documented for this feature's GCC High case. | Found: The Python code doesn't have network access. ... The Python code doesn't have access to your computer, devices, or account. | Fix: Replace the container-reach absence with 'Microsoft's general Python in Excel security documentation states that Python code has no network access and cannot access the user's computer, devices or account; it does not name a GCC High hosting location.' Cite https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327. Narrow the corresponding Open question to the GCC High hosting location. | Source: https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327
- [contradicted, blocker] Risk assessment: Security & identity / absence: Microsoft has not documented how Python in Excel treats formulas in externally received workbooks. | Found: If you open a workbook that contains Python code from the internet, Excel Protected View won't run Python formulas in the workbook. | Fix: Replace the absence sentence with 'Microsoft Support states that Excel Protected View does not run Python formulas in workbooks opened from the internet.' Cite https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327. | Source: https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327
- [contradicted, blocker] Risk assessment: Change & support / behaviour: Cloud Policy changes always wait for an Office app restart and never reach users mid-session. | Found: Some policies related to privacy controls will apply without restarting any Office apps. | Fix: Replace the bullet with 'Cloud Policy generally applies policies when the Office app restarts, but Microsoft notes that some privacy-control policies apply without restarting Office apps.' Keep the existing Cloud Policy overview citation. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [contradicted, blocker] front matter: licensing.model; licensing.notes; Cost and licensing; Scope; rationale: cost / licensing: Python in Excel licensing is entirely unpublished, warranting licensing.model unknown. | Found: With qualifying Microsoft 365 subscriptions, you can calculate Python formulas with standard compute and automatic recalculation mode. | Fix: Set licensing.model to mixed. Replace the broad licensing absences, including the cost rationale's absence, with 'Microsoft documents standard compute and automatic recalculation with qualifying Microsoft 365 subscriptions, and a Python in Excel add-on for full premium compute and manual or partial recalculation. The availability page does not identify GCC High-specific qualifying SKUs or add-on availability.' Cite https://support.microsoft.com/en-us/office/python-in-excel-availability-781383e6-86b9-4156-84fb-93e786f7cab0. | Source: https://support.microsoft.com/en-us/office/python-in-excel-availability-781383e6-86b9-4156-84fb-93e786f7cab0
- [contradicted, blocker] Cost and licensing: Meter; rationale: cost / absence: Microsoft publishes no compute charge or paid compute entitlement for Python in Excel. | Found: For full access to faster calculations with premium compute and access to manual or partial recalculation modes, you must purchase the Python in Excel add-on license | Fix: Replace the Meter bullet with 'Microsoft describes premium compute as a Python in Excel add-on entitlement, not a published consumption meter. GCC High-specific add-on availability and pricing are not stated on the availability page.' Cite https://support.microsoft.com/en-us/office/python-in-excel-availability-781383e6-86b9-4156-84fb-93e786f7cab0. Remove the assertion in the cost rationale that admin time is the only cost the sources show. | Source: https://support.microsoft.com/en-us/office/python-in-excel-availability-781383e6-86b9-4156-84fb-93e786f7cab0
- [contradicted, blocker] controls[2].ui / absence: No admin UI is documented for governing analyze-content connected experiences on Mac. | Found: You can also use Cloud Policy and these five policy settings: ... Allow the use of connected experiences in Office that analyze content | Fix: Remove the redundant Mac row's UI absence by setting controls[2].ui to the same Microsoft 365 Apps admin center path as controls[0].ui and docs to https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences, which names this control and links to the already cited Cloud Policy route. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences
- [contradicted, blocker] controls[4].ui/api; controls[4].note; Why it matters; Governance controls; Open questions / absence: There is no documented setting that disables Python in Excel alone, and every documented control disables the whole connected-experience class. | Found: Use this command to disable all Python functions from running in the opened workbook. Python functions will return the error #BLOCKED!. | Fix: Replace controls[4] with governs 'Whether Python functions can run in Excel workbooks on Windows', scope user, ui null, api kind other, call 'reg add HKCU\software\policies\microsoft\office\16.0\excel\security /v PythonFunctionWarnings /t REG_DWORD /d 2 /f', docs https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327, and note 'Windows user registry setting; Python functions return #BLOCKED!.' Replace class-only assertions with 'Microsoft also documents a Windows user registry setting, PythonFunctionWarnings=2, that disables Python functions without disabling the whole connected-experience class.' Remove the Open question asking whether any Python-only setting will be provided. | Source: https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327
- [contradicted, blocker] controls[0].ui: docs / admin-path: The Cloud Policy overview docs link documents the specific Allow the use of connected experiences in Office that analyze content control. | Found: On the Configure Settings page, select the policies that you want to include in the policy configuration. You can search for the policy by name, or you can create a custom filter. | Fix: Keep the verified Cloud Policy navigation path, but set controls[0].ui.docs to https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls, which names this setting and explicitly says it can be implemented using Cloud Policy. Retain the overview page in sources for the route. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / absence: Microsoft Learn has no dedicated page describing Python in Excel for administrators. | Found: Searched: Python in Excel administrator policy disable security warnings; PythonFunctionWarnings. Opened Learn connected-experiences and manage-privacy-controls; Microsoft Support Data security and Python in Excel supplies administrator guidance outside Learn. | Fix: Replace the sentence with 'Microsoft Support documents Python in Excel security and a Windows registry control.' Cite https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327.
- [supported, minor] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: Workbook data is sent from the device to the cloud container for Python processing. | Found: To understand how data sent from your workbook to the container is processed, see Required service data for Office. | Fix: Add https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327 to sources. | Source: https://support.microsoft.com/en-us/office/data-security-and-python-in-excel-33cc88a4-4a87-485e-9ff9-f35958278327
- [supported, minor] Why it matters / behaviour: GCC High tenants can hold controlled unclassified or export-controlled information. | Found: contractors holding or processing DoD controlled unclassified information (CUI) or subject to International Traffic in Arms Regulations (ITAR), Microsoft offers GCC High and DoD environments. | Fix: Add https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod to sources. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Python formulas execute through formula entry or workbook recalculation. | Found: When a dependent value of a Python cell changes, all Python formulas are recalculated sequentially. | Fix: Add https://support.microsoft.com/office/a33fbcbe-065b-41d3-82cf-23d05397f53d to sources. | Source: https://support.microsoft.com/office/a33fbcbe-065b-41d3-82cf-23d05397f53d
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist asks administrators to recheck Cloud Policy priority, but the controls table has no row for priority management. | Found: Recheck the Cloud Policy priority order when users sit in several groups with conflicting settings. ... Whether connected experiences that analyse content, Python in Excel among them, are available to a group of users ... A setting that turns off Python in Excel alone | Fix: Remove the After rollout bullet 'Recheck the Cloud Policy priority order when users sit in several groups with conflicting settings.' No additional control row is required.
-->
