---
kind: "concept"
title: "Global Secure Access: which traffic does Microsoft Entra route and inspect, and who decides?"
slug: "global-secure-access"
summary: "Global Secure Access is Microsoft Entra's network access service (Internet Access and Private Access). Administrators use it to decide which user traffic is routed through Microsoft, and which filtering, content and Purview inspection policies apply to whom."
created: "2026-12-04"
updated: "2026-12-04"
version: 2
tags: ["global-secure-access","conditional-access","entra-id","network-data-security","dlp","monitoring"]
covers: []
sources:
  - title: "What is Global Secure Access?"
    url: "https://learn.microsoft.com/entra/global-secure-access/overview-what-is-global-secure-access"
    kind: "learn"
  - title: "Global Secure Access traffic forwarding profiles"
    url: "https://learn.microsoft.com/entra/global-secure-access/concept-traffic-forwarding"
    kind: "learn"
  - title: "How to manage the Internet Access traffic forwarding profile"
    url: "https://learn.microsoft.com/entra/global-secure-access/how-to-manage-internet-access-profile"
    kind: "learn"
  - title: "Assign users and devices to traffic forwarding profiles"
    url: "https://learn.microsoft.com/entra/global-secure-access/how-to-manage-users-groups-assignment"
    kind: "learn"
  - title: "How to configure Global Secure Access web content filtering"
    url: "https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering"
    kind: "learn"
  - title: "Create content policies for network content filtering"
    url: "https://learn.microsoft.com/entra/global-secure-access/how-to-network-content-filtering"
    kind: "learn"
  - title: "Configure Microsoft Entra Internet Access using Microsoft Graph APIs"
    url: "https://learn.microsoft.com/graph/tutorial-entra-internet-access"
    kind: "learn"
  - title: "Update forwardingProfile"
    url: "https://learn.microsoft.com/graph/api/networkaccess-forwardingprofile-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Add a custom bypass rule to Global Secure Access Internet Access"
    url: "https://learn.microsoft.com/entra/global-secure-access/scripts/powershell-bypass-script"
    kind: "learn"
  - title: "Install the Global Secure Access client for Windows"
    url: "https://learn.microsoft.com/entra/global-secure-access/how-to-install-windows-client"
    kind: "learn"
  - title: "Install the Global Secure Access client for macOS"
    url: "https://learn.microsoft.com/entra/global-secure-access/how-to-install-macos-client"
    kind: "learn"
