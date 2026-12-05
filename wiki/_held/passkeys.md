---
kind: "concept"
title: "Passkeys (FIDO2) in Microsoft Entra ID: which passkeys can users register, and who decides?"
slug: "passkeys"
summary: "Passkeys are phishing-resistant FIDO2 credentials. Administrators use the Passkey (FIDO2) policy and its passkey profiles to decide who can register them, whether synced or only device-bound passkeys are allowed, and which providers are trusted."
created: "2026-12-05"
updated: "2026-12-05"
version: 1
tags: ["passkeys","authentication","entra-id","multifactor-authentication","conditional-access","microsoft-authenticator","microsoft-edge","account-recovery"]
covers: []
sources:
  - title: "How to enable passkeys (FIDO2) in Microsoft Entra ID"
    url: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    kind: "learn"
  - title: "Authentication methods in Microsoft Entra ID - passkeys (FIDO2)"
    url: "https://learn.microsoft.com/entra/identity/authentication/concept-authentication-passkeys-fido2"
    kind: "learn"
  - title: "Update fido2AuthenticationMethodConfiguration"
    url: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create authenticationStrengthPolicy"
    url: "https://learn.microsoft.com/graph/api/authenticationstrengthroot-post-policies?view=graph-rest-1.0"
    kind: "learn"
  - title: "Delete fido2AuthenticationMethod"
    url: "https://learn.microsoft.com/graph/api/fido2authenticationmethod-delete?view=graph-rest-1.0"
    kind: "learn"
  - title: "PasswordManagerPasskeysEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled"
    kind: "learn"
  - title: "Authentication Methods Activity"
    url: "https://learn.microsoft.com/entra/identity/authentication/howto-authentication-methods-activity"
    kind: "learn"
related: ["authentication","conditional-access","microsoft-entra-passkey-authentication-in-brokered-microsoft-apps-on-android","microsoft-edge-v-151-passkey-sync-for-enterprise-users","microsoft-entra-id-account-recovery-529857"]
controls:
  - governs: "Whether passkeys are enabled, for which included and excluded groups, and which passkey profiles each target gets"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Security > Authentication methods > Policies > Passkey (FIDO2) > Enable and Target > Add target > All users or Select targets > passkey profiles"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2"
      docs: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    note: "Request-body properties state, includeTargets (with allowedPasskeyProfiles) and excludeTargets. Authentication Policy Administrator. Exclusion takes precedence."
  - governs: "Which passkey types (device-bound, synced) a passkey profile allows"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Security > Authentication methods > Policies > Passkey (FIDO2) > Configure > profile > Passkey type"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2"
      docs: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    note: "Request-body property passkeyProfiles, field passkeyTypes. Profiles require opting in, which cannot be reversed."
  - governs: "Whether a passkey profile enforces attestation at registration"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Security > Authentication methods > Policies > Passkey (FIDO2) > Configure > + Add passkey profile > Enforce attestation"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2"
      docs: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    note: "Request-body property passkeyProfiles, field attestationEnforcement. Applies at registration only."
  - governs: "Which passkey providers or security key models a profile allows or blocks, by AAGUID"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Security > Authentication methods > Policies > Passkey (FIDO2) > Configure > + Add passkey profile > Enforce key restrictions"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2"
      docs: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    note: "Request-body property passkeyProfiles, field keyRestrictions. Applies to registration and sign-in."
  - governs: "Whether users can register passkeys themselves in Security info"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Security > Authentication methods > Policies > Passkey (FIDO2) > Configure > Allow self-service set up"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2"
      docs: "https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0"
    note: "Request-body property isSelfServiceRegistrationAllowed. Global setting, not per profile."
  - governs: "Which resources require passkey sign-in, through a custom authentication strength"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Authentication methods > Authentication strengths > New authentication strength > Passkeys (FIDO2)"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "POST /v1.0/policies/authenticationStrengthPolicies"
      docs: "https://learn.microsoft.com/graph/api/authenticationstrengthroot-post-policies?view=graph-rest-1.0"
    note: "Request-body property allowedCombinations (value fido2). Applied through a Conditional Access policy. At least Conditional Access Administrator."
  - governs: "Removal of a passkey from a user's account"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "user > Authentication methods > Passkey (device-bound) > Delete"
      docs: "https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2"
    api:
      kind: "graph"
      call: "DELETE /v1.0/users/{id | userPrincipalName}/authentication/fido2Methods/{id}"
      docs: "https://learn.microsoft.com/graph/api/fido2authenticationmethod-delete?view=graph-rest-1.0"
    note: "Start by searching for the user in the admin centre."
  - governs: "Whether users can save new passkeys in Microsoft Edge's built-in password manager"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Enable saving passkeys to the password manager"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled"
    api:
      kind: "other"
      call: "Registry value PasswordManagerPasskeysEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled"
    note: "Browser policy, per profile. Previously saved passkeys continue to work. No effect if PasswordManagerEnabled is Disabled."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-05"
    note: "New page: passkey profiles, synced and device-bound passkeys, attestation and key restrictions, with their admin paths and Graph calls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 82
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "32325a2ab20a7afefd97e4b27f72d805"
---

