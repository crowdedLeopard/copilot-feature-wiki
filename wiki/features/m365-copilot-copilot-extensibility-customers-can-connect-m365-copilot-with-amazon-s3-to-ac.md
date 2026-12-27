---
title: "Microsoft 365 Copilot: Amazon S3 connector indexes S3 bucket files for Copilot and search"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-amazon-s3-to-ac"
roadmapId: 513285
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "An Amazon S3 Copilot connector indexes files from S3 buckets for Copilot, Copilot Search and Microsoft Search. Nothing happens until an admin creates a connection, but indexed content is visible to every Microsoft 365 user in its audience."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Per the Copilot connectors prerequisites page, any Microsoft 365 plan gets synced connector content in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7, and connector grounding is included with no extra charges."
audiences: ["m365-admin","security","service-owner"]
tags: ["m365-copilot","copilot-connectors","copilot-search","oversharing","multicloud","declarative-agents","licensing","m365-admin-center"]
sources:
  - title: "Amazon S3 connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-overview"
    kind: "learn"
  - title: "Deploy the Amazon S3 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-deployment"
    kind: "learn"
  - title: "Troubleshoot issues with the Amazon S3 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-troubleshooting"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 513285"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513285"
    kind: "roadmap"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-egnyte-to-colla","m365-copilot-copilot-extensibility-adminx-pre-setup-guides-editability-actionable-errors-a","declarative-agents"]
controls:
  - governs: "Whether an Amazon S3 connection is created in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Amazon S3 > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-deployment"
    api: null
    note: "AI administrator per the connector prerequisites page; the deployment page says Microsoft 365 tenant admin. Needs AWS Access Key ID and Secret Access Key."
  - governs: "Which S3 buckets the connection indexes"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Amazon S3 > Custom setup > Customize content settings > Content filter > Bucket name"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-deployment"
    api: null
    note: "Default is All buckets. The IAM user's AWS permissions also limit what can be read."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. AI administrator required."
  - governs: "Item-level access to indexed S3 content based on S3 permissions"
    scope: "app"
    ui: null
    api: null
    note: "The connector supports only Visible to Everyone; all indexed content is visible to Microsoft 365 users."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-12-05"
    note: "New briefing: Amazon S3 Copilot connector, its Visible to Everyone permission limit, bucket filter, staged rollout and licensing."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: removed the unsupported statement on where AWS crawl charges are billed; added the troubleshooting page's full-crawl-only note; completed the create and bucket-filter admin paths."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 92 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 92
  confirmed: 91
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "70236fdab1de4b82d26403af7822022a"
---

## What's changing

Microsoft 365 Copilot can index files held in Amazon S3 buckets through the Amazon S3 Copilot connector, so that Microsoft 365 Copilot, Copilot Search and Microsoft Search return S3 content with reference links. It is a synced connector: it crawls the buckets and indexes content into Microsoft 365 on a schedule (by default an incremental crawl every 15 minutes and a full crawl every day). The deployment page documents incremental and full crawls, but Microsoft's [troubleshooting page](https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-troubleshooting) says the Amazon S3 connector supports only full crawl; confirm the available schedule in your tenant.

Nothing reaches users until an administrator creates a connection in the Microsoft 365 admin center and supplies an AWS Access Key ID and Secret Access Key for an IAM (AWS Identity and Access Management) user. The connector indexes the full text of Microsoft Office, OpenDocument, text-based, PDF, email, image and ZIP files. For files larger than 20 MB, and for audio, video and other unsupported formats, only metadata is indexed. It indexes general-purpose buckets only, does not index files in Glacier Flexible Retrieval or Glacier Deep Archive, and indexes only the latest version of each object. Developers can also use the connection as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit.

The defining limit is permissions. Microsoft states that, due to current API restrictions, the connector supports only the **Visible to Everyone** permission and all content it indexes is visible to Microsoft 365 users. The same overview page also lists among the connector's benefits that it "respects configured permissions"; the permissions section and the deployment page's default values both say content is visible to everyone, and this briefing plans on that.

The roadmap item is Launched, in General Availability, with a target date of December CY2025, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

