---
title: "Microsoft Edge: clearer wording for third-party cookie choices in Settings"
slug: "microsoft-edge-v-149-clarify-choices-surrounding-third-party-cookie-settings"
roadmapId: 541832
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge rewords the Cookies page under Settings > Privacy, search, and services to explain users' third-party cookie choices. No admin action is needed; organisations that enforce cookie policy keep doing so through existing Edge policies."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Microsoft Learn publishes no licence requirement or charge for this change at the time of writing (December 2026); it ships as part of the Edge browser release."
audiences: ["m365-admin","security","change-adoption"]
tags: ["microsoft-edge","privacy","user-experience","group-policy","policy"]
sources:
  - title: "Microsoft 365 Roadmap 541832"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=541832"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "BlockThirdPartyCookies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/blockthirdpartycookies"
    kind: "learn"
  - title: "CookiesAllowedForUrls"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/cookiesallowedforurls"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-156-improvements-to-site-permissions-user-interfaces","microsoft-edge-v-149-modern-unified-and-updated-look-and-feel"]
controls:
  - governs: "Whether third-party cookies are blocked in regular browsing, and whether users can change it"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Block third party cookies"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/blockthirdpartycookies"
    api:
      kind: "other"
      call: "Registry value BlockThirdPartyCookies (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/blockthirdpartycookies"
    note: "Can be mandatory or recommended; per profile. If not configured, third-party cookies are allowed and users can change the setting. Does not apply in InPrivate."
  - governs: "Sites that are allowed to set cookies"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Content settings > Allow cookies on specific sites"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/cookiesallowedforurls"
    api:
      kind: "other"
      call: "Registry list of REG_SZ values under SOFTWARE\\Policies\\Microsoft\\Edge\\CookiesAllowedForUrls"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/cookiesallowedforurls"
    note: "Mandatory only (no recommended path). The BlockThirdPartyCookies page names it as the way to allow third-party cookies per site in InPrivate."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-11"
    note: "New briefing: reworded third-party cookie choices in Edge Settings, with the Block third party cookies and Allow cookies on specific sites policies."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 50 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 51 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 48
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "23b246df431b10b6d81fd8a414c95069"
---

## What's changing

Microsoft Edge rewords the text on its Cookies settings page so that users understand the choices they have for third-party cookies. The roadmap item states that language under **Settings > Privacy, search, and services > Cookies** will be clarified to better describe those choices. Microsoft has not published the new wording itself, and no source describes a change to how cookies are handled.

The Edge release notes describe the change as "a controlled feature rollout", so it reaches users in stages without an administrator doing anything. The Stable channel notes for version 150.0.4078.48 (July 2, 2026) say the language "is updated to better describe the choices users have when managing third-party cookies".

The roadmap record lists the item as **Launched**, targeted for June CY2026, for Edge version 149, in General Availability, for the Worldwide (Standard Multi-Tenant) cloud. The release notes list the same change under several builds: Beta 147.0.3912.16 (March 20, 2026), Stable 147.0.3912.60 (April 10, 2026), Beta 149.0.4022.8 (May 14, 2026) and Stable 150.0.4078.48 (July 2, 2026). The roadmap ties it to version 149; the notes show the staged rollout running across these versions.

## Why it matters

Clearer wording makes it more likely that users notice and change their third-party cookie setting. Where an organisation has not set the **Block third party cookies** policy, the policy page says third-party cookies are allowed by default but users can change this setting, so expect some users to block them after reading the new text. Sites and embedded apps that rely on third-party cookies may then behave differently for those users, and the helpdesk will see it first.

If nobody acts, the new wording arrives through the normal Edge rollout. Where the policy is already set as mandatory, users cannot change the setting, and the new text changes nothing about what they can do.

## Risk assessment

**Data exposure**
- No change: Microsoft describes a wording update only, with no new data collected or shared.

**Security & identity**
- Users who block third-party cookies after reading the clearer text may find that embedded content or sign-in flows on some sites stop working; the **Allow cookies on specific sites** policy lists sites that may keep setting cookies.

**Autonomy & actions**
- No change: the page explains existing choices and takes no action on the user's behalf.

