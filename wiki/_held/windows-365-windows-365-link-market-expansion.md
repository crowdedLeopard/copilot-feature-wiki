---
title: "Windows 365 Link: the Cloud PC desk device goes on sale in Norway"
slug: "windows-365-windows-365-link-market-expansion"
roadmapId: 558253
topic: "modern-work"
products: ["Windows 365"]
summary: "Microsoft plans to sell Windows 365 Link, its desk device for Windows 365 Cloud PCs, in Norway. Nothing changes in a tenant until an organisation buys devices and sets up Microsoft Entra join and Intune enrolment for them."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The device is bought from Microsoft or select resellers at a quoted price. Each user connects to a Cloud PC that needs a Windows 365 licence; Microsoft's onboarding page also lists Microsoft Entra Premium, Intune and Windows licences."
audiences: ["m365-admin","service-owner"]
tags: ["windows-365","windows-365-link","intune","entra-id","device-onboarding"]
sources:
  - title: "Microsoft 365 Roadmap item 558253"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558253"
    kind: "roadmap"
  - title: "What is Windows 365 Link?"
    url: "https://learn.microsoft.com/windows-365/link/overview"
    kind: "learn"
  - title: "Windows 365 Link"
    url: "https://www.microsoft.com/windows-365/link"
    kind: "docs"
  - title: "Requirements for Windows 365 Link deployment"
    url: "https://learn.microsoft.com/windows-365/link/requirements"
    kind: "learn"
  - title: "Windows 365 Link deployment overview"
    url: "https://learn.microsoft.com/windows-365/link/deployment-overview"
    kind: "learn"
  - title: "Onboard Windows 365 Link devices to your organization's environment"
    url: "https://learn.microsoft.com/windows-365/link/onboarding"
    kind: "learn"
  - title: "Which users may join devices, including Windows 365 Link, to Microsoft Entra (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/windows-365/link/join-microsoft-entra"
    kind: "learn"
  - title: "Which users may join devices, including Windows 365 Link, to Microsoft Entra (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/deviceregistrationpolicy-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which users' devices enrol automatically in Intune (MDM user scope) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/windows-365/link/intune-automatic-enrollment"
    kind: "learn"
  - title: "Which users' devices enrol automatically in Intune (MDM user scope) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/mobiledevicemanagementpolicies-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Which Windows 365 Link devices count as corporate-owned at enrolment (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/windows-365/link/enrollment-restrictions"
    kind: "learn"
  - title: "Which Windows 365 Link devices count as corporate-owned at enrolment (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-enrollment-importeddeviceidentity-importdeviceidentitylist?view=graph-rest-beta"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Which users may join devices, including Windows 365 Link, to Microsoft Entra"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Devices > Overview > Device Settings > Users may join devices to Microsoft Entra"
      docs: "https://learn.microsoft.com/windows-365/link/join-microsoft-entra"
    api:
      kind: "graph"
      call: "PUT /v1.0/policies/deviceRegistrationPolicy"
      docs: "https://learn.microsoft.com/graph/api/deviceregistrationpolicy-update?view=graph-rest-1.0"
    note: "Applies to all Entra-joined devices. The request body sets azureADJoin; userDeviceQuota sets the per-user device limit."
  - governs: "Which users' devices enrol automatically in Intune (MDM user scope)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Show more > Settings > Mobility > Microsoft Intune > MDM user scope"
      docs: "https://learn.microsoft.com/windows-365/link/intune-automatic-enrollment"
    api:
      kind: "graph"
      call: "PATCH /beta/policies/mobileDeviceManagementPolicies/{id}"
      docs: "https://learn.microsoft.com/graph/api/mobiledevicemanagementpolicies-update?view=graph-rest-beta"
    note: "Without it, Link devices do not enrol or appear in Intune. The request body sets appliesTo; groups are added through includedGroups."
  - governs: "Which Windows 365 Link devices count as corporate-owned at enrolment"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Enrollment > Corporate device identifiers > Add > Upload CSV file"
      docs: "https://learn.microsoft.com/windows-365/link/enrollment-restrictions"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/importedDeviceIdentities/importDeviceIdentityList"
      docs: "https://learn.microsoft.com/graph/api/intune-enrollment-importeddeviceidentity-importdeviceidentitylist?view=graph-rest-beta"
    note: "Platform restrictions that block unknown or personally owned devices do not block devices matching a corporate identifier."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-04-08T23:00:03"
