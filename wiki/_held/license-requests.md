---
kind: "concept"
title: "Self-service license requests: how users ask an admin for a licence, and where it is approved"
slug: "license-requests"
summary: "The Microsoft 365 admin center process through which users ask an administrator for a product licence instead of buying it themselves, and where administrators approve, reject, share or redirect those requests."
created: "2026-12-08"
updated: "2026-12-08"
version: 1
tags: ["license-requests","licensing","m365-admin-center","m365-copilot","admin-controls","cost-management","planner","powershell","self-service-purchases"]
covers: []
sources:
  - title: "Manage self-service license requests in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests"
    kind: "learn"
  - title: "Manage self-service purchases and trials (for admins)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    kind: "learn"
  - title: "Use AllowSelfServicePurchase for the MSCommerce PowerShell module"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "November 2026 announcements"
    url: "https://learn.microsoft.com/partner-center/announcements/2026-november"
    kind: "learn"
  - title: "Understand Planner trials and license assignments"
    url: "https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
related: ["m365-admin-center-new-dedicated-license-requests-page-in-m365-admin-center","planner-task-history","planner-conditional-coloring","licensing","auditing"]
controls:
  - governs: "Whether users can buy or trial a product themselves, which decides whether they buy it or request it"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Self-service trials and purchases > product > Do not allow"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    api:
      kind: "powershell"
      call: "Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductID> -Value \"Disabled\""
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell"
    note: "Set per product. Admin center: Global Administrator. MSCommerce: Global or Billing Administrator. Can take up to 72 hours."
  - governs: "Which users' licence requests are approved or rejected"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Requests > request > Approve"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests"
    api: null
    note: "User Administrator or License Administrator. Unticked users are rejected by Approve x - Reject y."
  - governs: "Which product, and which of its apps and services, an approved user receives"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Requests > request > Select a product > Turn apps and services on or off"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests"
    api: null
    note: "Set during approval. Approval can instead license users through Assign license by adding people to the following security group."
  - governs: "Whether users are sent to the organisation's own request process instead of the built-in queue"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Requests > Connect your request process > Use my organization's request process"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests"
    api: null
    note: "When on, the Requests tab displays no new requests."
  - governs: "Who outside the admin center is asked to decide on a request"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > Requests > Share request > request > Share request"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests"
    api: null
    note: "One request per share. The recipient replies by email; an administrator then approves or denies."
  - governs: "Where admins review and approve or deny Microsoft 365 Copilot licence requests"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "License Requests"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    api: null
    note: "Described in the Microsoft 365 Copilot release notes for September 23, 2026."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-08"
    note: "New concept page explaining self-service license requests, the self-service purchase setting that routes users to them, and where requests are approved."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 59
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "7a2aec66324341f46be5b94c2f3b0bac"
---

## What it is

A self-service license request is a user's request to an administrator for a licence to a Microsoft product, made from inside the product instead of buying it. Microsoft describes it as the route for products whose self-service purchase the organisation has blocked: when a user tries to buy such a product, they can submit a request to the admin, and add the names of colleagues who also need licences.

### How it works

- **Where requests arrive.** Requests appear on the **Requests** tab under **Billing > Licenses** in the Microsoft 365 admin center. The list shows the product, the requester, the date and the status, can be filtered to pending or completed requests, and requests are held for 12 months.
- **Approval assigns the licence.** The approver ticks the users to license, picks the product under **Select a product** where the organisation has more than one, can turn individual apps and services off, and can license users by adding them to a security group. Users receive an email saying the request was approved or denied.
- **Sharing.** An administrator who cannot decide can email a request to someone who can; that person does not need admin centre access, and the administrator then approves or denies it.
- **Your own process.** An organisation can replace the built-in queue with a message and an optional link to its own process, shown to users when they request a licence.
- **Microsoft 365 Copilot.** Microsoft's release notes describe a dedicated **License Requests** page, opened from the admin center's navigation menu, that centralises Microsoft 365 Copilot licence requests and supports sorting, filtering and bulk actions. In Copilot Chat, users who reach a usage limit can request a Microsoft 365 Copilot licence from their admin.

Assigning licences outside the request flow is explained on [Licensing and licence assignment](/concepts/licensing/).

## Why it matters

The request queue is where the decision on who receives a paid product is taken, so it is the point at which licence spend and access are approved. Its counterpart is self-service purchase: Microsoft states that all new products are set by default to allow users to make a self-service purchase, and that an administrator cannot assign or unassign licences in a subscription a user bought. Blocking self-service purchase for a product is what moves users from buying it themselves to asking.

Where the queue is not watched, requests wait and users go without the product; where it is approved in bulk, licences are spent without a check on need. Microsoft also describes requests arriving after a Planner 30-day trial and from Copilot Chat limit notices, so expect volume to follow trials and usage limits as well as blocked purchases ([Planner task history](/features/planner-task-history/) is one example).

## Cost and licensing

Microsoft's license requests page publishes no licence or charge for the request process itself. Approving a request assigns a licence from a product the organisation holds, chosen under **Select a product**; the Planner trials page notes that the approver can see the number of available licences. What happens when no licence is available at approval is not documented on that page.

The cost of each product requested is set on that product's licensing page, not here. Self-service purchases, the route that requests replace, require a payment method at sign-up and renew automatically at the end of the term.

## Risks and limits