**Change & support**
- Screenshots and helpdesk scripts that quote the old Cookies page text go out of date; the change arrives as a controlled feature rollout, so users on the same version may see different text for a while.

## Cost and licensing

Microsoft publishes no licence requirement, meter or charge for this change at the time of writing (December 2026); the Edge release notes list it as a feature update in the browser. No licence specific to this change is published.

The indirect cost is admin and helpdesk time: updating internal guidance and screenshots of the Cookies settings page, and handling tickets from users whose sites behave differently after they change their cookie choice.

## Scope

- **Users:** everyone who opens **Settings > Privacy, search, and services > Cookies** in Edge, according to the roadmap description.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** the roadmap record lists Web. The **Block third party cookies** policy is supported on Windows and macOS from version 77 and on Android from version 138; iOS is not supported.
- **Rollout:** a controlled feature rollout across Edge releases, per the release notes; the roadmap ties it to version 149.

## Governance guidance

### Before rollout
- Check whether the **Block third party cookies** policy is set in your Edge Group Policy or management baseline, and whether as mandatory or recommended.
- Decide whether users should choose their own third-party cookie setting or have it enforced by the mandatory policy.
- List business sites and embedded apps that need third-party cookies, and add them to **Allow cookies on specific sites** if you block third-party cookies.

### At rollout
- Update helpdesk scripts and user guidance that show the Cookies settings page.
- Tell support staff that the wording arrives in stages, so users on the same version may see different text.

