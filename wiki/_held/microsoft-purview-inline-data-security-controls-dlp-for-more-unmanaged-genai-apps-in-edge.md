---
title: "Microsoft Purview: inline DLP and collection policies for more unmanaged AI apps in Edge for Business"
slug: "microsoft-purview-inline-data-security-controls-dlp-for-more-unmanaged-genai-apps-in-edge"
roadmapId: 518643
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview DLP and collection policies can now inspect text and file uploads to more consumer generative AI apps in Edge for Business on Intune-managed Windows devices. Review policy scope and the browser blocking a Block policy brings."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Purview DLP inline data protection for data sharing to cloud apps in the browser as Included for Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and related E5 add-ons, and for Office 365 E5/A5. Nothing specific to the added apps is published."
audiences: ["security","compliance","m365-admin"]
tags: ["purview","dlp","collection-policies","edge-for-business","microsoft-edge","intune","ai"]
sources:
  - title: "Microsoft 365 Roadmap: item 518643"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518643"
    kind: "roadmap"
  - title: "Learn about Data Loss Prevention for Cloud Apps in Edge for Business"
    url: "https://learn.microsoft.com/purview/dlp-browser-dlp-learn"
    kind: "learn"
  - title: "Help prevent sharing via Microsoft Edge for Business to unmanaged AI apps from managed devices"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    kind: "learn"
  - title: "Automatic activation of your Microsoft Purview policy in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Collection policy reference"
    url: "https://learn.microsoft.com/purview/collection-policies-policy-reference"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-expanded-inline-protection-for-unmanaged-apps-in-ed","microsoft-purview-data-loss-prevention-new-policy-configuration-options-available-for-inli","microsoft-purview-data-loss-prevention-upgraded-inline-protection-for-microsoft-entra-mana","endpoint-dlp","auditing"]
controls:
  - governs: "Which unmanaged AI apps an inline DLP policy covers, and where it is enforced"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > + Create policy > Inline web traffic > Custom > Custom policy > + Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Choose where to enforce the policy > Edge for Business"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    api:
      kind: "powershell"
      call: "New-DlpCompliancePolicy -Name <policy name> -EnforcementPlanes @(\"Browser\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Security & Compliance PowerShell. Browser is the enforcement plane for policies applied to unmanaged cloud apps in Edge for Business; scope and rules are set separately."
  - governs: "Whether the policy runs in simulation mode or enforces"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    api:
      kind: "powershell"
      call: "New-DlpCompliancePolicy -Name <policy name> -Mode TestWithoutNotifications"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "The linked creation procedure reaches Policy mode > Run the policy in simulation mode after app selection, Edge for Business enforcement selection and rule configuration. Enable is the cmdlet's default value."
  - governs: "Resync of the automatic Edge and Intune configuration for Purview DLP protections"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Edge > Monitoring > Microsoft Purview DLP protections > Sync now"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration"
    api: null
    note: "Needs the Directory Reader, Edge administration and Intune administration permissions for each object it creates or updates."
  - governs: "Searching audit records of browser DLP activity"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog"
      docs: "https://learn.microsoft.com/purview/audit-search"
    note: "Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-30"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-11-29"
    note: "First briefing for this roadmap item: the current supported unmanaged AI app list, browser-blocking side effects, licensing and the four controls that govern inline DLP in Edge for Business."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 101 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the simulation-mode row to start at Data loss prevention > Policies with a note on the wizard order, and removed two checklist items with no matching control row."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 110 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-11-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 110
  confirmed: 108
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "0d4c591389ac3af66c26b303be4654bb"
---

## What's changing

Microsoft Purview data loss prevention (DLP) and collection policies can now be applied inline to a wider set of unmanaged consumer generative AI apps in Microsoft Edge for Business. The roadmap item states that admins can apply these policies to detect and protect against sensitive data shared through text and file uploads by users on Intune-managed Windows devices.