- **Scope is self-service products.** Microsoft states its license requests guidance applies only to self-service purchased products and services. Whether the Microsoft 365 Copilot **License Requests** page follows the same rules is not documented.
- **Partial approval rejects the rest.** In the **Approve x - Reject y** action, users left unticked are automatically rejected, and each receives an email saying so.
- **Your own process hides the queue.** With **Use my organization's request process** on, the **Requests** tab displays no new requests; earlier requests stay until approved or declined.
- **Blocking is per product and slow.** Self-service purchase can only be turned off tenant-wide by turning off each product individually, new products allow purchase by default, and a change can take up to 72 hours. A change affects only purchases and trials from then on.
- **History is kept for 12 months.** Requests older than that are not held, so keep your own record if approvals need to be evidenced for longer.
- **Sharing is one at a time.** Only one request can be shared per email.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can buy or trial a product themselves, which decides whether they buy it or request it</strong><br><small>Tenant</small><br><small class="controls__note">Set per product. Admin center: Global Administrator. MSCommerce: Global or Billing Administrator. Can take up to 72 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductID&gt; -Value &quot;Disabled&quot;</code> <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users' licence requests are approved or rejected</strong><br><small>User</small><br><small class="controls__note">User Administrator or License Administrator. Unticked users are rejected by Approve x - Reject y.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Requests › request › Approve <a href="https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which product, and which of its apps and services, an approved user receives</strong><br><small>User</small><br><small class="controls__note">Set during approval. Approval can instead license users through Assign license by adding people to the following security group.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Requests › request › Select a product › Turn apps and services on or off <a href="https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users are sent to the organisation's own request process instead of the built-in queue</strong><br><small>Tenant</small><br><small class="controls__note">When on, the Requests tab displays no new requests.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Requests › Connect your request process › Use my organization's request process <a href="https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who outside the admin center is asked to decide on a request</strong><br><small class="controls__note">One request per share. The recipient replies by email; an administrator then approves or denies.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › Requests › Share request › request › Share request <a href="https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Where admins review and approve or deny Microsoft 365 Copilot licence requests</strong><br><small>User</small><br><small class="controls__note">Described in the Microsoft 365 Copilot release notes for September 23, 2026.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>License Requests <a href="https://learn.microsoft.com/microsoft-365/copilot/release-notes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The request tasks need at least the User Administrator or License Administrator role; a partner acting as Admin On Behalf Of (AOBO) needs a Global Administrator role. Changing self-service settings in the admin center needs Global Administrator; changing them with the MSCommerce module needs Global or Billing Administrator, and Global reader can view them.

The self-service setting decides whether users buy or request; the request controls decide what happens next. How the Microsoft 365 Copilot **License Requests** page relates to the **Requests** tab under **Billing > Licenses** is not documented. The Planner trials page says administrators can turn the option to request a licence on or off in the admin center, but gives no path, so it has no row here.

Microsoft documents no audit event specific to approving a request. The audit log's user administration activities record **Changed user license** when the licence assigned to a user changes.

## What to check

- Review the **Self-service trials and purchases** list and set each product to **Allow**, **Allow for trials only** or **Do not allow**.
- Open **Billing > Licenses > Requests** and clear pending requests, noting which products users ask for.
- Decide whether to use the built-in queue or **Use my organization's request process**, and check the message users see.
- Confirm who holds User Administrator or License Administrator and is expected to approve requests.
- Check whether your tenant shows the **License Requests** page for Microsoft 365 Copilot and who reviews it.
- Before a partial approval, confirm every user to be licensed is ticked.

## Open questions

- Does the Microsoft 365 Copilot **License Requests** page show the same requests as **Billing > Licenses > Requests**, and does **Use my organization's request process** apply to it?
- Where is the setting the Planner trials page describes for turning licence requests on or off, and does it apply to every product?
- Is there a Microsoft Graph or PowerShell interface to list, approve or reject licence requests?
- What happens when a request is approved for a product with no available licences?

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].ui / admin-path: The product and apps control is reached through Billing > Licenses > Requests > request > Select a product > Turn apps and services on or off. | Found: Select all checkboxes, then select Approve. ... If you have more than one product, under Select a product, select the one that you want to use to assign licenses for. ... To deny users access to certain apps and services, expand Turn apps and services on or off | Fix: In controls[2].ui.path and its rendered table cell, insert the approval action before product selection: 'Billing > Licenses > Requests > request > Approve > Select a product > Turn apps and services on or off'. The cited page places Approve (or Approve x - Reject y for partial approval) before Select a product. | Source: https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests
- [contradicted, blocker] Why it matters / behaviour: An administrator cannot assign or unassign licences in a subscription a user bought. | Found: As an admin, you can't assign or unassign licenses for a purchase or trial subscription bought by a user in your organization. However, you can Take over a self-service purchase or trial subscription, and then assign or unassign licenses. | Fix: Replace the clause with 'an administrator cannot assign or unassign licences in a subscription a user bought unless the administrator first takes over the subscription', preserving the exception documented at https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins. | Source: https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].ui / admin-path: The organisation's request process is selected through Billing > Licenses > Requests > Connect your request process > Use my organization's request process. | Found: Select Connect your request process. ... In the Use your request process pane, select the Use my organization's request process check box. | Fix: Include the intervening pane heading in controls[3].ui.path and its rendered table cell: 'Billing > Licenses > Requests > Connect your request process > Use your request process > Use my organization's request process'. This is an omitted pane heading, not a missing choice. | Source: https://learn.microsoft.com/microsoft-365/commerce/licenses/manage-license-requests
-->