## What it is

A passkey is a sign-in credential built on the FIDO2 standards: a private key stays on the user's device or with their passkey provider, and the matching public key is stored with the service the user signs in to. Microsoft states that every sign-in requires the user to be present to unlock the passkey on the device they use, and describes passkeys as phishing-resistant credentials that replace phishable methods such as passwords, SMS and email codes.

In Microsoft Entra ID, passkeys are one entry, **Passkey (FIDO2)**, in the Authentication methods policy explained on [Authentication methods](/concepts/authentication/). This page covers what sits inside that entry.

### Two kinds of passkey

| Kind | Where the private key lives | Attestation |
|---|---|---|
| Device-bound | Created and stored on one physical device and never leaves it: FIDO2 security keys, Microsoft Authenticator | Supported |
| Synced | Encrypted on the device, then synced and stored in a cloud passkey provider such as Apple iCloud Keychain or Google Password Manager | Not supported |

**Attestation** is the check at registration that the passkey comes from the make and model it claims, identified by its **AAGUID** (a 128-bit identifier that each passkey vendor provides).

### Passkey profiles

A **passkey profile** is a named set of rules for the groups it is assigned to: which passkey types are allowed (device-bound, synced or both), whether attestation is enforced, and whether specific providers are allowed or blocked by AAGUID. Opting in moves the existing global settings into a **Default passkey profile**; up to three profiles, including the default, are supported. A user in several profiles can register and sign in with any passkey that fully meets at least one of them.

Passkeys also appear outside Entra ID. Microsoft Edge can save passkeys in its built-in password manager, governed by an Edge policy (see [Edge passkey sync](/features/microsoft-edge-v-151-passkey-sync-for-enterprise-users/)).

## Why it matters

Passkey profiles let an organisation hold administrators and other privileged users to attested, device-bound passkeys while allowing synced passkeys for everyone else. Microsoft recommends FIDO2 security keys for highly regulated industries and users with elevated privileges, and advises treating synced passkeys as phishing-resistant but with the same security posture as other unattested authenticators.

The defaults matter. Microsoft states that if a tenant has not opted in to passkey profiles and has attestation enforcement off, synced passkeys are already enabled. With attestation off, Microsoft Entra ID cannot guarantee any attribute of a passkey, including whether it is synced or device-bound, and Microsoft advises using AAGUID lists as a policy guide rather than a strict security control in that case. Requiring a passkey for a resource is a separate decision, made with a Conditional Access authentication strength.

## Cost and licensing

Microsoft states that passkeys (FIDO2) are available in all Microsoft Entra ID editions, including Microsoft Entra ID Free, and that no extra licences are required. No meter is documented for passkeys at the time of writing (December 2026).

- The Authentication methods **Activity** report, where passkey registration and usage can be watched, needs Microsoft Entra ID P1 or P2.
- Authentication strengths are a Conditional Access control; licensing for Conditional Access is on [Conditional Access](/concepts/conditional-access/).

## Risks and limits

