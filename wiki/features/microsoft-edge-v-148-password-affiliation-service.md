---
title: "Microsoft Edge: password autofill suggestions across affiliated domains (password affiliation service)"
slug: "microsoft-edge-v-148-password-affiliation-service"
roadmapId: 537277
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge's password manager can look up hashed visited URLs with a Microsoft service to suggest saved passwords on related domains. Admins who do not want this must set two Edge policies together, which also turns off password autofill."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The Edge release notes and the Microsoft Edge for Business page name no licence for the password affiliation service or the password manager at the time of writing (December 2026)."
audiences: ["m365-admin","security","change-adoption"]
tags: ["microsoft-edge","password-manager","autofill","group-policy","privacy"]
sources:
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Allow list for Microsoft Edge endpoints"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-security-endpoints"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Microsoft Edge Mobile - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-mobile-policies#password-manager-and-protection-policies"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Edge: v.148 - Password affiliation service"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537277"
    kind: "roadmap"
  - title: "Whether users can save new passwords in Edge's password manager (first of two policies that stop affiliation lookups) (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled"
    kind: "learn"
  - title: "Whether saved passwords are suggested for autofill (second of two policies that stop affiliation lookups) (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting"
    kind: "learn"
videos: []
related: ["microsoft-edge-select-password-from-the-context-menu","microsoft-edge-v-151-passkey-sync-for-enterprise-users","microsoft-edge-v-156-enhanced-autofill","group-policy"]
controls:
  - governs: "Whether users can save new passwords in Edge's password manager (first of two policies that stop affiliation lookups)"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Enable saving passwords to the password manager"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled"
    api:
      kind: "other"
      call: "Registry value PasswordManagerEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled"
    note: "Disabled stops new saves; previously saved passwords stay usable. The release notes require PrimaryPasswordSetting as well to stop the affiliation endpoint being queried."
  - governs: "Whether saved passwords are suggested for autofill (second of two policies that stop affiliation lookups)"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Configures a setting that asks users to enter their device password while using password autofill"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting"
    api:
      kind: "other"
      call: "Registry value PrimaryPasswordSetting (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting"
    note: "AutofillOff (3) stops saved passwords being suggested. Windows and macOS only; AutofillOff needs version 107 or later. Mandatory only."
  - governs: "Policy that turns off affiliation lookups while keeping the password manager on"
    scope: "other"
    ui: null
    api: null
    note: "The Edge policy reference lists no affiliation-specific policy at the time of writing (December 2026); the documented route is rows 1 and 2 together."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-12-06"
    note: "New briefing: Edge password affiliation service, with the two policies Microsoft's release notes say must be set together to stop affiliation lookups."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: default state is now Not stated, so action moves to prepare; removed an unsupported password-storage claim and the proxy allow-list step; added the WithDevicePassword prompt frequency and the Edge Mobile policy versions."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 64 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 64 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 64 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 63 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "55464f74cf01dffebfa9e9d1454b9565"
---

## What's changing

Microsoft Edge's password manager suggests saved passwords across groups of related domains that Microsoft defines, instead of matching on the top-level domain alone. The roadmap item explains that Edge groups related domains across desktop and mobile properties into "affiliations". When a user visits a URL, the Edge client sends a hash of the visited URL to an affiliations service, which returns the affiliated URLs so that the relevant saved credentials appear in autofill suggestions on those domains. Microsoft's list of Edge endpoints names the service behind the feature as https://edge.microsoft.com/autofillservice/affiliation/lookup.

The roadmap item says admins can control the feature with the PasswordManagerEnabled policy. Microsoft's Edge release notes say more: admins must use both PasswordManagerEnabled and PrimaryPasswordSetting together, and configuring both ensures no passwords get saved, autofill lookups are disabled and the affiliation endpoint is not queried. The PasswordManagerEnabled policy page explains the difference: when it is disabled, users cannot save new passwords but can still use passwords they saved before.

