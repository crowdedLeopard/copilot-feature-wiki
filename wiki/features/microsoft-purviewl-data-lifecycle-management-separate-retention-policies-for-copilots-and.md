---
title: "Microsoft Purview: separate retention policy locations for Copilot and AI app interactions"
slug: "microsoft-purviewl-data-lifecycle-management-separate-retention-policies-for-copilots-and"
roadmapId: 520388
topic: "governance"
products: ["Microsoft Purview"]
summary: "Retention policies now have their own locations for Copilot experiences and AI apps, apart from Teams chats. From 15 January 2027 legacy Teams policies stop covering Copilot interactions, so compliance admins need a Copilot policy before then."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "high"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Microsoft Copilot interaction retention needs Microsoft 365 E3/E5 + Microsoft 365 Copilot or a listed equivalent. Pay-as-you-go billing (an Azure subscription linked to the tenant) is required to create policies with these locations. Microsoft 365 Copilot interactions are not charged; other AI interactions are metered per prompt and response."
audiences: ["compliance","m365-admin","finops"]
tags: ["purview","data-lifecycle-management","retention","m365-copilot","copilot-studio","security-copilot","pay-as-you-go","collection-policies","ediscovery","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 520388"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=520388"
    kind: "roadmap"
  - title: "Learn about retention for Copilot & AI apps"
    url: "https://learn.microsoft.com/purview/retention-policies-copilot"
    kind: "learn"
  - title: "Create and configure retention policies"
    url: "https://learn.microsoft.com/purview/create-retention-policies"
    kind: "learn"
  - title: "Get started with data lifecycle management"
    url: "https://learn.microsoft.com/purview/get-started-with-data-lifecycle-management"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "PowerShell cmdlets for retention policies and retention labels"
    url: "https://learn.microsoft.com/purview/retention-cmdlets"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for other AI apps"
    url: "https://learn.microsoft.com/purview/ai-other-apps"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-lifecycle-management-legacy-teams-retention-policies-covering-copil","microsoft-purview-data-lifecycle-management-dlm-meter-change","microsoft-purview-data-lifecycle-management-retention-for-copilot-memory","ediscovery","role-groups"]
controls:
  - governs: "Whether a retention policy retains or deletes Microsoft 365 Copilot and other Copilot experience interactions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Choose the type of retention policy to create > Static > Choose locations to apply the policy > Microsoft Copilot experiences"
      docs: "https://learn.microsoft.com/purview/create-retention-policies"
    api:
      kind: "powershell"
      call: "Set-AppRetentionCompliancePolicy -Identity \"<policy name>\" -Applications \"User:M365Copilot\""
      docs: "https://learn.microsoft.com/purview/create-retention-policies"
    note: "The cmdlet adds Microsoft 365 Copilot interactions to an existing policy for newer locations. Requires pay-as-you-go billing. Admin units are not supported."
  - governs: "Whether a legacy 'Teams chats and Copilot interactions' policy is made Teams chats only"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-RetentionCompliancePolicy -Identity \"<policy name>\" -Applications \"User:TeamsChatUserInteractions\""
      docs: "https://learn.microsoft.com/purview/create-retention-policies"
    note: "From 15 January 2027 Purview treats these policies as Teams-only regardless."
confidence: "high"
created: "2026-11-28"
updated: "2026-11-29"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-11-28"
    note: "New briefing on separate retention policy locations for Copilot and AI apps, and the 15 January 2027 end of Copilot coverage in legacy Teams policies."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected licensing to mixed with the service description's Copilot retention licences, reworded the Usage center pause statement and Other AI apps scope, completed the portal path, and removed checklist steps that had no control row."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 83
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4f1b8d3cb51d9c97bda698f9d278f937"
---

## What's changing

Microsoft Purview retention policies now treat Copilot and AI app interactions as locations of their own, separate from Teams chats. Until this change, Microsoft 365 Copilot and Microsoft 365 Copilot Chat messages were automatically included in the **Teams chats and Copilot interactions** location. Newly created retention policies offer three locations instead:

- **Microsoft Copilot experiences**: Microsoft 365 Copilot, Security Copilot, Copilot in Fabric and Copilot Studio.
- **Enterprise AI apps**: Entra-registered AI apps, ChatGPT Enterprise and Microsoft Foundry.
- **Other AI apps**: ChatGPT, Google Gemini, DeepSeek and the consumer Microsoft Copilot. The policy creation page lists Microsoft Bing in this group instead of consumer Copilot; the two Learn pages differ.

A policy covers user prompts and responses. For Microsoft 365 Copilot and Copilot Studio these are captured without further setup; for the other Copilots and AI apps, a collection policy with the setting to capture content must exist first. The data is stored in a hidden folder in each user's Exchange Online mailbox and is searchable with eDiscovery until it is permanently deleted.

The Learn page for creating retention policies states that, beginning 15 January 2027, Microsoft Purview will treat existing **Teams chats and Copilot interactions** policies as Teams-only. Microsoft 365 Copilot interactions, both those already retained and new ones, will then no longer be retained or deleted by those policies. The roadmap item is Launched (General Availability), with a target of March CY2026, and lists GCC High as its cloud. See also [the briefing on legacy Teams policies](/features/microsoft-purview-data-lifecycle-management-legacy-teams-retention-policies-covering-copil/).

## Why it matters

Any organisation that meets a retention or deletion obligation for Copilot conversations through a Teams chats policy loses that coverage on 15 January 2027 without doing anything. The new locations do nothing until an administrator creates a policy that uses them, so the gap stays open until someone acts. Because the change also applies to Copilot interactions that were already retained, a legal or regulatory hold that rests only on the legacy policy should be replaced before that date, not after.

The split also lets compliance teams set different retention periods for Copilot, for sanctioned enterprise AI apps and for consumer AI tools, and it brings a new Azure bill for interactions outside Microsoft 365 Copilot. Expect questions from users who still see deleted messages in Copilot: Microsoft states that what is visible in an AI app does not show whether a message is retained or deleted, and that eDiscovery is the place to verify.

## Risk assessment

**Data exposure**
- Prompts and responses are copied to a hidden mailbox folder that eDiscovery can search. A retain policy on **Other AI apps** keeps consumer AI conversations captured by a collection policy, which widens what an eDiscovery search returns; scope it with the **Choose** and **Exclude** options.
- When a user leaves and the account is deleted, messages under retention move to an inactive mailbox and stay searchable.

**Security & identity**
- Admin units are not supported for this policy: the creation page says to keep **Full directory**, so a role group restricted to an admin unit cannot scope it.

**Autonomy & actions**
- A delete policy removes messages through a timer job; Microsoft gives the example that a one-day delete setting can take 16 days to remove a message from eDiscovery results. Any other retention policy for the same location, Litigation Hold, delay hold or eDiscovery hold suspends permanent deletion.

**Change & support**
- After 15 January 2027, a Get command on a legacy policy still shows it covering MicrosoftTeams, while in processing it covers Teams interactions only. Do not use the cmdlet output to confirm Copilot coverage.

## Cost and licensing

**Licence.** The data lifecycle management getting-started page sends readers to the Microsoft Purview service description for feature-level licensing, and states that pay-as-you-go billing must be set up to create retention policies that include **Microsoft Copilot experiences**, **Enterprise AI apps** or **Other AI apps**. For retention policies that apply to Microsoft Copilot interactions, the [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Microsoft 365 E3/E5 + Microsoft 365 Copilot, Microsoft 365 E3 + Microsoft Purview Suite + Microsoft 365 Copilot, or Microsoft 365 E3 + Microsoft E5 Information Protection and Governance + Microsoft 365 Copilot. Adaptive scopes for Microsoft 365 Copilot interaction retention policies require Microsoft 365 E5 + Microsoft 365 Copilot, Microsoft 365 E3 + Microsoft Purview Suite + Microsoft 365 Copilot, or Microsoft 365 E3 + Microsoft 365 E5 Information Protection and Governance + Microsoft 365 Copilot.

**Meter.** Microsoft 365 Copilot interactions are not charged. For other AI interactions, the Data Lifecycle Management meter counts non-Microsoft 365 Copilot or AI app interactions under a retention policy, each prompt and each response counting separately. Pay-as-you-go is billed through Azure: the tenant must be associated with an active Azure subscription, and an Azure bill is generated monthly. Learn's billing models page gives the unit of measure but no price per interaction. See also [the meter change briefing](/features/microsoft-purview-data-lifecycle-management-dlm-meter-change/).

**Spend visibility.** The **Usage center** (in preview) shows pay-as-you-go usage by feature and lets an administrator toggle **Data lifecycle management** between paused and active. Microsoft Learn does not say what pausing does to policies already retaining AI interactions (November 2026).

**Indirect costs.** Collection policies are a prerequisite for AI apps other than Microsoft 365 Copilot and Copilot Studio, and retained interactions add to eDiscovery review volume.

## Scope

- **Who is covered:** by default a new policy selects all users; **Choose** and **Exclude** narrow it. Adaptive scopes are also supported.
- **Apps:** Microsoft 365 Copilot and Copilot Studio without further setup; Security Copilot, Copilot in Fabric, enterprise AI apps and other AI apps need a collection policy that captures content. The [Other AI apps guidance](https://learn.microsoft.com/purview/ai-other-apps) restricts browser support to Edge and names ChatGPT, Microsoft Chat (consumer version), Google Gemini and DeepSeek; it also describes retaining prompts and responses at the network layer through network data security.
- **Roles:** Microsoft recommends the **Compliance Administrator** role group, or a custom role group with the **Retention Management** role.
- **Clouds and platform:** the roadmap record lists GCC High and Web.
- **Prerequisite:** pay-as-you-go billing linked to an Azure subscription.

## Governance guidance

### Before rollout
- List every retention policy that uses the **Teams chats and Copilot interactions** location and note which ones are relied on for Copilot retention or deletion.
- Confirm with legal which Copilot interactions are under a hold or a retention obligation that rests only on those legacy policies.

### At rollout
- Create a retention policy with the **Microsoft Copilot experiences** location before 15 January 2027, matching the retention period the legacy policy applied.
- Convert legacy policies to Teams chats only with Set-RetentionCompliancePolicy and the User:TeamsChatUserInteractions value, so their scope is explicit.

### After rollout
- Review the policy's user inclusions when people leave, since their messages move to inactive mailboxes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a retention policy retains or deletes Microsoft 365 Copilot and other Copilot experience interactions</strong><br><small>Tenant</small><br><small class="controls__note">The cmdlet adds Microsoft 365 Copilot interactions to an existing policy for newer locations. Requires pay-as-you-go billing. Admin units are not supported.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Policies › Retention policies › New retention policy › Choose the type of retention policy to create › Static › Choose locations to apply the policy › Microsoft Copilot experiences <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AppRetentionCompliancePolicy -Identity &quot;&lt;policy name&gt;&quot; -Applications &quot;User:M365Copilot&quot;</code> <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a legacy 'Teams chats and Copilot interactions' policy is made Teams chats only</strong><br><small>Tenant</small><br><small class="controls__note">From 15 January 2027 Purview treats these policies as Teams-only regardless.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-RetentionCompliancePolicy -Identity &quot;&lt;policy name&gt;&quot; -Applications &quot;User:TeamsChatUserInteractions&quot;</code> <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Policy authors need the **Compliance Administrator** role group or the **Retention Management** role; viewing the Usage center needs Global Reader, Security Reader or Global Admin. Admin units are not supported for this policy. The Usage center can toggle the Data lifecycle management feature between paused and active states, but Learn does not describe its effect on retention. The **Enterprise AI apps** and **Other AI apps** locations sit on the same **Choose locations to apply the policy** page, and the retention cmdlets page lists the New-AppRetentionCompliancePolicy and Set-AppRetentionCompliancePolicy cmdlets for them. Where several policies apply, the [principles of retention](https://learn.microsoft.com/purview/retention#the-principles-of-retention-or-what-takes-precedence) decide the outcome.

## Open questions

- What does pausing Data lifecycle management in the Usage center do to retention policies on AI interactions that are already running? Watch the Usage center Learn page.
- What is the price per non-Microsoft 365 AI interaction under a retention policy? Watch the Purview billing models page.
- Does the Other AI apps location cover Microsoft Bing or the consumer Microsoft Copilot? Two Learn pages list different apps.
- When will admin units be supported for Copilot and AI app retention policies? Watch the create retention policies page.

<!-- rationale
risk: High. From 15 January 2027, legacy 'Teams chats and Copilot interactions' policies stop retaining or deleting Microsoft 365 Copilot interactions, including those already retained, unless a policy using the new Copilot location is in place.
cost: Variable. Pay-as-you-go billing must be set up to use these locations. Microsoft 365 Copilot interactions are not charged; other Copilot and AI app interactions are metered per prompt and response, billed to Azure.
impact: Medium. Compliance, records and eDiscovery teams notice: what is kept and for how long changes. Microsoft states that what users see in their AI apps does not reflect retention.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing: opening / behaviour: New retention policies have separate Copilot and AI app locations instead of the combined Teams chats location. | Found: Retention policies for Microsoft 365 Copilot and Microsoft 365 Copilot Chat are now separate from Teams chats, and newly created retention policies support the following locations: | Fix: After the locations list add: 'The roadmap lists General Availability and the retention guidance describes these locations as available, but the Set-AppRetentionCompliancePolicy reference still marks Microsoft Copilot experiences, Enterprise AI apps and Other AI apps as preview.' Cite https://learn.microsoft.com/powershell/module/exchange/set-appretentioncompliancepolicy. | Source: https://learn.microsoft.com/purview/retention-policies-copilot
- [supported, minor] controls[0].api; controls[0].note; Governance controls: table / command: Set-AppRetentionCompliancePolicy -Identity "<policy name>" -Applications "User:M365Copilot" adds Microsoft 365 Copilot interactions to an existing newer-location policy. | Found: To add Microsoft 365 Copilot interactions to an existing retention policy for newer locations ... Set-AppRetentionCompliancePolicy -Identity “<policy name>” -Applications "User:M365Copilot" | Fix: Keep the guide-supported call and append to controls[0].note: 'The configuration guide gives User:M365Copilot alone; the Set-AppRetentionCompliancePolicy reference instead requires all of User:M365Copilot,CopilotForSecurity,CopilotinFabricPowerBI,CopilotStudio,CopilotinBusinessApplicationplatformsSales,SQLCopilot together. Microsoft documents conflicting parameter guidance.' Cite https://learn.microsoft.com/powershell/module/exchange/set-appretentioncompliancepolicy. Do not silently replace the call with the broader value. | Source: https://learn.microsoft.com/purview/create-retention-policies
- [supported, minor] controls[0].ui; Governance controls: table / admin-path: The printed Microsoft Purview portal path through New retention policy, Static and Choose locations reaches Microsoft Copilot experiences. | Found: Solutions > Data Lifecycle Management > Policies > Retention policies. ... Select New retention policy ... If you chose Static: On the Choose locations to apply the policy page, select one or more locations | Fix: Replace the path with 'Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Assign admin units > Full directory > Choose the type of retention policy to create > Static > Choose locations to apply the policy > Microsoft Copilot experiences > Decide if you want to retain content, delete it, or both'. The current path reaches the correct location but omits the default admin-units page and stops before the retention-action page. | Source: https://learn.microsoft.com/purview/create-retention-policies
- [supported, minor] controls[1].api; Governance guidance: At rollout; Governance controls: table / command: Set-RetentionCompliancePolicy -Identity "<policy name>" -Applications "User:TeamsChatUserInteractions" converts an existing legacy policy to Teams chats only. | Found: To make your existing retention policy for the older locations a Teams chat only policy: Set-RetentionCompliancePolicy -Identity "<policy name>" -Applications "User:TeamsChatUserInteractions" | Fix: Keep the guide-supported call and append to controls[1].note: 'The configuration guide documents User:TeamsChatUserInteractions, but the Set-RetentionCompliancePolicy reference lists only Microsoft 365 Group targets for -Applications; the two pages disagree.' Cite https://learn.microsoft.com/powershell/module/exchange/set-retentioncompliancepolicy. | Source: https://learn.microsoft.com/purview/create-retention-policies
-->