- **Opting in to passkey profiles cannot be undone.** Microsoft states that after you opt in you can't opt out.
- **Turning off synced passkeys locks out existing users.** Targeted users can't sign in with a synced passkey they already registered.
- **Removing an AAGUID from an allow list blocks sign-in.** Key restrictions apply to registration and authentication, so users lose a passkey they registered under the old list.
- **Enforcing attestation later does not clean up.** Passkeys registered without attestation are not blocked from sign-in when **Enforce attestation** is turned on afterwards. Enforcing attestation excludes synced passkeys.
- **Exclusion wins.** A user in an excluded group is blocked from passkey registration and sign-in entirely, whatever included groups they belong to.
- **The policy has a 20 KB size limit.** No more profiles can be saved once it is reached.
- **Registration needs recent MFA.** Users must complete multifactor authentication within the past five minutes before registering a passkey.
- **Some accounts are not supported.** Registration isn't supported for external users in the resource tenant, and after a UPN change users must delete and re-add their passkey.
- **Authenticator version matters.** A profile allowing both types that targets Microsoft Authenticator needs Authenticator iOS 6.8.37 or Android 6.2507.4749.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether passkeys are enabled, for which included and excluded groups, and which passkey profiles each target gets</strong><br><small>Group</small><br><small class="controls__note">Request-body properties state, includeTargets (with allowedPasskeyProfiles) and excludeTargets. Authentication Policy Administrator. Exclusion takes precedence.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Security › Authentication methods › Policies › Passkey (FIDO2) › Enable and Target › Add target › All users or Select targets › passkey profiles <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2</code> <a href="https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which passkey types (device-bound, synced) a passkey profile allows</strong><br><small>Group</small><br><small class="controls__note">Request-body property passkeyProfiles, field passkeyTypes. Profiles require opting in, which cannot be reversed.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Security › Authentication methods › Policies › Passkey (FIDO2) › Configure › profile › Passkey type <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2</code> <a href="https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a passkey profile enforces attestation at registration</strong><br><small>Group</small><br><small class="controls__note">Request-body property passkeyProfiles, field attestationEnforcement. Applies at registration only.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Security › Authentication methods › Policies › Passkey (FIDO2) › Configure › + Add passkey profile › Enforce attestation <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2</code> <a href="https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which passkey providers or security key models a profile allows or blocks, by AAGUID</strong><br><small>Group</small><br><small class="controls__note">Request-body property passkeyProfiles, field keyRestrictions. Applies to registration and sign-in.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Security › Authentication methods › Policies › Passkey (FIDO2) › Configure › + Add passkey profile › Enforce key restrictions <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2</code> <a href="https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can register passkeys themselves in Security info</strong><br><small>Tenant</small><br><small class="controls__note">Request-body property isSelfServiceRegistrationAllowed. Global setting, not per profile.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Security › Authentication methods › Policies › Passkey (FIDO2) › Configure › Allow self-service set up <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/fido2</code> <a href="https://learn.microsoft.com/graph/api/fido2authenticationmethodconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which resources require passkey sign-in, through a custom authentication strength</strong><br><small>Tenant</small><br><small class="controls__note">Request-body property allowedCombinations (value fido2). Applied through a Conditional Access policy. At least Conditional Access Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Authentication methods › Authentication strengths › New authentication strength › Passkeys (FIDO2) <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/policies/authenticationStrengthPolicies</code> <a href="https://learn.microsoft.com/graph/api/authenticationstrengthroot-post-policies?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of a passkey from a user's account</strong><br><small>User</small><br><small class="controls__note">Start by searching for the user in the admin centre.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>user › Authentication methods › Passkey (device-bound) › Delete <a href="https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/users/{id | userPrincipalName}/authentication/fido2Methods/{id}</code> <a href="https://learn.microsoft.com/graph/api/fido2authenticationmethod-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can save new passkeys in Microsoft Edge's built-in password manager</strong><br><small class="controls__note">Browser policy, per profile. Previously saved passkeys continue to work. No effect if PasswordManagerEnabled is Disabled.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Enable saving passkeys to the password manager <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PasswordManagerPasskeysEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passwordmanagerpasskeysenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The Passkey (FIDO2) settings need at least **Authentication Policy Administrator**, in the admin centre and for the Graph update. A custom authentication strength needs at least **Conditional Access Administrator** in the admin centre; the Graph create operation supports Conditional Access Administrator and Security Administrator.
- **Allow self-service set up** is a global setting, not a profile setting. When it is **No**, users can't register a passkey through Security info even where the method is enabled.
- Profiles decide which passkeys a user may register and use; they do not require a passkey for any resource. That is an authentication strength in a Conditional Access policy.
- The Edge policy only decides whether new passkeys can be saved in Edge's password manager; previously saved passkeys continue to work. It does not change which passkeys Microsoft Entra ID accepts.
- **Watching it:** the Activity report (Entra ID > Authentication methods > Activity) has **Registration** and **Usage** tabs. Per-passkey credential provenance and assurance (preview) appear in the passkey's details on the user's Authentication methods page.

