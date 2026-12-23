---
title: "Microsoft Clipchamp: create videos with Copilot from the Clipchamp start page"
slug: "m365-copilot-create-videos-in-the-clipchamp-start-page"
roadmapId: 553215
topic: "m365-copilot"
products: ["Microsoft Clipchamp","Microsoft Copilot (Microsoft 365)"]
summary: "Users can ask Copilot on the Clipchamp start page to turn a prompt or PowerPoint presentation into a narrated video. Learn bills Clipchamp Copilot video creation in Copilot Credits, so check which spending policies cover it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Clipchamp Standard comes with the plans the Clipchamp service description lists, such as Microsoft 365 E3 and E5. Learn lists Clipchamp: Copilot video creation among services billed in Copilot Credits; no per-video rate is published."
audiences: ["m365-admin","finops","change-adoption"]
tags: ["clipchamp","m365-copilot","copilot-credits","usage-based-billing","spending-policies","cost-management","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap item 553215"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553215"
    kind: "roadmap"
  - title: "How to create video with Copilot"
    url: "https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848"
    kind: "docs"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 570963"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570963"
    kind: "roadmap"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Set up usage-based billing for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Clipchamp homepage in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/homepage"
    kind: "learn"
  - title: "Microsoft Clipchamp"
    url: "https://learn.microsoft.com/clipchamp/"
    kind: "learn"
  - title: "Video information protection & risk management"
    url: "https://learn.microsoft.com/clipchamp/video-purview"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Which users and groups can use Clipchamp: Copilot video creation (services in a spending policy) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Which users and groups can use Clipchamp: Copilot video creation (services in a spending policy) (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "Monthly Copilot Credit limit for a spending policy and per user (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-copilot-video-creation-updates","microsoft-clipchamp-upgraded-music-selection-for-copilot-ai-videos","spending-policies","copilot-credits","sensitivity-labels"]
controls:
  - governs: "Which users and groups can use Clipchamp: Copilot video creation (services in a spending policy)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Agents and services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "Beta API. The request body sets serviceId and state (enabled or disabled). Auto-apply new services is on by default and adds newly supported services to a policy."
  - governs: "Monthly Copilot Credit limit for a spending policy and per user"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Spending limits"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta API. The request body sets periodLimit and perUserLimit. Users who hit a limited budget lose access until credits reset on the first of the month."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-09-04T22:03:41"
changes:
  - date: "2026-11-30"
    note: "First briefing for this roadmap item: Copilot video creation from the Clipchamp start page, its Copilot Credits billing listing and the spending policy controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: supported input narrowed to PowerPoint presentations; who sees Create a video and the access requirements now taken from Microsoft Support; Multi-Geo scope of the video label setting added; consumption-review step removed."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 92 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 87 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 86 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 95 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 100 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 94 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-23"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 94
  confirmed: 92
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "8b681bcbc9113facba561851d46b80da"
---

## What's changing

Users can start a video with Copilot directly from the Clipchamp start page. The roadmap item states that a user gives a simple prompt or an existing document, and Copilot drafts a script, selects visuals, adds narration and assembles the video, which the user then reviews, refines and exports in the same flow. The roadmap's more-info link is the Clipchamp homepage address that Microsoft Learn gives for Worldwide and GCC tenants.

Prompt-to-video in Clipchamp is not new in itself: Learn's Microsoft 365 Copilot release notes for June 24, 2025 describe a Clipchamp Copilot video creator that generates a script, stock footage, music, AI voice-over, text overlays and transitions as a ready-to-edit project that can be exported to OneDrive. This item describes creation from the start page, from a prompt or an existing document. [Microsoft Support documents prompt-based video creation in Clipchamp Home](https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848).

The roadmap record lists the item as Launched, with a target of April CY2026, release phase General Availability, the Worldwide (Standard Multi-Tenant) cloud, and Desktop, Mac and Web platforms. Video creation in Clipchamp Video Hub, billed in Copilot Credits, is a separate roadmap item ([Microsoft 365 Roadmap item 570963](https://www.microsoft.com/microsoft-365/roadmap?id=570963)): see [/features/microsoft-clipchamp-copilot-video-creation-updates/](/features/microsoft-clipchamp-copilot-video-creation-updates/).

## Why it matters

The service owner's concern here is spend and content, not editing skills. Microsoft Learn lists Clipchamp: Copilot video creation among the services managed by usage-based billing in Copilot Credits, so every user a spending policy lets through is a source of metered consumption. Spending policies have **Auto-apply new services** on by default, so a tenant that already runs a policy may find newly supported services added to it without a separate decision.

Microsoft has not stated what happens on arrival beyond this: [only users in organisations where Clipchamp is enabled by their administrator see Create a video in Clipchamp Home](https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848). Expect PowerPoint presentations to be turned into narrated videos that circulate more widely than the source file did, and decide now who should be able to create them and with what monthly budget.

## Risk assessment

**Data exposure**

- [Microsoft Support says](https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848) a video can start from a PowerPoint presentation added to the prompt in Clipchamp Home, so content from that presentation can end up in a script, narration and video that are shared separately. Conversion from other document types and from PowerPoint presentations with protected sensitivity labels is not supported. Learn says video files and editing projects a user owns are stored in their OneDrive or SharePoint, where existing sharing and retention controls apply.
- Sensitivity labels are supported for MP4 videos stored in SharePoint and OneDrive, and the SharePoint Online PowerShell setting EnableSensitivityLabelForVideoFiles controls label behaviour for .clipchamp projects and whether exported MP4s inherit the project's label. Microsoft does not say whether a video built from a labelled document carries that document's label.

**Security & identity**

- No change described: the roadmap item names no new connector, permission or sign-in.

**Autonomy & actions**

- Copilot drafts the script, picks visuals and adds narration on its own, but the roadmap describes the user reviewing, refining and exporting the result. Nothing is described as published without the user.

**Change & support**

- Expect questions from users who see the option but are not covered by a spending policy, or who reach their monthly limit. Learn says users who hit a policy's limit lose access to agents and services for the rest of the month until credits reset on the first of the month.

## Cost and licensing

**Licence.** Clipchamp Standard is included for users with Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard, according to the Microsoft Clipchamp service description. [Microsoft Support](https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848) lists a commercial work account (Microsoft Entra ID), a Microsoft 365 plan, access to Copilot Chat and administrator-enabled Clipchamp as the access requirements. In Learn's list of usage-based services, some entries are marked "Copilot license required"; Clipchamp: Copilot video creation is not.

**Meter.** The usage-based billing overview lists Clipchamp: Copilot video creation among the services billed in Copilot Credits, governed and monitored in the Cost management dashboard (Copilot > Cost management in the Microsoft 365 admin center). That page publishes no credit rate for the service and refers readers to the Copilot Credits Guide for licensing details.

**Limits.** A spending policy can set a monthly limit for the policy and per user (see the controls table). Learn says that with a limited monthly budget, users who hit the limit lose access until credits reset on the first of the month, and tells administrators to set the monthly budget limit for users at no less than 2,000 credits per user per month.

**Indirect costs.** Finance time to monitor consumption, and communications for users who are not covered.

## Scope

- **Users:** the roadmap says users can create videos from the Clipchamp start page. [Only users in organisations where Clipchamp is enabled by their administrator see Create a video in Clipchamp Home](https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848).
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop, Mac and Web, as the roadmap record lists them.
- **Roles:** AI administrator can edit spending policies, limits and alerts but cannot create spending policies; Global administrator and Billing administrator can set billing methods in policies.
- **Prerequisites:** [Microsoft Support](https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848) specifies a commercial work account (Microsoft Entra ID), a Microsoft 365 plan, access to Copilot Chat and administrator-enabled Clipchamp. Clipchamp comes with the plans named under Cost and licensing, and Learn lists the service as billed in Copilot Credits, which spending policies govern.

## Governance guidance

### Before rollout

- Check, under Copilot > Cost Management > Configuration in the Microsoft 365 admin center, which spending policies include Clipchamp: Copilot video creation under Agents and services.
- Decide whether policies should keep **Auto-apply new services** on, or have an AI administrator add services such as this one only after review.
- Set a monthly policy limit and a per-user limit on the policies that cover video creation, at or above the 2,000-credit per-user minimum.

### At rollout

- Tell video authors which groups the spending policy covers and what happens when they reach their monthly limit.
- Ask authors who start from a document to check the generated script and narration before sharing the exported video.

### After rollout

- Adjust the policy's limits after the first month of consumption data.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups can use Clipchamp: Copilot video creation (services in a spending policy)</strong><br><small>Group</small><br><small class="controls__note">Beta API. The request body sets serviceId and state (enabled or disabled). Auto-apply new services is on by default and adds newly supported services to a policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Agents and services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly Copilot Credit limit for a spending policy and per user</strong><br><small>Group</small><br><small class="controls__note">Beta API. The request body sets periodLimit and perUserLimit. Users who hit a limited budget lose access until credits reset on the first of the month.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Spending limits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Identity-based spending policies are the documented control for who can use this billed service and how many credits they can spend. A user who belongs to several policies for the same service is assigned the one with the highest per-user limit, and settings from other policies are not combined. If a policy has no per-user limit, its overall policy limit is used for this comparison. The Graph cost management API is beta, and Microsoft does not support beta APIs in production applications. The resource reference gives serviceId examples such as cowork and workIQ but does not list the value for Clipchamp video creation. Sensitivity label behaviour for Clipchamp projects and MP4 exports is set across the tenant, or across the connected geo-location in a Multi-Geo organisation, in SharePoint Online PowerShell; see [Enable sensitivity labels for files in SharePoint and OneDrive](https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files#supported-file-types).

## Open questions

- How many Copilot Credits does one video, or one refinement, consume? Watch the Copilot Credits Guide.
- Does a Microsoft 365 Copilot licence change how video creation is billed?
- Does a video created from a labelled document inherit the document's sensitivity label?
- Which serviceId identifies Clipchamp: Copilot video creation in the Copilot Cost Management API?

<!-- rationale
risk: Medium. Users can turn PowerPoint presentations into shareable narrated videos, and usage draws on Copilot Credits; spending policies decide who can use billed services and set monthly limits, but need configuring.
cost: Variable. Microsoft Learn lists Clipchamp: Copilot video creation among the services billed in Copilot Credits; no per-video credit rate is published on Learn's billing pages.
impact: Low. Only users who choose to create a video with Copilot notice it; existing videos and the editor are not described as changing.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; Why it matters: what happens on arrival / default: The default state is unknown, and Microsoft has not stated what happens on arrival beyond requiring administrator-enabled Clipchamp. | Found: AI video creation is turned off by default and must also be enabled by your IT administrator. | Fix: Set defaultState to admin-opt-in. Replace the first sentence of Why it matters' second paragraph with: 'Microsoft Support states that Clipchamp must be enabled for the organisation and AI video creation is turned off by default and must also be enabled by an IT administrator.' Keep the existing Support citation. | Source: https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848
- [contradicted, blocker] Cost and licensing: Licence; Scope: Prerequisites / availability: The stated access requirements end with administrator-enabled Clipchamp, omitting separate enablement of AI video creation. | Found: To use AI video creation, Clipchamp must be enabled for your organization. AI video creation is turned off by default and must also be enabled by your IT administrator. | Fix: In both Cost and licensing and Scope, replace the sentence listing Support's access requirements with: 'Microsoft Support lists a commercial work account (Microsoft Entra ID), a Microsoft 365 plan and access to Copilot Chat; Clipchamp must be enabled for the organisation, and AI video creation must also be enabled by an IT administrator.' Retain the existing Support link. | Source: https://support.microsoft.com/topic/how-to-create-video-with-copilot-7586329a-64e0-4ae9-9444-0da5b1c2b848
-->