Microsoft Learn documents the capability as it stands (November 2026). Policies for unmanaged apps apply to Edge for Business on Windows 10 and Windows 11 devices managed by Microsoft Intune, across the work profile, personal profile and InPrivate. The supported unmanaged apps are Adobe Firefly, CapCut, ChatGPT (consumer), Cohere, DeepAI, DeepSeek, Google Gemini, Grok (xAI), Meta AI, Microsoft Copilot 365 Chat, Notion AI, Otter.ai, Perplexity AI, QwenAI, Qwen Chat, Runway, Textcortex, Textcortex Zenochat and You (You.com). Learn does not mark which of these this roadmap item added. For unmanaged apps, upload text and upload file can be allowed or blocked, and both actions are audited.

A policy is built in the Microsoft Purview portal under **Inline web traffic**, where **Adaptive app scopes** > **All unmanaged AI apps** selects the apps. Learn states that unmanaged apps in the Generative AI category are included in this scope, and that adaptive app scopes apply only to the supported unmanaged AI apps in Edge for Business. Saving the first such policy triggers the Microsoft Edge management service to create Edge configuration policies, Intune policies and two security groups outside Purview.

The roadmap item is Launched, with preview in November CY2025 and general availability targeted for January CY2026, for Worldwide (Standard Multi-Tenant) on the Web platform.

## Why it matters

This is the control point for what staff paste or upload into consumer AI tools from managed Windows devices. Every app on the supported list is a destination a policy can audit or block in the browser; an app that is not on it is outside this control. The larger list makes an **All unmanaged AI apps** policy reach further, so the security team needs to know which sites each policy now touches.

Microsoft has not stated what happens on arrival for tenants that already have such policies, or when an app added to the list starts to be enforced in them. Tenants with no policy for unmanaged apps in Edge for Business see no source-documented change. The disruptive part is the browser blocking that comes with a Block policy, which support teams should hear about before users do.

## Risk assessment

**Data exposure**
- Coverage follows the supported-app list. Learn warns that ChatGPT, Runway and Meta AI might intermittently send content in encoded form or through dynamically generated endpoints, which can affect enforcement, and that detection is based on the destination app's traffic.
- Purview evaluates up to 4 MB of content for uploadText and files up to 3 MB for uploadFile.
- A policy can capture both consumer and enterprise versions of an app whose URL is shared across instances, such as ChatGPT consumer and ChatGPT enterprise; scope it so sanctioned enterprise use is not blocked by mistake.

**Security & identity**
- Purview browser and network data security policies do not apply to B2B guest users.
- Inline protection for unmanaged apps does not support tenants that use multi-admin approval in Microsoft Intune.

**Autonomy & actions**
- The first saved policy makes the Edge management service create Edge configuration policies, Intune policies and the security groups **Purview DLP browser protection - included users** and **- excluded users**. Learn describes these auto-created policies as read-only; they follow the Purview policy.

**Change & support**
- With a Block action, users in scope are blocked at device level from Firefox and other browsers, and from Chrome unless the Microsoft Purview extension for Chrome is installed and current; in Chrome with the extension, a dynamic set of generative AI apps is blocked.
- If the automatic sync fails, Purview shows an error and does not enforce DLP and collection policies for unmanaged apps in Edge for Business until an admin resyncs (controls table, row 3).
- Endpoint DLP policies take priority over inline Edge for Business policies where the same user, context and action are configured in both.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists "Purview Data Loss Prevention (DLP) inline data protection for data sharing to cloud apps in the browser" as Included for Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5 Information Protection and Governance, and for Office 365 E5/A5. The Learn page on browser DLP points to the Microsoft 365 plans and service descriptions for licensing.

**Meter.** The collection policy reference lists three pay-as-you-go collection data sources: Copilot experiences, Enterprise AI, and unmanaged cloud app activity detected through non-Microsoft SASE and secure enterprise browser integrations. Edge for Business is not among them. A price or meter specific to the added apps is not yet published.