changes:
  - date: "2026-12-09"
    note: "New briefing: Windows 365 Link to go on sale in Norway; notes that the product page already lists Norway while the roadmap shows In development."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 71
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "e97293d8da1f38310c29f7bb6ec642ed"
---

## What's changing

Microsoft plans to sell Windows 365 Link in Norway. The roadmap item's whole description is "Windows 365 Link will be available for sale in Norway": it changes where the device can be bought, not how it works.

Windows 365 Link is a small device (120 mm by 120 mm by 30 mm) that a user signs in to, and that connects them to their Windows 365 Cloud PC through the Windows 365 service. Microsoft Learn lists among its security features no local data storage, no local apps, no local user with administrative rights, and security baseline policies enabled by default. Admins manage it in Microsoft Intune alongside other devices.

Nothing reaches a tenant from this item on its own. Microsoft sells the device through its account teams and select resellers, and its deployment overview says that before users can use a Windows 365 Link, admins must set up the organisation's Microsoft Entra ID and Intune environments to join and enrol the device.

The roadmap item is In development, targeted for July CY2026, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on Desktop. Microsoft's sources disagree on status: the record still shows In development after its target month, while the FAQ on Microsoft's Windows 365 Link product page already lists Norway among the markets where the device is now available, at the time of writing (December 2026).

## Why it matters

For Norwegian organisations already on Windows 365, this adds a purpose-built endpoint for hot desks, reception desks and other shared workspaces, bought from a Microsoft account team or reseller. The decision it brings is a procurement one: whether to replace desk PCs or thin clients with a device that holds no data and runs no local apps. If nobody acts, nothing changes in the tenant.

The work is in onboarding. A Link joins Microsoft Entra ID and enrols in Intune at first sign-in, so the tenant's device-join and automatic-enrolment settings decide whether that sign-in succeeds. Tenants that block personally owned Windows devices from enrolling will see Link enrolments fail until they add corporate identifiers, a filter-based allow policy or a device enrolment manager.

## Risk assessment

**Data exposure**
- Microsoft Learn lists "No local data storage" and "No local apps" among the device's features, so organisational data stays in the Cloud PC. This item adds no new data access.

**Security & identity**
- The device must be Microsoft Entra joined, and it enrols in Intune through automatic enrolment at first sign-in. Who may join it is set by **Users may join devices to Microsoft Entra** (row 1), and whether it enrols at all by **MDM user scope** (row 2): without that scope, Microsoft says Link devices cannot be managed by, and do not appear in, Intune.
- In user-driven onboarding the person who first signs in becomes the device's primary user, and the device then serves any user from the same organisation connecting to their own Cloud PC.

**Autonomy & actions**
- No change: this item adds no automated behaviour; it changes where the device is sold.

**Change & support**
- A device platform restriction that blocks personally owned Windows devices also blocks Link enrolment, because the device is Unknown at enrolment. Corporate identifiers (row 3), an operating system SKU filter or a device enrolment manager let it through.
- Microsoft's product page says customers with technical issues can open support cases via the Intune admin center.

## Cost and licensing

**Licence.** Microsoft Learn's requirements page says Windows 365 Link works with Windows 365 Enterprise/Windows 365 Flex and Windows 365 Business, and that it requires Intune. The FAQ on Microsoft's product page lists Windows 365 Enterprise, Flex, Government, Reserve and Business as supported editions; the two pages differ on Government and Reserve. The onboarding page lists the licensing each onboarding user needs as Microsoft Entra Premium, Intune, Windows and Windows 365, and the requirements page says the user who joins the device needs a Microsoft Entra ID Premium licence for automatic enrolment.

