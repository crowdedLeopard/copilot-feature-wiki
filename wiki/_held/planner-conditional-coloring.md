---
title: "Planner: conditional coloring highlights tasks that match selected criteria"
slug: "planner-conditional-coloring"
roadmapId: 569476
topic: "modern-work"
products: ["Planner"]
summary: "Planner users can highlight tasks by criteria they select. Planner Plan 1 and Planner and Project Plan 3 holders get full use; Planner included in Microsoft 365 and Microsoft 365 Copilot are view only. No admin action is required; expect licence requests."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "per-user"
  notes: "The Microsoft Planner service description lists Conditional coloring as Yes for Planner Plan 1 and Planner and Project Plan 3, and View only for Planner included in Microsoft 365 and for Microsoft 365 Copilot."
audiences: ["m365-admin","service-owner","finops","end-user"]
tags: ["planner","licensing","license-requests","user-experience","teams"]
sources:
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Understand Planner trials and license assignments"
    url: "https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments"
    kind: "learn"
  - title: "Manage self-service purchases and organizational trials for Microsoft Project"
    url: "https://learn.microsoft.com/project-for-the-web/manage-self-service-purchases-org-trials-for-msproject"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Planner: Conditional Coloring"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569476"
    kind: "roadmap"
  - title: "Which users hold a licence that allows full use of conditional coloring (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether users can start trials or buy a product themselves, per product (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    kind: "learn"
  - title: "Whether users can start trials or buy a product themselves, per product (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    kind: "learn"
  - title: "Whether Planner is available at all (coarse alternative, not specific to conditional coloring) (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Whether Planner is available at all (coarse alternative, not specific to conditional coloring) (PowerShell)"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
videos: []
related: ["planner-local-custom-fields-columns","planner-custom-views-for-plans","licensing","app-management"]
controls:
  - governs: "Tenant-wide switch for Planner conditional coloring"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026). Licence assignment decides who gets full use."
  - governs: "Which users hold a licence that allows full use of conditional coloring"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Requests > request > Select a product"
      docs: "https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The service description lists full use for Planner Plan 1 and Planner and Project Plan 3; Microsoft 365 and Microsoft 365 Copilot users are view only, per the service description."
  - governs: "Whether users can start trials or buy a product themselves, per product"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Self-service trials and purchases > product > Do not allow"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    api:
      kind: "powershell"
      call: "Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    note: "Global Administrator. Microsoft's Project trials page points to this control. Can take up to 72 hours to apply."
  - governs: "Whether Planner is available at all (coarse alternative, not specific to conditional coloring)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Removes Planner, not this feature. The cmdlet page applies to basic plans in Teams and web; the Teams block covers the Planner app in Teams."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-26T23:15:50"
changes:
  - date: "2026-12-07"
    note: "New briefing: conditional coloring in Planner, with its per-licence entitlements and the licence and trial controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the licensing wording in the summary, the licence control note and the cost rationale so they follow the service description's table without excluding existing Planner and Project Plan 5 subscriptions."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-21"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 43
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "ff8863b149d63dc36010f6c5f3162e91"
---

## What's changing

Planner gains conditional coloring. According to the roadmap item, it highlights tasks based on criteria a user selects, so that priorities, status and other important task details are easier to spot. Microsoft Learn does not yet have a page that describes how the feature works, so what follows about its behaviour is the roadmap's description.

The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists **Conditional coloring** under Customization: **Yes** for Planner Plan 1 and Planner and Project Plan 3, and **View only** for Planner included in Microsoft 365 and for Microsoft 365 Copilot. The same table lists **Colored buckets** with the same entitlements. Microsoft notes that the table may change without notice.

Microsoft Learn documents no admin setting for conditional coloring at the time of writing (December 2026). It is a capability that licensed plan users choose to use: the roadmap describes highlighting based on selected criteria, so tasks are highlighted once someone chooses those criteria.

