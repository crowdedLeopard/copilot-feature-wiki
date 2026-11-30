---
title: "Microsoft Purview Insider Risk Management: user-level risk insights in DLP, Communication Compliance and Defender"
slug: "microsoft-purview-compliance-portal-insider-risk-management-user-analytics"
roadmapId: 475058
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management can share per-user risk severity and activity summaries with DLP, Communication Compliance and Defender analysts, covering users outside any policy. Admins turn it on; decide who should see this first."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: "March CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Insider Risk Management is listed as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. A licence or charge specific to user analytics is not yet published."
audiences: ["security","compliance"]
tags: ["insider-risk-management","purview","dlp","communication-compliance","defender-xdr","advanced-hunting","role-groups","privacy","analytics","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 475058"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=475058"
    kind: "roadmap"
  - title: "Enable analytics in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-analytics"
    kind: "learn"
  - title: "Share Insider Risk Management data with other solutions"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-share-data"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Enable admin notifications in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-admin-notifications"
    kind: "learn"
  - title: "Investigate insider risk threats in the Microsoft Defender portal"
    url: "https://learn.microsoft.com/defender-xdr/irm-investigate-alerts-defender"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Who can configure Insider Risk Management policies and settings, including analytics and data sharing (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","microsoft-purview-insider-risk-management-irm-alerts-in-xdr","microsoft-purview-insider-risk-management-enhanced-user-profile-in-irm-alerts","role-groups","administrative-units"]
controls:
  - governs: "Whether Insider Risk Management generates user-level insights"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider Risk Management settings > Analytics > Show insights at user level"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-analytics"
    api: null
    note: "Requires the Insider Risk Management or Insider Risk Management Admins role group, or Global admin."
  - governs: "Whether user risk details are shared with DLP, Communication Compliance and Defender"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider Risk Management settings > Data sharing > Share user risk details with other security solutions"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-analytics"
    api: null
    note: "When off, DLP alerts show \"User data isn't available\" in the Insider risk severity column."
  - governs: "Whether analytics scans of tenant user activity run"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider risk settings > Analytics > Scan your tenant's user activity to identify potential insider risks"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Turning analytics off stops analytics insight reports updating."
  - governs: "Who can configure Insider Risk Management policies and settings, including analytics and data sharing"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Permissions can take up to 30 minutes to apply."
  - governs: "Admin email when an analytics scan first detects an insight"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider risk settings > Admin notifications > Send an email when an analytics scan detects an insight for the first time"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-admin-notifications"
    api: null
    note: "Notifications go to the Insider Risk Management Admins role group."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-06T23:15:31"
changes:
  - date: "2026-11-30"
    note: "New briefing: user-level Insider Risk Management insights in DLP, Communication Compliance and Defender, with the two settings that turn them on."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 71 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 68
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "20c137905e7e11945894657354695adf"
---

## What's changing

Insider Risk Management user analytics generates insider risk severity and user activity summaries for individual users and shows them to analysts working in other Microsoft security tools. The Microsoft Learn page lists three places these insights appear: Data Loss Prevention (DLP) alerts, Communication Compliance policies, and Microsoft Defender user entity pages and alerts. The roadmap item also lists advanced hunting in Microsoft Defender XDR.

According to the analytics page, user analytics cover all eligible users in the organisation, including users not in the scope of any Insider Risk Management policy. An administrator turns it on in two places in Insider Risk Management settings: **Show insights at user level** under **Analytics**, and **Share user risk details with other security solutions** under **Data sharing**. If the data sharing setting is not turned on, the DLP alerts **Insider risk severity** column shows "User data isn't available", and Communication Compliance shows "Insider Risk Activity not available".

Two Microsoft pages describe coverage differently. The analytics page says user analytics include users outside any policy. The data sharing page lists, as prerequisites for sharing a user's risk level, that the user is part of an Insider Risk Management policy and performs exfiltration activities that bring them into its scope. This briefing reports both.

The roadmap item is Launched, with a target date of January CY2026 and a preview date of March CY2025. It lists both General Availability and Preview as release phases.

## Why it matters

This setting widens who sees insider risk data. After **Data sharing** is turned on, users with DLP alert permissions can see Insider Risk Management context when they investigate DLP alerts and on the Microsoft Defender XDR **Users** page. Communication Compliance Analysts and Investigators see the sender's risk severity on matches. So the people who see a user's risk severity and exfiltration timeline are decided by DLP and Communication Compliance role groups, not only by Insider Risk Management role groups.

Microsoft documents this as something an administrator enables, and no source says that existing behaviour changes on arrival. Treat the decision as a privacy and employee-relations matter as well as a technical one. The Insider Risk Management get-started page says customers acknowledge that insights about an individual's behaviour can be calculated and made available to others in the organisation, and that customers are responsible for using the service lawfully.

## Risk assessment

**Data exposure**
- Turning on **Data sharing** gives anyone with DLP alert permissions Insider Risk Management context in DLP alert investigation, including a **User activity summary** of exfiltration activities for the past 90 to 120 days. Review DLP alert role-group membership before turning it on.
- DLP user activity summaries show only data from exfiltration indicators. Microsoft says HR, browsing and other sensitive indicators are not shared with DLP alerts.
- Microsoft has not stated whether usernames shown in DLP, Communication Compliance and Defender keep Insider Risk Management's default pseudonymisation.

**Security & identity**
- Only members of the *Insider Risk Management* or *Insider Risk Management Admins* role group, or a Microsoft 365 *Global admin*, can turn on user-level analytics. Administrators restricted by administrative units cannot access analytics insights.
- Viewing insider risk data in Defender advanced hunting requires the *Insider Risk Management Analyst* or *Insider Risk Management Investigator* role.

**Autonomy & actions**
- No change: Microsoft describes the insights as context that helps analysts prioritise alerts. It describes no action that the feature takes on users.

**Change & support**
- The DLP alerts queue gains an **Insider risk severity** column (High, Medium, Low or None) and an **Actor details** section. *None* can mean the user is in no Insider Risk Management policy, so analysts need to know that None does not mean no risk.
- Turning analytics off stops analytics insight reports from updating.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists Insider Risk Management as *Included* in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. The get-started page says administrators must verify a supported subscription and assign the appropriate licences to users.

**Meter.** The get-started page says some Insider Risk Management indicators are available only with pay-as-you-go billing. A charge or meter specific to user analytics is not yet published.

**Indirect costs.** Expect time for a privacy review, for checking DLP and Communication Compliance role-group membership, and for briefing analysts on how to read the new severity column.

## Scope

- **Users covered:** all eligible users, including users outside any Insider Risk Management policy, according to the analytics page. The data sharing page's prerequisites are narrower: users in a policy whose exfiltration activity has brought them into its scope.
- **Who configures it:** members of the *Insider Risk Management* or *Insider Risk Management Admins* role group, or a Microsoft 365 *Global admin*.
- **Who sees it:** users with DLP alert permissions (DLP alerts and the Defender XDR Users page); the *Communication Compliance Analyst* and *Communication Compliance Investigator* roles; and users with Insider Risk Management permissions.
- **Prerequisite:** Insider Risk Management uses Microsoft 365 audit logs for user insights.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Platform: Web.

## Governance guidance

### Before rollout
- Decide with privacy, HR and legal stakeholders whether insider risk severity for users outside any policy should be visible to DLP and Communication Compliance reviewers.
- List the members of the DLP alert and Communication Compliance Analyst and Investigator role groups, because they will see the shared data.
- Confirm that audit logging is on, since Insider Risk Management uses audit logs for user insights.
- Check the *Insider Risk Management* and *Insider Risk Management Admins* role groups, so only intended administrators can change the **Analytics** and **Data sharing** settings.

### At rollout
- Turn on **Show insights at user level** under **Analytics**, then **Share user risk details with other security solutions** under **Data sharing**, in Insider Risk Management settings.
- Brief DLP and Communication Compliance analysts that a *None* severity can mean the user is in no policy.
- Choose whether to keep the analytics admin notification emails that go to the *Insider Risk Management Admins* role group.

### After rollout
- Spot-check DLP alerts to confirm that the **Insider risk severity** column shows values and not "User data isn't available".
- Review Insider Risk Management role-group membership periodically, and remove administrators who no longer need to change these settings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Insider Risk Management generates user-level insights</strong><br><small>Tenant</small><br><small class="controls__note">Requires the Insider Risk Management or Insider Risk Management Admins role group, or Global admin.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider Risk Management settings › Analytics › Show insights at user level <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether user risk details are shared with DLP, Communication Compliance and Defender</strong><br><small>Tenant</small><br><small class="controls__note">When off, DLP alerts show &quot;User data isn't available&quot; in the Insider risk severity column.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider Risk Management settings › Data sharing › Share user risk details with other security solutions <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether analytics scans of tenant user activity run</strong><br><small>Tenant</small><br><small class="controls__note">Turning analytics off stops analytics insight reports updating.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider risk settings › Analytics › Scan your tenant's user activity to identify potential insider risks <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings, including analytics and data sharing</strong><br><small>Tenant</small><br><small class="controls__note">Permissions can take up to 30 minutes to apply.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin email when an analytics scan first detects an insight</strong><br><small>Tenant</small><br><small class="controls__note">Notifications go to the Insider Risk Management Admins role group.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider risk settings › Admin notifications › Send an email when an analytics scan detects an insight for the first time <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-admin-notifications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both settings in the first two rows have to be on for insights to reach DLP, Communication Compliance and Defender. The data sharing page names the **Data sharing** control by its section, **Sharing data with other Microsoft security solutions**, while the analytics page names the toggle **Share user risk details with other security solutions**. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph operation for the Insider Risk Management **Analytics**, **Data sharing** or **Admin notifications** settings at the time of writing (November 2026). Who can see the shared data is set by DLP alert and Communication Compliance roles, not by these settings. Members of the Global Administrator, Compliance Administrator and Organization Management roles can also assign users to Insider Risk Management role groups. See /concepts/insider-risk-management/ and /concepts/role-groups/.

## Open questions

- Does user analytics cover every eligible user, as the analytics page says, or only users in a policy whose exfiltration activity brought them into scope, as the data sharing page's prerequisites say? Watch both Learn pages.
- Are users pseudonymised when their insider risk severity and activity summary appear in DLP alerts, Communication Compliance and the Defender Users page?
- Which Defender XDR advanced hunting table, if any, holds user-level analytics? The roadmap lists advanced hunting, but the analytics page does not.
- Which users count as eligible for user analytics?
- Will Microsoft publish a PowerShell or Graph way to read or set the **Analytics** and **Data sharing** settings?

<!-- rationale
risk: Low. Microsoft documents user analytics as two settings an administrator turns on; once on, people with DLP alert permissions see users' insider risk severity and 90 to 120 days of exfiltration activity.
cost: Low. Insider Risk Management is included in the Microsoft 365 E5/A5/G5 and Purview Suite plans the service description lists; no separate charge for user analytics is published, so the known cost is admin and privacy-review time.
impact: Low. Only security and compliance analysts notice: DLP alerts, Communication Compliance alerts and Defender user pages gain insider risk severity and activity context. End users see nothing.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Change & support / behaviour: The DLP alerts queue gains an Actor details section. | Found: An Actor details section is added to the DLP Alert details page. | Fix: Replace 'The DLP alerts queue gains an **Insider risk severity** column (High, Medium, Low or None) and an **Actor details** section.' with 'The DLP alerts queue gains an **Insider risk severity** column (High, Medium, Low or None). The DLP alert details page gains an **Actor details** section.' | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-share-data
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity; Scope; controls[0].note / role: Only Insider Risk Management or Insider Risk Management Admins members, or a Microsoft 365 Global admin, can enable user-level analytics. | Found: To enable insider risk user-level analytics, you must be a member of the Insider Risk Management, Insider Risk Management Admins, or Microsoft 365 Global admin role group. | Fix: Replace the sentence beginning 'Only' with 'The analytics page lists the Insider Risk Management and Insider Risk Management Admins role groups, or a Microsoft 365 Global admin, for enabling user-level analytics. The permissions page also grants Microsoft Entra Compliance Administrator and Microsoft Purview Organization Management and Compliance Administrator the same solution permissions as Insider Risk Management Admins.' The other page is https://learn.microsoft.com/purview/insider-risk-management-permissions. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-analytics
- [supported, minor] Risk assessment: Security & identity / role: Viewing insider risk data in Defender advanced hunting requires the Insider Risk Management Analyst or Insider Risk Management Investigator role. | Found: To access insider risk data in advanced hunting, users must have the following Microsoft Purview Insider Risk Management roles: - Insider Risk Management Analyst - Insider Risk Management Investigator | Fix: Add immediately after this sentence: 'The cited Defender integration article warns that some information relates to a prereleased product and may change before commercial release.' This is the warning at https://learn.microsoft.com/defender-xdr/irm-investigate-alerts-defender. | Source: https://learn.microsoft.com/defender-xdr/irm-investigate-alerts-defender
- [unsupported, minor] rationale: impact / behaviour: End users see nothing from this feature. | Found: Searched: Insider Risk Management user analytics end users notification automatic action remediation. Opened analytics, sharing, configure and Defender integration; these document analyst experiences but do not explicitly assure that end users see nothing. | Fix: Remove 'End users see nothing.' from the impact rationale. Keep the supported description of DLP alerts, Communication Compliance alerts and Defender user pages receiving insider risk context.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: Every governance checklist control appears in the controls table. | Found: List the members of the DLP alert and Communication Compliance Analyst and Investigator role groups Confirm that audit logging is on The table has analytics, sharing, IRM scanning, IRM role membership and analytics notifications, but no DLP/CC permissions or audit-logging rows. | Fix: The checklist steps for taking stock of DLP alert and Communication Compliance role membership and checking audit logging have no corresponding table rows. Remove these two checklist bullets to make the checklist match the existing table without adding unverified controls.
-->
