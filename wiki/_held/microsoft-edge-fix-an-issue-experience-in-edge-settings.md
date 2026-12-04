---
title: "Microsoft Edge: \"Fix an issue\" troubleshooting in Edge Settings for users signed in with a personal Microsoft account"
slug: "microsoft-edge-fix-an-issue-experience-in-edge-settings"
roadmapId: 582586
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge plans a Settings page where users signed in with a personal Microsoft account describe a problem and, with consent, let Edge use diagnostic and settings data to suggest fixes. The controlling policy is not yet documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. Neither the roadmap item nor the Microsoft Edge for Business pages state which licence, if any, covers this feature."
audiences: ["m365-admin","security","service-owner"]
tags: ["microsoft-edge","privacy","telemetry","group-policy","personal-microsoft-account"]
sources:
  - title: "Microsoft 365 Roadmap item 582586"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582586"
    kind: "roadmap"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "RestrictSigninToPattern"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Configure Microsoft Edge policies to support enterprise privacy"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-privacy-settings"
    kind: "learn"
videos: []
related: ["microsoft-edge-improved-website-compatibility-with-site-troubleshooting-controls","group-policy","microsoft-edge-choose-a-profile-at-startup","microsoft-edge-v-154-sign-in-to-edge-with-a-google-account"]
controls:
  - governs: "Availability of \"Fix an issue\" (the PreventDataCollectionForResolvingBrowsingIssues policy the roadmap names)"
    scope: "user"
    ui: null
    api: null
    note: "Named in the roadmap item; the Microsoft Edge policy reference does not list it at the time of writing (December 2026)."
  - governs: "Which accounts can sign in to Microsoft Edge, including personal Microsoft accounts"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Restrict which accounts can be used to sign in to Microsoft Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern"
    api:
      kind: "other"
      call: "Registry value RestrictSigninToPattern (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern"
    note: "Existing policy, not specific to this feature: it blocks sign-in with non-matching accounts and signs out non-matching profiles. Mandatory only."
confidence: "low"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: planned Fix an issue troubleshooting in Edge Settings, its undocumented policy, and the existing sign-in restriction policy."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 38 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 35
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "d940de40dc2d6d9ec815f42a89d04ce9"
---

## What's changing

Microsoft plans a new troubleshooting experience, called "Fix an issue", in Microsoft Edge Settings. According to the roadmap item, enterprise users who are signed in to Edge with a personal Microsoft account (MSA) can describe a problem in their own words and, with their consent, Edge can use relevant browser diagnostic and settings information to identify potential causes and suggest next steps.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap names the policy that controls availability, `PreventDataCollectionForResolvingBrowsingIssues`, but the Microsoft Edge policy reference has no entry for it at the time of writing, and the Edge release notes do not mention the feature. Microsoft has not stated whether the experience is on by default for the users it targets.

The roadmap item is **In development**, with general availability targeted for **January CY2027**, on the Worldwide (Standard Multi-Tenant) cloud and the Web platform.

## Why it matters

The feature is aimed at personal Microsoft account sign-ins, which many organisations allow alongside the work profile on the same device. Its premise is that Edge reads browser diagnostic and settings information to explain a problem, and on an organisation device those settings include ones the organisation has set by policy. Microsoft has not described what information is used, where it is processed or whether it leaves the device, so a privacy or security team cannot yet assess it against the organisation's rules on diagnostic data.

Microsoft has not stated what happens on arrival if nobody acts. The roadmap makes use conditional on the user's consent, and names a policy to switch it off; until that policy appears in the reference with its values and Group Policy path, there is nothing to configure. The practical step now is to decide whether personal Microsoft account sign-in to Edge is allowed at all on managed devices, which is an existing, documented control.

## Risk assessment

**Data exposure**
- The roadmap says Edge uses "relevant browser diagnostic and settings information" with the user's consent. Microsoft has not documented which data that is, where it is processed or how long it is kept; the planned `PreventDataCollectionForResolvingBrowsingIssues` policy is the named control, and it is not yet documented.

**Security & identity**
- The feature targets profiles signed in with a personal Microsoft account, so the consent is given by the user under that personal account, not by an organisation administrator. Organisations that already restrict Edge sign-in with `RestrictSigninToPattern` limit which accounts can sign in to Edge at all (see the controls table).

**Autonomy & actions**
- The roadmap describes Edge identifying causes and suggesting next steps. Microsoft has not said whether Edge can change settings itself or only advises the user; confirm this before deciding on the policy.

**Change & support**
- Users may arrive at the helpdesk with Edge's suggested causes for a problem. Expect questions where a suggested fix conflicts with a setting the organisation enforces by policy.

## Cost and licensing

**Licence.** Not yet published. The roadmap item names no licence, and the Microsoft Edge for Business pages state licence requirements only for separate capabilities (for example Global Secure Access), not for this feature.

**Meter.** No meter or charge is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to deploy the policy once Microsoft publishes it, and helpdesk briefing.

## Scope

- **Users:** per the roadmap item, enterprise users signed in to Microsoft Edge with a personal Microsoft account (MSA).
- **Where:** Edge Settings.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web, as the roadmap record lists it.
- **Release phase:** General Availability, targeted for January CY2027.
- **Configured by:** whoever manages Edge policy in the organisation, through the planned `PreventDataCollectionForResolvingBrowsingIssues` policy.

