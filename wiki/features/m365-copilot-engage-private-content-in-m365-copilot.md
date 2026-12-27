---
title: "Microsoft 365 Copilot: answers grounded in Viva Engage private communities and events"
slug: "m365-copilot-engage-private-content-in-m365-copilot"
roadmapId: 515144
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot now uses posts from private Viva Engage communities and events to answer users who can already see them. It is on automatically, with no Engage-side switch; check private community membership."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Covered by the Microsoft Copilot licence: the Viva Engage content page says users must have it to work with Copilot, and that Viva Engage licences aren't required to see Copilot responses grounded in Engage content."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["viva-engage","m365-copilot","oversharing"]
sources:
  - title: "Microsoft 365 Roadmap 515144"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515144"
    kind: "roadmap"
  - title: "Viva Engage content and Microsoft Copilot"
    url: "https://learn.microsoft.com/viva/engage/viva-engage-content-copilot"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Manage Viva Engage Core user licenses in Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Private content mode"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/monitor-private-content"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence, and so get answers grounded in Engage content (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence, and so get answers grounded in Engage content (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["oversharing","microsoft-viva-search-skill-copilot-in-engage","microsoft-viva-enhanced-microsoft-copilot-in-viva-engage","microsoft-purview-information-protection-sensitivity-label-support-in-engage","licensing"]
controls:
  - governs: "Which users hold a Microsoft Copilot licence, and so get answers grounded in Engage content"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Assigns the Microsoft Copilot product licence, rather than an Engage-only entitlement. Unassign licenses is on the same product page."
  - governs: "Tenant or per-community switch to keep Viva Engage content out of Copilot grounding"
    scope: "tenant"
    ui: null
    api: null
    note: "The Engage admin center does not provide a toggle to enable or disable content sharing with Copilot."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-07-13T23:07:14"
changes:
  - date: "2026-12-03"
    note: "New briefing: Copilot grounding in private Viva Engage communities and events, launched and on by default with no Engage-side switch."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 34 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the licence control: it assigns the Microsoft Copilot product licence, is not a block on all Copilot experiences and is not the only lever; cited Manage Copilot Chat."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 38 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 40 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 37
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "03a95b058b999ae5188024d7e57f3f96"
---

## What's changing

Microsoft 365 Copilot uses posts from private Viva Engage communities and from events as grounding for its answers. Microsoft's Copilot release notes for August 25, 2026 describe the change: "Microsoft 365 Copilot includes private Engage community and event content when responding to queries. Previously, Copilot did not incorporate private community data."

The Learn page [Viva Engage content and Microsoft Copilot](https://learn.microsoft.com/viva/engage/viva-engage-content-copilot) lists the content types used as "Posts from public communities, private communities, Answers, Events, and Storylines" and states that "Only content that users have permission to view is eligible for grounding." It says the feature "operates automatically and without intervention from the Engage admin" and that the Engage admin center does not provide a toggle to enable or disable content sharing with Copilot. Answers can appear in any Microsoft 365 app where the user runs Copilot.

The roadmap item is **Launched**, released to General Availability, with a target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

Two Microsoft pages disagree. The Viva Engage Core licences page still says that Engage content appearing in Workplace Search and in Copilot 365 "is limited to Question posts from public communities", Answers and Storylines. The content page and the release notes describe private community and event posts as included.

## Why it matters

Private Engage communities often hold discussions that their owners expected to stay inside a known circle: HR cases, leadership groups, project code names. Nothing about who can read them changes, but Copilot now pulls them into answers, in any Microsoft 365 app where Copilot runs, for every member who asks a related question. Stale memberships (people who changed role but were never removed) now matter more, because those members get the content summarised for them without visiting the community.

The change is already on: Microsoft documents it as automatic, with no Engage admin center toggle. Levers an administrator has today include who holds a Microsoft 365 Copilot licence and who belongs to each private community. Treat this as an oversharing review of Engage, not as a feature to switch on.

## Risk assessment

**Data exposure**
- Posts in private communities and events become grounding for Copilot answers to members. Access is trimmed to what the user can view, so exposure follows community membership; an over-broad or stale member list is the main way content reaches the wrong person. See [/concepts/oversharing/](/concepts/oversharing/).
- Microsoft Learn documents no setting to keep an individual community, or Engage as a whole, out of Copilot grounding at the time of writing (December 2026).

**Security & identity**
- No new identity: the content page says Copilot only grounds responses in Viva Engage content that the user has permission to access.
- Engage and verified admins can turn on Private content mode to grant themselves temporary access to private communities; whether that widens what Copilot grounds on for that admin is not stated.

**Autonomy & actions**
- No change: the content page describes Engage posts as a grounding source for answers and describes no action Copilot takes in Engage as part of this feature.

**Change & support**
- Users may be surprised to see private community discussions cited in Copilot answers in other apps. The licences page that still limits Copilot to public Question posts, Answers and Storylines will mislead anyone troubleshooting from it.

## Cost and licensing

- **Licence:** the [Viva Engage content and Microsoft Copilot](https://learn.microsoft.com/viva/engage/viva-engage-content-copilot) page says users must have the Microsoft Copilot licence to work with Microsoft Copilot, and that Viva Engage licences aren't required for users to see Copilot responses grounded in Engage content.
- **Meter:** the content page names no meter or charge for Engage grounding.
- **Indirect cost:** admin and community-owner time to review private community membership, and communication to users.

## Scope

- **Users:** people with a Microsoft Copilot licence, in any Microsoft 365 app where they use Copilot. An Engage licence is not required to see Engage-grounded answers, according to the content page.
- **Content:** posts from private communities and events, in addition to public communities, Answers and Storylines, limited to what each user has permission to view.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Web, as the roadmap record lists it.
- **Status:** Launched, General Availability, target May CY2026.
- **Admin role:** the content page says the feature runs without intervention from the Engage admin.

## Governance guidance

### Before rollout
- Take stock of which users hold a Microsoft Copilot licence on the Billing > Licenses page of the Microsoft 365 admin center; these are the users whose answers can now draw on private Engage content.
- List the private Engage communities and events that carry sensitive discussions, with the Engage admin, and ask their community admins to remove members who no longer need access.

### At rollout
- Tell community admins and corporate communicators that posts in private communities and events can now appear in Copilot answers for members.
- Brief the helpdesk that the Viva Engage Core licences page still describes Copilot as limited to public Question posts, Answers and Storylines, and that the content page and release notes say otherwise.

### After rollout
- Watch Message center and the Viva Engage content and Microsoft Copilot page for a tenant or per-community control over Engage grounding.
- Note that removing a Microsoft Copilot licence changes licensed entitlement; it is not a block on all Copilot experiences ([Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat)).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence, and so get answers grounded in Engage content</strong><br><small>User</small><br><small class="controls__note">Assigns the Microsoft Copilot product licence, rather than an Engage-only entitlement. Unassign licenses is on the same product page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or per-community switch to keep Viva Engage content out of Copilot grounding</strong><br><small>Tenant</small><br><small class="controls__note">The Engage admin center does not provide a toggle to enable or disable content sharing with Copilot.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The licence row is a product-level entitlement control, not an Engage-only grounding switch: it controls Microsoft Copilot licence assignment. Inside Engage, exposure follows community membership; community admins add and remove members of their own communities, and Engage admins can assign community admins ([Manage administrator roles in Viva Engage](https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions#community-administrator)). Viva Feature Access Management lists AI Summarization as its Viva Engage feature and has no policy for Copilot grounding in Engage content.

## Open questions

- Will Microsoft add a tenant-wide or per-community setting to keep Viva Engage content out of Copilot grounding? Watch Message center and the Viva Engage content and Microsoft Copilot page.
- Does a Microsoft Purview sensitivity label on an Engage community change whether its posts are used for Copilot grounding?
- Does turning on Private content mode widen the Engage content Copilot grounds on for the admin who enabled it?
- Which Learn page is current: the Viva Engage Core licences page that limits Copilot 365 to public Question posts, Answers and Storylines, or the content page that includes private communities and events?

<!-- rationale
risk: Medium. Copilot answers stay within what each user can already open in Engage, but private community posts become easier to surface, and the Engage admin center has no toggle to stop it.
cost: Low. The Learn page requires the Microsoft Copilot licence for users and says no Viva Engage licence is needed; the cost is admin time reviewing private communities.
impact: Medium. Users with a Microsoft 365 Copilot licence who belong to private Engage communities or events notice richer answers; other users see no change.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Copilot pulls private community discussions into answers for every member who asks a related question. | Found: Searched: Viva Engage content Copilot grounding identity action every query meter charge. Read Viva Engage content and Microsoft Copilot and the August 25 release notes; they establish eligibility and access trimming, not guaranteed retrieval for every related query. | Fix: Replace 'but Copilot now pulls them into answers, in any Microsoft 365 app where Copilot runs, for every member who asks a related question' with 'but Copilot can now use them to ground answers, in any Microsoft 365 app where the user runs Copilot, when the user has permission to view them'.
- [unsupported, major] Risk assessment: Security & identity / behaviour: This feature introduces no new identity. | Found: Searched: Viva Engage content Copilot grounding identity action every query meter charge. Read the Engage content/Copilot page and release notes. They state permission trimming, not identity architecture; identity statements for the Cowork plugin concern another feature. | Fix: Remove 'No new identity:' and retain 'The content page says Copilot only grounds responses in Viva Engage content that the user has permission to access.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: Every control the governance checklist tells readers to set or check is represented in the controls table. | Found: Checklist: 'ask their community admins to remove members who no longer need access.' Table: Microsoft Copilot licence assignment and an undocumented tenant or per-community grounding switch; no membership-removal row. | Fix: Remove 'and ask their community admins to remove members who no longer need access' from the Before rollout checklist bullet, retaining the private-community and event inventory advice.
-->