related: ["conditional-access","microsoft-purview-data-loss-prevention-extend-purview-data-security-to-the-network-layer-v","microsoft-purview-data-loss-prevention-apply-purview-network-data-security-dlp-policies-to","endpoint-dlp","licensing"]
controls:
  - governs: "Whether the Internet Access traffic forwarding profile forwards traffic"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Global Secure Access > Connect > Traffic forwarding > Internet access profile"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-manage-internet-access-profile"
    api:
      kind: "graph"
      call: "PATCH /beta/networkAccess/forwardingProfiles/{forwardingProfileId}"
      docs: "https://learn.microsoft.com/graph/tutorial-entra-internet-access"
    note: "Request-body property state set to enabled. Global Secure Access Administrator. Beta API."
  - governs: "Which users, groups and devices receive a traffic forwarding profile"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Global Secure Access > Connect > Traffic forwarding > profile > Assignments > User and device assignments > View > No users and devices, All users and devices, or Selected users and devices"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-manage-users-groups-assignment"
    api:
      kind: "graph"
      call: "PATCH /beta/networkAccess/forwardingProfiles/{forwardingProfileId}"
      docs: "https://learn.microsoft.com/graph/api/networkaccess-forwardingprofile-update?view=graph-rest-beta"
    note: "Request-body property associations. Portal: Global Secure Access Administrator and Application Administrator."
  - governs: "Destinations the Internet Access profile bypasses or explicitly acquires"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Global Secure Access > Connect > Traffic forwarding > Internet Access policies > View > Custom Bypass or Custom Acquire > Add rule"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-manage-internet-access-profile"
    api:
      kind: "graph"
      call: "POST /beta/networkaccess/forwardingPolicies('{forwardingPolicyId}')/policyRules"
      docs: "https://learn.microsoft.com/entra/global-secure-access/scripts/powershell-bypass-script"
    note: "Default Bypass, Microsoft Traffic Bypass and Default Acquire rules cannot be changed. Documented automation adds Custom Bypass rules; action is bypass, destinations specifies endpoints, and ruleType, ports and protocol describe the match."
  - governs: "Web categories, URLs and FQDNs that a web content filtering policy allows or blocks"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Global Secure Access > Secure > web content filtering policy > Create policy > Add rule"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering"
    api:
      kind: "graph"
      call: "POST /beta/networkaccess/filteringPolicies"
      docs: "https://learn.microsoft.com/graph/tutorial-entra-internet-access"
    note: "Global Secure Access Administrator. Beta API. URL filtering is in preview. Request-body properties policyRules and action specify the destination rules and allow/block action."
  - governs: "File and text content a content policy allows, blocks or sends to Purview"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Global Secure Access > Secure > Content policies > + Create Policy > Rules > Add a new rule > Action"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-network-content-filtering"
    api: null
    note: "Scan with Purview needs a Purview licence and a matching Purview DLP policy."
  - governs: "Security profile grouping filtering and content policies"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Global Secure Access > Secure > Security profiles > Create profile"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering"
    api:
      kind: "graph"
      call: "POST /beta/networkaccess/filteringProfiles"
      docs: "https://learn.microsoft.com/graph/tutorial-entra-internet-access"
    note: "Global Secure Access Administrator. Beta API. The policies request-body property holds policy links; the tutorial links an existing policy with POST /beta/networkaccess/filteringProfiles/{filteringProfileId}/policies."
  - governs: "Which users a security profile applies to, through Conditional Access"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Conditional Access > Policies > New policy > Session > Use Global Secure Access security profile"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering"
    api:
      kind: "graph"
      call: "POST /beta/identity/conditionalAccess/policies"
      docs: "https://learn.microsoft.com/graph/tutorial-entra-internet-access"
    note: "Session control globalSecureAccessFilteringProfile. At least Conditional Access Administrator. The content-policy guide shows Identity > Protection > Conditional Access > + Create new policy instead."
  - governs: "Policies applied to all traffic through the baseline security profile"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Global Secure Access > Secure > Security profiles > Baseline profile > Link a policy > Existing policy"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering"
    api:
      kind: "graph"
      call: "POST /beta/networkaccess/filteringProfiles/{baseline-profile-id}/policies"
      docs: "https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering"
    note: "Applies without a Conditional Access policy, at priority 65,000. Beta API. The policy.id request-body property identifies the policy to link."
confidence: "medium"
dependents: 5
changes:
  - date: "2026-12-04"
    note: "New page: how Global Secure Access routes and inspects traffic, its licences, limits and the controls that decide who is covered."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: documented Graph automation for Custom Bypass rules, the content-policy rule path, fuller admin paths, preview status of URL filtering and traffic logs, and device prerequisites by client; removed two checklist items with no matching control."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 103 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 103
  confirmed: 101
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "00c52dbbb5a8acb67fb8106b6cb016e2"
---

## What it is

Global Secure Access is Microsoft's name for Microsoft Entra Internet Access and Microsoft Entra Private Access together, its Security Service Edge (SSE) solution, and for the area of the Microsoft Entra admin center where both are managed. It sends user traffic through Microsoft's network so that identity-aware policies can allow, block or inspect it.

### How traffic reaches it

Traffic arrives from the Global Secure Access client (Windows, macOS, iOS and Android) or from a remote network such as a branch office. **Traffic forwarding profiles** decide which traffic is sent: the service evaluates traffic through the Microsoft access profile, then the Private access profile, then the Internet access profile, and traffic that matches none of them is not forwarded. A system-managed Microsoft Entra traffic profile for authentication traffic switches on automatically whenever any other profile is active.

### How policy is applied

| Part | What it does |
| --- | --- |
| Web content filtering policy | Allows or blocks web categories, URLs and FQDNs (URL filtering is in preview) |
| Content policy | Allows or blocks file and text types, or sends them to Microsoft Purview (**Scan with Purview**) |
| Security profile | Groups filtering and content policies |
| Conditional Access policy | Delivers a security profile to users through the session control **Use Global Secure Access security profile** |
| Baseline profile | Applies its policies to all traffic routed through the service, at the lowest priority, with no Conditional Access policy |

At sign-in, Conditional Access adds the applicable security profiles to the user's token, and the service evaluates their policies in priority order. How Conditional Access itself works is on [Conditional Access](/concepts/conditional-access/).

## Why it matters