## Governance guidance

### Before rollout
- Decide whether users may sign in to Edge with personal Microsoft accounts on managed devices, and if not, set `RestrictSigninToPattern` to your work account pattern.
- Ask the privacy or data protection lead to review the feature's data use once Microsoft documents it, before choosing a value for `PreventDataCollectionForResolvingBrowsingIssues`.
- Watch the Microsoft Edge policy reference and the Edge release notes for the `PreventDataCollectionForResolvingBrowsingIssues` page, its values and its Group Policy path.

### At rollout
- Deploy `PreventDataCollectionForResolvingBrowsingIssues` with the value your review chose, once it appears in the policy templates.
- Brief the helpdesk that users signed in with a personal Microsoft account may see "Fix an issue" in Edge Settings and arrive with its suggestions.

### After rollout
- Check on a test device signed in with a personal Microsoft account that the experience is shown or hidden as the policy intends.
- Review helpdesk tickets that cite "Fix an issue" suggestions conflicting with enforced Edge policies.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Availability of &quot;Fix an issue&quot; (the PreventDataCollectionForResolvingBrowsingIssues policy the roadmap names)</strong><br><small>User</small><br><small class="controls__note">Named in the roadmap item; the Microsoft Edge policy reference does not list it at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which accounts can sign in to Microsoft Edge, including personal Microsoft accounts</strong><br><small class="controls__note">Existing policy, not specific to this feature: it blocks sign-in with non-matching accounts and signs out non-matching profiles. Mandatory only.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Restrict which accounts can be used to sign in to Microsoft Edge <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value RestrictSigninToPattern (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The roadmap names `PreventDataCollectionForResolvingBrowsingIssues` as the control for this feature, but the Microsoft Edge policy reference does not list it at the time of writing (December 2026), so its values, default and paths are not yet documented.

`RestrictSigninToPattern` is an existing policy and does not govern "Fix an issue" itself. Its page says users who try to sign in with an account that does not match the pattern are blocked, and that signed-in profiles that do not match are signed out once the policy is enabled. The Microsoft Edge for Business FAQ points to this policy to turn off the personal browser window. It is mandatory only (no recommended version).

## Open questions

- Is "Fix an issue" on by default for users signed in with a personal Microsoft account, and what does each value of `PreventDataCollectionForResolvingBrowsingIssues` do? Watch the Microsoft Edge policy reference.
- Which diagnostic and settings information does Edge use, is it sent to Microsoft, and where is it processed and for how long is it kept? Watch the Edge release notes and the "User data and privacy in Microsoft Edge" page.
- Can the experience change browser settings itself, or does it only suggest next steps to the user?
- Is the experience offered in Microsoft Entra ID work profiles as well, or only in profiles signed in with a personal Microsoft account?
- Which Edge version and desktop platforms get it, and will Message center carry a notice before it reaches the Stable channel?

<!-- rationale
risk: Medium. With the user's consent, Edge uses browser diagnostic and settings information from profiles on organisation devices, and the policy the roadmap names to control it is not yet in the Edge policy reference.
cost: Low. The only cost the sources show is admin time to decide on the policy and brief the helpdesk; licensing for this feature is not yet published.
impact: Low. The roadmap scopes it to enterprise users signed in to Edge with a personal Microsoft account, and each one chooses whether to describe an issue and consent.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] summary / behaviour: The planned experience is a Settings page. | Found: Searched: Microsoft Edge "Fix an issue" "policy" "settings"; Microsoft Edge "Fix an issue" Settings diagnostic consent default processing retention change settings. Opened Edge policy reference and Beta release notes; the roadmap says experience, not page. | Fix: Replace 'Edge plans a Settings page where' with 'Edge plans a troubleshooting experience in Settings where'.
- [unsupported, major] Why it matters: first paragraph / behaviour: Many organisations allow personal Microsoft account sign-ins alongside the work profile on the same device. | Found: Searched: Microsoft Edge personal browser work profile many organizations allow personal Microsoft account sign in. Read Edge for Business and its FAQ; they establish support for separate windows, not how many organisations permit personal sign-ins. | Fix: Remove ', which many organisations allow alongside the work profile on the same device' from the first sentence of Why it matters.
- [unsupported, major] Why it matters: first paragraph / behaviour: The browser settings information used by this experience includes settings the organisation has set by policy. | Found: Searched: Microsoft Edge "Fix an issue" diagnostic settings information organization policies. Read roadmap, Edge enterprise privacy, and searched User data and privacy in Microsoft Edge; none identifies organisation-enforced settings as this feature's input. | Fix: Replace 'Its premise is that Edge reads browser diagnostic and settings information to explain a problem, and on an organisation device those settings include ones the organisation has set by policy.' with 'The roadmap says Edge can use relevant browser diagnostic and settings information to identify potential causes.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licence / licensing: The Edge for Business documentation names licence requirements for separate capabilities such as Global Secure Access, rather than for Fix an issue. | Found: Licenses are required for the Global Secure Access capabilities you use. | Fix: Add https://learn.microsoft.com/deployedge/microsoft-edge-for-business-config-recommendations to sources for the Global Secure Access licensing example. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-for-business-config-recommendations
-->