**Device price.** Microsoft's product page asks customers to contact their Microsoft account team or select resellers for a quote and publishes no list price, including for Norway, at the time of writing (December 2026).

**Warranty.** The product page says the device comes with a Microsoft Limited Hardware Warranty that includes a minimum one-year coverage for mechanical breakdown, with extended warranty options available.

**Indirect costs.** Admin time to adjust device-join, enrolment and enrolment-restriction settings, and to onboard shared devices.

## Scope

- **Market:** Norway, per the roadmap item. The product page FAQ also lists Australia, Belgium, Canada, Denmark, Finland, France, Germany, India, Ireland, Italy, Japan, the Netherlands, New Zealand, Poland, Saudi Arabia, Singapore, Spain, Sweden, Switzerland, the United Kingdom and the United States.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant), Desktop, as the record lists them.
- **Prerequisites:** Windows 365 licences for the Cloud PCs, Intune management, and Microsoft Entra join of the device. Link connects to Cloud PCs that are either Entra joined or Entra hybrid joined.
- **Out of scope:** the product page says Windows 365 Link does not support Azure Virtual Desktop or Microsoft Dev Box.
- **Roles:** the person who joins the device needs permission to join devices to Microsoft Entra ID. A device enrolment manager account needs no admin privileges in the tenant and can enrol up to 1,000 devices in Intune, but is still subject to the Entra **Maximum number of devices per user** limit, whose default is 50.

## Governance guidance

### Before rollout
- Confirm with the Microsoft account team or a reseller that Windows 365 Link can be ordered in Norway, and obtain a quote, since the roadmap status and the product page disagree.
- Check that every user who will connect through a Link holds a Windows 365 licence, and that onboarding users hold Microsoft Entra Premium, Intune and Windows licences.
- Set **Users may join devices to Microsoft Entra** (row 1) to All or to a group containing the people who will onboard devices.
- Set **MDM user scope** for Microsoft Intune (row 2) to All or Some, covering those people, so Link devices enrol and appear in Intune.

### At rollout
- Upload the manufacturer, model and serial number of each device as corporate device identifiers (row 3) if a platform restriction blocks personally owned Windows devices.
- Use a device enrolment manager account for shared desks, and raise **Maximum number of devices per user** above 50 if that account will join more devices.
- Restart each device after its first Cloud PC connection so it installs available updates, as Microsoft's onboarding steps direct.

### After rollout
- Check in Intune that each Link appears under the organisation's devices and is corporate-owned.
- Raise device problems as support cases in the Intune admin center.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users may join devices, including Windows 365 Link, to Microsoft Entra</strong><br><small>Tenant</small><br><small class="controls__note">Applies to all Entra-joined devices. The request body sets azureADJoin; userDeviceQuota sets the per-user device limit.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Devices › Overview › Device Settings › Users may join devices to Microsoft Entra <a href="https://learn.microsoft.com/windows-365/link/join-microsoft-entra" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PUT /v1.0/policies/deviceRegistrationPolicy</code> <a href="https://learn.microsoft.com/graph/api/deviceregistrationpolicy-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users' devices enrol automatically in Intune (MDM user scope)</strong><br><small>Tenant</small><br><small class="controls__note">Without it, Link devices do not enrol or appear in Intune. The request body sets appliesTo; groups are added through includedGroups.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Show more › Settings › Mobility › Microsoft Intune › MDM user scope <a href="https://learn.microsoft.com/windows-365/link/intune-automatic-enrollment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/policies/mobileDeviceManagementPolicies/{id}</code> <a href="https://learn.microsoft.com/graph/api/mobiledevicemanagementpolicies-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Windows 365 Link devices count as corporate-owned at enrolment</strong><br><small>Tenant</small><br><small class="controls__note">Platform restrictions that block unknown or personally owned devices do not block devices matching a corporate identifier.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Enrollment › Corporate device identifiers › Add › Upload CSV file <a href="https://learn.microsoft.com/windows-365/link/enrollment-restrictions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/importedDeviceIdentities/importDeviceIdentityList</code> <a href="https://learn.microsoft.com/graph/api/intune-enrollment-importeddeviceidentity-importdeviceidentitylist?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are tenant-wide device-join and enrolment settings, not settings specific to Windows 365 Link: rows 1 and 2 apply to every device users join or enrol, so widening them for Link widens them for all Windows devices in scope. Microsoft's Link guide offers two alternatives to row 3 for getting past a platform restriction: an Intune filter with a higher-priority allow policy, and a device enrolment manager, which bypasses platform and device limit restrictions. The Graph calls for rows 1 and 2 support Cloud Device Administrator as the least privileged role. Microsoft's deployment overview also asks admins to [validate Conditional Access policies](https://learn.microsoft.com/windows-365/link/conditional-access-policies) for Link devices.