Global Secure Access is the network path that Purview network data security depends on. Content reaches Purview for network inspection when the Internet access profile acquires the traffic and a content policy rule set to **Scan with Purview** sends it, and Microsoft states that without a matching Purview DLP policy the content policy cannot inspect content or enforce audit or block decisions. Both halves have to be set up; see [network data security through Entra Internet Access](/features/microsoft-purview-data-loss-prevention-extend-purview-data-security-to-the-network-layer-v/).

Acquisition and enforcement are separate decisions. Acquisition rules decide which traffic reaches the service, not whether it is allowed or blocked. Filtering reaches users through a security profile linked to a Conditional Access policy, or through the baseline profile, which needs no Conditional Access policy.

## Cost and licensing

- **Internet Access** and **Private Access** are each included in the Microsoft Entra Suite licence and are also sold standalone. Users of either also need Microsoft Entra ID P1 or P2.
- **Internet Access for Microsoft services** (the Microsoft traffic profile) is included in Microsoft Entra ID P1 or P2.
- Most Global Secure Access services use a per-user licence model unless otherwise stated. The Global Secure Access overview directs readers to Microsoft Entra Plans & Pricing for licensing costs.
- **Remote networks** need a combined total of at least 50 Microsoft Entra ID P1 and Microsoft Entra Internet Access licences.
- **Content policies** need an Internet Access licence. **Scan with Purview** also needs a Microsoft Purview licence; basic content filtering does not.
- **Network controls for agents** need a Microsoft Agent 365 licence.

## Risks and limits

- The Internet access profile does not include destinations in the Microsoft traffic profile. Enabling it alone leaves Microsoft traffic outside it; Microsoft advises enabling both.
- The client does not acquire IPv6 traffic, which goes directly to the network, and DNS over HTTPS must be disabled for traffic to be tunnelled.
- Without TLS inspection, only SNI-based web content filtering rules apply to HTTPS traffic.
- A new security profile can take 60 to 90 minutes to take effect, because the user needs a new access token. A new forwarding rule takes 10 to 20 minutes to reach the client.
- **Scan with Purview** inspects content up to 3 MB, does not support OCR, and sends only traffic mapped to an Entra user identity. When inspection cannot complete, traffic is allowed (fail-open).
- Network content filtering works with the Internet access profile only. When its rate limits are exceeded, traffic is blocked (fail-closed).
- The content-policy how-to lists Entra joined or hybrid joined devices as a prerequisite. The Windows client guide also supports Entra registered devices in preview for Private Access only; the macOS guide requires registration through Company Portal.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Internet Access traffic forwarding profile forwards traffic</strong><br><small>Tenant</small><br><small class="controls__note">Request-body property state set to enabled. Global Secure Access Administrator. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Global Secure Access › Connect › Traffic forwarding › Internet access profile <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-manage-internet-access-profile" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/networkAccess/forwardingProfiles/{forwardingProfileId}</code> <a href="https://learn.microsoft.com/graph/tutorial-entra-internet-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups and devices receive a traffic forwarding profile</strong><br><small>User</small><br><small class="controls__note">Request-body property associations. Portal: Global Secure Access Administrator and Application Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Global Secure Access › Connect › Traffic forwarding › profile › Assignments › User and device assignments › View › No users and devices, All users and devices, or Selected users and devices <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-manage-users-groups-assignment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/networkAccess/forwardingProfiles/{forwardingProfileId}</code> <a href="https://learn.microsoft.com/graph/api/networkaccess-forwardingprofile-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Destinations the Internet Access profile bypasses or explicitly acquires</strong><br><small>Tenant</small><br><small class="controls__note">Default Bypass, Microsoft Traffic Bypass and Default Acquire rules cannot be changed. Documented automation adds Custom Bypass rules; action is bypass, destinations specifies endpoints, and ruleType, ports and protocol describe the match.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Global Secure Access › Connect › Traffic forwarding › Internet Access policies › View › Custom Bypass or Custom Acquire › Add rule <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-manage-internet-access-profile" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/networkaccess/forwardingPolicies('{forwardingPolicyId}')/policyRules</code> <a href="https://learn.microsoft.com/entra/global-secure-access/scripts/powershell-bypass-script" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Web categories, URLs and FQDNs that a web content filtering policy allows or blocks</strong><br><small>Tenant</small><br><small class="controls__note">Global Secure Access Administrator. Beta API. URL filtering is in preview. Request-body properties policyRules and action specify the destination rules and allow/block action.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Global Secure Access › Secure › web content filtering policy › Create policy › Add rule <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/networkaccess/filteringPolicies</code> <a href="https://learn.microsoft.com/graph/tutorial-entra-internet-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>File and text content a content policy allows, blocks or sends to Purview</strong><br><small>Tenant</small><br><small class="controls__note">Scan with Purview needs a Purview licence and a matching Purview DLP policy.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Global Secure Access › Secure › Content policies › + Create Policy › Rules › Add a new rule › Action <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-network-content-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Security profile grouping filtering and content policies</strong><br><small>Tenant</small><br><small class="controls__note">Global Secure Access Administrator. Beta API. The policies request-body property holds policy links; the tutorial links an existing policy with POST /beta/networkaccess/filteringProfiles/{filteringProfileId}/policies.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Global Secure Access › Secure › Security profiles › Create profile <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/networkaccess/filteringProfiles</code> <a href="https://learn.microsoft.com/graph/tutorial-entra-internet-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users a security profile applies to, through Conditional Access</strong><br><small>User</small><br><small class="controls__note">Session control globalSecureAccessFilteringProfile. At least Conditional Access Administrator. The content-policy guide shows Identity &gt; Protection &gt; Conditional Access &gt; + Create new policy instead.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Conditional Access › Policies › New policy › Session › Use Global Secure Access security profile <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/identity/conditionalAccess/policies</code> <a href="https://learn.microsoft.com/graph/tutorial-entra-internet-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Policies applied to all traffic through the baseline security profile</strong><br><small>Tenant</small><br><small class="controls__note">Applies without a Conditional Access policy, at priority 65,000. Beta API. The policy.id request-body property identifies the policy to link.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Global Secure Access › Secure › Security profiles › Baseline profile › Link a policy › Existing policy <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/networkaccess/filteringProfiles/{baseline-profile-id}/policies</code> <a href="https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles.** Global Secure Access Administrator configures forwarding profiles, filtering and content policies, and security profiles. Conditional Access Administrator creates the policies that deliver security profiles. Assigning users and devices to a forwarding profile is done as Global Secure Access Administrator and Application Administrator.
- **Interaction.** When several enabled profiles for the same traffic type apply to a user and device, the client uses only the one with the highest priority. Content policy rules set to **Scan with Purview** do nothing without a Purview DLP policy for inline web traffic, set in the Microsoft Purview portal.
- **APIs.** The network access Graph APIs are in beta and need the NetworkAccess.ReadWrite.All permission.
- **Monitoring.** Traffic logs (preview) are at Global Secure Access > Monitor > Traffic logs, readable by at least Reports Reader. The **PurviewStatus** field shows transactions that skipped Purview inspection.