This connector does not carry S3's own access model into Microsoft 365. Whatever the IAM user can read and the bucket filter includes becomes searchable and summarisable by every user the connection is rolled out to, whatever bucket policies or ACLs (access control lists) guard it in AWS. A bucket of HR, finance or customer files that is properly restricted in S3 becomes an oversharing problem as soon as it is indexed.

If nobody acts, nothing changes: there is no connection until an administrator creates one. The decision is which buckets are safe to show to everyone, and whether to hold results to a pilot group first. The connector starts indexing as soon as the connection is created, and the default is to include all buckets, so the bucket choice belongs at setup, not afterwards.

## Risk assessment

**Data exposure**
- The connector supports only Visible to Everyone, so every indexed object is visible to Microsoft 365 users in the rollout audience. The controls are the bucket filter under Custom setup, the IAM user's read rights in AWS and staged rollout.
- The default for Include/exclude buckets is All. Accepting the defaults indexes every general-purpose bucket the credentials can read.
- Pausing crawls does not withdraw content: Microsoft states that a paused connection's data continues to be searchable. To stop indexing items, the manage page says to delete the connection and create a new one with an exclusion filter.

**Security & identity**
- The connection authenticates with Amazon Signature V4 using an Access Key ID and Secret Access Key. Microsoft recommends a dedicated IAM user with the AmazonS3ReadOnlyAccess permission; whatever that user can read is in scope for indexing, so its AWS permissions are part of the Microsoft 365 data boundary.

**Autonomy & actions**
- The connector's documented capabilities are crawling and indexing S3 objects and returning them in Copilot and search with reference links. Developers can also add it as a knowledge source to declarative agents, so review which agents reference the connection.

**Change & support**
- A permanent crawl failure marks the connection Failed and posts a notification under Issues in Service health; data indexed before the failure stays searchable.
- Results carry the connection's display name (default Amazon S3), which also acts as a content source filter for users.

## Cost and licensing

**Licence.** The Copilot connectors prerequisites page sets out what each licence gets from a synced connector: any Microsoft 365 plan gets the content in Microsoft Search; Microsoft 365 with the Microsoft 365 Copilot add-on, or Microsoft 365 E7, adds Copilot grounding and agents; Microsoft 365 with a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go, gets agents only, with no Copilot grounding.

**Charges.** The same page states that indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and that where an organisation has Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply. For usage billing rates (agents under Copilot Studio or pay-as-you-go), it points to Copilot Studio's Billing rates and management page.

**A conflicting statement.** The Microsoft Copilot Search FAQ says Copilot connectors are licensed separately and may require Microsoft 365 E5, Microsoft Viva or additional capacity units depending on the volume and type of data indexed, and that customers with eligible licences such as Microsoft 365 E5 are entitled to unlimited index quota. The two pages disagree; confirm with your Microsoft account team before indexing large buckets.

**Indirect costs.** Admin time to vet bucket contents, create and maintain the IAM user, and run a staged pilot. Check potential AWS crawl costs with your AWS billing owner.

## Scope

- **Users:** Microsoft 365 users in the connection's audience see S3 results; Copilot grounding goes to users licensed as the prerequisites table describes (Microsoft 365 Copilot add-on or Microsoft 365 E7).
- **Roles:** the prerequisites, staged rollout and manage pages require the AI administrator role. The Amazon S3 deployment page says you must be a Microsoft 365 tenant admin.
- **AWS prerequisites:** an Access Key ID and Secret Access Key with read permissions to the bucket; the IAM user must have the AmazonS3ReadOnlyAccess policy attached.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), web, per the roadmap record.
- **Out of scope:** files outside general-purpose buckets, Glacier Flexible Retrieval and Glacier Deep Archive objects, and earlier object versions.

## Governance guidance

### Before rollout
- Inventory the S3 buckets the intended IAM user can read and mark each as safe or unsafe to show to every user in the planned audience.
- Create a dedicated IAM user with AmazonS3ReadOnlyAccess and tailored permissions, as Microsoft recommends, limited in AWS to the approved buckets.
- Decide the pilot group for staged rollout (up to 100 users and 15 Microsoft 365 groups).

