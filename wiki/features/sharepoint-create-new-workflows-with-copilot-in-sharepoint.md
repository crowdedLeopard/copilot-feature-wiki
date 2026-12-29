---
title: "SharePoint: create workflows by describing them to Copilot in SharePoint"
slug: "sharepoint-create-new-workflows-with-copilot-in-sharepoint"
roadmapId: 567009
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans to let Copilot in SharePoint users describe a workflow and have Copilot build its trigger, conditions and actions. Admins should check which sites and users can reach Copilot in SharePoint before it lands."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Copilot in SharePoint needs a Microsoft 365 Copilot licence; Microsoft lists simple rules, approvals and deterministic workflows as included, and multistep complex AI workflows as advanced work billed in Copilot Credits. Which tier this feature counts as is not yet published."
audiences: ["m365-admin","service-owner","finops","end-user"]
tags: ["sharepoint","copilot-in-sharepoint","automation","m365-copilot","copilot-credits","spending-policies","restricted-content-discovery","licensing","gcc","gcc-high"]
sources:
  - title: "Automate workflows in a SharePoint document library"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-automate-workflows"
    kind: "learn"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Microsoft Copilot workflows environment for Copilot workflows experiences"
    url: "https://learn.microsoft.com/copilot/manage/workflows-environment-workflows-agents"
    kind: "learn"
  - title: "SharePoint: Create new workflows with Copilot in SharePoint"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567009"
    kind: "roadmap"
  - title: "Which users can use Copilot in SharePoint, through Microsoft 365 Copilot licence assignment (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users can use Copilot in SharePoint, through Microsoft 365 Copilot licence assignment (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Monthly credit limits on a spending policy that covers advanced work in SharePoint (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","m365-ai-workflows-in-teams-workflows-app-and-sharepoint-document-libraries","restricted-content-discovery","spending-policies","sharepoint-extending-ai-in-sharepoint-using-custom-skills"]
controls:
  - governs: "Which users can use Copilot in SharePoint, through Microsoft 365 Copilot licence assignment"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Copilot in SharePoint requires an active Microsoft 365 Copilot licence; the licence covers all of Copilot in SharePoint, not workflow creation alone."
  - governs: "Whether Copilot in SharePoint and its AI actions appear on a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Restricted Content Discovery; needs a Copilot licence and SharePoint Advanced Management. Also limits organisation-wide search and Copilot discovery of the site."
  - governs: "Monthly credit limits on a spending policy that covers advanced work in SharePoint"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "The request body sets periodLimit and perUserLimit. Governs advanced work billed in Copilot Credits, not included use."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-07-09T23:00:39"
changes:
  - date: "2026-12-09"
    note: "New briefing: Copilot in SharePoint workflow creation, with licence, Restricted Content Discovery and spending policy controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 65
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "3df81afe052df46be41861341821a22f"
---

## What's changing

Microsoft plans to let users build a SharePoint workflow by describing it to Copilot in SharePoint. The roadmap item gives the example 'when files are set to status = Complete, post a message in my Teams chat': Copilot assembles the triggers, conditions and actions, the user can return to Copilot to change the workflow, and a **Workflows** entry on the command bar shows the live workflow.

Microsoft Learn already documents a narrower version of this for document libraries. The **Set up rules** quick action in Copilot in SharePoint turns a plain-language instruction into a library rule, which the user reviews and creates; once the changes are applied, the rule runs automatically whenever its conditions are met. Supported triggers are an item being created, modified or deleted, and supported actions are email, move, copy and set value. A list or library can hold up to 15 rules, encrypted files cannot be analysed to run rules, and notification emails come from no-reply@sharepointonline.com. Library rules are listed under **Automate > Rules > Manage rules**. Posting to a Teams chat and the **Workflows** command-bar entry are not on that page, so what this briefing says about them is the roadmap's description.

The roadmap item is **In development**, targeted for **December CY2026**, for the web, through Targeted Release and then General Availability. The record lists Worldwide, GCC and GCC High. Microsoft's Copilot in SharePoint page says GCC, GCC High, DoD, air-gapped clouds and 21Vianet do not currently support Copilot in SharePoint; the two sources disagree for the government clouds.

## Why it matters

