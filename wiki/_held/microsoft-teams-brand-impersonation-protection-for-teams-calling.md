---
title: "Microsoft Teams: brand impersonation protection for calls from external users"
slug: "microsoft-teams-brand-impersonation-protection-for-teams-calling"
roadmapId: 543239
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams is to flag external users who impersonate brands often used in phishing when they first call someone in your organisation. Microsoft has not published a setting or default; brief users and check external access."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The Teams Calling features page lists federated calling as available with the Microsoft Teams Enterprise license but does not list this protection."
audiences: ["m365-admin","security","change-adoption"]
tags: ["teams","impersonation","external-access","calling-policy","user-reported-messages","threat-detection","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 543239"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=543239"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "End user reporting for Teams Calling (Preview)"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Teams Calling features"
    url: "https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "docs"
  - title: "Which external domains users can find, call, chat and meet with (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    kind: "learn"
videos: []
related: ["external-access","microsoft-teams-impersonation-protection-for-teams-meetings","user-reported-messages","microsoft-teams-facilitator-s-enhanced-protection-skill-can-alert-you-to-potential-scams","microsoft-teams-qr-code-protection-in-teams-messaging"]
controls:
  - governs: "Whether brand impersonation protection applies to Teams calls from external users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or cmdlet parameter for this protection at the time of writing (December 2026)."
  - governs: "Which external domains users can find, call, chat and meet with"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockedDomains @{Add=$x}"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "$x is a domain object created with New-CsEdgeDomainPattern. Blocks communication with listed domains; not specific to impersonation. Default is Allow all external domains."
  - governs: "Whether users can report suspicious Teams calls as a security concern"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Report call"
      docs: "https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -ReportCall Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Preview. Defender for Office 365 Plan 2 or Microsoft Defender XDR; the Defender portal setting must also be on. The cmdlet reference says -ReportCall has no effect until fully released."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-12T23:00:33"
changes:
  - date: "2026-12-06"
    note: "New briefing: brand impersonation protection for Teams calls is rolling out; no admin setting or licensing is documented yet."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 46
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "cfb42c15fb8be6ad3738cbe82a414202"
---

## What's changing

Microsoft plans for Teams to identify when an external user is impersonating a brand commonly targeted by phishing attacks, during that user's first contact with someone in your organisation through Teams calling. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item does not say what the user sees when a caller is flagged, whether the call is blocked or only labelled, or whether the protection is on by default. Microsoft lists a matching protection for Teams messages in its Teams admin release notes for January 9, 2025: "Brand impersonation protection for Teams messaging", which identifies impersonation "during their initial contact with an enterprise user via Teams messages". This roadmap item describes the same identification for calls.

The roadmap item is **Rolling out**, with a target of May CY2026, for General Availability and Targeted Release, on Desktop and Mac, in Worldwide (Standard Multi-Tenant) and GCC. No Message center post was supplied for this item.

## Why it matters

Calls from outside the organisation are a route for social engineering, and Teams allows them by default: the external access page describes **Allow all external domains** as the default setting, which lets users find, call, chat and meet with people in any external domain. A warning at first contact helps the user who answers, but it is not a block. Users will still decide whether to carry on with the call.

Microsoft has not stated what happens on arrival or whether administrators can tune it. No source says existing calling behaviour changes, so plan on communication rather than configuration: tell users, help desk and security staff what a flagged call may look like and how to report one.

## Risk assessment

**Data exposure**
- No change documented: the roadmap item describes identifying impersonation, not reading or storing new data. What Teams inspects to decide that a caller is impersonating a brand is not documented.

**Security & identity**
- The protection addresses external callers posing as well-known brands. The documented way to stop calls from a known bad domain is the external access block list (row 2 of the controls table), which blocks finding, calling, chatting and meeting with that domain.
- Microsoft has not said which external account types (other organisations, unmanaged Teams accounts) the check covers.

**Autonomy & actions**
- No change: the roadmap describes identification, and no source says the protection ends or blocks a call.

**Change & support**
- Users may see a warning they have not met before on an incoming external call. Expect help desk questions and false-positive reports. Teams lets users report a call flagged "Scam Suspected" as not a security concern, but Microsoft has not said whether brand impersonation detections use that label.

## Cost and licensing

Licensing for this protection is not yet published. The Teams Calling features page says "The Microsoft Teams Enterprise license includes native calling features" and lists federated calling (calls with users in federated tenants) under that licence, but it does not list brand impersonation protection.

No meter is documented for this feature. Reporting suspicious calls (row 3) is documented for organisations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR; that licence is for the reporting feature, not for this protection. The indirect cost is the time to brief users and the help desk.

## Scope

- **Users:** people who receive a first-contact call from an external user through Teams calling, per the roadmap item.
- **Platforms:** Desktop and Mac.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Release phase:** General Availability and Targeted Release.
- **Rollout:** the roadmap status is Rolling out, with a target of May CY2026.
- **Prerequisites and roles:** not yet published for this protection.

## Governance guidance

### Before rollout
- Check the external access setting in the Teams admin center (Users > External access) and confirm which external domains your users can call and be called by.
- Brief the help desk that Teams calls from external users may be flagged as brand impersonation, and agree how staff should report a suspect call.
- Confirm with your Defender for Office 365 administrator whether the Report call setting in Teams calling policies is on, if you hold Defender for Office 365 Plan 2 or Microsoft Defender XDR.

### At rollout
- Tell users on Teams desktop and Mac not to share codes, passwords or payment details with an external caller presenting as a well-known brand, and how to report the call.
- Watch Message center for a post about this item that states the default and any admin setting.

### After rollout
- Add domains used by confirmed impersonators to the external access block list (row 2).
- Review calls users report as security concerns in the Microsoft Defender portal, where reporting is enabled.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether brand impersonation protection applies to Teams calls from external users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or cmdlet parameter for this protection at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which external domains users can find, call, chat and meet with</strong><br><small>Tenant</small><br><small class="controls__note">$x is a domain object created with New-CsEdgeDomainPattern. Blocks communication with listed domains; not specific to impersonation. Default is Allow all external domains.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains @{Add=$x}</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can report suspicious Teams calls as a security concern</strong><br><small>User</small><br><small class="controls__note">Preview. Defender for Office 365 Plan 2 or Microsoft Defender XDR; the Defender portal setting must also be on. The cmdlet reference says -ReportCall has no effect until fully released.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Report call <a href="https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -ReportCall Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns this protection on or off or tunes it at the time of writing (December 2026); row 1 records that gap. Rows 2 and 3 are existing controls that sit beside it and do not govern the protection itself.

The external access block list stops users communicating with a listed domain. When **Allow my security team to manage blocked domains** is turned on under Users > External Access, Security Administrators can manage the same blocked domain list from the Tenant Allow/Block List in the Microsoft Defender portal; that option is in public preview and needs Microsoft Defender for Office 365 Plan 1 or Plan 2. People from blocked domains can still join meetings anonymously if anonymous access is allowed.

The calling policy reference also documents `-VoicePhishingDetection` on `Set-CsTeamsCallingPolicy`, for AI-based detection of voice phishing during live inbound Teams calls, with a note that the setting has no effect until the feature is fully released. Microsoft does not describe it as part of this brand impersonation protection.

## Open questions

- Is brand impersonation protection for calls on by default, and will a Teams calling policy or external access setting let administrators turn it off or change it? Watch Message center and the Calling policies in Teams page.
- What does the user see when a caller is flagged, and does the call still connect?
- Do flagged calls use the "Scam Suspected" label that users can report as not a security concern, and do detections appear in the Microsoft Defender portal?
- Which external callers are checked: users in other Microsoft 365 organisations, Teams users not managed by an organisation, or both?
- Is the protection related to the `-VoicePhishingDetection` calling policy setting, or separate from it?

<!-- rationale
risk: Medium. By default users can be called by people in any external domain, and Microsoft has not said whether this protection is on by default or adjustable; external access settings remain the documented control.
cost: Low. The only cost the sources show is admin and communication time; licensing for this protection is not yet published.
impact: Low. Per the roadmap item, only users of Teams on desktop and Mac who receive a first-contact call from an external user are in scope.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; Risk assessment: Security & identity; Governance controls; Governance guidance: After rollout / applicability: Adding a domain to the tenant external-access block list stops users communicating with that domain. | Found: Custom policy assigned to user: The value for Allow or block external domains setting in the custom policy takes precedence over organization settings. | Fix: Replace the unconditional block-list statements with: 'The tenant blocked-domain list applies when users inherit organization settings; a custom external access policy can override the organization domain list.' Add to controls[1].note: 'The cmdlet reference says the blocked list is ignored unless AllowedDomains is AllowAllKnownDomains.' Qualify the After rollout bullet with 'for users who inherit organization settings'. Cite the existing external-access and Set-CsTenantFederationConfiguration pages. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
- [unsupported, major] Why it matters; Risk assessment: Change & support / behaviour: Brand impersonation identification produces a warning to the recipient at first contact. | Found: Searched: Teams brand impersonation calling warning call blocked user continue initial contact. Opened Teams admin release notes, calling policy reference and End user reporting for Teams Calling; none states that brand impersonation identification produces a warning. | Fix: Remove the factual premise 'A warning at first contact helps the user who answers'. Replace the warning sentence in Change & support with: 'Confirm what recipients see when brand impersonation is identified before briefing users on the interface.' Do not reuse the separate VoicePhishingDetection alerts as evidence for this feature.
- [unsupported, major] Why it matters; Risk assessment: Autonomy & actions / behaviour: This protection is not a block. | Found: Searched: Teams brand impersonation calling warning call blocked user continue initial contact. Read roadmap, calling policy reference and Teams admin release notes. The roadmap says identify, not whether calls are blocked; no calling-protection passage resolves that. | Fix: Remove 'but it is not a block'. In Autonomy & actions replace 'No change:' with 'Not stated:' and use: 'The roadmap describes identification but does not say whether this protection blocks or ends a call.' This also resolves the conflict with What's changing and Open questions.
- [unsupported, major] Why it matters / behaviour: Users will still decide whether to carry on with a call identified as brand impersonation. | Found: Searched: Teams brand impersonation calling warning call blocked user continue initial contact. Read roadmap, Teams admin release notes and End user reporting for Teams Calling; none describes the recipient's continuation choices for a brand-impersonation call. | Fix: Remove 'Users will still decide whether to carry on with the call.' Keep the existing open question about whether the call still connects; Microsoft has not documented this decision flow.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; Cost and licensing; rationale: cost; changes / licensing: The licensing model is unknown because no licence specific to this protection is published. | Found: The Microsoft Teams Enterprise license includes native calling features, and the Teams Phone license unlocks even more features. | Fix: Set licensing.model to included. Replace the licensing notes and opening licensing sentence with: 'Microsoft Teams Enterprise includes native calling features. Microsoft has not published licensing specific to brand impersonation protection for Teams calls.' Retain the cited Teams Calling features URL and narrow the cost rationale and change note to feature-specific licensing. | Source: https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system
- [supported, minor] controls[1].ui; Governance guidance: Before rollout / admin-path: The external-domain control is at Teams admin center > Users > External access > Teams and Skype for Business users in external organizations. | Found: In the Teams admin center, go to Users > External access. Next to Teams and Skype for Business users in external organizations, choose Block only specific external domains. Select Block external domains. | Fix: For the block-list control, extend controls[1].ui.path to 'Users > External access > Teams and Skype for Business users in external organizations > Block only specific external domains > Block external domains'. The current path reaches the correct page but stops before the choice and button. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
- [supported, minor] controls[2].ui / admin-path: Report call is at Teams admin center > Voice > Calling policies > policy > Report call. | Found: In the left navigation of the Teams Admin Center, go to Voice > Calling policies. Select a policy. Turn on the setting: Report call. | Fix: Keep the cited path, but add this qualification to the reporting note: 'Microsoft also documents Report a call on the Calling settings page, under General, at https://admin.teams.microsoft.com/one-policy/settings/calling.' Cite https://learn.microsoft.com/defender-office-365/mdo-support-teams-quick-configure, which gives that alternative route. | Source: https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling
-->
