---
title: "Microsoft 365: redesigned Access Denied page for requesting access to files, sites and meeting recordings"
slug: "m365-modernized-access-denied-web-experience"
roadmapId: 553214
topic: "modern-work"
products: ["Microsoft 365","OneDrive","SharePoint"]
summary: "The web page people see when they open a file, site or meeting recording they cannot reach gets a new design and clearer wording. Launched May CY2026. No admin action is documented; brief the helpdesk and check access request settings."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The OneDrive service description lists sharing and collaboration features as available in stand-alone, small business, enterprise, education, government and nonprofit plans. Nothing specific to this redesign is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["sharepoint","onedrive","sharing","access-requests","user-experience","auditing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 553214"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553214"
    kind: "roadmap"
  - title: "Users without permissions to a SharePoint Online resource can't request access"
    url: "https://learn.microsoft.com/troubleshoot/sharepoint/sharing-and-permissions/request-access-to-resource"
    kind: "learn"
  - title: "Errors when you process a pending request"
    url: "https://learn.microsoft.com/troubleshoot/sharepoint/sharing-and-permissions/request-approval-failed"
    kind: "learn"
  - title: "Access Denied or You need permission errors in SharePoint Online and OneDrive"
    url: "https://learn.microsoft.com/troubleshoot/sharepoint/administration/access-denied-or-need-permission-error-sharepoint-online-or-onedrive-for-business"
    kind: "learn"
  - title: "Limit sharing in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/solutions/microsoft-365-limit-sharing"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "SharePoint and OneDrive unmanaged device access controls"
    url: "https://learn.microsoft.com/sharepoint/control-access-from-unmanaged-devices"
    kind: "learn"
  - title: "Whether OneDrive users can send access requests to the OneDrive owner (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Searching audit records of access requests created, accepted and denied (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching audit records of access requests created, accepted and denied (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["onedrive-respond-to-access-requests-directly-in-the-share-dialog","oversharing","auditing","m365-the-next-generation-of-file-and-folder-sharing"]
controls:
  - governs: "Tenant-wide switch for the redesigned Access Denied page"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the page's design at the time of writing (December 2026)."
  - governs: "Whether people without permission can request access to a SharePoint site"
    scope: "site"
    ui:
      surface: "SharePoint site"
      path: "gear icon > Site permissions > Sharing settings > Change how members can share > Allow access requests"
      docs: "https://learn.microsoft.com/microsoft-365/solutions/microsoft-365-limit-sharing"
    api: null
    note: "Set in the site by its owners. Microsoft documents that without access requests enabled, users get no option to request access."
  - governs: "Whether OneDrive users can send access requests to the OneDrive owner"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -ODBAccessRequests Off"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Values On, Off or Unspecified (each owner decides). Requires a SharePoint Online administrator."
  - governs: "Searching audit records of access requests created, accepted and denied"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -Operations AccessRequestCreated,AccessRequestAccepted,AccessRequestDenied"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Operation names from the Sharing and access request activities table of the audit log activities page."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-12-06"
    note: "New briefing: redesigned Access Denied page on the web, with the site and OneDrive access request settings and audit events that govern the request flow."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 52
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "eb2fc9d1c49ddc4c9deb0d7f41d47b4e"
---

## What's changing

Microsoft has redesigned the **Access Denied** page on the web across Microsoft 365: the page people land on when they open a file, site or meeting recording they do not have permission for, and from which they can request access. The roadmap item states that the update brings a Fluent design with new illustrations, animations and clearer messaging.

Microsoft Learn does not describe this redesign yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say whether the new page changes when the request option appears, who a request goes to, or whether it covers every kind of access denial. Today, Microsoft documents that the request option depends on site settings: where access requests are not enabled for the site collection, people see messages such as "Sorry, this site hasn't been shared with you." or "You can't access this item." with no option to request access ([Users without permissions to a SharePoint Online resource can't request access](https://learn.microsoft.com/troubleshoot/sharepoint/sharing-and-permissions/request-access-to-resource)).

The roadmap item lists the change as **Launched**, with a target date of May CY2026, for the web, in General Availability and Targeted Release. No Message Center post was supplied for this item.

## Why it matters

The roadmap describes a change to what people see, and no source says it changes who can reach what. Expect it to matter mostly to the helpdesk: the wording users quote when they ring in ("Access Denied", "You need permission to access this site") is what support scripts and knowledge articles are keyed to, and a redesigned page with new messaging may not match them. Microsoft has not stated what happens on arrival, or whether the redesign can be turned off or deferred.

The page is also a reminder of a setting many tenants never look at. Whether a person who hits the page can ask for access, and whose inbox the request lands in, is decided site by site and, for OneDrive, by a tenant policy. A clearer request button means more requests reach owners on sites where requests are allowed, so it is worth knowing which sites allow them and who answers.

## Risk assessment

**Data exposure**
- No change documented: the roadmap item describes a visual refresh and no source says the page grants or reveals anything new. Access still depends on site and item permissions.
- A request, once approved, grants access. Who may approve on a SharePoint site is documented: people who are not site admins or members of the site's Owners group cannot process the **Access Requests** list.

**Security & identity**
- No change documented. The page appears after permission checks fail; nothing in the sources says it alters sign-in or Conditional Access behaviour.

**Autonomy & actions**
- No change: the page acts only when a person chooses to send a request.

**Change & support**
- Where the new page appears, users see new illustrations and wording on a page they already know, and may call the helpdesk or doubt the page is genuine. Update screenshots and support articles.
- Owners of sites that allow access requests may receive more of them if the clearer page leads more people to ask. The site's **Allow access requests** setting (controls table) decides whether the option is offered at all.

## Cost and licensing

**Licence.** The [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) says OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans, and lists sharing and collaboration features as available in every plan family. A licence specific to the redesigned page is not yet published.

**Meter.** Microsoft publishes no meter or charge for this change.

**Indirect costs.** Helpdesk time while users meet the new page, updating support material, and owner time answering any rise in access requests.

## Scope

- **Who sees it:** people who open a file, site or meeting recording on the web without permission to it (roadmap item).
- **Products:** Microsoft 365, OneDrive and SharePoint, as the roadmap record lists them.
- **Platforms:** Web.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Release phase:** General Availability and Targeted Release.
- **Roles today:** a site collection administrator enables access requests for a site; site admins and members of the site's Owners group process them. Running `Set-SPOTenant` needs a SharePoint Online administrator.
- **Support tools:** Microsoft 365 administrators can run the **Check User Access** diagnostic for users who see access errors; it isn't available for GCC High or DoD.

## Governance guidance

### Before rollout
- Brief the helpdesk that the Access Denied page on the web has a new design and wording, and update screenshots in support articles.
- Check whether your OneDrive access request policy is set with `Set-SPOTenant -ODBAccessRequests`, and decide whether OneDrive owners should receive requests.
- Identify sites holding sensitive content and confirm with their owners whether **Allow access requests** should stay on.

### At rollout
- Tell site owners that the request page has changed, and remind them that only site admins and Owners group members can approve them.
- Route users who report unexpected access errors to the **Check User Access** diagnostic in the Microsoft 365 admin center, outside GCC High and DoD.

### After rollout
- Search the audit log in the Microsoft Purview portal for `AccessRequestCreated`, `AccessRequestAccepted` and `AccessRequestDenied` to see whether request volume changes.
- Review sites with many accepted requests for oversharing; see [/concepts/oversharing/](/concepts/oversharing/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the redesigned Access Denied page</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the page's design at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether people without permission can request access to a SharePoint site</strong><br><small>Site</small><br><small class="controls__note">Set in the site by its owners. Microsoft documents that without access requests enabled, users get no option to request access.</small></td><td data-label="Admin UI"><strong>SharePoint site</strong><br>gear icon › Site permissions › Sharing settings › Change how members can share › Allow access requests <a href="https://learn.microsoft.com/microsoft-365/solutions/microsoft-365-limit-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether OneDrive users can send access requests to the OneDrive owner</strong><br><small>Tenant</small><br><small class="controls__note">Values On, Off or Unspecified (each owner decides). Requires a SharePoint Online administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -ODBAccessRequests Off</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of access requests created, accepted and denied</strong><br><small>Tenant</small><br><small class="controls__note">Operation names from the Sharing and access request activities table of the audit log activities page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -Operations AccessRequestCreated,AccessRequestAccepted,AccessRequestDenied</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the redesigned page on or off, at the time of writing (December 2026). The rows above govern the request flow the page leads to, not its design.

The site-level **Allow access requests** setting is set inside each site by its owners, not from the SharePoint admin center. The `Set-SPOSite` reference documents no access request parameter at the time of writing; the SharePoint client object model reference lists a `Web.RequestAccessEmail` property without describing its effect.

For OneDrive, `-ODBAccessRequests` takes **On**, **Off** or **Unspecified**; **Unspecified** lets each OneDrive owner enable or disable access requests on their own OneDrive.

## Open questions

- Does the redesigned page change when the request option is offered, or who a request is sent to, for SharePoint sites, OneDrive and meeting recordings? Watch the roadmap item and Message center.
- Does the redesign also apply to policy-based denials, such as the unmanaged device message "Access Denied. Due to organization policy, you can't access this resource from this untrusted device."?
- Can an organisation defer or switch off the new design, for example to keep support material accurate?
- Does the new page show guests and external users the same request option as internal users?

<!-- rationale
risk: Low. The roadmap item describes a visual refresh of an existing page; no source says it changes who can see content or who can request access.
cost: Low. The OneDrive service description lists sharing and collaboration features in every plan family; the only cost the sources show is helpdesk and communication time.
impact: Medium. Anyone who follows a link to an item they lack permission for sees the new page, and site and OneDrive owners field the requests it sends.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; Scope: Roles today; Governance guidance: At rollout / role: Site admins and members of the site's Owners group can process and approve requests in the Access Requests list. | Found: For users who are members of the Owners group for the site, an another requirement is that the Owners group must have Full Control permissions to access the Access Requests list. | Fix: Qualify the approval-role statements in Risk assessment, Scope and At rollout: 'Only site admins or members of the site's Owners group can process requests in the Access Requests list; the Owners group must also have Full Control permissions to that list.' Cite https://learn.microsoft.com/troubleshoot/sharepoint/sharing-and-permissions/request-approval-failed. | Source: https://learn.microsoft.com/troubleshoot/sharepoint/sharing-and-permissions/request-approval-failed
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The page acts only when a person chooses to send a request. | Found: Searched: SharePoint Access Denied page redesign request automatically user sends request behavior permissions Conditional Access. Read roadmap, request-access-to-resource and Microsoft Support's Set up and manage access requests; none establishes this exclusive behaviour for the redesigned page. | Fix: Replace the bullet with 'No change to autonomous actions is documented: the roadmap describes a visual refresh of the access-request experience.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Roles today / role: A site collection administrator enables access requests for a site. | Found: You must be a site collection administrator to enable this feature. | Fix: Attribute the statement to the troubleshooting page and report the other source: 'The Learn troubleshooting article requires a site collection administrator to enable access requests; Microsoft Support also documents site owners configuring the feature.' Cite https://support.microsoft.com/en-us/office/set-up-and-manage-access-requests-94b26e0b-2822-49d4-929a-8455698654b3. | Source: https://learn.microsoft.com/troubleshoot/sharepoint/sharing-and-permissions/request-access-to-resource
- [supported, minor] controls[1].note; Governance controls / role: Site owners can configure the site's access-request feature inside the site. | Found: Site owners can set up the access request feature so that it sends them an email when someone requests access to a site. | Fix: Add https://support.microsoft.com/en-us/office/set-up-and-manage-access-requests-94b26e0b-2822-49d4-929a-8455698654b3 to sources and cite it beside the site-owner configuration statement. | Source: https://support.microsoft.com/en-us/office/set-up-and-manage-access-requests-94b26e0b-2822-49d4-929a-8455698654b3
- [supported, minor] Governance controls / behaviour: The CSOM reference lists a writable Web.RequestAccessEmail string property without describing its effect. | Found: [Microsoft.SharePoint.Client.Remote] public string RequestAccessEmail { get; set; } | Fix: Cite https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.web.requestaccessemail and add it to sources. | Source: https://learn.microsoft.com/dotnet/api/microsoft.sharepoint.client.web.requestaccessemail
- [unsupported, minor] rationale: impact / behaviour: Anyone following a link to an item they lack permission for sees the new page. | Found: Searched: SharePoint Access Denied page redesign request automatically user sends request behavior permissions Conditional Access. Read roadmap and access-denied troubleshooting; the roadmap names files, sites and recordings but does not establish universal coverage of denied links. | Fix: Replace the impact rationale with 'Medium. The roadmap describes a visual refresh of the web experience for requesting access to files, sites and meeting recordings. Site and OneDrive owners may need to handle more requests.'
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist tells readers to use Check User Access, but the controls table has no row for that diagnostic. | Found: Route users who report unexpected access errors to the Check User Access diagnostic ... Table rows cover the redesign switch, SharePoint access requests, OneDrive access requests and audit search, not the diagnostic. | Fix: The At rollout instruction to route users to Check User Access has no controls-table row. Remove that checklist bullet; retain the verified diagnostic information in Scope.
-->
