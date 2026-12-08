---
kind: "concept"
title: "Connected experiences in Office: which cloud features can your users' Office apps reach?"
slug: "connected-experiences"
summary: "Connected experiences are Office features that rely on Microsoft cloud services. Four privacy policy settings let administrators switch them off by class, which also decides whether Copilot works in Word, Excel, PowerPoint, Outlook and OneNote."
created: "2026-12-08"
updated: "2026-12-08"
version: 1
tags: ["connected-experiences","privacy","microsoft-365-apps","cloud-policy","group-policy","sensitivity-labels","macos","copilot","admin-controls"]
covers: []
sources:
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
related: ["cloud-policy","group-policy","sensitivity-labels","web-search","microsoft-excel-extending-support-for-insights-services-to-gcc-h-and-dod-sovereign-clouds","excel-python-in-excel"]
controls:
  - governs: "Whether most connected experiences are available, including co-authoring and online file storage"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "other"
      call: "Registry value DisconnectedState set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Disabling it also turns off the three class settings below. Registry applies to Office on Windows."
  - governs: "Whether connected experiences that analyse content, Copilot in the Office apps included, are available"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Registry applies to Office on Windows."
  - governs: "Whether connected experiences that download online content are available"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that download online content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "other"
      call: "Registry value DownloadContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Registry applies to Office on Windows."
  - governs: "Whether optional connected experiences are offered, Office for the web included"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of additional optional connected experiences in Office"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "other"
      call: "Registry value ControllerConnectedServicesEnabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Office for the web takes this setting only through Cloud Policy."
  - governs: "The four connected-experience settings on domain-joined Windows devices"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry values DisconnectedState, UserContentDisabled, DownloadContentDisabled and ControllerConnectedServicesEnabled under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Needs the current Administrative Template files (ADMX/ADML). Cloud Policy takes precedence over Group Policy."
  - governs: "Whether connected experiences that analyse content are available in Office for Mac"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "other"
      call: "Preference key OfficeExperiencesAnalyzingContentPreference set to FALSE in preference domain com.microsoft.office"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Mac keys for the other classes: OfficeExperiencesDownloadingContentPreference, OptionalConnectedExperiencesPreference, ConnectedOfficeExperiencesPreference."
  - governs: "Whether content with a given sensitivity label is sent to connected experiences that analyse content"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Not available in the Microsoft Purview portal. Run in Security & Compliance PowerShell."
  - governs: "Preventing users from turning off optional connected experiences they have been offered"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft states that an admin cannot prevent this once the optional class is allowed."
confidence: "high"
dependents: 5
changes:
  - date: "2026-12-08"
    note: "New page: the four connected-experience privacy settings, how they reach Windows, Mac and the web, and how they switch Copilot off in the Office apps."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 78 statements contradicted, 5 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 72
  unconfirmed: 5
  contradicted: 1
  attempts: 1
  hash: "62d3c62c3eeb1fed14084cb2c1b78754"
---

## What it is

A connected experience is an Office feature that uses cloud-based functionality from Microsoft, such as co-authoring a document stored on OneDrive or translating a Word document. Since Version 1904 of Microsoft 365 Apps for enterprise (Version 16.28 of Office for Mac), administrators decide which classes of them users get through privacy policy settings.

### The four classes and their settings

| Policy setting | What it switches |
|---|---|
| Allow the use of connected experiences in Office that analyze content | Features that use your content for design recommendations, editing suggestions and data insights, such as PowerPoint Designer or Translator |
| Allow the use of connected experiences in Office that download online content | Features that search for and download templates, images, 3D models, videos and reference material |
| Allow the use of additional optional connected experiences in Office | Features outside your commercial agreement, offered to users under the Microsoft Services Agreement, such as 3D Maps in Excel, which uses Bing |
| Allow the use of connected experiences in Office | The master switch: when disabled, the three classes above go, and so do most other connected experiences, including co-authoring and online file storage |

One feature can sit in more than one class: Insert Online Pictures is both optional and a download experience, so disabling either setting removes it. Where one policy turns a feature on and another turns its class off, the feature is off.

### Where the settings are applied