Neither policy restricts anything when left unconfigured: PasswordManagerEnabled then lets users save and add passwords, and PrimaryPasswordSetting applies no authentication step before autofill. Microsoft has not stated the password affiliation service default.

The roadmap item lists the feature as Launched, General Availability, in Edge version 148, with a target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud and the Web platform. The Edge Stable release notes list it under version 148.0.3967.54 (May 07, 2026). The archived Stable notes also list it under version 145.0.3800.58 (February 14, 2026), described there as a controlled feature rollout.

## Why it matters

The documented feature has two effects: Edge sends a hashed form of the URLs users visit to a Microsoft service, and a saved password can be offered on domains other than the one it was saved on. Which domains count as affiliated is decided by Microsoft's service. For most organisations this is a browsing-data and password-policy decision rather than an emergency, but it is one the security team should take deliberately.

Tenants that already disable Edge's password manager with PasswordManagerEnabled alone should not assume that stops the lookup: the release notes require PrimaryPasswordSetting as well. Tenants that want to keep the password manager but stop the lookup have no separate policy for that at the time of writing (December 2026); the documented route turns off password saving and autofill along with it.

## Risk assessment

**Data exposure**
- Edge sends a hash of visited URLs to the affiliations service (roadmap item), at the endpoint Microsoft lists as https://edge.microsoft.com/autofillservice/affiliation/lookup. Setting PasswordManagerEnabled and PrimaryPasswordSetting together stops the endpoint being queried, according to the release notes (rows 1 and 2).
- Saved credentials become suggestions on every domain in an affiliated group. Microsoft Learn documents no tenant setting to view or edit the affiliation groups at the time of writing (December 2026) (row 3).

**Security & identity**
- Where PrimaryPasswordSetting is set to WithDevicePassword, the policy page says users must authenticate before a saved password is autofilled into a web form. The authentication prompt defaults to Ask permission once per browsing session; users can change it to Always ask permission.
- Both policy pages state that they do not apply to a profile signed in with a Microsoft account, so personal profiles on managed devices fall outside these controls.

**Autonomy & actions**
- No new autonomous behaviour is described: the roadmap item describes credentials being displayed in autofill suggestions for the user to pick.

**Change & support**
- Users may see saved passwords suggested on sites where they were not offered before; expect helpdesk questions from heavy password manager users.
- The documented way to stop the lookup also stops saved passwords being suggested (PrimaryPasswordSetting AutofillOff) and new passwords being saved, so it is a larger change for users than the feature itself.
- PrimaryPasswordSetting is not supported on Android or iOS, so the two-policy combination the release notes describe is available on Windows and macOS only.

## Cost and licensing

**Licence.** Not yet published. The Edge release notes and the Microsoft Edge for Business page on Microsoft Learn name no licence for the password affiliation service or for the password manager at the time of writing (December 2026).

**Meter.** The release notes publish no separate price or meter for the affiliation service.

**Indirect costs.** Admin time to decide whether to allow the lookup and to deploy two policies through Group Policy or another Edge policy channel; user communication if password autofill is turned off as a result; possible proxy allow-list changes for the affiliation endpoint.

## Scope