The roadmap item lists the feature as Launched, with a target date of September CY2026, at General Availability, on Teams and Surface Devices and Web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For most tenants this is a change in how plans look, not in what Planner can reach. The administrator's part is licensing. Users who hold Planner Plan 1 or Planner and Project Plan 3 get the full feature; colleagues in the same plan who have only Microsoft 365 or Microsoft 365 Copilot are listed as view only. Expect the colouring to prompt requests for premium licences, and 30-day Planner and Project Plan 3 trials started from prompts in Planner.

If nobody acts, licensed users can use the feature as it reaches them, since Microsoft documents no admin switch for it. The decisions worth taking are whether to approve licence requests that cite features like this one, and whether users may start trials themselves.

## Risk assessment

**Data exposure**
- No change documented: the roadmap describes highlighting existing task details such as priority and status, and Microsoft documents no new data source or destination for the feature.

**Security & identity**
- No change documented: Microsoft describes no new role, permission or sign-in for conditional coloring.

**Autonomy & actions**
- No change documented: the roadmap describes a change to how tasks are shown, not an action taken on them.

**Change & support**
- In a plan whose members hold different licences, Microsoft 365 and Microsoft 365 Copilot users are listed as view only for Conditional coloring. Expect questions from members about colouring they cannot change, and licence requests that arrive in the Microsoft 365 admin center (controls table, licence row).
- Users can start a 30-day Planner and Project Plan 3 trial from prompts in Planner and then request a licence. Whether they may start trials is the self-service trials row of the controls table.

## Cost and licensing

