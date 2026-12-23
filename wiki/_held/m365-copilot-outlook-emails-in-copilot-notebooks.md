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
  notes: "The Copilot Pages and Copilot Notebooks requirements page lists the notebook licence as Microsoft Copilot in its summary table and as the Microsoft Copilot or Copilot Chat licence in its licence section; the preview Tenant Configuration Management reference says Copilot Notebooks also require a Microsoft 365 Copilot license. Nothing email-specific is published."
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
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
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
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Whether users can create and view Copilot Notebooks, and so add emails to them (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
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
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "UI is group-scoped; the preview API is tenant-wide (mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, properties.value 0 or 1). Not configured leaves notebooks available. Also governs Copilot Pages."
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
    note: "Add a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action. Your tenant must have an E5 licence to configure this condition. Reach: emails sent on or after January 1, 2025."
confidence: "medium"
created: "2026-11-30"
updated: "2026-12-13"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-11-30"
    note: "New briefing: Outlook emails as Copilot Notebooks references, launched per the roadmap, with the notebook policy and Copilot DLP controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected Copilot DLP coverage: sensitivity-label exclusion and the preview external-email condition are stated with their documented reach; storage, quota and recycle bin now distinguish legacy and newer notebooks."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Added the preview, tenant-wide Microsoft Graph beta (Tenant Configuration Management) automation for the notebook policy, and noted that reference's Microsoft 365 Copilot licence wording."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 87 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected: configuring the sensitivity-label DLP exclusion for Copilot needs an E5 tenant licence; now stated in the control note, risk assessment, Before rollout and cost sections."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 85 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-23"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 85
  confirmed: 84
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "64fccfe2658a2dfd4b9ef5ccf43d769b"
---

## What's changing

Users of Copilot Notebooks can add Outlook emails to a notebook as references, so that Copilot's answers, and outputs built from the notebook such as presentations and briefs, draw on those emails alongside files. Microsoft's Microsoft 365 Copilot release notes for the update ending August 25, 2026 describe the steps: open a notebook, select **Add content**, choose **Outlook emails**, and pick the emails to include. The same notes say that notebooks previously included only files and other documents.

The release notes describe adding emails as a step each user takes. Microsoft Learn documents no admin setting for email references on their own at the time of writing (November 2026). The admin policy for notebooks as a whole, **Create and view Copilot Pages and Copilot Notebooks**, leaves notebooks available to users when it is not configured.

The roadmap item gives the status as Launched, with a preview date of June CY2026 and a general availability target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud on desktop and web. The release notes entry, listed for Windows and web, appears in the later August 25, 2026 update.

## Why it matters

Email holds material that was never curated for wider reading: negotiations, personnel matters, correspondence with outsiders. This feature lets a user place chosen emails in a notebook, and notebooks can be shared. Microsoft documents that anyone a notebook is shared with gains access to all the files referenced in it; it has not documented what a recipient gets of an email reference. Until it does, treat a shared notebook that contains emails as a possible route for mail content to reach colleagues who were not on the thread.

If nobody acts, users who can use Copilot Notebooks can use this: the notebook policy leaves notebooks available when not configured, and there is no documented switch for emails alone. In the pilot, test whether an externally received email can be added as a notebook reference and used for grounding. Microsoft's DLP condition that keeps external email out of Copilot grounding is in preview; it applies to Microsoft 365 Copilot and Copilot Chat, including email summarization and reasoning experiences that use email data.

## Risk assessment

**Data exposure**
- Emails a user adds become references in the notebook. Sharing a notebook gives recipients access to all files referenced in it, granted automatically where possible; Microsoft has not documented whether this extends to email references. Copilot Notebooks don't support external sharing, so the exposure is to people inside the tenant.
- A DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with a sensitivity label condition excludes labelled items from Copilot processing. Your tenant must have an E5 licence to configure **Content contains** > **Sensitivity labels** for this DLP location. Microsoft documents sensitivity-label exclusion for Microsoft 365 Copilot processing supported files and emails sent on or after January 1, 2025. Test enforcement with notebook email references in your tenant.

**Security & identity**
- In the pilot, test whether an externally received email can be added as a notebook reference and used for grounding. The preview external-email condition **Email is received from** > **External users** applies to Microsoft 365 Copilot and Copilot Chat email summarization and reasoning experiences that use email data. Confirm the condition is available in your tenant and test notebook email references.
- Microsoft's compliance summary for Copilot Pages and Copilot Notebooks lists Conditional Access as app-level only (the entire Microsoft Copilot app) and Information Barriers as not supported.

**Autonomy & actions**
- No new autonomous behaviour is described: the release notes describe a user choosing which emails to add.

**Change & support**
- The requirements article describes SharePoint Embedded storage, but the storage article says notebooks created before November 2025 remain there and newer notebooks are stored in OneDrive for Business. For the legacy SharePoint Embedded containers described by the storage article, the application name is Loop. Microsoft has not documented whether an added email is copied into notebook storage. Retention policies configured for all SharePoint sites are enforced for all Copilot Notebooks.
- The compliance summary says notebooks have no end-user recycle bin; the storage article instead says newer notebooks can be found in the OneDrive recycle bin and limits the no-recycle-bin statement to legacy SharePoint Embedded notebooks.
- Expect users to ask what colleagues can see of their mail after they share a notebook; the service desk needs an answer from your own test.

## Cost and licensing

**Licence.** The requirements page for Copilot Pages and Copilot Notebooks gives two wordings: its summary table lists the Copilot Notebooks licence as "Microsoft Copilot license", while its licence section says users need "the Microsoft Copilot or Copilot Chat license". The preview Tenant Configuration Management resource reference instead says Copilot Notebooks also require a Microsoft 365 Copilot license ([Supported Copilot resources for Tenant Configuration Management](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type)). Nothing specific to email references is published on either page.

**Meter.** The same requirements page names a licence for notebooks and no meter.

**DLP control prerequisite.** Your tenant must have an E5 licence to configure **Content contains** > **Sensitivity labels** for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** DLP location ([Microsoft Purview DLP for Microsoft 365 Copilot and Cowork](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#licensing)). This is a prerequisite for that DLP control, not the licence for adding emails to notebooks.

**Indirect costs.** The requirements article says SharePoint quota; the storage article distinguishes legacy notebooks, which use SharePoint quota, from newer notebooks, which count against the user's OneDrive storage limit. Expect admin time to test DLP behaviour and notebook sharing with email references, and to brief users.

## Scope

- **Users:** people who can use Copilot Notebooks (licence as above). Microsoft's Copilot requirements state that an Exchange Online mailbox is required for experiences that use email, calendar, meeting or other mailbox data. Where OneDrive creation is disabled for people, they can't create Copilot Notebooks, whatever the notebook policy says.
- **Roles:** the Cloud Policy service recommends the Office Apps Administrator role for policy management; Security Administrator and Global Administrator are also supported.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Platforms:** desktop and web on the roadmap; Windows and web in the release notes.
- **Rollout:** Launched, per the roadmap item.

## Governance guidance

### Before rollout
- Decide whether Copilot Notebooks should stay available to everyone; if not, set **Create and view Copilot Pages and Copilot Notebooks** to Disabled for a group in the Microsoft 365 Apps admin center, knowing it also turns off Copilot Pages creation.
- Check which sensitivity labels your DLP policies on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location exclude from processing, and list the mail labels that should never ground Copilot. Configuring the **Content contains** > **Sensitivity labels** condition for this location requires an E5 licence for the tenant.
- Brief users that sharing a notebook gives recipients access to the files referenced in it, and ask them not to add emails to notebooks they plan to share until you have tested what recipients see.

### At rollout
- Test in a pilot group: add an internal email to a notebook, share the notebook with a colleague who was not on the email, and record what the colleague can see.
- Test whether a DLP policy that excludes a sensitivity label stops Copilot using a labelled email added to a notebook.

### After rollout
- Watch the Microsoft 365 Copilot release notes and the Copilot Pages and Copilot Notebooks admin articles for a setting specific to email references.
- Retest notebook email references when the external-email DLP condition leaves preview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, and so add emails to them</strong><br><small>Group</small><br><small class="controls__note">UI is group-scoped; the preview API is tenant-wide (mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, properties.value 0 or 1). Not configured leaves notebooks available. Also governs Copilot Pages.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Outlook emails as notebook references</strong><br><small>Tenant</small><br><small class="controls__note">The admin policies article lists two Cloud Policy settings for Pages and Notebooks, neither specific to email references.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes emails and files carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Add a rule with Content contains &gt; Sensitivity labels and the Prevent Copilot and Cowork from processing content action. Your tenant must have an E5 licence to configure this condition. Reach: emails sent on or after January 1, 2025.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &lt;rule name&gt; -Policy &lt;policy name&gt; -AdvancedRule $advRule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The notebook policy is a Cloud Policy setting in the Microsoft 365 Apps admin center and covers Copilot Pages too. When creation is disabled, users can't create new notebooks, the Notebooks module is hidden in the Microsoft Copilot app, existing notebooks are not deleted, and sharing links to Copilot Notebooks stop working. Changes take up to 90 minutes where policy configurations already existed, and up to 24 hours where none did.
- Cloud Policy targets Microsoft Entra groups; where several configurations apply, lower priority numbers are evaluated first.
- The preview automation for the notebook policy, through Tenant Configuration Management (TCM) in Microsoft Graph beta, is tenant-wide, not group-scoped: use mode applyOnce and a baseline resource with resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1, and properties.value "0" to disable or "1" to enable. TCM fails for this resource if the setting is configured in any group-level Cloud Policy. The signed-in user needs AI Administrator; TCM needs delegated CopilotPolicySettings.ReadWrite, and the calling app needs delegated ConfigurationMonitoring.ReadWrite.All.
- The DLP location **Microsoft Copilot, Copilot Chat, and Copilot Cowork** is only available in the **Custom** policy template, and selecting it disables all other locations for that policy. The condition **Email is received from** > **External users** is in preview. Items a sensitivity-label rule identifies may still appear in the citations of a response, but their content is not used in the response.
- Microsoft Learn documents no setting for email references on their own at the time of writing (November 2026).

## Open questions

- When a user shares a notebook that contains an email reference, what does a recipient get: the email's content, a link they can open only with mailbox access, or nothing? Watch the Copilot Pages and Copilot Notebooks permissions article.
- Is an added email copied into the notebook's storage, and so held by the retention and eDiscovery that apply there, or does it stay only in the mailbox?
- In your tenant, does a DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location, including the preview external-email condition, keep labelled or external emails added to a notebook out of Copilot answers there? Test with notebook email references in the pilot.
- Will Microsoft add an admin setting for email references separate from the notebook policy? Watch Message center and the admin policies article.

<!-- rationale
risk: Medium. Users can lift chosen emails into notebooks they can share inside the organisation, and Microsoft has not documented what recipients get of an email reference.
cost: Low. Microsoft's requirements page ties Copilot Notebooks to the Microsoft Copilot or Copilot Chat licence; nothing specific to email references is published, so the known cost is admin time for testing and communication.
impact: Medium. Notebook users who choose to add emails notice it, as do the colleagues they share those notebooks with.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing; Cost and licensing: Licence; Scope: Users / licensing: The notebook entitlement described for users in scope is included with Microsoft Copilot or Copilot Chat, without stating the additional service-plan prerequisite for creating notebooks. | Found: Copilot Notebooks is available to Microsoft Copilot and Copilot Chat licensed users. Accounts must have a SharePoint or OneDrive license (service plan) to create notebooks. | Fix: Keep licensing.model as included, but append this qualification to licensing.notes and the Licence paragraph: 'Accounts must also have a SharePoint or OneDrive licence (service plan) to create notebooks.' Carry that prerequisite into Scope's licence reference and cite https://support.microsoft.com/en-us/topic/add-references-to-your-microsoft-365-copilot-notebook-73048ee1-fd1d-4f7b-b850-b011029e09f2. Retain the existing account of the differing requirements-page and preview TCM wording. | Source: https://support.microsoft.com/en-us/topic/add-references-to-your-microsoft-365-copilot-notebook-73048ee1-fd1d-4f7b-b850-b011029e09f2
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].scope and controls[0].note; Governance controls table / applicability: The notebook policy UI is described as group-scoped, in contrast to the tenant-wide API. | Found: From the Choose the scope dropdown list, choose either All users or select the group for which you want to apply the policy. | Fix: Replace 'UI is group-scoped' in controls[0].note and the rendered table with 'UI supports All users or a selected group'. The UI supports the stated group scope but is not limited to it. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Purview route for label-based Copilot DLP ends at Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Extend controls[2].ui.path and the rendered path to 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels'. The current route reaches the correct policy wizard but stops before its label condition; retain the note naming the Prevent Copilot and Cowork from processing content action. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