This puts unattended automation in the hands of people who use Copilot in SharePoint in document libraries. A workflow keeps running after its author has moved on, so a loosely worded instruction can keep copying files into other folders or sending details of files to a chat or mailbox. Microsoft has not stated what happens on arrival for this feature; its Copilot in SharePoint page says everyday capabilities need no opt-in step for licensed users.

The controls that exist work at the level of Copilot in SharePoint as a whole, not this feature: the Microsoft 365 Copilot licence decides who has it, and Restricted Content Discovery removes it from a site. Expect library owners and the service desk to field questions about rules nobody remembers creating.

## Risk assessment

**Data exposure**
- Email, copy and (per the roadmap) Teams chat actions can carry file details or copies beyond the library's audience. Restricted Content Discovery removes Copilot in SharePoint and AI actions from a site; Microsoft has not said whether it stops workflows already created there.

**Security & identity**
- Microsoft has not described which account a workflow posts to Teams under. Confirm this in a pilot before allowing chats with external or guest members to be targets.

**Autonomy & actions**
- Rules run automatically whenever their conditions are met, with no approval at run time. The author reviews the generated rule and selects **Create**, then **Apply changes**, before it is saved.

**Change & support**
- Limits in the current rules feature: 15 rules per list or library, no 'date approaches' trigger, no rules on multi-line text columns, and files processed in English only. Expect requests that run into these.

## Cost and licensing

**Licence.** Users must have an active Microsoft 365 Copilot licence to use Copilot in SharePoint ([Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started)). That page lists 'Create simple rules, approvals, and deterministic workflows' as included with the licence.

**Meter.** The same page lists 'Build multistep, complex AI workflows' as advanced work, which consumes Copilot Credits through usage-based billing. Users with credits are asked to approve credit use before Copilot continues into advanced work. Credits need a spending policy in the Microsoft 365 admin center that includes **Advanced work in SharePoint**; when a user's monthly credit limit is reached, usage-based features pause until the next month.

**Not yet published.** Whether describing a workflow, or running it, counts as included use or as advanced work.

## Scope

- **Users:** people with a Microsoft 365 Copilot licence, on sites where Copilot in SharePoint is not removed by Restricted Content Discovery.
- **Platform:** web.
- **Rollout:** Targeted Release, then General Availability, targeted for December CY2026.
- **Clouds:** the record lists Worldwide, GCC and GCC High; Microsoft's Copilot in SharePoint page says GCC and GCC High do not currently support Copilot in SharePoint.
- **Languages:** the rules page says prompts can be in any language Microsoft Copilot supports, but files are processed in English only.

## Governance guidance

### Before rollout
- Check which users and groups hold Microsoft 365 Copilot licences in the Microsoft 365 admin center under Billing > Licenses, since they are the people who can create workflows.
- Apply Restricted Content Discovery to sites still under permissions review so Copilot in SharePoint and its AI actions do not appear there.
- Review spending policies that include Advanced work in SharePoint, and whether 'Allow new agents and services as they become available' is on for existing policies.

### At rollout
- Build a test workflow that posts to a Teams chat in a Targeted Release pilot library, and record which account posts and where the workflow is listed.
- Tell library owners about the 15-rule limit per library and where to find existing rules (Automate > Rules > Manage rules).

### After rollout
- Check credit consumption against the monthly limits on the spending policy for Advanced work in SharePoint.
- Remove Restricted Content Discovery from sites once their permissions review is complete, so the feature becomes available there.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Copilot in SharePoint, through Microsoft 365 Copilot licence assignment</strong><br><small>User</small><br><small class="controls__note">Copilot in SharePoint requires an active Microsoft 365 Copilot licence; the licence covers all of Copilot in SharePoint, not workflow creation alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and its AI actions appear on a site</strong><br><small>Site</small><br><small class="controls__note">Restricted Content Discovery; needs a Copilot licence and SharePoint Advanced Management. Also limits organisation-wide search and Copilot discovery of the site.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly credit limits on a spending policy that covers advanced work in SharePoint</strong><br><small>Group</small><br><small class="controls__note">The request body sets periodLimit and perUserLimit. Governs advanced work billed in Copilot Credits, not included use.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's Copilot in SharePoint page says that after November 1, 2026 availability is managed through Site AI settings and Restricted Content Discovery, which replace the retired preview PowerShell controls. Neither is specific to workflow creation. Site owners can also hide the Copilot button on site pages for site visitors only, under **Settings > Site AI** on the site. By default only SharePoint administrators can manage Restricted Content Discovery, which needs a Copilot licence and SharePoint Advanced Management; it does not change permissions. The spending policy governs advanced work only, not included use.

