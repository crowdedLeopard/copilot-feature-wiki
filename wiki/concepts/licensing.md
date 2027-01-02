---
kind: "concept"
title: "Licensing and licence assignment: which users get which Microsoft 365 product?"
slug: "licensing"
summary: "A per-user licence is a named person's right to use the included services. Administrators assign licences directly or by group to decide who gets a product, and its features, and how many licences are used."
created: "2026-11-28"
updated: "2026-12-25"
version: 3
tags: ["licensing","m365-admin-center","admin-controls","powershell","microsoft-graph","cost-management","entra-id"]
covers: []
sources:
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Assign or unassign licenses to a group in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-group-licenses"
    kind: "learn"
  - title: "user: assignLicense"
    url: "https://learn.microsoft.com/graph/api/user-assignlicense"
    kind: "learn"
  - title: "group: assignLicense"
    url: "https://learn.microsoft.com/graph/api/group-assignlicense"
    kind: "learn"
  - title: "Manage self-service purchases and trials (for admins)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    kind: "learn"
  - title: "Block unauthorized self-service sign-ups and purchases"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    kind: "learn"
  - title: "Understand subscriptions and licenses in Microsoft 365 for business"
    url: "https://learn.microsoft.com/microsoft-365/commerce/licenses/subscriptions-and-licenses"
    kind: "learn"
  - title: "View Microsoft 365 licenses and services with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/view-licenses-and-services-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Copilot Studio licensing and Copilot Credits"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management"
    kind: "learn"
  - title: "Copilot Pages and Notebooks admin configuration"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Assign policies to users and groups in Microsoft Teams"
    url: "https://learn.microsoft.com/MicrosoftTeams/teams-policies"
    kind: "learn"
  - title: "Manage groups in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/api/resources/groups-overview"
    kind: "learn"
  - title: "Step 5: License Users"
    url: "https://learn.microsoft.com/microsoft-365/education/deploy/license-users"
    kind: "learn"
  - title: "Microsoft 365 services, plans, programs, licenses, and subscriptions"
    url: "https://learn.microsoft.com/microsoft-365/commerce/plan-subscription-model-reference"
    kind: "learn"
related: ["copilot-credits","teams-premium","usage-reports","license-requests"]
controls:
  - governs: "Which users hold a licence for a product (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator."
  - governs: "Which groups' members receive a licence (group-based licensing)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-group-licenses"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{id}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/group-assignlicense"
    note: "Groups Administrator, License Administrator or User Administrator. Nested groups are not supported. The request body sets addLicenses to assignedLicense objects that specify the licences to add."
  - governs: "Which apps and services (service plans) within a licence are turned on"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses > Turn apps and services on or off"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id | userPrincipalName}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/user-assignlicense"
    note: "The request body sets disabledPlans on each assignedLicense in addLicenses."
  - governs: "Usage location an account needs before a licence can be assigned"
    scope: "user"
    ui:
      surface: "Azure portal"
      path: "Active Directory > Users > user account > Profile > Contact info > Country or region"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    api:
      kind: "powershell"
      call: "Update-MgUser -UserId $userUPN -UsageLocation $userLoc"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "An ISO 3166-1 alpha-2 country code. Under group-based licensing, users without one inherit the tenant location."
  - governs: "Whether users can buy or start a trial of a product themselves (self-service purchase)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Self-service trials and purchases > product > Allow, Allow for trials only or Do not allow"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    api:
      kind: "powershell"
      call: "Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    note: "Set per product. Global Administrator in the admin centre. Changes can take up to 72 hours."
confidence: "high"
dependents: 239
changes:
  - date: "2026-11-28"
    note: "New page: how licences, service plans and direct or group-based assignment decide who gets a Microsoft 365 product, with the controls for each."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Corrected minor findings: noted the Graph restriction of group-based licensing to security-enabled groups, named the Products tab for self-service purchases, sharpened the open question on group-licensing prerequisites, removed an unbacked checklist item and added sources."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-25"
    note: "Corrected the definition: a per-user licence is a named person's right to use the included services, not the only licensing model. Removed a checklist item with no matching control row."
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 82
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8e60193ba8a5e217bf6a2255944000c1"
---

## What it is

A **per-user licence** is a named person's right to use the included services. Microsoft states that users can't use any Microsoft 365 services until their account has been assigned a licence from a licensing plan, so whether a person gets a product, and the features that come with it, follows from the licences their account holds.

