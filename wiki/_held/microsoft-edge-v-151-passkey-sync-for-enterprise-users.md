---
title: "Microsoft Edge: passkeys saved in the password manager sync across devices for work accounts"
slug: "microsoft-edge-v-151-passkey-sync-for-enterprise-users"
roadmapId: 561652
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 151 lets enterprise users save passkeys in Edge's password manager and sync them across devices. It is available unless admins set the PasswordManagerPasskeysEnabled policy to Disabled."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Edge sync for Microsoft Entra accounts is available with the subscriptions listed on the Configure Microsoft Edge enterprise sync page, including Microsoft Entra ID P1 or P2 and Microsoft 365 Business plans. No licence specific to passkey sync is published."
audiences: ["security","m365-admin","change-adoption"]
tags: ["microsoft-edge","passkeys","password-manager","authentication","entra-id","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 561652"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561652"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Configure Microsoft Edge enterprise sync"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-sync"
    kind: "learn"
  - title: "SyncTypesListDisabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/synctypeslistdisabled"
    kind: "learn"
  - title: "Microsoft Edge and Enterprise State Roaming"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-state-roaming"
    kind: "learn"
  - title: "passkeyProfile resource type"
    url: "https://learn.microsoft.com/graph/api/resources/passkeyprofile?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether users can save new passkeys in Edge's password manager (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled"
    kind: "learn"
  - title: "Whether Edge syncs any data to Microsoft sync services (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/syncdisabled"
    kind: "learn"
  - title: "Whether synced passkeys are allowed for Microsoft Entra sign-in (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    kind: "learn"
  - title: "Whether synced passkeys are allowed for Microsoft Entra sign-in (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["authentication","microsoft-entra-id-passkey-support-for-b2b-users","group-policy","microsoft-edge-select-password-from-the-context-menu"]
controls:
  - governs: "Whether users can save new passkeys in Edge's password manager"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Enable saving passkeys to the password manager"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled"
    api:
      kind: "other"
      call: "Registry value PasswordManagerPasskeysEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled"
    note: "Not configured allows saving. Disabled stops new passkeys; saved ones keep working. Per profile; does not apply to Microsoft account profiles."
  - governs: "Whether Edge syncs any data to Microsoft sync services"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Disable synchronization of data using Microsoft sync services"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/syncdisabled"
    api:
      kind: "other"
      call: "Registry value SyncDisabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/syncdisabled"
    note: "Existing control: disables all Edge cloud sync, not passkeys alone."
  - governs: "Whether synced passkeys are allowed for Microsoft Entra sign-in"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Security > Authentication methods > Policies > Passkey (FIDO2) > Configure > profile > Passkey type"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2"
      docs: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    note: "Existing Entra control for synced passkeys at Entra sign-in. The request body sets passkeyTypes in passkeyProfiles. Least privileged role: Authentication Policy Administrator."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-04T22:45:42"
changes:
  - date: "2026-11-29"
    note: "New briefing: Edge 151 passkey sync for enterprise users, the PasswordManagerPasskeysEnabled policy and the Entra synced passkey setting."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 55
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "ce48f1d925ec6d1b01cf9562d3232b61"
---

## What's changing

Microsoft Edge is adding passkey sync for enterprise users: the roadmap item states that passkeys created in Edge can now be synced across devices. Edge's Stable channel release notes describe the feature in the same words and add that "Admins can control availability to this feature using the PasswordManagerPasskeysEnabled policy".

That policy decides whether users can save passkeys in Edge's built-in password manager. If it is enabled or not configured, users can save passkeys there when signed in to Microsoft Edge. If it is disabled, users cannot save new passkeys there, and previously saved passkeys continue to work. Edge sync itself is enabled via user consent, unless the ForceSync policy is set.

The roadmap item is **Launched**, General Availability, with a target of July CY2026 for Edge version 151, in the Worldwide (Standard Multi-Tenant) cloud, platform Web. The Stable channel release notes list the feature under version 151.0.4129.59 (July 31, 2026). They also listed it earlier, under version 149.0.4022.52 (June 04, 2026), as a controlled feature rollout.

## Why it matters

A passkey is a sign-in credential. With this change, work passkeys can be kept in Edge's password manager and, as the roadmap describes it, synced across the user's devices rather than staying on one device or security key. Because the policy's not-configured state allows saving, users in a tenant that has set nothing can save passkeys in Edge today.

For security teams this is a decision about where credentials may be stored. If passkeys for work sign-in should stay device-bound, set the Edge policy and check the Microsoft Entra passkey profile; if synced passkeys are welcome, tell users how they are created and where they appear.

## Risk assessment

**Data exposure**
- Passkeys saved in Edge are synced across devices, per the roadmap. The SyncTypesListDisabled policy, which excludes data types from sync, lists no passkey data type at the time of writing (November 2026), so Microsoft Learn documents no policy that excludes passkeys alone from sync while leaving other sync on.

**Security & identity**
- A synced passkey widens the set of devices that hold a credential, so the protection of each device where the user signs in to Edge matters. Setting PasswordManagerPasskeysEnabled to Disabled stops new passkeys being saved but leaves existing ones working.
- For Microsoft Entra sign-in, a passkey profile with the Synced passkey type allows synced passkeys; the Entra page states that if synced passkeys are disabled for a profile, targeted users can't sign in with a synced passkey even if they already registered one.

**Autonomy & actions**
- No change: the feature stores credentials the user chooses to create and takes no action on its own.

**Change & support**
- Expect questions from users who see a passkey saved on one device appear on another, and from users on devices where the policy is set to Disabled.

## Cost and licensing

Edge sync for Microsoft Entra accounts is available with the subscriptions listed under supported environments on the Configure Microsoft Edge enterprise sync page: Microsoft Entra ID (P1 or P2), and Microsoft 365 Business Premium, Business Standard or Business Basic, where Business Basic or Business Standard tenants created before 2021 need Microsoft Purview Rights Management Service (RMS) enabled. The same page's prerequisites list an Enterprise Mobility + Security service plan (A3, A5, E3, E5, G3 or G5). That page's list of synced data types does not name passkeys, and no licence or price specific to passkey sync is published.

On the Entra side, the passkeys page states that passkeys (FIDO2) are available in all Microsoft Entra ID editions, including Microsoft Entra ID Free, and that no extra licences are required. The remaining cost is admin time to set the policy and brief users.

## Scope

- **Users:** enterprise users signed in to Edge. The policy applies per profile and does not apply to a profile signed in with a Microsoft account.
- **Version and platforms:** the roadmap targets Edge version 151 and lists Web. The PasswordManagerPasskeysEnabled policy is supported on Windows and macOS from version 145, iOS from 149 and Android from 152.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The enterprise sync page says Department of Defense (DoD) and Government Community Cloud (GCC) High subscriptions aren't supported for Edge enterprise sync at this time.
- **Rollout:** listed in Stable release notes for version 149 as a controlled feature rollout, and for version 151.

## Governance guidance

### Before rollout
- Decide with the identity team whether work passkeys may be stored in Edge's password manager or must stay device-bound.
- Set PasswordManagerPasskeysEnabled to Disabled through Group Policy or the registry on devices where saving passkeys in Edge is not wanted.
- Check the Passkey type setting in the Microsoft Entra passkey profiles, so that Entra sign-in accepts synced passkeys only where intended.

### At rollout
- Confirm Edge clients are on version 151 or later and that the policy is applied to managed profiles.
- Tell users where passkeys are saved and that they sync to their other devices.

### After rollout
- Use SyncDisabled if passkey sync must stop entirely, knowing that it disables all Edge cloud sync.
- Watch the SyncTypesListDisabled policy page for a passkey data type.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can save new passkeys in Edge's password manager</strong><br><small>User</small><br><small class="controls__note">Not configured allows saving. Disabled stops new passkeys; saved ones keep working. Per profile; does not apply to Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Enable saving passkeys to the password manager <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PasswordManagerPasskeysEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Edge syncs any data to Microsoft sync services</strong><br><small>User</small><br><small class="controls__note">Existing control: disables all Edge cloud sync, not passkeys alone.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Disable synchronization of data using Microsoft sync services <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/syncdisabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value SyncDisabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/syncdisabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether synced passkeys are allowed for Microsoft Entra sign-in</strong><br><small>Group</small><br><small class="controls__note">Existing Entra control for synced passkeys at Entra sign-in. The request body sets passkeyTypes in passkeyProfiles. Least privileged role: Authentication Policy Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Security › Authentication methods › Policies › Passkey (FIDO2) › Configure › profile › Passkey type <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2</code> <a href="https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

PasswordManagerPasskeysEnabled has no effect when PasswordManagerEnabled is Disabled, because that turns off saving to the password manager in general, including passkeys. Disabling PasswordManagerPasskeysEnabled does not remove or block passkeys already saved. SyncDisabled stops all Edge cloud sync, not just passkeys. The Entra passkey profile governs Microsoft Entra sign-in, not Edge; changing it needs at least the Authentication Policy Administrator role, and passkey profiles must be enabled first.

## Open questions

- Does excluding "passwords" with SyncTypesListDisabled also stop passkeys syncing, or will a passkey data type be added? Watch the policy page.
- Can passkeys saved in Edge's password manager be registered for Microsoft Entra sign-in, and does a passkey profile treat them as synced passkeys? Watch the Entra passkeys pages.
- Are synced passkeys encrypted in the Edge sync service in the same way as other Edge sync data? Watch the Edge enterprise sync documentation.
- Which Edge platforms sync passkeys, given the roadmap lists only Web? Watch the Edge release notes.

<!-- rationale
risk: Medium. Users can save sign-in credentials in Edge for syncing across devices without admin action; one Edge policy stops new passkeys being saved, and Microsoft Entra passkey profiles decide whether synced passkeys work for Entra sign-in.
cost: Low. The cost the sources show is admin time to decide on the policy; Edge enterprise sync is available with the subscriptions its Learn page lists, and no licence specific to passkey sync is published.
impact: Medium. Users who sign in to Edge with a work account and create passkeys on websites notice it; others see no change.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Security & identity / applicability: Disabling synced passkeys for a given profile prevents all its targeted users signing in with already registered synced passkeys. | Found: When a user is scoped for multiple passkey profiles, registration and authentication with a passkey are allowed if the passkey fully satisfies the requirements of at least one of the scoped passkey profiles. | Fix: Qualify the sentence: 'Disabling synced passkeys in a profile blocks previously registered synced passkeys unless another profile targeting the user fully permits that passkey.' Cite https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2. | Source: https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing / licensing: Microsoft Entra ID P1 or P2 provides Edge enterprise sync without any stated Enterprise State Roaming qualification. | Found: Customers that only have Microsoft Entra ID P1 or P2 must enable Microsoft Entra Enterprise State Roaming (ESR). | Fix: Add to both licensing notes and the licensing paragraph: 'Customers with only Microsoft Entra ID P1 or P2 must enable Microsoft Entra Enterprise State Roaming (ESR).' Keep model included. Cite https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-sync. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-sync
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The passkey sync feature takes no action on its own. | Found: Searched: 'Microsoft Edge passkey sync user creates automatically autonomous actions password manager'; read Stable passkey sync notes, PasswordManagerPasskeysEnabled, enterprise sync, and Edge privacy search excerpts. None states this blanket absence of autonomous action. | Fix: Replace the bullet with 'The roadmap describes synchronization of passkeys created in Edge.' Remove the unsupported assertion that the feature takes no action on its own.
- [contradicted, blocker] Open questions: encryption / absence: Microsoft has not documented whether enterprise Edge sync encryption rules cover synchronized passkeys. | Found: All data types are additionally encrypted at rest in Microsoft's service using AES128. All data types except the data used for open tab and history sync are additionally encrypted before leaving the user's device with keys managed via the Azure Information Protection policy. | Fix: Remove the encryption open question. Microsoft's enterprise sync FAQ states protection rules for all sync data types, with only open tabs and history excepted from additional client-side encryption: https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-sync-faq. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-sync-faq
-->