- **Who:** users of Microsoft Edge who save passwords in its built-in password manager.
- **Cloud and platform (roadmap record):** Worldwide (Standard Multi-Tenant); platform Web; release phase General Availability.
- **Versions:** Edge Stable 148.0.3967.54 (May 07, 2026) per the release notes; also listed under 145.0.3800.58 (February 14, 2026) as a controlled feature rollout.
- **Policy support:** the PasswordManagerEnabled reference lists Windows and macOS from version 77, Android from 30 and iOS from 84. The separate [Microsoft Edge Mobile policy reference](https://learn.microsoft.com/deployedge/microsoft-edge-mobile-policies#password-manager-and-protection-policies) lists Android support from version 109, and iOS and iPadOS support from version 109. PrimaryPasswordSetting is supported on Windows and macOS from version 93 (the AutofillOff option from 107) and not on Android or iOS.
- **Out of scope of the controls:** profiles signed in with a personal Microsoft account, to which neither policy applies.

## Governance guidance

### Before rollout
- Decide with the security and privacy owners whether hashed URL lookups to Microsoft's affiliation service are acceptable, knowing the documented off switch also turns off password saving and autofill.
- Check your Edge baselines for PasswordManagerEnabled set to Disabled; where the intent was to keep Edge out of password handling, add PrimaryPasswordSetting set to AutofillOff, as the release notes require both.
- Check whether any baseline sets PrimaryPasswordSetting to WithCustomPrimaryPassword, which the policy page says is removed with Edge 149, and plan the replacement value.

### At rollout
- Deploy PasswordManagerEnabled (Disabled) and PrimaryPasswordSetting (AutofillOff) together, under Administrative Templates > Microsoft Edge > Password manager and protection, to the users or devices where the lookup must not run.
- Tell password manager users that saved passwords may now be offered on related sites, or, where you turn autofill off, that saved passwords will no longer be suggested.

### After rollout
- Test on a Windows and a macOS device that saved passwords are no longer suggested once AutofillOff applies.
- Record that Edge on Android and iOS does not support PrimaryPasswordSetting and decide whether that gap is acceptable.
- Watch the Edge release notes for a policy that separates affiliation lookups from the password manager.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can save new passwords in Edge's password manager (first of two policies that stop affiliation lookups)</strong><br><small>User</small><br><small class="controls__note">Disabled stops new saves; previously saved passwords stay usable. The release notes require PrimaryPasswordSetting as well to stop the affiliation endpoint being queried.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Enable saving passwords to the password manager <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PasswordManagerEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether saved passwords are suggested for autofill (second of two policies that stop affiliation lookups)</strong><br><small>User</small><br><small class="controls__note">AutofillOff (3) stops saved passwords being suggested. Windows and macOS only; AutofillOff needs version 107 or later. Mandatory only.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Configures a setting that asks users to enter their device password while using password autofill <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PrimaryPasswordSetting (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Policy that turns off affiliation lookups while keeping the password manager on</strong><br><small class="controls__note">The Edge policy reference lists no affiliation-specific policy at the time of writing (December 2026); the documented route is rows 1 and 2 together.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft's release notes say the two policies must be used together; PasswordManagerEnabled alone stops new passwords being saved but, per its page, users can still use previously saved passwords.
- Both policies are per profile and do not apply to a profile signed in with a Microsoft account. PasswordManagerEnabled can be set as mandatory or recommended (a recommended value users can override); PrimaryPasswordSetting can be mandatory only.
- On macOS both policies use preference keys with the same names. PrimaryPasswordSetting is not supported on Android or iOS.
- Microsoft lists https://edge.microsoft.com/autofillservice/affiliation/lookup as the service that supports the password affiliation service, under domain URLs to allow.

## Open questions

- Is a hash sent for every URL a user visits, or only for pages where Edge offers password autofill? Watch the Edge release notes and the Edge privacy documentation.
- What does the affiliation service keep from each lookup, and for how long?
- Will Microsoft add a policy that stops affiliation lookups while leaving the password manager on? Watch the Microsoft Edge policy reference.
- Does Edge on Android and iOS perform affiliation lookups, and if so, how should admins stop them without PrimaryPasswordSetting?
- Does disabling PasswordManagerEnabled alone stop the lookup, as the roadmap item implies, or are both policies needed, as the release notes say?

<!-- rationale
risk: Medium. Edge sends a hash of visited URLs to a Microsoft affiliation service and widens where saved passwords are offered, and the documented off switch is two existing policies that also stop password saving and autofill.
cost: Low. The cost the sources show is admin time to decide on and deploy two Edge policies, plus user questions about new suggestions; a licence statement for this feature is not yet published.
impact: Medium. Users who keep passwords in Edge's built-in password manager notice saved passwords being suggested on related domains.
-->
