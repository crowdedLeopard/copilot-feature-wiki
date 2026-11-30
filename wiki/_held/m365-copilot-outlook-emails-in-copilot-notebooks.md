---
title: "Copilot Notebooks: add Outlook emails as references"
slug: "m365-copilot-outlook-emails-in-copilot-notebooks"
roadmapId: 564910
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users can add chosen Outlook emails to Copilot Notebooks so Copilot grounds answers on them. Launched for Worldwide. No email-specific admin switch is documented; test DLP coverage and what notebook sharing exposes."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "July CY2026"
previewDate: "June CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Copilot Pages and Copilot Notebooks requirements page lists the notebook licence as Microsoft Copilot in its summary table and as the Microsoft Copilot or Copilot Chat licence in its licence section. Nothing specific to email references is published."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["copilot-notebooks","outlook","m365-copilot","copilot-chat","cloud-policy","dlp","sensitivity-labels","sharing"]
sources:
  - title: "Microsoft 365 Roadmap 564910"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564910"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-permission"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Whether Copilot processes emails and files carrying chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
videos: []
related: ["copilot-notebooks","teams-meetings-in-copilot-notebooks","microsoft-purview-data-loss-prevention-to-restrict-processing-external-emails-in-m365-copi","cloud-policy","m365-copilot-power-bi-reports-as-references-in-copilot-notebooks"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks, and so add emails to them"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Not configured leaves notebooks available. Also governs Copilot Pages. Office Apps Administrator is the recommended role."
  - governs: "Separate switch for Outlook emails as notebook references"
    scope: "tenant"
    ui: null
    api: null
    note: "The admin policies article lists two Cloud Policy settings for Pages and Notebooks, neither specific to email references."
  - governs: "Whether Copilot processes emails and files carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name <rule name> -Policy <policy name> -AdvancedRule $advRule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Rule condition Content contains > Sensitivity labels. The page names Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint; Copilot Notebooks is not named."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-11-30"
    note: "New briefing: Outlook emails as Copilot Notebooks references, launched per the roadmap, with the notebook policy and Copilot DLP controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 65
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "47859f32a30786b9796750cf2ac7018e"
---

## What's changing

Users of Copilot Notebooks can add Outlook emails to a notebook as references, so that Copilot's answers, and outputs built from the notebook such as presentations and briefs, draw on those emails alongside files. Microsoft's Microsoft 365 Copilot release notes for the update ending August 25, 2026 describe the steps: open a notebook, select **Add content**, choose **Outlook emails**, and pick the emails to include. The same notes say that notebooks previously included only files and other documents.

The release notes describe adding emails as a step each user takes. Microsoft Learn documents no admin setting for email references on their own at the time of writing (November 2026). The admin policy for notebooks as a whole, **Create and view Copilot Pages and Copilot Notebooks**, leaves notebooks available to users when it is not configured.

The roadmap item gives the status as Launched, with a preview date of June CY2026 and a general availability target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud on desktop and web. The release notes entry, listed for Windows and web, appears in the later August 25, 2026 update.

## Why it matters

Email holds material that was never curated for wider reading: negotiations, personnel matters, correspondence with outsiders. This feature lets a user place chosen emails in a notebook, and notebooks can be shared. Microsoft documents that anyone a notebook is shared with gains access to all the files referenced in it; it has not documented what a recipient gets of an email reference. Until it does, treat a shared notebook that contains emails as a possible route for mail content to reach colleagues who were not on the thread.

If nobody acts, users who can use Copilot Notebooks can use this: the notebook policy leaves notebooks available when not configured, and there is no documented switch for emails alone. External emails can also become grounding material. Microsoft's DLP condition that keeps external email out of Copilot grounding is in preview, and its page does not name Copilot Notebooks, so plan a test before relying on it.

## Risk assessment

**Data exposure**
- Emails a user adds become references in the notebook. Sharing a notebook gives recipients access to all files referenced in it, granted automatically where possible; Microsoft has not documented whether this extends to email references. Copilot Notebooks don't support external sharing, so the exposure is to people inside the tenant.
- A DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with a sensitivity label condition excludes labelled items, including emails sent on or after January 1, 2025, from Copilot processing. Its page names Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint, not Copilot Notebooks.

**Security & identity**
- An external email added as a reference brings outside text into Copilot's grounding. The preview DLP condition **Email is received from** > **External users** excludes such emails from grounding in Microsoft 365 Copilot and Copilot Chat; its page does not say whether notebooks are covered.
- Microsoft's compliance summary for Copilot Pages and Copilot Notebooks lists Conditional Access as app-level only (the entire Microsoft Copilot app) and Information Barriers as not supported.

**Autonomy & actions**
- No new autonomous behaviour is described: the release notes describe a user choosing which emails to add.

**Change & support**
- Notebooks are stored in a user-owned SharePoint Embedded container that shows the application name Loop and counts against the SharePoint quota. Microsoft has not documented whether an added email is copied into it. Retention policies configured for all SharePoint sites are enforced for all Copilot Notebooks, and there is no end-user recycle bin for Copilot Notebooks.
- Expect users to ask what colleagues can see of their mail after they share a notebook; the service desk needs an answer from your own test.

## Cost and licensing

**Licence.** The requirements page for Copilot Pages and Copilot Notebooks gives two wordings: its summary table lists the Copilot Notebooks licence as "Microsoft Copilot license", while its licence section says users need "the Microsoft Copilot or Copilot Chat license". Nothing specific to email references is published on that page.

**Meter.** The same requirements page names a licence for notebooks and no meter.

**Indirect costs.** Notebook files (.pod) count against the organisation's SharePoint quota. Expect admin time to test DLP behaviour and notebook sharing with email references, and to brief users.

## Scope

- **Users:** people who can use Copilot Notebooks (licence as above). Microsoft's Copilot requirements state that an Exchange Online mailbox is required for experiences that use email, calendar, meeting or other mailbox data. Where OneDrive creation is disabled for people, they can't create Copilot Notebooks, whatever the notebook policy says.
- **Roles:** the Cloud Policy service recommends the Office Apps Administrator role for policy management; Security Administrator and Global Administrator are also supported.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Platforms:** desktop and web on the roadmap; Windows and web in the release notes.
- **Rollout:** Launched, per the roadmap item.

## Governance guidance

### Before rollout
- Decide whether Copilot Notebooks should stay available to everyone; if not, set **Create and view Copilot Pages and Copilot Notebooks** to Disabled for a group in the Microsoft 365 Apps admin center, knowing it also turns off Copilot Pages creation.
- Check which sensitivity labels your DLP policies on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location exclude from processing, and list the mail labels that should never ground Copilot.
- Brief users that sharing a notebook gives recipients access to the files referenced in it, and ask them not to add emails to notebooks they plan to share until you have tested what recipients see.

### At rollout
- Test in a pilot group: add an internal email to a notebook, share the notebook with a colleague who was not on the email, and record what the colleague can see.
- Test whether a DLP policy that excludes a sensitivity label stops Copilot using a labelled email added to a notebook.

### After rollout
- Watch the Microsoft 365 Copilot release notes and the Copilot Pages and Copilot Notebooks admin articles for a setting specific to email references.
- Revisit the DLP test when the external-email condition leaves preview, and extend the policy if notebooks are covered.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, and so add emails to them</strong><br><small>Group</small><br><small class="controls__note">Not configured leaves notebooks available. Also governs Copilot Pages. Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Outlook emails as notebook references</strong><br><small>Tenant</small><br><small class="controls__note">The admin policies article lists two Cloud Policy settings for Pages and Notebooks, neither specific to email references.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes emails and files carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule condition Content contains &gt; Sensitivity labels. The page names Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint; Copilot Notebooks is not named.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &lt;rule name&gt; -Policy &lt;policy name&gt; -AdvancedRule $advRule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The notebook policy is a Cloud Policy setting in the Microsoft 365 Apps admin center and covers Copilot Pages too. When creation is disabled, users can't create new notebooks, the Notebooks module is hidden in the Microsoft Copilot app, existing notebooks are not deleted, and sharing links to Copilot Notebooks stop working. Changes take up to 90 minutes where policy configurations already existed, and up to 24 hours where none did.
- Cloud Policy targets Microsoft Entra groups; where several configurations apply, lower priority numbers are evaluated first.
- The DLP location **Microsoft Copilot, Copilot Chat, and Copilot Cowork** is only available in the **Custom** policy template, and selecting it disables all other locations for that policy. The condition **Email is received from** > **External users** is in preview.
- Microsoft Learn documents no setting for email references on their own at the time of writing (November 2026).

## Open questions

- When a user shares a notebook that contains an email reference, what does a recipient get: the email's content, a link they can open only with mailbox access, or nothing? Watch the Copilot Pages and Copilot Notebooks permissions article.
- Is an added email copied into the notebook's SharePoint Embedded container, and so held by SharePoint retention and eDiscovery, or does it stay only in the mailbox?
- Do DLP policies on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location, including the preview external-email condition, apply to Copilot answers inside a notebook?
- Will Microsoft add an admin setting for email references separate from the notebook policy? Watch Message center and the admin policies article.

<!-- rationale
risk: Medium. Users can lift chosen emails into notebooks they can share inside the organisation, and Microsoft has not documented what recipients get of an email reference or whether its Copilot DLP location covers notebooks.
cost: Low. Microsoft's requirements page ties Copilot Notebooks to the Microsoft Copilot or Copilot Chat licence; nothing specific to email references is published, so the known cost is admin time for testing and communication.
impact: Medium. Notebook users who choose to add emails notice it, as do the colleagues they share those notebooks with.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Security & identity / behaviour: Externally received emails can be added as notebook references and become notebook grounding material. | Found: Searched: "Copilot Notebooks" "Outlook" "external emails"; Copilot Notebooks Outlook email references sharing recipients email content copied storage DLP. Read release notes and Copilot DLP article; neither explicitly states notebook support for externally received references. | Fix: Replace the categorical statement with advice: 'In the pilot, test whether an externally received email can be added as a notebook reference and used for grounding.'
- [contradicted, blocker] rationale: risk; Open questions; Governance guidance: At rollout / absence: Microsoft has not documented whether its sensitivity-label Copilot DLP control covers notebook email grounding. | Found: A rule configured to protect items with sensitivity labels applies to Microsoft 365 Copilot, Copilot Chat, and Cowork and supports the following content: File items, which are stored and items that are actively open. Emails sent on or after January 1, 2025. | Fix: Remove the claim that general sensitivity-label DLP applicability is undocumented. Replace it with: 'Microsoft documents sensitivity-label exclusion for Microsoft 365 Copilot processing supported files and emails sent on or after January 1, 2025. Test enforcement with notebook email references in your tenant.' Remove this alleged documentation gap from the risk rationale. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, blocker] Risk assessment: Security & identity; Open questions; Governance guidance: After rollout / absence: Microsoft does not say whether the external-email DLP condition covers Copilot email reasoning inside notebooks. | Found: This feature is in preview. It applies to Microsoft 365 Copilot and Copilot Chat, including email summarization and reasoning experiences that use email data. | Fix: Replace the coverage caveat with: 'The preview external-email condition applies to Microsoft 365 Copilot and Copilot Chat email summarization and reasoning experiences that use email data. Check whether preview rollout has reached your tenant and test notebook email references.' In After rollout, replace 'extend the policy if notebooks are covered' with 'retest notebook references when the condition leaves preview'. Reword the open question as a tenant-enforcement test, not an undocumented general reach. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api / absence: Automation for the group-scoped notebook availability policy is not yet documented. | Found: Searched: Cloud Policy service officeClientConfiguration Microsoft Graph API PowerShell create policy configurations Create and view Copilot Pages and Copilot Notebooks. Opened Cloud Policy overview and TCM Copilot resources; TCM explicitly fails for group-level settings. | Fix: Keep the group-scoped API side null, but add to its note: 'No group-scoped automation is documented. Microsoft Graph TCM supports this setting in preview only in tenant-level policies and fails when the setting is configured in a group-level policy.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: Email references are included in the product-level notebook entitlement, described as Microsoft Copilot or Copilot Chat. | Found: Users need the Microsoft Copilot or Copilot Chat license. | Fix: Keep included and the requirements-page attribution, but add: 'Microsoft's TCM Copilot resources reference instead says Copilot Notebooks require a Microsoft 365 Copilot license; the requirements and sharing articles include Copilot Chat.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources and https://support.microsoft.com/en-us/topic/how-to-share-a-microsoft-365-copilot-notebook-e8faaac5-4976-402d-b0a3-ea61f01555ff. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] controls[2].note; Governance controls: table / applicability: The general Copilot DLP control is shown with a note suggesting notebook coverage is unconfirmed because notebooks are not named. | Found: A rule configured to protect items with sensitivity labels applies to Microsoft 365 Copilot, Copilot Chat, and Cowork and supports the following content: | Fix: Replace the note's sentence ending 'Copilot Notebooks is not named' with: 'The documented reach is Microsoft 365 Copilot, Copilot Chat and Cowork processing supported files and emails sent on or after January 1, 2025; matching items may still appear in citations, but their content is not used in responses.' Keep the pilot-test advice. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Risk assessment: Change & support; Open questions / behaviour: Copilot Notebooks are stored in a user-owned SharePoint Embedded container. | Found: Copilot Pages and Copilot Notebooks are stored in a user-owned SharePoint Embedded container that's also used by Loop My workspace. | Fix: Add the conflicting storage source and replace the unqualified storage sentence with: 'The requirements article describes SharePoint Embedded storage, but the storage article says notebooks created before November 2025 remain there and newer notebooks are stored in OneDrive for Business.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. Remove the assumption of a SharePoint Embedded destination from the email-copy open question. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Risk assessment: Change & support / behaviour: The notebook container appears with the application name Loop. | Found: Across the SharePoint admin center, PowerShell, and Purview audit data, this container's application name is always Loop | Fix: Qualify this sentence as 'For the legacy SharePoint Embedded containers described by the storage article, the application name is Loop.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage and retain the requirements article's conflicting general storage description. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Risk assessment: Change & support; Cost and licensing: Indirect costs / cost: Notebook storage counts against the organisation's SharePoint quota. | Found: Storage counts against your organization's SharePoint quota. | Fix: Replace the unqualified quota statement with: 'The requirements article says SharePoint quota; the storage article distinguishes legacy notebooks, which use SharePoint quota, from newer notebooks, which count against the user's OneDrive storage limit.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Risk assessment: Change & support / behaviour: There is no end-user recycle bin for Copilot Notebooks. | Found: No end-user recycle bin for Copilot Notebooks | Fix: Replace the unqualified sentence with: 'The compliance summary says notebooks have no end-user recycle bin; the storage article instead says newer notebooks can be found in the OneDrive recycle bin and limits the no-recycle-bin statement to legacy SharePoint Embedded notebooks.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary
- [supported, minor] controls[2].ui; Governance controls: table / admin-path: The Purview path through Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork reaches the DLP policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The path correctly reaches the policy location but stops before configuring label exclusion. Retain it and expand the note to: 'Add a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action.' These labels are documented in the cited article's Supported conditions and actions table. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
