---
kind: "concept"
title: "Teams Premium: who needs the add-on licence, and what does it unlock?"
slug: "teams-premium"
summary: "Teams Premium is a per-user add-on licence that unlocks advanced Teams meeting, calling, branding and admin features on top of a Teams licence. Administrators use it to decide which organisers, users and admins get those features, and what that costs."
created: "2026-11-26"
updated: "2026-12-16"
version: 3
tags: ["teams-premium","teams","licensing","meeting-controls","meeting-templates","queues-app","cost-management","license-requests","self-service-purchases","m365-admin-center"]
covers: []
sources:
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Manage Teams Premium for your organization"
    url: "https://learn.microsoft.com/microsoftteams/teams-premium-dashboard"
    kind: "learn"
  - title: "Teams Premium feature usage report"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-premium-usage-report"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "user: assignLicense"
    url: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    kind: "learn"
  - title: "group: assignLicense"
    url: "https://learn.microsoft.com/graph/api/group-assignlicense?view=graph-rest-1.0"
    kind: "learn"
  - title: "Manage self-service purchases and trials (for admins)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    kind: "learn"
  - title: "Use AllowSelfServicePurchase for the MSCommerce PowerShell module"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell"
    kind: "learn"
  - title: "Microsoft Teams Premium"
    url: "https://www.microsoft.com/en-us/microsoft-teams/premium"
    kind: "docs"
related: ["meeting-policy","intelligent-recap","license-requests","licensing","microsoft-teams-advanced-collaboration-analytics-for-gcc","microsoft-teams-queues-app-on-teams-mobile"]
controls:
  - governs: "Which users hold a Teams Premium licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id | userPrincipalName}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    note: "At least License Administrator or User Administrator. The request body property addLicenses carries the Teams Premium skuId. Assignment can take up to 24 hours."
  - governs: "Teams Premium licences assigned to users or groups by product"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{id}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/group-assignlicense?view=graph-rest-1.0"
    note: "Up to 20 users or groups at a time in the panel. The Graph call supports Directory Writers, Groups Administrator, License Administrator or User Administrator; addLicenses carries the skuId."
  - governs: "Whether users can start self-service trials or purchases of Teams Premium"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Self-service trials and purchases > product > Allow / Allow for trials only / Do not allow"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    api:
      kind: "powershell"
      call: "Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductID> -Value \"Disabled\""
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell"
    note: "UI needs Global Administrator; PowerShell needs Global or Billing Administrator. Existing trials and purchases are not affected. Up to 72 hours to apply."
  - governs: "Approval of users' Teams Premium licence requests"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams Premium > Licenses > License requests"
      docs: "https://learn.microsoft.com/microsoftteams/teams-premium-dashboard"
    api: null
    note: "Approve or reject each request on this tab."
confidence: "high"
dependents: 46
changes:
  - date: "2026-11-26"
    note: "New concept page: how Teams Premium licensing works per feature and role, what it costs, and where licence assignment and self-service trials are controlled."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 9 of 91 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: intelligent recap also accepts a Microsoft Copilot licence; discovery trial limits; AOBO partner role; feature configuration wording; self-service trial check; removed town hall licensing implication and two answered open questions."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 105 statements confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 90 statements confirmed"
  - date: "2026-12-16"
    note: "Re-checked against Microsoft Learn: adds licence recommendations on the dashboard, the trials-only self-service option, Graph roles for group assignment and a check for unconfigured features."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 115 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-25"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 115
  confirmed: 113
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "5ff0712a748d69462bd38ba97edc8075"
---

## What it is

Teams Premium is an add-on licence for Microsoft Teams: a per-user subscription that unlocks advanced meeting, calling and admin features on top of a user's existing Teams licence. It does not replace that licence; Microsoft states that users must hold both a Teams licence and a Teams Premium licence for the features to work.

### How the licence is checked

Teams checks each user's licence and meeting role feature by feature, so who needs the licence depends on the feature:

| Feature type | Who needs Teams Premium | Who benefits |
|---|---|---|
| Organiser-based (for example meeting templates, meeting themes, watermarking, who can record and transcribe, end-to-end encryption) | The meeting organiser | Attendees too, but only during the meeting |
| Attendee- or user-based (for example AI-generated notes and tasks, custom organisation backgrounds, the Queues app) | Each user | Only the licensed user |
| Admin-based (for example advanced collaboration analytics) | The Teams admin | Admins |

A delegate who creates meetings for a licensed organiser does not need a licence of their own for organiser-based features to work. Some AI features also accept another licence; see [Intelligent recap](/concepts/intelligent-recap/).

### Licence and configuration are separate steps

Assigning the licence makes a user eligible. Microsoft states that many Teams Premium features need an admin to configure them in the Teams admin center first, including end-to-end encryption, watermarks, sensitivity labels, organisation backgrounds and themes, and custom meeting templates. The **Teams Premium** dashboard in the Teams admin center brings licences, licence requests, usage reports and a feature advisor together; the feature advisor names, for each feature you must configure, the admin policy that controls it (often a [Teams meeting policy](/concepts/meeting-policy/)).

