---
title: "Microsoft Purview Activity explorer: preview Exchange email attachments in place (GCC, GCC High, DoD)"
slug: "microsoft-purview-information-protection-email-attachment-preview-in-activity-explorer"
roadmapId: 543969
topic: "governance"
products: ["Microsoft Purview"]
summary: "Activity explorer lets investigators preview attachments on flagged Exchange Online emails without downloading the email, in GCC, GCC High and DoD. No switch is documented; check who holds the role groups that open Activity explorer."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "January CY2026"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Purview service description states that the Content and Activity Explorer interfaces require E5/A5/G5 licensing. No licence or meter specific to attachment preview is published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","information-protection","dlp","exchange","role-groups","activity-explorer","gcc","gcc-high","dod"]
sources:
  - title: "Get started with activity explorer"
    url: "https://learn.microsoft.com/purview/data-classification-activity-explorer"
    kind: "learn"
  - title: "Get started with Content Explorer (classic)"
    url: "https://learn.microsoft.com/purview/data-classification-content-explorer"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Roles and role groups in Microsoft Defender for Office 365 and Microsoft Purview"
    url: "https://learn.microsoft.com/defender-office-365/scc-permissions"
    kind: "learn"
  - title: "Export-ActivityExplorerData"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/export-activityexplorerdata"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 527834"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=527834"
    kind: "roadmap"
  - title: "Who can open Activity explorer (Purview role-group membership) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["role-groups","microsoft-purview-data-loss-prevention-enriched-audit-data-for-matched-rules","microsoft-purview-compliance-portal-endpoint-data-loss-prevention-endpoint-dlp-shows-full","sensitive-information-types"]
controls:
  - governs: "Who can open Activity explorer (Purview role-group membership)"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Role groups listed for Activity explorer: Information Protection, Information Protection Investigators, Information Protection Analysts, Information Protection Admins with Readers. Needs Role management."
  - governs: "Tenant-wide switch for attachment preview in Activity explorer"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this preview at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-26T23:45:10"
changes:
  - date: "2026-11-29"
    note: "New briefing: attachment preview in Activity explorer for GCC, GCC High and DoD, with the role groups that decide who sees it."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: role-group membership is now described as who can open Activity explorer, not who can preview attachments; removed unsupported identity and no-action statements; full role-group path given."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 49
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7b74c35167ab94571d545e13fee83a4a"
---

## What's changing

Investigators who open Exchange Online events in Activity explorer will be able to preview the email's attachments in the portal, without downloading the email. The roadmap item states that previously only the message body was viewable, which limited insight into the sensitive data flagged in Exchange Online. Activity explorer is the Microsoft Purview view of labelling and data loss prevention (DLP) activity, built from the Microsoft 365 unified audit log, and it reports on up to 30 days of data.

Microsoft Learn does not describe attachment preview in Activity explorer at the time of writing (November 2026), so what follows about its behaviour is the roadmap's description. Learn documents the same capability for Content explorer (classic): "For Exchange items, content explorer supports the preview of email attachments without the need to download the email", for a listed set of file types including .docx, .xlsx, .pdf, .jpg and .eml, with Excel preview up to 25 MB. Microsoft has not stated whether Activity explorer previews the same file types, or whether the preview is available to every Activity explorer user on arrival.

This roadmap item (543969) covers GCC, GCC High and DoD on the web. Its status is Launched, release phase General Availability, with a preview date of January CY2026 and a target of February CY2026. Microsoft lists the same feature for Worldwide under roadmap item 527834 (Launched, target January CY2026).

## Why it matters

Attachments are often where the sensitive data that triggered a DLP match actually sits, so this widens what an Activity explorer user can read from event metadata and the message body to the files themselves. In the wiki's view that is a sensible change for investigators, because it removes the need to download flagged mail to a workstation to see why it matched. The catch is who it reaches: Content explorer keeps item contents behind a separate Content Explorer Content viewer role group, but the Activity explorer page lists only the role groups that open the tool, and Microsoft has not documented a separate role for viewing attachments there.

Microsoft has not stated whether the preview needs enabling. No source says existing Activity explorer behaviour changes beyond what the roadmap describes, so the practical step is to check who holds the Activity explorer role groups and to test the preview with an account from each.

## Risk assessment