**Indirect costs.** Plan admin time to review scope and run simulation, and helpdesk time for users blocked in other browsers. Activation needs Directory Reader, Microsoft Edge administration and Microsoft Intune administration permissions on the admin who saves the policy or resyncs.

## Scope

**Users and devices.** Windows 10 and Windows 11 devices managed by Microsoft Intune, with users signed in to the device with their work or school account; policies apply in all Edge browser profiles. Learn lists these features as available in the two latest stable versions of Edge for Business, starting with version 158. B2B guest users are outside these policies.

**Roles.** Directory Reader, Microsoft Edge administration and Microsoft Intune administration to fully activate policies, in addition to the permissions to create and deploy DLP policies.

**Exclusions.** Tenants that use Intune multi-admin approval are not supported for unmanaged-app inline protection.

**Cloud and rollout.** The roadmap lists Worldwide (Standard Multi-Tenant) and the Web platform; status Launched, general availability targeted for January CY2026.

## Governance guidance

### Before rollout
- Compare the supported-app list on the Learn browser DLP page with the AI sites your users reach, noting that the Copilot and ChatGPT entries cover consumer versions.
- Confirm that the admin who will save the first policy holds Directory Reader, Microsoft Edge administration and Microsoft Intune administration.
- Check with the Intune team whether multi-admin approval is in use, since unmanaged-app inline protection does not support it.

### At rollout
- Create the policy under **Inline web traffic** with **All unmanaged AI apps**, scoped to a pilot group and enforced in **Edge for Business** (controls table, row 1).
- Start it in simulation mode and review matches before enforcing (row 2).
- Tell users in Block scope that Firefox and other browsers will be blocked on managed devices and Chrome may be limited.