### After rollout
- Watch helpdesk tickets for sites that break after users change their third-party cookie choice, and add needed sites to **Allow cookies on specific sites**.
- Review the release notes for later Edge versions for further changes to the Cookies page.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether third-party cookies are blocked in regular browsing, and whether users can change it</strong><br><small>User</small><br><small class="controls__note">Can be mandatory or recommended; per profile. If not configured, third-party cookies are allowed and users can change the setting. Does not apply in InPrivate.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Block third party cookies <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/blockthirdpartycookies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value BlockThirdPartyCookies (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/blockthirdpartycookies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Sites that are allowed to set cookies</strong><br><small>User</small><br><small class="controls__note">Mandatory only (no recommended path). The BlockThirdPartyCookies page names it as the way to allow third-party cookies per site in InPrivate.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Content settings › Allow cookies on specific sites <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/cookiesallowedforurls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry list of REG_SZ values under SOFTWARE\Policies\Microsoft\Edge\CookiesAllowedForUrls</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/cookiesallowedforurls" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Neither policy changes the new wording; they decide what the Cookies page lets users change. Set as mandatory, **Block third party cookies** fixes the setting; set as recommended (under Microsoft Edge - Default Settings (users can override)), it sets a default users can override. The policy does not apply in InPrivate mode, where third-party cookies are blocked by default and can only be allowed at the site level using the CookiesAllowedForUrls policy.

## Open questions

- What exactly does the new wording on the Cookies page say, and does it present any new option? Watch the Edge release notes.
- Did any default cookie behaviour change alongside the wording, or is the change text only? Watch the Edge release notes and the BlockThirdPartyCookies policy page.
- When did the controlled rollout reach all users, given that the roadmap names version 149 and the Stable notes list the change again under version 150?

<!-- rationale
risk: Low. The change is to the wording of an existing Settings page; Microsoft describes no new data access or new behaviour, and the existing Block third party cookies policy still decides what users can change.
cost: Low. The only cost the sources show is helpdesk and admin time to update guidance and screenshots; Microsoft publishes no licence or charge for this change.
impact: Low. Only users who open the Cookies page in Edge Settings see the new wording; no source says cookie behaviour itself changes.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The wording update collects or shares no new data. | Found: Searched: "Clarify choices surrounding third-party cookie settings" "data collection" "actions"; "Edge" "third-party cookie" "wording" "data" "actions". Opened Stable archive, Beta notes and both cookie-policy references; none states that collection or sharing is unchanged. | Fix: Replace the Data exposure bullet with: 'Microsoft describes a wording update; the release notes do not describe new data collection or sharing.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The updated page takes no action on the user's behalf. | Found: Searched: "Clarify choices surrounding third-party cookie settings" "data collection" "actions"; "Edge" "third-party cookie" "wording" "data" "actions". Opened Stable archive and Beta notes; neither explicitly states that no actions are taken on the user's behalf. | Fix: Replace the Autonomy & actions bullet with: 'The release notes describe clearer wording for existing cookie choices; they do not describe new autonomous actions.'
- [unsupported, major] Governance controls / behaviour: Neither BlockThirdPartyCookies nor CookiesAllowedForUrls changes the new wording. | Found: Searched: "Edge" "cookie settings" "wording" "policy". Opened BlockThirdPartyCookies, CookiesAllowedForUrls, Stable archive and Beta notes; the references define cookie controls but do not state their effect on the new wording. | Fix: Replace 'Neither policy changes the new wording; they decide what the Cookies page lets users change.' with 'These policies govern third-party cookie blocking and which sites may set cookies.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].governs; Why it matters; Governance guidance; Governance controls; rationale: risk / behaviour: A mandatory policy fixes the managed setting and prevents users from changing it. | Found: Mandatory policies override user preferences and prevent the user from changing the policy settings. | Fix: Add https://learn.microsoft.com/deployedge/configure-microsoft-edge to sources for the statement about mandatory policy enforcement. | Source: https://learn.microsoft.com/deployedge/configure-microsoft-edge
- [supported, minor] Governance controls / behaviour: A recommended BlockThirdPartyCookies policy supplies a default users can override. | Found: Recommended policies provide a default setting that the user can override. ... A recommended policy only takes effect when the user hasn't modified the setting. | Fix: Add https://learn.microsoft.com/deployedge/configure-microsoft-edge to sources and append: 'A recommended policy only takes effect when the user has not modified the setting.' | Source: https://learn.microsoft.com/deployedge/configure-microsoft-edge
- [supported, minor] controls[1].note; Governance controls table / behaviour: CookiesAllowedForUrls supports mandatory policy only, with no recommended path. | Found: Can be mandatory: Yes; Can be recommended: No; GP path (Recommended): N/A | Fix: Keep the policy-reference statement and append: 'The Teams troubleshooting page mentions a recommended CookiesAllowedForUrls policy, but the policy reference lists no recommended support.' Cite https://learn.microsoft.com/troubleshoot/microsoftteams/teams-sign-in/sign-in-loop. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/cookiesallowedforurls
- [supported, minor] Governance guidance: Before rollout, After rollout; Risk assessment: Security & identity / applicability: Allow cookies on specific sites can provide third-party cookie exceptions for business sites. | Found: To allow third-party cookies to be set, specify a pair of URL patterns delimited by a comma. The first value in the pair specifies the third-party site that should be allowed to use cookies. The second value in the pair specifies the top-level site that the first value should be applied on. | Fix: Append to controls[1].note and its rendered note: 'For third-party cookie exceptions, specify a comma-delimited pair: the third-party site first, then the top-level site.' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/cookiesallowedforurls
- [supported, minor] Why it matters; Risk assessment: Security & identity / behaviour: Blocking cookies needed by embedded applications can prevent those applications from loading or signing in. | Found: Microsoft Teams might not load in Microsoft Edge, Google Chrome, Mozilla Firefox, or Safari, including when you open it from Outlook on the web. This issue can occur when browser settings don't allow the sites or cookies that Teams needs. | Fix: Add https://learn.microsoft.com/troubleshoot/microsoftteams/teams-sign-in/sign-in-loop to sources for the cookie-related embedded-application failure example. | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-sign-in/sign-in-loop
- [supported, minor] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: A controlled feature rollout can give different users on the same browser version different feature states. | Found: Controlled Feature Rollout (CFR) is a procedure for slowly increasing the size of the user group that receives a feature. By distributing a new feature to a randomly selected subset of the user population, it's possible to compare user feedback to an equally sized control group without the feature | Fix: Add https://learn.microsoft.com/deployedge/edge-configuration-and-experiments to sources for the explanation of differing feature states during controlled rollout. | Source: https://learn.microsoft.com/deployedge/edge-configuration-and-experiments
-->
