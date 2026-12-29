---
title: "Microsoft Edge: Select Password option in the right-click menu"
slug: "microsoft-edge-select-password-from-the-context-menu"
roadmapId: 570662
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge adds a Select Password option to the right-click menu on sign-in fields so users can reach saved credentials when suggestions do not appear. Microsoft says no configuration is required; tell users and test your password policies."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. Neither the roadmap record nor the Edge release-notes entry for this option names a licence, plan or meter."
audiences: ["m365-admin","security","end-user","change-adoption"]
tags: ["microsoft-edge","password-manager","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 570662"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570662"
    kind: "roadmap"
  - title: "Microsoft Edge release notes for Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Whether Edge saves new passwords to the password manager (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled"
    kind: "learn"
  - title: "Domains for which the password manager Save and Fill are disabled (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerblocklist"
    kind: "learn"
  - title: "Whether users must authenticate before a saved password is autofilled (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-148-password-affiliation-service","microsoft-edge-v-151-passkey-sync-for-enterprise-users","microsoft-edge-ask-copilot-about-an-image"]
controls:
  - governs: "Whether Edge saves new passwords to the password manager"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Enable saving passwords to the password manager"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled"
    api:
      kind: "other"
      call: "Registry value PasswordManagerEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled"
    note: "Existing policy. When disabled, users can still use previously saved passwords."
  - governs: "Domains for which the password manager Save and Fill are disabled"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Configure the list of domains for which the password manager UI (Save and Fill) will be disabled"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerblocklist"
    api:
      kind: "other"
      call: "Registry values 1, 2, 3, ... (List of REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge\\PasswordManagerBlocklist"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerblocklist"
    note: "Existing policy; Windows and macOS only. Users can't use password manager for the configured URLs."
  - governs: "Whether users must authenticate before a saved password is autofilled"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Configures a setting that asks users to enter their device password while using password autofill"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting"
    api:
      kind: "other"
      call: "Registry value PrimaryPasswordSetting (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting"
    note: "Existing policy; Windows and macOS only. WithDevicePassword requires device authentication before autofill; the prompt defaults to once per browsing session. AutofillOff stops saved passwords being suggested."
  - governs: "A setting that turns the Select Password option on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such policy at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-19"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:07:43"
changes:
  - date: "2026-11-19"
    note: "First briefing for this roadmap item."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Correction: the PasswordManagerBlocklist statement now follows the policy reference, the first open question asks how the menu presents blocked domains, and two control notes state each policy's documented reach."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-11-21"
    note: "Roadmap target moved from November to December CY2026; the release-notes entry is now cited by version only. Controls and ratings unchanged."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Correction: the page now cites the Stable release notes listing Select Password under Version 159.0.4402.55 (December 10, 2026) as a controlled feature rollout, updates the rollout open question, and refines two control notes."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-29"
    note: "Roadmap target moved from December CY2026 to March CY2027; the page now notes the Beta 160.0.4443.8 listing and the AutofillOff setting of PrimaryPasswordSetting."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-29"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "7eb864cba4bbf132892c8820b01fd348"
---

## What's changing

Microsoft Edge is adding a **Select Password** option to the right-click menu on recognised username and password fields. It gives users a manual route to their saved credentials when Edge's automatic password suggestions do not appear.

The Edge release notes on Microsoft Learn describe it as "Select Password from the context menu". From the option, users with saved credentials can search saved credentials by domain or username, fill credentials directly into the selected field, view credential details after completing OS authentication, and manage saved passwords through existing Edge Password Manager surfaces. The notes add: "No configuration is required, and existing password management policies continue to apply." Microsoft calls this a controlled feature rollout, so the option may not appear at once for every user on a listed version.

The roadmap item is **In development**, now targeted for **March CY2027** (it was December CY2026 when this page was last updated), release phase General Availability, platform Web, cloud Worldwide (Standard Multi-Tenant). The sources disagree on timing: the Stable Channel release notes already list Select Password under Version 159.0.4402.55, released December 10, 2026, and the Beta Channel notes list it under Versions 159.0.4402.7 and 160.0.4443.8, each as a controlled feature rollout.

## Why it matters

This is a small change for users but a new route to saved credentials, so the helpdesk and the security team should know it exists. Microsoft says no configuration is required, so on that wording users see the option once the controlled rollout reaches their Edge, without admin action.

The practical task is to find out how your existing Edge password policies behave with the new menu entry. Microsoft says existing password management policies continue to apply but does not name them, so test the ones you rely on before users meet the option.

## Risk assessment

**Data exposure**

- The option lists and fills credentials already saved in the Edge Password Manager. The release notes name no new data source. Users can also view credential details after OS authentication.

**Security & identity**

- The release notes require OS authentication to view credential details. They say nothing on authentication before a fill, so confirm how this option behaves where `PrimaryPasswordSetting` is set to `WithDevicePassword`, which makes users prove their identity before a password is autofilled.
- Where `PasswordManagerBlocklist` lists a domain, its page says Save and Fill are disabled for it and users can't use password manager for those URLs; the Select Password release notes say existing password management policies continue to apply.