Since 1 April 2026 some features that were previously only in Teams Premium are included with Teams Enterprise. Licences bought before that date keep all the features they included until they expire.

## Why it matters

Teams Premium is how an organisation decides who gets the protected, branded and AI-assisted meeting features, and what it pays for them. Because organiser-based features reach every attendee during the meeting, licensing the people who run sensitive or large meetings covers those meetings without licensing the audience. Attendee-based features work the other way: they benefit only the licensed user, so licensing attendees does nothing for organiser-based features in meetings an unlicensed colleague organises.

For many features the licence alone changes nothing a user sees until an admin configures the governing policy, so a tenant can pay for features nobody can use; the feature advisor marks these "Not enabled". The 1 April 2026 change also means older guidance may name Teams Premium for a feature that no longer needs it: check the current comparison on the licensing page before buying for one feature.

## Cost and licensing

- **Licence:** per user, as a subscription. Each user also needs an Office 365 or Microsoft 365 subscription and a Teams licence.
- **Price:** Microsoft's US product page lists Teams Premium at $10.00 user/month, paid yearly. Prices for other markets and agreements are not on that page.
- **Where it is sold:** through all Microsoft purchasing channels (EA, EAS, CSP, Web Direct and both MCA routes), to commercial, worldwide public sector, EDU, GCC, GCC High, DoD and non-profit tenants.
- **Further prerequisites:** the Queues app also requires a Teams Phone licence. Sensitivity labels for meetings are available only to Teams Premium users with Microsoft 365 E5, E5 Compliance, F5 Compliance or F5 Security + Compliance.
- **Tenant-wide requirement:** advanced collaboration analytics requires Teams Premium licences assigned to each user in the tenant, not only to the admins who read it.
- **Trials:** admins can start a 30-day discovery trial from the Teams Premium dashboard and assign 25 licences during it; it is unavailable if the tenant has a paid Teams Premium subscription or has already used it. Users can start a 60-day self-service trial without payment information; self-service trials are not available to Government or EDU customers.
- **Not Teams Rooms Pro:** Teams Rooms Pro licences are for Teams Rooms devices; Microsoft states the two licences don't overlap features.

## Risks and limits

- **Trial expiry has no grace period.** When trial licences expire, licensed users lose all Teams Premium functionality at once; uploaded templates and meeting backgrounds stay in the tenant but are greyed out and unusable until paid licences are assigned.
- **Users can trial or buy it themselves.** All new products are set by default to allow self-service purchase. Admins can't assign or unassign licences on a subscription a user bought until they take it over, so licences can sit outside central assignment.
- **Blocking is not retroactive.** Changing the self-service setting does not affect existing trials or purchases, and the change can take up to 72 hours.
- **Assignment is not instant.** A Teams Premium licence assignment can take up to 24 hours to take effect.
- **Letting every licence lapse removes admin management.** Admins can manage Teams Premium features only while the tenant has at least one user with an active Teams Premium licence.
- **Analytics licensing scales with the tenant.** Buying for advanced collaboration analytics means licensing every user, a different budget from licensing organisers.
- **Usage reporting is limited.** The Teams Premium feature usage report is not available in GCC, GCC High or DoD, and its latest data can take up to four days to appear.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Teams Premium licence</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. The request body property addLicenses carries the Teams Premium skuId. Assignment can take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id | userPrincipalName}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Teams Premium licences assigned to users or groups by product</strong><br><small>Group</small><br><small class="controls__note">Up to 20 users or groups at a time in the panel. The Graph call supports Directory Writers, Groups Administrator, License Administrator or User Administrator; addLicenses carries the skuId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{id}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/group-assignlicense?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can start self-service trials or purchases of Teams Premium</strong><br><small>Tenant</small><br><small class="controls__note">UI needs Global Administrator; PowerShell needs Global or Billing Administrator. Existing trials and purchases are not affected. Up to 72 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Allow / Allow for trials only / Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductID&gt; -Value &quot;Disabled&quot;</code> <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Approval of users' Teams Premium licence requests</strong><br><small>User</small><br><small class="controls__note">Approve or reject each request on this tab.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams Premium › Licenses › License requests <a href="https://learn.microsoft.com/microsoftteams/teams-premium-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Assigning licences in the Microsoft 365 admin center needs at least the License Administrator or User Administrator role. Changing the self-service setting in the admin centre needs Global Administrator; through the MSCommerce module it needs Global or Billing Administrator. Partners acting as Admin On Behalf Of a customer need Global Administrator for both.
- The MSCommerce product list names Teams Premium as "Teams Premium Introductory Pricing" (ProductId CFQ7TTC0RM8K), with trials without a payment method enabled, so the `OnlyTrialsWithoutPaymentMethod` value can allow trials while blocking purchases. The setting is per product: blocking Teams Premium does not block other products.
- Licence requests can also reach the Microsoft 365 admin center; see [Self-service license requests](/concepts/license-requests/).
- Licence assignment decides eligibility only. The dashboard's **Feature advisor** tab lists the features you must configure, names the governing policy for each and shows whether it is enabled for no, some or all Teams Premium users. On the **Licenses** tab, the **Recommendations** table suggests users who would benefit from a licence.
- The **Teams Premium feature usage** report (Teams admin center > Analytics & reports > Usage reports > View reports > Teams Premium feature usage) counts users reached and meetings that used a Teams Premium feature. Viewing it needs global admin, global reader or Teams service admin.