## What to check

- Check whether the tenant has opted in to passkey profiles, and whether synced passkeys are allowed for privileged groups.
- Review which groups are included and excluded in the Passkey (FIDO2) policy, and which profiles each target carries.
- Confirm attestation is enforced in any profile that relies on AAGUID key restrictions.
- Decide whether **Allow self-service set up** should be on.
- Create or review the authentication strength that requires passkeys for sensitive resources.
- Set the Edge passkey policy deliberately where Edge is managed.
- Review passkey registrations in the Activity report before tightening a profile.

## Open questions

- Does Microsoft Entra ID accept passkeys saved in Edge's password manager as synced passkeys, and does a profile that blocks synced passkeys stop them?
- When will more than three passkey profiles be supported?
- Will credential provenance or assurance become enforceable in policy once out of preview?

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[5].api / command: POST /v1.0/policies/authenticationStrengthPolicies with allowedCombinations containing fido2 decides which resources require passkey sign-in. | Found: Create a new custom authenticationStrengthPolicy object. allowedCombinations: The authentication method combinations allowed by this authentication strength policy. POST https://graph.microsoft.com/v1.0/policies/authenticationStrengthPolicies | Fix: Keep the call and allowedCombinations note, but change controls[5].governs and its rendered row heading to 'Which authentication methods a custom authentication strength allows'. Add to its note: 'Creating the strength does not enforce it on resources; enforcement requires a Conditional Access policy with Require authentication strength.' Cite https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strengths. | Source: https://learn.microsoft.com/graph/api/authenticationstrengthroot-post-policies?view=graph-rest-1.0
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[5].ui / admin-path: The printed path creates a custom authentication strength selecting Passkeys (FIDO2), described as deciding which resources require passkey sign-in. | Found: Browse to Entra ID > Authentication methods > Authentication strengths. Select New authentication strength. Provide a Name for your new authentication strength. Select Passkeys (FIDO2). | Fix: Keep the documented path, but change controls[5].governs and its rendered row heading to 'Which authentication methods a custom authentication strength allows'. The path selects methods, not resources; keep the existing note that application is through a Conditional Access policy. | Source: https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2
- [contradicted, minor] What to check: Activity report / consistency: The checklist asks readers to review passkey registrations in the Activity report, but that reporting control has no table row. | Found: What to check: 'Review passkey registrations in the Activity report before tightening a profile.' Controls table: group targeting, passkey types, attestation, key restrictions, self-service registration, authentication strength, deletion and Edge saving; no Activity report row. | Fix: Remove the final What to check bullet, 'Review passkey registrations in the Activity report before tightening a profile.' Keep the existing report explanation and path in Governance controls; do not add a control row as part of this correction.
- [supported, minor] sources; Governance controls: authentication strength / behaviour: The distinction between creating an authentication strength and enforcing it on resources is supported by an additional Microsoft page absent from sources. | Found: Administrators can specify an authentication strength to access a resource by creating a Conditional Access policy with the Require authentication strength control. | Fix: Add 'Conditional Access authentication strengths', https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strengths, to sources as kind learn. This is the additional Microsoft page relied on for the resource-enforcement distinction. | Source: https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strengths
-->
