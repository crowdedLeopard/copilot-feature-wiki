---
title: "Microsoft 365 Copilot: Copilot Cowork for GCC High"
slug: "m365-copilot-cowork-for-gcc-high"
roadmapId: 583099
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans Copilot Cowork, which carries out tasks across mail, calendar, Teams and files, for GCC High, targeted for January CY2027. Access, licensing and billing for GCC High are not yet documented, so check readiness now."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Android","iOS","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for GCC High. Microsoft's GCC article says Cowork requires a Microsoft 365 GCC Copilot license and is billed on usage; the worldwide admin page says Cowork uses a usage-based billing model."
audiences: ["m365-admin","security","compliance","finops"]
tags: ["cowork","m365-copilot","spending-policies","usage-based-billing","copilot-credits","web-search","cloud-policy","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 583099"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583099"
    kind: "roadmap"
  - title: "Use Copilot Cowork in Government Community Cloud (GCC)"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-government"
    kind: "learn"
  - title: "Copilot Cowork overview"
    url: "https://learn.microsoft.com/copilot/cowork/"
    kind: "learn"
  - title: "Determine access controls for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-access"
    kind: "learn"
  - title: "Manage Copilot Cowork for your organization"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    kind: "learn"
  - title: "Cowork network endpoints"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-network-endpoints"
    kind: "learn"
  - title: "Understand Microsoft U.S. government cloud environments for Microsoft 365 and Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/gov-overview"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Whether Copilot, including Cowork, can search the web (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Whether Copilot, including Cowork, can search the web (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-cowork-for-government-clouds","spending-policies","copilot-credits","web-search","cloud-policy"]
controls:
  - governs: "Which users in a GCC High tenant can use Cowork"
    scope: "tenant"
    ui: null
    api: null
    note: "Worldwide and GCC grant access through a spending policy that includes Cowork; Microsoft documents no GCC High access setup at the time of writing (December 2026)."
  - governs: "Whether Copilot, including Cowork, can search the web"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview TCM: mode applyOnce, resource microsoft.copilot.allowwebsearch, value 0 enables, 1 disables. Tenant-level policies only; AI Administrator. GCC High admins use config.office365.us."
confidence: "medium"
created: "2026-12-22"
updated: "2026-12-22"
roadmapModified: "2026-12-22T00:03:26"
changes:
  - date: "2026-12-22"
    note: "New briefing: Cowork for GCC High, with what Microsoft has and has not documented for GCC High, the GCC and worldwide reference points, and the web search policy."
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-22"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 75
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "f4277d72aa9b48942e84a529d2b34a8d"
---

## What's changing

Microsoft plans to bring Copilot Cowork to GCC High tenants. Cowork is the Microsoft 365 Copilot capability that carries out tasks for a user: the roadmap item states that Cowork "automatically grounds the work in your emails, meetings, messages, files, and data". Microsoft's Cowork overview describes it sending emails, scheduling meetings, creating documents and posting in Teams, with the user approving each action before it happens.

Microsoft Learn does not describe Cowork in GCC High yet. Microsoft's government article for Cowork says "This article covers GCC only", and the Microsoft 365 Copilot service description's feature table does not list Cowork for any cloud at the time of writing (December 2026). What follows about GCC High is the roadmap's description; the worldwide and GCC pages are given as the closest published reference, not as a description of the GCC High release.

The roadmap item is In development, with a target of January CY2027, release phase General Availability, and platforms Android, iOS and Web.

## Why it matters

Cowork goes beyond chat: it acts in Outlook, Teams, OneDrive and SharePoint on a user's behalf. Microsoft describes GCC High as the environment for organisations handling Controlled Unclassified Information (CUI), so the questions that decide a rollout are how access is granted, how it is paid for and which compliance tools see it. Microsoft has not yet answered any of them for GCC High.

Microsoft has not stated what happens on arrival in GCC High. In worldwide tenants and in GCC, Microsoft's pages say users get Cowork through a spending policy that includes it, and the worldwide access page says a user with no such policy has no access. Whether GCC High uses the same gate is not documented, so confirm it before the January target rather than planning on it.

## Risk assessment

**Data exposure**
- Cowork grounds its work in the user's emails, meetings, messages, files and data (roadmap). Microsoft's GCC article says "Cowork honors existing permissions", so over-shared sites and mailboxes become material Cowork can gather. Fix oversharing on sites that hold CUI before any pilot.
- Microsoft's admin page says that in GCC, Purview features aren't yet supported for Cowork. It says nothing about Purview for Cowork in GCC High at the time of writing.

**Security & identity**
- Microsoft's network endpoints page publishes a Cowork service destination and application ID for GCC only, and tells admins not to derive government addresses from worldwide URLs. No GCC High destination or application ID is published yet, so Conditional Access and proxy reviews cannot be finished in advance.
- The service description says web grounding isn't enabled by default for government clouds, and Microsoft's web search page says its controls apply to Cowork. The **Allow web search in Copilot** policy is the control (see the controls table).

**Autonomy & actions**
- In worldwide tenants, Cowork can send, reply to and forward email inside and outside the organisation, and automated tasks run as the user who created them, carrying over the approvals given at set-up. In GCC, Microsoft says every action requires explicit approval. Which rule applies in GCC High is not stated.

**Change & support**
- Microsoft's GCC release differs from worldwide: Anthropic models aren't available and event-driven tasks support mail and calendar triggers only. No equivalent list for GCC High is published, so hold back user guidance until it is.
- The service description says the Microsoft Copilot app isn't available as a Mac desktop app for GCC High; the roadmap lists Android, iOS and Web.

## Cost and licensing

**Licence.** Not yet published for GCC High. Microsoft's GCC article says Cowork "requires a Microsoft 365 GCC Copilot license, with no separate Cowork license" in GCC, and the worldwide checklist on the Cowork network endpoints page lists a Microsoft 365 Copilot license for each user.

**Meter.** Microsoft's worldwide admin page says Cowork uses a usage-based billing model, in which model responses, tool and skill calls, image generation and browser tasks count toward consumption. The GCC article says GCC tenants are billed on usage and can buy prepaid Copilot Credits or connect an Azure subscription for pay-as-you-go or pre-purchase packs. Whether GCC High uses the same meter, and at what rate, is not yet published.

**Limits.** For worldwide tenants, the access page says credit limits are "a spending safeguard, not a real-time access gate", because enforcement is evaluated asynchronously. Microsoft documents no GCC High spending control for Cowork at the time of writing.

**Indirect costs.** Admin time to review oversharing, Conditional Access and the web search policy before the target date. See [Copilot Credits](/concepts/copilot-credits/) and [spending policies](/concepts/spending-policies/).

## Scope

- **Cloud:** GCC High, as the roadmap item lists it. Microsoft's Cowork government article covers GCC only; a separate briefing covers [Cowork for GCC](/features/m365-copilot-copilot-cowork-for-government-clouds/).
- **Platforms:** Android, iOS and Web on the roadmap item.
- **Users and licences:** Not yet published for GCC High (see Cost and licensing).
- **Roles:** For the web search policy, Office Apps Administrator is the recommended role in the Microsoft 365 Apps admin center, which GCC High admins reach at https://config.office365.us.
- **Rollout:** In development, target January CY2027. Microsoft's GCC article points admins to Message center for tenant availability.

## Governance guidance

### Before rollout
- Ask your Microsoft account team, and watch Message center, for how GCC High tenants will grant Cowork access and pay for it before committing to a pilot date.
- Decide whether Copilot, Cowork included, should search the web, and set the **Allow web search in Copilot** policy in the Microsoft 365 Apps admin center (https://config.office365.us) to match.
- Build a Microsoft Entra security group of pilot users so access can be limited to them once Microsoft documents the GCC High mechanism.

### At rollout
- Read the Message center post for this item when it arrives, and note any default, access control or act-by date it states.
- Check whether Cowork appears for users outside the pilot group, and raise a support case if access cannot be limited.
- Review Conditional Access and proxy rules against the GCC High destination and application ID once Microsoft publishes them.

### After rollout
- Confirm whether Microsoft Purview audit records Cowork activity in GCC High before allowing it on CUI work.
- Re-check the **Allow web search in Copilot** policy after the pilot, as the policy applies to Copilot as a whole.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users in a GCC High tenant can use Cowork</strong><br><small>Tenant</small><br><small class="controls__note">Worldwide and GCC grant access through a spending policy that includes Cowork; Microsoft documents no GCC High access setup at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot, including Cowork, can search the web</strong><br><small>Tenant</small><br><small class="controls__note">Preview TCM: mode applyOnce, resource microsoft.copilot.allowwebsearch, value 0 enables, 1 disables. Tenant-level policies only; AI Administrator. GCC High admins use config.office365.us.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Start with the basics › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

In worldwide tenants, Microsoft's admin page says access to Cowork "is granted only through a spending policy that selects Cowork" (Microsoft 365 admin center, Copilot > Cost Management > Configuration), and the GCC article says GCC admins add users to a spending policy that includes Cowork. Both pages tell government admins not to use the worldwide procedure, and Microsoft Learn documents no GCC High setup at the time of writing (December 2026), so the first row is empty.

The web search policy is set in the Microsoft 365 Apps admin center. Its Tenant Configuration Management (TCM) automation is in preview, works only on tenant-level policies, and needs the AI Administrator role for the signed-in user when applying a setting. The TCM Copilot resource page does not state government-cloud support for the web search resource.

## Open questions

- How will GCC High admins grant and remove Cowork access: through spending policies, as in worldwide and GCC, or another control? Watch Message center and Microsoft's Cowork government article.
- Which licence does Cowork need in GCC High, and is it billed in Copilot Credits, at what rate?
- Which worldwide capabilities (models, approval options, event triggers, plugins) will be missing from Cowork in GCC High?
- Will Microsoft Purview audit, DLP and eDiscovery cover Cowork in GCC High at launch?
- Which network destination and application ID will Cowork use in GCC High?

<!-- rationale
risk: Medium. Cowork acts in mail, Teams and files with the user's existing permissions, and Microsoft has not yet documented how GCC High tenants grant or limit access to it.
cost: Low. Licensing and billing for GCC High are not yet published; the only known cost is admin time. In worldwide tenants and GCC, Microsoft bills Cowork on usage (Copilot Credits).
impact: Medium. It is aimed at Copilot users who delegate multi-step work; Microsoft has not stated which GCC High users get it or whether it appears without admin action.
-->

<!-- verifier-findings (2026-12-22, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / behaviour: The worldwide overview says the user approves each action before it happens. | Found: You approve each action before it happens. | Fix: Replace 'with the user approving each action before it happens' with 'with approval controls that let users approve actions or skip future prompts for similar actions'. The same overview's Stay in control section documents the skip option. | Source: https://learn.microsoft.com/copilot/cowork/
- [supported, minor] Risk assessment: Data exposure / applicability: The Cowork admin page says Purview features are not yet supported in GCC. | Found: In GCC, Cowork runs within the GCC boundary, and Purview features aren't yet supported. | Fix: Add: 'Microsoft documentation differs: the Cowork application card separately describes GCC activity as captured in audit.' Cite https://learn.microsoft.com/copilot/cowork/responsible-ai/copilot-cowork-application-card, whose GCC note says 'activity captured in audit'. Do not infer GCC High audit support from either statement. | Source: https://learn.microsoft.com/copilot/cowork/cowork-admin-governance
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Microsoft says every Cowork action in GCC requires explicit approval. | Found: In GCC, every action requires explicit approval, including actions in automated tasks and file creation. The preauthorization option described applies to worldwide use. | Fix: Replace 'In GCC, Microsoft says every action requires explicit approval' with 'The admin page says every GCC action requires explicit approval and limits preauthorisation to worldwide use; the GCC government article also says users can choose Always allow and skip future approval prompts.' Both cited pages were read; retain the GCC High uncertainty. | Source: https://learn.microsoft.com/copilot/cowork/cowork-admin-governance
- [contradicted, minor] Governance guidance: At rollout; After rollout; Governance controls / consistency: The governance checklist asks readers to review Conditional Access, proxy rules and Purview auditing, but the controls table has no rows for those controls. | Found: Review Conditional Access and proxy rules against the GCC High destination and application ID once Microsoft publishes them. / Confirm whether Microsoft Purview audit records Cowork activity in GCC High / Table rows: GCC High Cowork access; Copilot web search. | Fix: Remove the At rollout checklist step beginning 'Review Conditional Access and proxy rules' and the After rollout step beginning 'Confirm whether Microsoft Purview audit records'. The existing Open questions already retain the unresolved network identity and Purview prerequisites; do not add unverified control rows.
- [supported, minor] rationale: cost / cost: Worldwide Cowork usage-based billing is measured in Copilot Credits. | Found: Microsoft's usage-based billing model charges customers based on actual usage, measured in Copilot Credits. Cowork (Copilot license required) | Fix: Add https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits to sources, titled 'Understand usage-based billing and cost management for Copilot Credits'; its service table explicitly lists Cowork under this meter. Retain the GCC High billing qualification. | Source: https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits
-->