## What to check

- Open the Teams Premium dashboard in the Teams admin center and review licensed users and available licences.
- Review the self-service trials and purchases setting for Teams Premium and choose Allow, Allow for trials only or Do not allow.
- Check the Licenses page in the Microsoft 365 admin center for Teams Premium licences held through user-started trials or purchases.
- Confirm that organisers of templated and sensitive meetings hold the licence, since organiser-based features follow the organiser.
- Review pending requests on the dashboard's License requests tab.
- Open the Feature advisor and configure, or stop paying for, features marked Not enabled.
- Count every user in the tenant before buying Teams Premium for advanced collaboration analytics.

## Open questions

- Does a tenant with licences bought before 1 April 2026 see the transferred features listed under both licences in the admin centre?
- What happens to a Premium-only policy setting, such as watermarking, assigned to a user whose Teams Premium licence lapses?
- Is there a Microsoft Graph or PowerShell route for approving the licence requests shown on the Teams Premium dashboard?

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What to check: Check the Licenses page / admin-path: The Microsoft 365 admin center Licenses page is the documented admin route for checking Teams Premium licences held through user-started purchases. | Found: Searched: 'Teams Premium self-service purchases trials Licenses page Microsoft 365 admin center'; read licensing, assign-licenses and manage-self-service-purchases-admins. Licenses is stated for trials; the purchase guide gives Billing > Your products > Products > Self-service. | Fix: Replace the checklist bullet with 'Check the Licenses page in the Microsoft 365 admin center for Teams Premium licences held through user-started trials.' Remove 'or purchases': the Teams Premium licensing page supports the trial route, not the purchase extension. The documented purchase-review route is Microsoft 365 admin center > Billing > Your products > Products > Self-service > product > Users, at https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins .
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: How the licence is checked; sources / licensing: Some AI features accept another licence instead of Teams Premium. | Found: You must assign a Teams Premium license or Microsoft Copilot license to your users. | Fix: Add the Microsoft pages relied on but missing from sources: https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings ; https://learn.microsoft.com/microsoftteams/enhanced-teams-experience ; https://learn.microsoft.com/microsoftteams/advanced-collaboration-analytics ; https://learn.microsoft.com/microsoftteams/watermark-meeting-content-video ; https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests . | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings
- [supported, minor] What it is: Licence and configuration / applicability: Microsoft lists sensitivity labels among features needing Teams admin center configuration. | Found: Teams Premium features that require admin configuration in the Teams admin center before users can access the feature: Adding sensitivity labels. | Fix: After the configuration sentence add: 'The licensing page lists adding sensitivity labels under Teams admin center configuration, but the admin overview directs administrators to the Microsoft Purview portal to turn labels on or off.' Cite https://learn.microsoft.com/microsoftteams/enhanced-teams-experience , whose Sensitivity labels row says 'Yes, use the Microsoft Purview portal to turn labels on or off.' | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
- [supported, minor] Cost and licensing: Tenant-wide requirement; Risks and limits; What to check / licensing: Advanced collaboration analytics requires Teams Premium assigned to every user in the tenant. | Found: Customers must acquire and assign Teams Premium licenses to each user in their tenant for its use of Advanced collaboration analytics. | Fix: After the tenant-wide requirement add: 'Microsoft's advanced collaboration analytics page instead requires a Teams Premium licence for each user you want to receive insights about; its wording differs from the licensing page.' Cite https://learn.microsoft.com/microsoftteams/advanced-collaboration-analytics . Replace the risk sentence with 'The licensing page specifies every user for advanced collaboration analytics, while the feature page specifies each user you want insights about.' Replace the final checklist bullet with 'Compare the licensing page's tenant-wide requirement with the feature page's per-insights-user wording before buying for advanced collaboration analytics.' | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
- [supported, minor] Governance controls: Teams Premium feature usage report path / admin-path: The report is at Teams admin center > Analytics & reports > Usage reports > View reports > Teams Premium feature usage. | Found: In the left navigation of the Microsoft Teams admin center, select Analytics & reports > Usage reports. On the View reports tab, under Report, select Teams Premium feature usage. | Fix: Include the omitted Report heading: 'Teams admin center > Analytics & reports > Usage reports > View reports > Report > Teams Premium feature usage'. | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-premium-usage-report
- [contradicted, minor] What to check: Open the Feature advisor; Governance controls table / consistency: Every control the checklist tells readers to configure is represented in the governance table. | Found: Checklist: 'Open the Feature advisor and configure, or stop paying for, features marked Not enabled.' Table: user licence assignment, product-based assignment, self-service trials and purchases, and licence-request approval; no feature-configuration row. | Fix: The Feature advisor checklist step has no table row for feature configuration. Replace it with 'Use the Feature advisor's Not enabled status when reviewing which users should retain their licences.' This narrows the step to the existing licence-assignment control without adding a row.
-->