## What to check

- Check which traffic forwarding profiles are enabled, and whether the Microsoft traffic profile is enabled alongside Internet access.
- Review the users, groups and devices assigned to each forwarding profile.
- Review Custom Bypass rules for destinations that should be inspected.
- Confirm that each security profile is linked to a Conditional Access policy, and review which policies are linked to the baseline profile.

## Open questions

- Microsoft documents no Graph API for content policies. Will one follow?
- Microsoft says content filtering is subject to rate limiting based on usage, but publishes no thresholds. At what volume does traffic start to be blocked?
- Custom Private Access profiles are capped at 10 during preview. What is the limit at general availability?

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[5].api / command: POST /beta/networkaccess/filteringProfiles performs the security-profile policy-grouping control. | Found: Searched: 'Microsoft Graph create filteringProfiles policies collection policyLink POST existing policies'. Read the cited tutorial, filteringProfile resource and Add policy reference. Creation supplies policies: []; linking existing policies is documented separately, not through this create call. | Fix: Replace controls[5].api.call and its rendered call with 'POST /beta/networkaccess/filteringProfiles/{filteringProfileId}/policies', retaining https://learn.microsoft.com/graph/tutorial-entra-internet-access. Replace the request-body part of the note with 'The policy.id request-body property identifies the existing filtering policy to link.' This is the tutorial's documented operation for linking policies, already mentioned in the row's note.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: How policy is applied; Why it matters; Risks and limits / behaviour: Scan with Purview sends file and text content for Purview DLP inspection. | Found: Scan with Purview enables network data security by combining Microsoft Purview's data loss prevention (DLP) with identity-centric Global Secure Access policies. It inspects files and text for sensitive information | Fix: Label the table action 'Scan with Purview (preview)' and qualify the Scan with Purview limits as preview limits. The Microsoft coexistence page explicitly calls the Purview DLP integration preview: https://learn.microsoft.com/entra/global-secure-access/reference-microsoft-defender-cloud-apps-coexistence#comparing-overlapping-capabilities. | Source: https://learn.microsoft.com/entra/global-secure-access/how-to-network-content-filtering
- [supported, minor] What it is: How policy is applied, baseline row; controls[7] / applicability: The baseline profile applies policies to all traffic routed through the service. | Found: The baseline security profile applies to all traffic routed through Global Secure Access, including both client-based and remote network traffic. | Fix: Narrow the baseline table description and controls[7].governs to 'all Internet Access traffic routed through the service'. The cited guide also uses that scope, and https://learn.microsoft.com/entra/global-secure-access/concept-internet-access explicitly describes the baseline as applying to all Internet Access traffic rather than all profile types. | Source: https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering
- [supported, minor] Risks and limits: second bullet / behaviour: DNS over HTTPS must be disabled for traffic to be tunneled. | Found: You must disable Domain Name System (DNS) over HTTPS (Secure DNS) to tunnel network traffic. | Fix: Replace the DNS clause with 'On Windows, disable secure DNS so the client can acquire traffic; on macOS, the client bypasses secure DNS and Microsoft says it need not be disabled in the browser or macOS.' The platform-specific documentation differs from the general prerequisite: https://learn.microsoft.com/entra/global-secure-access/reference-current-known-limitations#global-secure-access-client-limitations. | Source: https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering
- [supported, minor] controls[5].ui / admin-path: The security-profile grouping control is at Global Secure Access > Secure > Security profiles > Create profile. | Found: Browse to Global Secure Access > Secure > Security profiles. Select Create profile. ... Select Link a policy and then select Existing policy. | Fix: Extend the front-matter and rendered path to 'Global Secure Access > Secure > Security profiles > Create profile > Link a policy > Existing policy'. The printed path reaches the correct wizard but stops before the grouping control. | Source: https://learn.microsoft.com/entra/global-secure-access/how-to-configure-web-content-filtering
- [supported, minor] controls[5].note / command: A filtering profile's policies collection holds policy links. | Found: policies | microsoft.graph.networkaccess.policyLink collection | The collection of policies that are linked to this filtering profile. | Fix: Add these relied-on Microsoft URLs to sources as one citation correction: https://learn.microsoft.com/graph/api/resources/networkaccess-filteringprofile?view=graph-rest-beta; https://learn.microsoft.com/entra/global-secure-access/concept-internet-access; https://learn.microsoft.com/entra/global-secure-access/reference-current-known-limitations; https://learn.microsoft.com/entra/global-secure-access/reference-role-based-permissions; https://learn.microsoft.com/entra/global-secure-access/how-to-view-traffic-logs; https://learn.microsoft.com/entra/global-secure-access/reference-microsoft-defender-cloud-apps-coexistence. | Source: https://learn.microsoft.com/graph/api/resources/networkaccess-filteringprofile?view=graph-rest-beta
- [supported, minor] Governance controls: Monitoring / role: At least Reports Reader can view Global Secure Access traffic logs. | Found: Sign in to the Microsoft Entra admin center as at least a Reports Reader. | Fix: Replace the role clause with 'The content-policy guide says at least Reports Reader; the Global Secure Access role reference instead lists Global Secure Access Log Reader, Global Secure Access Administrator, Security Administrator and Global Administrator for traffic logs.' Cite https://learn.microsoft.com/entra/global-secure-access/reference-role-based-permissions. The traffic-log guide itself also has conflicting prerequisites and procedural role guidance. | Source: https://learn.microsoft.com/entra/global-secure-access/how-to-network-content-filtering
- [contradicted, minor] What to check: first bullet / consistency: The checklist's request to review all profile enablement, including the Microsoft traffic profile, is covered by the controls table. | Found: Check which traffic forwarding profiles are enabled, and whether the Microsoft traffic profile is enabled alongside Internet access. / Whether the Internet Access traffic forwarding profile forwards traffic | Fix: Replace the first What to check bullet with 'Check whether the Internet Access traffic forwarding profile is enabled.' The table has an Internet Access enablement row, not an enablement row for the Microsoft or other traffic profiles; do not add a row.
-->