### After rollout
- Watch Purview for a sync error and resync from the Microsoft 365 admin center (row 3); allow up to a day for the message to clear.
- Search the audit log for browser DLP activity (row 4).
- Include every catalogue entry for an app you target by name, such as both QwenAI and Qwen Chat.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which unmanaged AI apps an inline DLP policy covers, and where it is enforced</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Browser is the enforcement plane for policies applied to unmanaged cloud apps in Edge for Business; scope and rules are set separately.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › + Create policy › Inline web traffic › Custom › Custom policy › + Add cloud apps › Adaptive app scopes › All unmanaged AI apps › Choose where to enforce the policy › Edge for Business <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &lt;policy name&gt; -EnforcementPlanes @(&quot;Browser&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the policy runs in simulation mode or enforces</strong><br><small>Tenant</small><br><small class="controls__note">The linked creation procedure reaches Policy mode &gt; Run the policy in simulation mode after app selection, Edge for Business enforcement selection and rule configuration. Enable is the cmdlet's default value.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &lt;policy name&gt; -Mode TestWithoutNotifications</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Resync of the automatic Edge and Intune configuration for Purview DLP protections</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Directory Reader, Edge administration and Intune administration permissions for each object it creates or updates.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Edge › Monitoring › Microsoft Purview DLP protections › Sync now <a href="https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of browser DLP activity</strong><br><small>Tenant</small><br><small class="controls__note">Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Scope, rules and actions live in the Purview policy; the auto-created Edge configuration policies, Intune policies and security groups update from it and are deleted only when every Purview collection and DLP policy targeting unmanaged apps in Edge for Business is deleted. Users are scoped with **Edit scope** > **Include only specific** > **+ Add inclusions** in the policy wizard. Row 1's cmdlet creates the policy on the browser enforcement plane; rules and actions are set separately. The resync in row 3 does not create or update policies or groups where the admin lacks the required permissions. Policy sync status shows N/A for these policies; activation failures surface in the Purview portal instead.

## Open questions

- Which apps on the Learn supported list did this roadmap item add? Watch the browser DLP page for change notes.
- Do existing policies scoped to **All unmanaged AI apps** start enforcing on newly supported apps automatically, and from when?
- Will the Chrome block list used by the auto-created Intune policy track the same app list as Edge for Business?
- Will Microsoft publish an API to trigger the Edge resync? Watch the Edge management service documentation.

<!-- rationale
risk: Medium. A Block policy also blocks Firefox and other browsers for users in scope, and Microsoft has not stated when apps added to the supported list reach existing policies scoped to All unmanaged AI apps.
cost: Low. The Microsoft Purview service description lists inline DLP for cloud apps in the browser as Included in Microsoft 365 E5/A5, Purview Suite and Office 365 E5/A5; the known cost is admin and helpdesk time.
impact: Medium. Users inside a policy's scope who paste or upload to generative AI sites in Edge for Business see audits or blocks, and under a Block policy lose other browsers on managed devices.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The cost rating is low because the known cost is only admin and helpdesk time. | Found: Page: 'the known cost is admin and helpdesk time.' Learn: 'Audit logs for non-Microsoft AI applications use pay-as-you-go billing.' This includes 'third-party AI apps that are audited through network/browser Data Loss Prevention (DLP)'. | Fix: Set cost to 'variable' and replace the cost rationale with: 'Variable. Inline browser DLP is included in the listed licences, but audit logs for non-Microsoft AI interactions through browser DLP use pay-as-you-go billing based on audit records ingested.' Add to the Meter paragraph: 'Auditing non-Microsoft AI interactions uses pay-as-you-go billing based on the number of audit records ingested; this is separate from the included inline browser DLP entitlement.' Cite https://learn.microsoft.com/purview/audit-copilot and https://learn.microsoft.com/purview/purview-billing-models. The latter identifies this as Azure-based billing. Retain the narrower statement that no meter specific to the added-app expansion is published. | Source: https://learn.microsoft.com/purview/audit-copilot
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; What's changing / admin-path: The printed Purview route selects All unmanaged AI apps and Edge for Business enforcement. | Found: Select Custom from the Categories list and then select Custom policy from the Regulations list. | Fix: Add the omitted Categories and Regulations headings: 'Data loss prevention > Policies > + Create policy > Inline web traffic > Categories > Custom > Regulations > Custom policy > + Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Choose where to enforce the policy > Edge for Business'. The intervening user/group scope selection may remain in the existing prose. | Source: https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Data loss prevention > Policies is the starting page for configuring simulation or enforcement. | Found: Select Data loss prevention > Policies > + Create policy. ... On the Policy mode page, select Run the policy in simulation mode. | Fix: Keep the supported starting-page path, but replace the note's abbreviated UI instructions with: 'From Policies, select + Create policy > Inline web traffic; select Custom in Categories and Custom policy in Regulations. Select + Add cloud apps > Adaptive app scopes > All unmanaged AI apps, set user/group scope, and select Edge for Business on Choose where to enforce the policy. On Define policy settings retain Create or customize advanced DLP rules; on Customize advanced DLP rules select + Create rule, configure and save the rule, then select Policy mode > Run the policy in simulation mode.' Retain the existing statement about the cmdlet's Enable default. | Source: https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge
- [supported, minor] Governance controls: prose / behaviour: Auto-created policies and groups are deleted only when all Purview collection and DLP policies targeting unmanaged apps in Edge are deleted. | Found: Automatically created policies can only be deleted by deleting all Microsoft Purview collection and DLP policies targeting unmanaged apps in Edge for Business. ... Activating auto-deletion of the policies requires the Admin to have all required permissions. | Fix: Add after the deletion sentence: 'Activating auto-deletion also requires the admin to have all the required permissions.' The same Directory Reader, Edge administration and Intune administration permissions are already described in this briefing. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist asks readers to check Intune multi-admin approval, but the controls table contains no row for that control. | Found: Check with the Intune team whether multi-admin approval is in use ... Controls table: app scope/enforcement, simulation mode, Edge resync, audit search. | Fix: Remove the Before rollout bullet 'Check with the Intune team whether multi-admin approval is in use, since unmanaged-app inline protection does not support it.' Keep the supported exclusion in Scope and Risk assessment; do not add a control row.
-->