An organisation buys a **subscription** to a product (Microsoft 365 E5, for example) with a number of licences, and an administrator assigns those licences to people. Each licence carries **service plans**: the individual apps and services inside the product, which can be turned on or off for each assignment. Some services, such as Sway, are assigned to users automatically. The many briefings in this wiki that say a feature needs a particular licence all point back to this mechanism.

### Two ways to assign

| Route | How it works | When errors show |
|---|---|---|
| Direct | The licence is assigned to the user account | Immediately |
| Group-based | The licence is assigned to a security group, mail-enabled group or Microsoft 365 group, and its members receive it | Later: the failure is recorded on the user object and surfaced in the admin portal |

Microsoft's admin-center guidance lists security groups, mail-enabled groups and Microsoft 365 groups. Its [Graph group overview](https://learn.microsoft.com/graph/api/resources/groups-overview) restricts group-based licensing to security groups and Microsoft 365 groups with securityEnabled set to true.

A user can hold licences by both routes at once. Before a licence can be assigned, the account needs a **usage location** (a country or region code), because some Microsoft 365 services aren't available in every country or region.

Users can also get licences outside central assignment, through **self-service purchases and trials** of products they buy themselves.

## Why it matters

Licence assignment is where an organisation decides who gets a product and, with it, the features Microsoft adds to that product. Several briefings in this wiki find no separate switch for a licensed feature, which leaves the list of licence holders as the audience control they can document. Turning off a service plan narrows what one licence delivers without removing the licence.

It is also where spend is decided. When a licensed group has more members than there are available licences, the members over the count are listed with a "Not enough licenses" error until licences are bought or freed. Self-service purchase is a second route that bypasses central assignment: Microsoft states that by default all new products are set to allow users to make a self-service purchase.

## Cost and licensing

What licensing costs is the licences themselves, bought per product subscription. Microsoft's PowerShell guidance gives the number of available licences in each plan as ActiveUnits - WarningUnits - ConsumedUnits, read with `Get-MgSubscribedSku`. Where there are not enough licences for everyone selected, Microsoft notes that you might have to buy more. Deleting a user account makes its licence immediately available to assign to someone else.

The **Licenses** page can show one total across all subscriptions for the same product, while the **Your products** page shows a row for each subscription. Prices belong to each product, not to this mechanism: see the product's own page, such as [Teams Premium](/concepts/teams-premium/). Usage-based charges, such as agents billed in Copilot Credits, are a separate meter explained at [Copilot Credits](/concepts/copilot-credits/).

Self-service purchases require a payment method at sign-up and automatically renew at the end of the subscription term. The admin centre shows each one's purchase price and assigned users.

## Risks and limits

- **Removing a licence affects data, not only features.** Exchange Online data is held for 30 days after the licence is removed, then deleted and can't be recovered, apart from content that matches retention labels. The mailbox is also no longer searchable with Content Search or eDiscovery (Premium).
- **Nested groups receive nothing.** Group-based licensing doesn't support nested groups; only users in the first-level group are assigned licences.
- **Moving users in the wrong order cuts access.** A user removed from one licensed group before being added to the next is unlicensed until processing finishes, which can take longer in large tenants.
- **One failing product can stop the rest.** If a group has several products and one fails (insufficient licences, conflicts or dependencies), the others in that group might not be assigned either.
- **Add-ons fail without their prerequisite.** Some add-on products require a prerequisite service plan; assigned alone to a group, licensing fails.
- **Conflicting service plans block assignment.** A product received by group can conflict with service plans in a product assigned directly.
- **Usage location defaults to the tenant's.** Under group-based licensing, users without a usage location inherit the tenant's location, which may not be where they work.
- **Large groups are slow.** Assigning or changing licences for a group of around 100,000 users can take a long time under high load.
- **Self-service subscriptions sit outside central control.** Admins can't assign or unassign licences for a subscription a user bought until they take it over. Blocking is per product, with no single tenant-wide command, and can take up to 72 hours.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a licence for a product (direct assignment)</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups' members receive a licence (group-based licensing)</strong><br><small>Group</small><br><small class="controls__note">Groups Administrator, License Administrator or User Administrator. Nested groups are not supported. The request body sets addLicenses to assignedLicense objects that specify the licences to add.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/manage-group-licenses" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{id}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/group-assignlicense" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps and services (service plans) within a licence are turned on</strong><br><small>User</small><br><small class="controls__note">The request body sets disabledPlans on each assignedLicense in addLicenses.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses › Turn apps and services on or off <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id | userPrincipalName}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/user-assignlicense" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Usage location an account needs before a licence can be assigned</strong><br><small>User</small><br><small class="controls__note">An ISO 3166-1 alpha-2 country code. Under group-based licensing, users without one inherit the tenant location.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Active Directory › Users › user account › Profile › Contact info › Country or region <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgUser -UserId $userUPN -UsageLocation $userLoc</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can buy or start a trial of a product themselves (self-service purchase)</strong><br><small>Tenant</small><br><small class="controls__note">Set per product. Global Administrator in the admin centre. Changes can take up to 72 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Allow, Allow for trials only or Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductId&gt; -Enabled $False</code> <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Assigning licences to users needs at least License Administrator or User Administrator; for groups, Groups Administrator also qualifies. The Microsoft Graph assignLicense operations need the LicenseAssignment.ReadWrite.All permission at least, and in delegated use a role such as License Administrator, User Administrator or Directory Writers. Changing the self-service purchase setting in the admin centre needs Global Administrator.