### At rollout
- Choose Custom setup and select the approved buckets in Bucket name instead of accepting the default of all buckets.
- Use Preview data to check what the connection retrieves before choosing Create.
- Turn on Rollout to limited audience and add the pilot group.

### After rollout
- Widen or end the staged rollout from Your Connections once the pilot has found nothing that should not be visible.
- Check the Connection state column on Your Connections and Service health Issues for a Failed connection.
- Review the approved buckets when new kinds of files start landing in them, because the connection keeps crawling them (incremental crawl every 15 minutes by default).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Amazon S3 connection is created in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator per the connector prerequisites page; the deployment page says Microsoft 365 tenant admin. Needs AWS Access Key ID and Secret Access Key.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Amazon S3 › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which S3 buckets the connection indexes</strong><br><small>App</small><br><small class="controls__note">Default is All buckets. The IAM user's AWS permissions also limit what can be read.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Amazon S3 › Custom setup › Customize content settings › Content filter › Bucket name <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. AI administrator required.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Item-level access to indexed S3 content based on S3 permissions</strong><br><small>App</small><br><small class="controls__note">The connector supports only Visible to Everyone; all indexed content is visible to Microsoft 365 users.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Roles.** Microsoft's connector pages require the AI administrator role; the Amazon S3 deployment page says Microsoft 365 tenant admin. AWS-side access is set by whoever manages the IAM user.
- **Who sees results.** Staged rollout narrows the audience to up to 100 users and 15 Microsoft 365 groups and applies to Search and Copilot experiences. The Rollout to limited audience toggle is also on the setup page, and the connector starts indexing right away after Create. Ending staging shows results to all users in the organisation who have access.
- **Pause versus delete.** Paused connection data remains searchable; removing items means deleting the connection and creating a new one with an exclusion filter.
- **Copilot Visibility.** The manage page documents a Copilot Visibility toggle that excludes a connection from Copilot Search and Copilot Chat, describing it for partner connectors; it does not say whether the toggle is shown for the Amazon S3 connection.
- **Automation.** Microsoft Graph's Copilot connectors API is documented for building custom connectors. Microsoft Learn documents no API for the Amazon S3 connection's bucket filter or staged rollout at the time of writing (December 2026).

## Open questions

- Will the Amazon S3 connector support S3 permissions instead of Visible to Everyone, and when? Watch the Permissions model section of the Amazon S3 connector page.
- Which statement on the overview page is correct for today's connector: "respects configured permissions" or "only supports the visible to everyone permission"?
- How is a rotated AWS Secret Access Key entered on a published Amazon S3 connection, and does the change trigger a full crawl?
- Is the Copilot Visibility toggle available for the Amazon S3 connection, which Microsoft documents under partner data sources?
- Does the Copilot Search FAQ's statement that connectors may need extra licences or capacity units apply to this connector, given the prerequisites page says indexing incurs no extra cost?

<!-- rationale
risk: Medium. Nothing is indexed until an administrator creates a connection, but the connector supports only the Visible to Everyone permission, so any bucket it indexes is readable by every user in the rollout audience.
cost: Low. Microsoft's connector prerequisites page says synced connector indexing incurs no extra cost with Microsoft 365 licences and Copilot grounding is included with Microsoft 365 Copilot licences; the cost is admin time to vet buckets and set up AWS credentials.
impact: Low. Only administrators are involved until a connection is created; after that, users in the rollout audience see S3 files in Copilot and search results.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance versus Governance controls table / consistency: Every control the governance checklist tells administrators to set or check is represented in the controls table. | Found: Checklist: 'Create a dedicated IAM user', 'Use Preview data', 'Check the Connection state column ... and Service health Issues'. Table: connection creation, bucket selection, staged rollout and the item-level permissions gap. | Fix: Remove the checklist bullets beginning 'Create a dedicated IAM user', 'Use Preview data' and 'Check the Connection state column'. Their factual premises are supported elsewhere, but those controls have no table row. Do not add control rows as part of this correction.
-->