On Windows the settings are delivered by [Cloud Policy](/concepts/cloud-policy/), [Group Policy](/concepts/group-policy/) or registry values. Office for Mac reads preference keys in the `com.microsoft.office` domain, set with `defaults`, a configuration profile or MDM, and also accepts Cloud Policy. For Office for the web, only the optional setting applies, and only through Cloud Policy. A [sensitivity label](/concepts/sensitivity-labels/) can also stop labelled content from being sent for content analysis.

## Why it matters

These settings decide what leaves the device for Microsoft's cloud, and they reach further than their names suggest. Turning off experiences that analyse content, or the master switch, removes Microsoft Copilot from Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android. Turning off optional connected experiences removes Copilot features that are themselves optional connected experiences, web search among them.

Left unconfigured, every class is available. Users signed in with a work or school account cannot turn the included classes off themselves; they can turn off optional connected experiences, and an administrator cannot stop them doing so once the optional class is allowed.

## Cost and licensing

Microsoft does not document a separate licence or meter for the privacy settings. They apply to Microsoft 365 Apps for enterprise, to Microsoft 365 Apps for business and to the subscription desktop versions of Project and Visio. Cloud Policy supports most Microsoft 365 plans that include Microsoft 365 Apps, but not Microsoft 365 operated by 21Vianet; for Microsoft 365 Apps for business it supports only the privacy settings. What a connected experience such as Copilot costs is set on that product's own page.

## Risks and limits

- **The master switch is broad.** Disabling Allow the use of connected experiences in Office also turns off co-authoring and online file storage, not only AI features. Mailbox sync in Outlook, Teams and essential services such as licensing keep working.
- **Blocking content analysis removes Copilot in the Office apps.** Test with Copilot users before disabling it for a group.
- **Policies collide in the restrictive direction.** A per-feature policy that turns on PowerPoint Designer, for example, does not survive a class setting that turns its class off.
- **Optional experiences sit outside your commercial agreement.** They are governed by the Microsoft Services Agreement rather than the Microsoft Product Terms, and third-party terms may also apply.
- **LinkedIn features are not covered.** The optional setting does not control experiences that need a LinkedIn account connection; those are managed in Microsoft Entra ID.
- **Office for the web takes no separate setting.** A Cloud Policy setting for the optional class also applies to Windows, Mac, iOS and Android, so you cannot target the web alone except for anonymous users.
- **The label setting is narrow.** BlockContentAnalysisServices keeps labelled content out of Copilot in the named Office apps, but the content remains available to Copilot in Teams and Microsoft 365 Copilot Chat. It also stops Outlook DLP policy tips and automatic and recommended labelling.
- **Cloud Policy has version limits.** Cloud Policy cannot target volume-licensed Click-to-Run Office such as Office LTSC Professional Plus 2021, and GCC, GCC High and DoD need Version 2402 or later on Windows.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether most connected experiences are available, including co-authoring and online file storage</strong><br><small>Group</small><br><small class="controls__note">Disabling it also turns off the three class settings below. Registry applies to Office on Windows.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DisconnectedState set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content, Copilot in the Office apps included, are available</strong><br><small>Group</small><br><small class="controls__note">Registry applies to Office on Windows.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that download online content are available</strong><br><small>Group</small><br><small class="controls__note">Registry applies to Office on Windows.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that download online content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DownloadContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether optional connected experiences are offered, Office for the web included</strong><br><small>Group</small><br><small class="controls__note">Office for the web takes this setting only through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow the use of additional optional connected experiences in Office <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ControllerConnectedServicesEnabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>The four connected-experience settings on domain-joined Windows devices</strong><br><small>User</small><br><small class="controls__note">Needs the current Administrative Template files (ADMX/ADML). Cloud Policy takes precedence over Group Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry values DisconnectedState, UserContentDisabled, DownloadContentDisabled and ControllerConnectedServicesEnabled under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether connected experiences that analyse content are available in Office for Mac</strong><br><small>User</small><br><small class="controls__note">Mac keys for the other classes: OfficeExperiencesDownloadingContentPreference, OptionalConnectedExperiencesPreference, ConnectedOfficeExperiencesPreference.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference key OfficeExperiencesAnalyzingContentPreference set to FALSE in preference domain com.microsoft.office</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether content with a given sensitivity label is sent to connected experiences that analyse content</strong><br><small class="controls__note">Not available in the Microsoft Purview portal. Run in Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Preventing users from turning off optional connected experiences they have been offered</strong><br><small>User</small><br><small class="controls__note">Microsoft states that an admin cannot prevent this once the optional class is allowed.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Office Apps Administrator is Microsoft's recommended role for Cloud Policy; Security Administrator and Global Administrator also work. Cloud Policy applies only to user objects and wins over Group Policy and locally applied settings; where a user is in several groups, the policy configuration with the highest priority (0 is highest) applies. Some privacy policies take effect without an Office restart. The same Cloud Policy pages are also reachable in the Microsoft Intune admin center under Apps > Policy > Policies for Office apps. Changes to Cloud Policy configurations and settings are recorded in the Microsoft Purview audit log when auditing is on; see [Microsoft Purview Audit](/concepts/auditing/). The four settings act on whole classes; to turn off an individual connected experience, Microsoft points to existing per-feature policy settings such as PowerPoint Designer Options.