**How they interact.** The licence decides whether a product reaches a user; settings inside each product, such as Copilot or Teams policies, then decide what the user can do with it, and are covered on those products' pages.

**Watching.** Each product's **Errors & Issues** tab under **Billing > Licenses** lists users who didn't receive a licence and why, and **Reprocess** retries the assignment. Self-service purchases are listed under **Billing > Your products > Products**, filtered to **Self-service**.

## What to check

- Review which users and groups hold each licence a pending feature depends on, under **Billing > Licenses**.
- Find member accounts with no usage location and set one before relying on group-based licensing.
- Check licensed groups for nested groups, whose members are not licensed.
- Review the **Self-service trials and purchases** setting for each product you buy centrally.

## Open questions

- Which current licensing prerequisite applies to group-based licensing? The Microsoft 365 admin-center group-licensing article gives none, while Microsoft's [education deployment guidance](https://learn.microsoft.com/microsoft-365/education/deploy/license-users) lists a paid or trial Microsoft Entra Basic subscription or Office 365 Enterprise E3 or Office 365 A3 and above.
- When Microsoft adds a feature to an existing product, does it arrive with its own service plan that can be turned off, or inside an existing plan? Microsoft documents no general rule.

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is, first paragraph / licensing: Microsoft states that users cannot use any Microsoft 365 services until their account has been assigned a licence from a licensing plan. | Found: Users can't use any Microsoft 365 services until their account has been assigned a license from a licensing plan. | Fix: Replace that sentence with 'For a service that requires a per-user licence, the required licence must be assigned to the user's account.' The already-cited https://learn.microsoft.com/microsoft-365/commerce/plan-subscription-model-reference qualifies the older PowerShell wording: 'Device-based, capacity, and usage-based services follow their own licensing and access rules; they don't all require a separate user-license assignment.' | Source: https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell
- [supported, minor] controls[1].ui / admin-path: Group licence assignment is at Microsoft 365 admin center > Billing > Licenses > Assign licenses. | Found: Go to the Billing > Licenses page. 3. On the Licenses page, select Assign licenses. 4. In the side panel, search for the group that you want to assign licenses to, then select the name from the dropdown list. | Fix: Extend controls[1].ui.path and the matching rendered row to 'Billing > Licenses > Assign licenses > group > subscription > Assign licenses', following https://learn.microsoft.com/microsoft-365/admin/manage/manage-group-licenses. The existing path reaches the correct panel but stops before choosing the group and subscription. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/manage-group-licenses
- [supported, minor] Open questions, first bullet / licensing: Microsoft's cited education deployment guidance lists paid or trial Microsoft Entra Basic or Office 365 Enterprise E3 or Office 365 A3 and above as group-licensing prerequisites. | Found: To use group-based licensing, you must have one of the following licenses: 1.1. Paid or trial subscription for Microsoft Entra Basic 1.2. Paid or trial edition of Office 365 Enterprise E3 or Office 365 A3 and above | Fix: Replace the first Open questions bullet with 'Which current licensing prerequisite applies to group-based licensing? The Microsoft 365 admin-center group-licensing article gives none; indexed education guidance lists paid or trial Microsoft Entra Basic or Office 365 Enterprise E3 or Office 365 A3 and above, but its current replacement lists no licensing prerequisite.' Keep the existing education link. The quoted passage was returned by Learn search; fetching the URL opened Step 7 - License users, which omits it. | Source: https://learn.microsoft.com/microsoft-365/education/deploy/license-users
-->