**Autonomy & actions**

- No change: the option is a user-initiated right-click, and the release notes describe no automatic action.

**Change & support**

- A new menu entry may prompt helpdesk questions from users who did not see suggestions before. Brief the helpdesk on what the option does and where saved passwords are managed.

## Cost and licensing

The roadmap record and the Edge release-notes entry name no licence, plan or meter for this option, so the licence position is not yet published. Microsoft has also published no price for it.

The cost to expect is indirect: admin time to test your password policies against the option, and communication and helpdesk time for users.

## Scope

**Users:** the release notes say users with saved credentials can use the actions they list. No role or licence is named.

**Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant) and the platform Web.

**Rollout:** the roadmap targets March CY2027 and the status is In development. The Stable notes list the feature under Version 159.0.4402.55 (December 10, 2026) and the Beta notes under Versions 159.0.4402.7 and 160.0.4443.8, as a controlled feature rollout.

## Governance guidance

### Before rollout

- Check your Edge policy baseline for `PasswordManagerEnabled`, `PasswordManagerBlocklist` and `PrimaryPasswordSetting`, the existing password policies listed in the controls table, and note which are set.
- Confirm with security owners that a right-click route to saved credentials fits your password policy.
- Brief the helpdesk on the option and on where users manage saved passwords.

### At rollout

- Test the option in a pilot group with those policies set: on a domain listed in `PasswordManagerBlocklist`, and on a device where `PrimaryPasswordSetting` is `WithDevicePassword`. Record whether the option appears and whether it asks for authentication.
- Tell users that the option appears when they right-click a username or password field.

### After rollout

- Review helpdesk tickets about password filling for questions the pilot did not cover.
- Re-check the roadmap item and the Edge release notes for a version, channel or policy that Microsoft names for this option.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge saves new passwords to the password manager</strong><br><small>User</small><br><small class="controls__note">Existing policy. When disabled, users can still use previously saved passwords.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Enable saving passwords to the password manager <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PasswordManagerEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Domains for which the password manager Save and Fill are disabled</strong><br><small>User</small><br><small class="controls__note">Existing policy; Windows and macOS only. Users can't use password manager for the configured URLs.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Configure the list of domains for which the password manager UI (Save and Fill) will be disabled <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerblocklist" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry values 1, 2, 3, ... (List of REG_SZ) under SOFTWARE\Policies\Microsoft\Edge\PasswordManagerBlocklist</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerblocklist" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users must authenticate before a saved password is autofilled</strong><br><small>User</small><br><small class="controls__note">Existing policy; Windows and macOS only. WithDevicePassword requires device authentication before autofill; the prompt defaults to once per browsing session. AutofillOff stops saved passwords being suggested.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Configures a setting that asks users to enter their device password while using password autofill <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PrimaryPasswordSetting (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/primarypasswordsetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting that turns the Select Password option on or off</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such policy at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

These rows are existing Edge password policies, set through Group Policy on Windows or preference keys on macOS. The release notes say existing password management policies continue to apply but do not name which; the policy references describe their reach generally rather than naming the new menu entry. `PasswordManagerEnabled` is relevant because its page says that when it is disabled, users can still use previously saved passwords. The Password manager and protection list in the Edge policy reference has no policy for this option at the time of writing (December 2026), hence the last row.

## Open questions

- How does the Select Password menu present a domain blocked by `PasswordManagerBlocklist`? Confirm the user experience in a pilot.
- Does filling through Select Password ask for device authentication where `PrimaryPasswordSetting` is `WithDevicePassword`, and does the option still offer passwords where it is `AutofillOff`?
- Why does the roadmap now target March CY2027 when the Stable notes list the option under 159.0.4402.55, and when will the controlled rollout reach managed users? Watch the roadmap item and the Stable release notes.
- Will Microsoft add a dedicated policy to hide or turn off the option? Watch the Edge policy list and Message center.

<!-- rationale
risk: Low. The option works on credentials already saved in Edge, viewing their details needs OS authentication, and Microsoft says existing password management policies continue to apply.
cost: Low. The only cost the sources show is admin and helpdesk time for testing and communication; a licence or meter for this option is not yet published.
impact: Medium. Users who save passwords in Edge get a new right-click entry without admin action; administrators get no new setting for it.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing: roadmap timing parenthesis / date: The roadmap target was December CY2026 when the briefing was last updated. | Found: Searched: Learn for '570662' 'December'; opened the current roadmap URL and read the supplied roadmap record, Stable notes and Beta notes. None supplies the previous roadmap target; the record gives only March CY2027. | Fix: Remove '(it was December CY2026 when this page was last updated)' from What's changing. Retain the current target of March CY2027 and the separately documented Stable and Beta listings.
-->