**Data exposure**
- The roadmap describes attachment-content preview for admins; Microsoft has not documented which Activity explorer roles can use it. Access to Activity explorer is granted through Purview role groups (Information Protection, Information Protection Investigators, Information Protection Analysts, and Information Protection Admins with Information Protection Readers) and the Compliance Administrator, Security Administrator and Security Reader role groups.
- Content explorer does not preview encrypted documents; Microsoft has not said how Activity explorer handles encrypted or labelled attachments.

**Security & identity**
- The Activity explorer page states that an account must be explicitly assigned membership in one of its role groups or be explicitly granted the role.

**Autonomy & actions**
- The roadmap describes this update as previewing email attachments directly within Activity explorer without downloading the email.

**Change & support**
- Investigators who used to download flagged emails can review attachments in place, which reduces copies on admin workstations. Expect questions about unsupported file types until Microsoft documents which ones Activity explorer previews.

## Cost and licensing

Microsoft's Purview service description states: "While Data classification analytics (Content & Activity Explorer interfaces) requires E5/A5/G5 licensing, the underlying data aggregation continues for E3/A3/G3 tenants to support analytics and compliance scenarios." Attachment preview is a view inside Activity explorer, so it sits under that requirement.

No meter or separate licence for attachment preview is published on that page or on the Activity explorer page. The indirect cost is admin time to review Purview role-group membership and brief investigators.

## Scope

- **Who can open Activity explorer:** accounts in the role groups the Activity explorer page lists (Information Protection, Information Protection Investigators, Information Protection Analysts, Information Protection Admins with Information Protection Readers; Microsoft 365 role groups Compliance Administrator, Security Administrator and Security Reader).
- **Content:** email attachments on Exchange Online events, as the roadmap describes.
- **Clouds:** GCC, GCC High and DoD for this item; Worldwide is roadmap item 527834.
- **Platform:** Web (Microsoft Purview portal).
- **Licence:** E5/A5/G5 for the Activity explorer interface, per the Purview service description.

## Governance guidance

### Before rollout
- List the members of each role group that opens Activity explorer in Microsoft Purview portal > Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group, and note who holds Compliance Administrator, Security Administrator or Security Reader.
- Test attachment-preview access with an account from each Activity explorer role group before changing membership.
- Tell investigators that attachments on Exchange Online events can be previewed in Activity explorer, so that they stop downloading flagged emails where a preview answers the question.

### At rollout
- Open an Exchange Online DLP event in Activity explorer with an account from each role group and record which can preview attachments.
- Test an encrypted, sensitivity-labelled attachment and record whether it previews.

### After rollout
- Review Activity explorer role-group membership on the same schedule as other Purview role groups.
- Watch the Activity explorer Learn page for documentation of the preview's roles, file types and limits.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open Activity explorer (Purview role-group membership)</strong><br><small>User</small><br><small class="controls__note">Role groups listed for Activity explorer: Information Protection, Information Protection Investigators, Information Protection Analysts, Information Protection Admins with Readers. Needs Role management.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for attachment preview in Activity explorer</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this preview at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Activity explorer page states that "An account must be explicitly assigned membership in any one of these role groups, or must be explicitly granted the role." Adding members in the portal needs the Role management role. The Data Classification Content Viewer role is described as "View in-place rendering of files in Content explorer"; Microsoft does not say whether it, or any other role, governs attachment preview in Activity explorer. Export-ActivityExplorerData in Security & Compliance PowerShell exports Activity explorer activities and sets nothing.

## Open questions

- Does attachment preview in Activity explorer need the Data Classification Content Viewer role, or can every account that opens Activity explorer use it? Watch the Activity explorer Learn page.
- Which file types and sizes does Activity explorer preview, and are they the same as Content explorer's list?
- Are encrypted or sensitivity-labelled attachments previewed?
- Is each preview recorded in the unified audit log, and under which activity name?
- Will Microsoft add a tenant setting to turn the preview off?

<!-- rationale
risk: Medium. Attachment preview can expose flagged email content in the portal; Microsoft has not documented its content-access permissions or a separate switch.
cost: Low. Activity explorer needs E5/A5/G5 licensing per Microsoft's Purview service description, and no separate licence or meter is published for attachment preview; the cost is admin time reviewing role groups.
impact: Low. Only compliance and security staff who hold Activity explorer roles notice the change; end users see nothing.
-->