## What to check

- Review your Cloud Policy configurations for the four connected-experience settings and note which groups each one targets and its priority.
- Check Group Policy and any registry scripts under the Office privacy key for values that disagree with Cloud Policy.
- Confirm that groups with Copilot licences are not in a configuration that disables analyse-content or the master switch.
- Decide whether optional connected experiences, governed by the Microsoft Services Agreement, are acceptable for your organisation, and set the optional setting accordingly.
- Check whether any sensitivity label carries BlockContentAnalysisServices and whether its owners know what it stops.
- Set the Office for Mac preference keys or Cloud Policy for Mac users.

## Open questions

- Which current features, Copilot skills included, belong to each class: does Microsoft keep the list of connected experiences complete as new features ship?
- Is there a report that shows which privacy setting a user's Office actually applied, now that the Cloud Policy health status feature has been retired?
- Will Microsoft offer an API for Cloud Policy configurations, so these settings can be scripted without Group Policy or registry edits?

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / applicability: Turning off optional connected experiences removes web search without qualification. | Found: If the IT admin doesn't configure the Allow web search in Copilot policy, web search will be available to users in both Microsoft Copilot and Microsoft Copilot Chat, unless the IT admin has set the Allow the use of additional optional connected experiences in Office policy to Disabled. | Fix: Replace the final sentence of the first Why it matters paragraph with: 'Turning off optional connected experiences removes Copilot features that are themselves optional connected experiences. When Allow web search in Copilot is unconfigured, disabling optional connected experiences also restricts web search; use the web-search policy documentation for its specific controls.' Add https://learn.microsoft.com/copilot/plan/manage-public-web-access to sources. The cited privacy overview says only that disabling optional experiences 'could affect' web search. | Source: https://learn.microsoft.com/copilot/plan/manage-public-web-access
- [unsupported, blocker] controls[0].ui / admin-path: The cited Cloud Policy overview documents the UI route through Configure Settings to Allow the use of connected experiences in Office. | Found: Searched: overview-cloud-policy full text for Allow the use of connected experiences in Office. It documents the wizard through Configure Settings, not this setting. Read manage-privacy-controls, which names the setting and explicitly supports Cloud Policy. | Fix: Keep the route, which is supported across the two cited sources, but change controls[0].ui.docs and its rendered Learn link to https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls#policy-setting-for-most-connected-experiences so the control link documents the setting itself. Retain the Cloud Policy overview in sources for the wizard navigation.
- [unsupported, blocker] controls[1].ui / admin-path: The cited Cloud Policy overview documents the UI route through Configure Settings to Allow the use of connected experiences in Office that analyze content. | Found: Searched: overview-cloud-policy full text for the analyze-content setting. The page documents Configure Settings but not the named policy. Read manage-privacy-controls and its analyze-content section, which names the policy and supports Cloud Policy. | Fix: Keep the route but change controls[1].ui.docs and its rendered Learn link to https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls#policy-setting-for-connected-experiences-that-analyze-your-content. Retain the Cloud Policy overview in sources for the wizard navigation.
- [unsupported, blocker] controls[2].ui / admin-path: The cited Cloud Policy overview documents the UI route through Configure Settings to Allow the use of connected experiences in Office that download online content. | Found: Searched: overview-cloud-policy full text for the download-online-content policy. It documents the generic wizard, not the policy. Read manage-privacy-controls, which gives this policy's name, effect and Cloud Policy applicability. | Fix: Keep the route but change controls[2].ui.docs and its rendered Learn link to https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls#policy-setting-for-connected-experiences-that-download-online-content. Retain the Cloud Policy overview in sources for the wizard navigation.
- [unsupported, blocker] controls[3].ui / admin-path: The cited Cloud Policy overview documents the UI route through Configure Settings to Allow the use of additional optional connected experiences in Office. | Found: Searched: overview-cloud-policy full text for the additional-optional-experiences setting. Only the generic wizard appears. Read manage-privacy-controls and office-web-privacy-controls, which document the named setting and its Cloud Policy use. | Fix: Keep the route but change controls[3].ui.docs and its rendered Learn link to https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls#configure-the-policy-setting-by-using-cloud-policy, which documents this setting for the web as well as its cross-platform effect. Retain the Cloud Policy overview in sources for navigation.
- [unsupported, blocker] controls[5].ui / admin-path: The cited Cloud Policy overview documents the Mac analyze-content policy's final UI step. | Found: Searched: overview-cloud-policy full text for the analyze-content policy. It gives the generic wizard only. Read mac-privacy-preferences, which explicitly lists Allow the use of connected experiences in Office that analyze content as a supported Cloud Policy setting. | Fix: Keep the route but change controls[5].ui.docs and its rendered Learn link to https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences#setting-preferences, which names the policy and confirms Mac Cloud Policy support. Retain the Cloud Policy overview in sources for navigation.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Where the settings are applied / applicability: Of these four privacy settings, Office for the web supports only the optional-experiences setting. | Found: For those Office apps in web browsers, the following privacy controls are available: - Allow the use of additional optional connected experiences in Office | Fix: Add the Microsoft pages relied on but absent from sources: https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls for the platform control matrix, and https://learn.microsoft.com/copilot/plan/manage-public-web-access for the web-search qualification. This is the grouped missing-source finding. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls
- [supported, minor] summary / applicability: Disabling analyze-content experiences removes Copilot from Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android. | Found: This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: In Why it matters, change 'on Windows, Mac, iOS and Android' to 'when running the most current versions of these apps on Windows, Mac, iOS and Android'. Microsoft qualifies the statement by app version. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- [supported, minor] Why it matters / applicability: Disabling the master connected-experiences control also removes Copilot from those apps and devices. | Found: If you use that privacy control, Microsoft Copilot features won't be available in the apps and on the devices described above. | Fix: After the Copilot availability sentence, add: 'Microsoft's Copilot privacy page describes the master control as affecting the same apps and devices, but its platform privacy-control matrix lists the master control for Windows and Mac, not iOS or Android.' Cite https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls alongside the existing Copilot privacy source. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- [supported, minor] Risks and limits: The label setting is narrow / applicability: BlockContentAnalysisServices excludes labelled content from Copilot in the named Office apps. | Found: Support for this setting differs for clients and apps. Identify the minimum versions of Office that support this setting by using the capabilities tables and the rows Prevent some connected experiences that analyze content and Prevent all connected experiences that analyze content. | Fix: Replace 'BlockContentAnalysisServices keeps labelled content out of Copilot in the named Office apps' with 'On supported client versions, BlockContentAnalysisServices excludes labelled content from Copilot in Word, Excel, PowerPoint and Outlook'. Add to controls[6].note: 'Support differs by client and app; check the minimum versions in the linked article.' This avoids implying that the earlier five-app list, including OneNote, is the label setting's scope. | Source: https://learn.microsoft.com/purview/sensitivity-labels-office-apps
-->