## Open questions

- Will workflows that post to Teams be stored as library rules, or as flows in the Microsoft Copilot workflows environment, where tenant-level and environment-level DLP policies do not apply? Watch the [Automate workflows](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-automate-workflows) page.
- Does creating or running a workflow count as included use or as advanced work billed in Copilot Credits?
- Which library permission does a user need to create a workflow, and which account posts the Teams message?
- Does Restricted Content Discovery stop workflows already created on a site, or only hide the entry points?
- Will the feature reach GCC and GCC High, given that Copilot in SharePoint is not currently supported there? Watch Message center.

<!-- rationale
risk: Medium. Workflows created this way run on their own whenever their conditions are met, emailing, moving or copying files and, per the roadmap, posting to Teams chats; Restricted Content Discovery and licence assignment limit who and which sites can use Copilot in SharePoint.
cost: Low. Microsoft lists simple rules and deterministic workflows as included with the Microsoft 365 Copilot licence; multistep AI workflows use Copilot Credits only where a spending policy allows. Which tier this feature falls in is not yet published.
impact: Medium. Users with a Microsoft 365 Copilot licence who work in document libraries notice it, along with the people their workflows notify.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: releasePhase; What's changing; Scope / record: General Availability and Targeted Release are listed, expressed in the prose as Targeted Release followed by General Availability. | Found: "releasePhase": ["General Availability", "Targeted Release"] | Fix: The record gives phases without a sequence. Replace 'through Targeted Release and then General Availability' with 'with General Availability and Targeted Release listed as release phases'. Replace the Scope rollout bullet with 'General Availability and Targeted Release; targeted for December CY2026.'
- [supported, minor] front matter: licensing.model; Cost and licensing / licensing: The mixed licensing model reflects included productivity and metered advanced work. | Found: Copilot in SharePoint uses a hybrid business model. Everyday individual productivity is included with the Microsoft 365 Copilot license. Advanced work requires usage-based billing and consumes Copilot Credits. | Fix: Keep mixed. Add to Cost and licensing: 'The Get started page still labels Copilot in SharePoint public preview while describing general availability from September 30, 2026; these licensing terms reflect that documentation.' | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The SharePoint admin center path is Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. ... Select the site you want to configure. ... Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the dedicated reference's path. Add to controls[1].note and the rendered row note: 'Microsoft's deployment guidance instead labels the setting Restrict content discovery (On).' Cite https://learn.microsoft.com/sharepoint/get-ready-copilot-sharepoint-advanced-management#step-3-prevent-accidental-oversharing, which gives that alternative label. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] controls[2].api; Governance controls table / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} updates spending-policy limits. | Found: APIs under the /beta version are subject to change. Use of these APIs in production applications is not supported. ... PATCH /copilot/costManagement/spendingPolicies/{id} | Fix: Keep the call. Add to controls[2].note and the rendered row note: 'The Graph API is beta, subject to change, and not supported for production applications.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
- [supported, minor] Scope: Languages / behaviour: The rules page says prompts can use any language supported by Microsoft Copilot. | Found: Supported languages: All languages supported through Microsoft Copilot for text-based prompts and responses | Fix: Retain the attribution to the rules page and append: 'The Get started page gives a narrower product-wide rule: languages must appear in both the SharePoint Online and Microsoft Copilot supported-language lists.' Cite https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started#language-support. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-automate-workflows
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The instruction to check automatic inclusion of new agents and services has no corresponding control in the table. | Found: Checklist: 'whether Allow new agents and services as they become available is on for existing policies.' Table: 'Monthly credit limits on a spending policy'; the API note names periodLimit and perUserLimit, not automatic service inclusion. | Fix: Replace the third Before rollout bullet with 'Review spending policies that include Advanced work in SharePoint.' This removes the unmatched checklist instruction without adding a control row.
-->