## Open questions

- Is Windows 365 Link already orderable in Norway, as the product page FAQ says, or still in development, as the roadmap record says? Watch the roadmap item and ask the account team.
- What does the device cost in Norway, and through which resellers? The product page gives a quote process only.
- Can Norwegian Windows 365 Government or Reserve customers use Link, given that the Learn requirements page and the product page list different supported editions?

<!-- rationale
risk: Low. This item changes where the device can be bought; a tenant is affected only once it buys devices, which store no data locally and enrol in Intune under settings the admin already controls.
cost: Low. Nothing is charged unless an organisation chooses to buy devices. Microsoft publishes no list price (quotes come from the account team or resellers), and each user still needs a Windows 365 licence.
impact: Low. Only Norwegian organisations that choose to buy the device notice, and within them the admins who onboard it and the desk-based users given one.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Licence; Open questions / availability: The requirements page and product FAQ disagree about support for Windows 365 Government. | Found: If you are GCC customer, Windows 365 Link supports connectivity to Windows 365 Government Cloud PCs in GCC and GCCH environments, and Windows 365 Enterprise/Windows 365 Flex for FEDRamp GCC | Fix: Replace 'the two pages differ on Government and Reserve' with 'The requirements page also documents Government Cloud PC connectivity for GCC customers in GCC and GCCH environments; it does not list Reserve.' Remove Government and the alleged Government documentation disagreement from the final Open questions bullet. Source: https://learn.microsoft.com/windows-365/link/requirements. | Source: https://learn.microsoft.com/windows-365/link/requirements
- [contradicted, blocker] Cost and licensing: Licence / licensing: Each onboarding user needs a Windows 365 licence to onboard the device. | Found: If a user does not have a Windows 365 License during enrollment, then enrollment will complete successfully if the other pre-requisites are met | Fix: Replace 'The onboarding page lists the licensing each onboarding user needs as Microsoft Entra Premium, Intune, Windows and Windows 365' with 'For user-driven onboarding, Microsoft lists Microsoft Entra Premium, Intune, Windows and Windows 365; it also states that enrollment succeeds without a Windows 365 licence when the other prerequisites are met, but the user then has no Cloud PC to connect to.' Source: https://learn.microsoft.com/windows-365/link/onboarding. | Source: https://learn.microsoft.com/windows-365/link/onboarding
- [contradicted, blocker] front matter: cost; rationale: cost; Cost and licensing / consistency: The low cost field describes this procurement change as indirect-cost-only despite the required hardware purchase. | Found: cost: "low" The device is bought from Microsoft or select resellers at a quoted price. Low. Nothing is charged unless an organisation chooses to buy devices. | Fix: Set cost to 'medium' and replace the cost rationale with 'Medium. Adoption requires an optional hardware purchase at a quoted price, alongside the documented Windows 365 and onboarding licences.' The schema's 'low' cost category means indirect cost only; choosing whether to incur a direct cost does not make it indirect.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licence; Open questions / availability: The requirements page does not list Reserve although the product FAQ does. | Found: Supported editions include Windows 365 Enterprise, Windows 365 Flex, Windows 365 Government, Windows 365 Reserve and Windows 365 Business. | Fix: Replace the final Open questions bullet with 'Microsoft documents support for Windows 365 Reserve Cloud PCs in the November 2025 Link update notes, although the requirements page does not list Reserve.' Cite https://learn.microsoft.com/windows-365/link/whats-new#week-of-november-10,-2025, whose text states 'Support for use with Windows 365 Reserve Cloud PCs'. This documents edition support, not Norwegian Government customer eligibility. | Source: https://www.microsoft.com/windows-365/link
- [supported, minor] controls[1].api; Governance controls table / command: PATCH /beta/policies/mobileDeviceManagementPolicies/{id} updates the MDM policy. | Found: PATCH /policies/mobileDeviceManagementPolicies/{id} APIs under the /beta version in Microsoft Graph are subject to change. Use of these APIs in production applications is not supported. | Fix: Add to row 2's note: 'This is a Microsoft Graph beta API; Microsoft states that use in production applications is not supported.' Keep the documented PATCH call. Source: https://learn.microsoft.com/graph/api/mobiledevicemanagementpolicies-update?view=graph-rest-beta. | Source: https://learn.microsoft.com/graph/api/mobiledevicemanagementpolicies-update?view=graph-rest-beta
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The corporate identifier upload is at Microsoft Intune admin center > Devices > Enrollment > Corporate device identifiers > Add > Upload CSV file. | Found: Sign in to the Microsoft Intune admin center > Devices > Enrollment > Corporate device identifiers > Add > Upload CSV file. | Fix: The route correctly reaches the upload page but stops before its identifier selection. Extend it to 'Devices > Enrollment > Corporate device identifiers > Add > Upload CSV file > Manufacturer, model, and serial number (Windows only) > Import identifiers', as documented at https://learn.microsoft.com/windows-365/link/enrollment-restrictions. | Source: https://learn.microsoft.com/windows-365/link/enrollment-restrictions
- [supported, minor] controls[2].api; Governance controls table / command: POST /beta/deviceManagement/importedDeviceIdentities/importDeviceIdentityList imports corporate device identifiers. | Found: POST https://graph.microsoft.com/beta/deviceManagement/importedDeviceIdentities/importDeviceIdentityList importedDeviceIdentities | importedDeviceIdentity collection | Fix: Keep the call and add to row 3's note: 'The request body supplies importedDeviceIdentities.' The parameter is documented at https://learn.microsoft.com/graph/api/intune-enrollment-importeddeviceidentity-importdeviceidentitylist?view=graph-rest-beta. | Source: https://learn.microsoft.com/graph/api/intune-enrollment-importeddeviceidentity-importdeviceidentitylist?view=graph-rest-beta
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist tells administrators to raise Maximum number of devices per user, but the controls table does not give its UI control. | Found: raise **Maximum number of devices per user** above 50 if that account will join more devices. path: "Identity > Devices > Overview > Device Settings > Users may join devices to Microsoft Entra" | Fix: The At rollout step to raise Maximum number of devices per user has no corresponding UI control in the table. Remove 'and raise Maximum number of devices per user above 50 if that account will join more devices' from that checklist bullet; retain the verified limit information in Scope.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist instructs use of a device enrollment manager, but there is no corresponding control row. | Found: Use a device enrolment manager account for shared desks Which users may join devices, including Windows 365 Link, to Microsoft Entra Which users' devices enrol automatically in Intune (MDM user scope) Which Windows 365 Link devices count as corporate-owned at enrolment | Fix: The At rollout step to use a device enrollment manager has no row in the controls table. Remove that checklist bullet, while retaining the verified discussion of DEMs in Scope and Governance controls. Do not add a control row as part of this correction.
-->