**Licence.** Conditional coloring is licensed per user. The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists it as **Yes** for Planner Plan 1 and Planner and Project Plan 3, and **View only** for Planner included in Microsoft 365 and for Microsoft 365 Copilot. The same page says Planner and Project Plan 5 reached end of sale on May 1, 2026, and that Plan 5 includes all Planner and Project Plan 3 capabilities. The [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page describes Planner Plan 1 and Planner and Project Plan 3 as separate subscription plans an organisation can purchase.

**Trials.** According to [Understand Planner trials and license assignments](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments), users who follow the prompts in Planner get a 30-day Planner and Project Plan 3 trial at no cost, and at the end can request a Planner and Project Plan 3 licence from their Microsoft 365 administrator. Trial licences are also available for Planner Plan 1.

**Indirect costs.** Admin time to review licence requests, and the cost of any Planner Plan 1 or Planner and Project Plan 3 licences approved as a result.

## Scope

- **Users:** full use for Planner Plan 1 and Planner and Project Plan 3 holders; view only for Planner included in Microsoft 365 and for Microsoft 365 Copilot, per the service description.
- **Teams:** the service description says Teams integration requires a Microsoft Teams licence.
- **Platforms:** Teams and Surface Devices, and Web, as the roadmap item lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Roles:** the self-service trials and purchases setting needs a Global Administrator, according to its page.
- **Plan types:** the service description's Conditional coloring row carries no note saying whether it applies to unified plans, premium plans or both.

## Governance guidance

### Before rollout
- Count which users hold Planner Plan 1 or Planner and Project Plan 3, the licences the service description gives full use of the feature.
- Decide whether users may start Planner trials themselves, and set the product under Self-service trials and purchases in the Microsoft 365 admin center.
- Agree who approves Planner licence requests and on what grounds.

### At rollout
- Tell plan owners that conditional coloring is available to premium Planner licence holders and view only for Microsoft 365 and Microsoft 365 Copilot users.
- Suggest colour conventions for plans shared across teams.

### After rollout
- Review Planner licence requests under Billing > Licenses > Requests in the Microsoft 365 admin center.
- Recheck the Planner service description's feature table, which Microsoft says may change without notice.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Planner conditional coloring</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026). Licence assignment decides who gets full use.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a licence that allows full use of conditional coloring</strong><br><small>User</small><br><small class="controls__note">The service description lists full use for Planner Plan 1 and Planner and Project Plan 3; Microsoft 365 and Microsoft 365 Copilot users are view only, per the service description.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Requests › request › Select a product <a href="https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can start trials or buy a product themselves, per product</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. Microsoft's Project trials page points to this control. Can take up to 72 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductId&gt; -Enabled $False</code> <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available at all (coarse alternative, not specific to conditional coloring)</strong><br><small>Tenant</small><br><small class="controls__note">Removes Planner, not this feature. The cmdlet page applies to basic plans in Teams and web; the Teams block covers the Planner app in Teams.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or plan-level setting for conditional coloring at the time of writing (December 2026); licence assignment is the closest documented lever on who gets the full feature. The Planner availability row is a coarse alternative that removes Planner, not this feature. The Set-PlannerConfiguration page says it applies to basic plans in Teams and web, and points to a separate Project for the web page for premium plans. The self-service setting can take up to 72 hours to take effect, according to its page.

## Open questions

- Does conditional coloring work in unified plans, premium plans or both? The service description row carries no plan-type note. Watch the [service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description).
- Which task fields can a colouring rule use: priority, status, due date, labels, custom fields?
- Will Microsoft add a tenant or plan-level setting to turn conditional coloring off? Watch Message center.
- Does colouring appear in the Planner mobile apps and the SharePoint Planner web part? The roadmap lists Teams and Surface Devices and Web only.
- Will colouring rules be readable or settable through the Planner API in Microsoft Graph?

<!-- rationale
risk: Low. The roadmap describes a visual highlight of existing task details inside a plan, and Microsoft documents no new data access, permission or automated action for it.
cost: Medium. The service description gives full use of Conditional coloring to Planner Plan 1 and Planner and Project Plan 3; Microsoft 365 and Microsoft 365 Copilot users are view only, so wider use means buying those per-user subscriptions.
impact: Medium. Plan members notice it where a colleague with a premium Planner licence sets up colouring; admins may see it as licence requests and trials.
-->

<!-- verifier-findings (2026-12-21, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing, first paragraph / absence: Microsoft Learn does not yet have a page describing how conditional coloring works. | Found: Conditional coloring applies colors to tasks automatically based on rules, such as status, priority, or dates, so important or at-risk work stands out visually. | Fix: Replace the documentation-gap sentence with 'Microsoft Learn describes conditional coloring as applying colors automatically based on rules such as status, priority or dates.' Cite https://learn.microsoft.com/planner/microsoft-planner-feature-details. | Source: https://learn.microsoft.com/planner/microsoft-planner-feature-details
- [contradicted, blocker] Governance controls, closing paragraph; Open questions / absence: Microsoft documents no plan-level setting for conditional coloring. | Found: Rules are stored at the plan level, not per user. Everyone in the plan sees the same conditional coloring results. Update the rule details, or select Delete rule to remove it. | Fix: Replace the closing paragraph's first sentence with 'Microsoft documents no feature-specific tenant-wide switch; users with edit rights and the required premium entitlement can create, edit or delete shared plan-level coloring rules.' Cite https://support.microsoft.com/planner/use-conditional-colors-unified-plans. Narrow the related open question to a tenant-wide switch. | Source: https://support.microsoft.com/planner/use-conditional-colors-unified-plans
- [contradicted, blocker] summary; controls[0].note; controls[1].note; Why it matters; Scope; Governance guidance: At rollout / applicability: Holding the listed premium licence is sufficient for full use of conditional coloring. | Found: Users with edit rights and the required premium entitlement can create, edit, and delete conditional coloring rules. | Fix: Qualify statements that licence assignment alone determines full use with 'Creating, editing or deleting coloring rules also requires edit rights in the plan.' Add https://support.microsoft.com/planner/use-conditional-colors-unified-plans to sources and cite it for this qualification. Leave the service description's quoted entitlement values unchanged. | Source: https://support.microsoft.com/planner/use-conditional-colors-unified-plans
-->
