---
title: "Microsoft Edge: redesigned profile flyout for work and personal profiles"
slug: "microsoft-edge-a-refreshed-profile-flyout-experience-for-better-clarity-and-actionability"
roadmapId: 495833
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge's profile menu has a new design that separates work and personal profiles more clearly. It reached Stable in 2025-26 with no admin step; brief the helpdesk and check that organisation branding still shows as intended."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The Microsoft Edge for Business overview and the Edge release notes name no licence for the browser or for this redesign."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["microsoft-edge","edge-for-business","edge-management-service","personal-microsoft-account","edge-organization-branding"]
sources:
  - title: "Microsoft 365 Roadmap 495833"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495833"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Organization branding"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-organization-branding"
    kind: "learn"
  - title: "Whether users can create new profiles with Add profile on the Identity flyout menu (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled"
    kind: "learn"
  - title: "Which accounts can be used to sign in to Microsoft Edge (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern"
    kind: "learn"
  - title: "Whether Entra branding assets appear on the profile-related UI of work or school profiles (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/organizationalbrandingonworkprofileuienabled"
    kind: "learn"
videos: []
related: ["microsoft-edge-choose-a-profile-at-startup","microsoft-edge-v-149-modern-unified-and-updated-look-and-feel","microsoft-edge-announcement-page-on-update-experience","microsoft-edge-cross-tenant-support-using-intune-mam"]
controls:
  - governs: "Whether users get the redesigned profile flyout or keep the previous design"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Edge policy for the flyout design at the time of writing (December 2026)."
  - governs: "Whether users can create new profiles with Add profile on the Identity flyout menu"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable profile creation from the Identity flyout menu or the Settings page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled"
    api:
      kind: "other"
      call: "Registry value BrowserAddProfileEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled"
    note: "Existing control. Enabled or not configured allows Add profile; disabled removes it from the flyout and Settings. Windows and macOS 77 or later; not per profile."
  - governs: "Which accounts can be used to sign in to Microsoft Edge"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Restrict which accounts can be used to sign in to Microsoft Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern"
    api:
      kind: "other"
      call: "Registry value RestrictSigninToPattern (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern"
    note: "Existing control. Takes a case-sensitive regular expression such as .*@contoso.com; profiles that do not match are signed out once it is enabled."
  - governs: "Whether Entra branding assets appear on the profile-related UI of work or school profiles"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge - Default Settings (users can override) > Allow the use of your organization's branding assets from Microsoft Entra on the profile-related UI of a work or school profile"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/organizationalbrandingonworkprofileuienabled"
    api:
      kind: "other"
      call: "Registry value OrganizationalBrandingOnWorkProfileUIEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge\\Recommended"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/organizationalbrandingonworkprofileuienabled"
    note: "Recommended only; off when not configured. Requires a browser restart. Windows and macOS 119 or later; does not apply to Microsoft account profiles."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-18T00:15:37"
changes:
  - date: "2026-12-12"
    note: "New briefing: launched profile flyout redesign, with the existing policies for adding profiles, sign-in accounts and Entra branding."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 55 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 51
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "c3278605baa11f2e98f9c5de1c26c3c8"
---

## What's changing

Microsoft Edge has a redesigned profile flyout, the menu where users see and switch their browser profiles. Microsoft describes it as a cleaner design that makes it easier to tell work and personal profiles apart, manage credentials and reach key settings, with streamlined sign-in, clearer profile types and organisation branding preserved.

Microsoft Learn has no page for the redesign itself: the Edge release notes repeat the roadmap's description, so what follows about its behaviour is that description. The release notes present it as an update to the browser, with no admin step and no policy named for it. Microsoft has not published screenshots or a list of what moved in the menu.

The roadmap item is **Launched**, with a target of February CY2026, for General Availability in the Worldwide (Standard Multi-Tenant) cloud. The Stable channel release notes list it twice: under version 141.0.3537.71 (October 9, 2025) as a controlled feature rollout, and again under version 145.0.3800.58 (February 14, 2026). Expect users on version 141 or later to have it, some of them from October 2025.

## Why it matters

The profile flyout is where users see which account a browser window belongs to and switch between work and personal profiles. Microsoft Edge for Business keeps work and personal browsing in separate windows with their own caches and storage, so a user who misreads which profile is active can save a work site or password in the personal profile. A clearer flyout should reduce that, but a new layout also produces a wave of "where did it go" questions.

If nobody acts, users get the new design through normal Edge updates. The decisions for an administrator are the ones the flyout exposes: whether users can add profiles from it, which accounts can sign in, and whether your Microsoft Entra branding appears on it. Those are existing policies, listed below; none of them is new with this redesign.

## Risk assessment

**Data exposure**
- No change described: Microsoft names no new data that the flyout reads or shows. Work and personal windows keep their own storage, as the Edge for Business page describes.

**Security & identity**
- The roadmap's "streamlined sign-in" is not described further. Which accounts can sign in stays governed by **Restrict which accounts can be used to sign in to Microsoft Edge** (RestrictSigninToPattern); profiles whose username does not match the pattern are signed out once it is enabled.
- **Add profile** on the Identity flyout menu stays available unless **Enable profile creation from the Identity flyout menu or the Settings page** (BrowserAddProfileEnabled) is disabled.

**Autonomy & actions**
- No change: the flyout is a menu the user opens; nothing in the description acts on its own.

**Change & support**
- Users who were taught where sign-in, profile switching and settings sit in the old menu will look in the wrong place. Microsoft Learn documents no policy to keep the previous design at the time of writing (December 2026), so the support answer is communication, not a rollback.
- Organisation branding (logo and colour in the flyout header) is preserved, per the roadmap; check that your configured branding still renders as expected.

## Cost and licensing

Licensing for this change is not yet published: the Microsoft Edge for Business overview describes enabling the work browser by signing in with a Microsoft Entra ID account and names no licence. No meter is documented for the profile flyout.

The indirect cost is time: updating user guides and helpdesk scripts that show the old menu, and checking organisation branding on a sample of devices.

## Scope

- **Users:** Microsoft Edge users on the Stable channel from version 141 (controlled rollout) and listed again in version 145. Work-or-school and personal profiles both appear in the flyout.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** the roadmap record lists Web. The release notes do not say which desktop operating systems receive the redesign.
- **Branding:** the Entra branding policy applies to Windows and macOS version 119 or later, and only to profiles signed in with an Entra ID account. Branding through the Microsoft Edge management service is not supported for Edge Mobile, Edge for Business on unmanaged PCs and macOS, or Office 365 GCC, GCC High and DoD plans.
- **Roles:** policies are set through Group Policy or the registry by whoever manages Edge on your devices.

## Governance guidance

### Before rollout
- Confirm which Edge Stable version your managed devices run, since the redesign is listed from version 141 and again in 145.
- Update user guides and helpdesk scripts that show screenshots of the old profile menu.
- Decide whether users should be able to create profiles from the flyout, and set **Enable profile creation from the Identity flyout menu or the Settings page** accordingly.

### At rollout
- Tell users that the profile menu has a new layout and that work and personal profiles are labelled more clearly; point them to it when switching windows.
- Check that **Restrict which accounts can be used to sign in to Microsoft Edge** matches the accounts you allow, since the redesign advertises streamlined sign-in.

### After rollout
- Open the flyout on a branded work profile and confirm the logo and colour still appear; where you rely on Entra assets, confirm **Allow the use of your organization's branding assets from Microsoft Entra on the profile-related UI of a work or school profile** is enabled.
- Track helpdesk tickets about signing in or switching profiles in the weeks after users reach version 145.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users get the redesigned profile flyout or keep the previous design</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Edge policy for the flyout design at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can create new profiles with Add profile on the Identity flyout menu</strong><br><small class="controls__note">Existing control. Enabled or not configured allows Add profile; disabled removes it from the flyout and Settings. Windows and macOS 77 or later; not per profile.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable profile creation from the Identity flyout menu or the Settings page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value BrowserAddProfileEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which accounts can be used to sign in to Microsoft Edge</strong><br><small class="controls__note">Existing control. Takes a case-sensitive regular expression such as .*@contoso.com; profiles that do not match are signed out once it is enabled.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Restrict which accounts can be used to sign in to Microsoft Edge <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value RestrictSigninToPattern (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/restrictsignintopattern" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Entra branding assets appear on the profile-related UI of work or school profiles</strong><br><small>User</small><br><small class="controls__note">Recommended only; off when not configured. Requires a browser restart. Windows and macOS 119 or later; does not apply to Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge - Default Settings (users can override) › Allow the use of your organization's branding assets from Microsoft Entra on the profile-related UI of a work or school profile <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/organizationalbrandingonworkprofileuienabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value OrganizationalBrandingOnWorkProfileUIEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge\Recommended</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/organizationalbrandingonworkprofileuienabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

None of these policies is specific to the redesign; each governs something the flyout shows and applied before it. The branding policy is recommended-only (users can override it) and needs a browser restart. Custom branding (organisation name, accent colour, logo and taskbar overlay) can also be set in the Microsoft Edge management service, on the **Organization branding** tab in the **Customization Settings** pivot of a configuration profile, as described on the [Organization branding](https://learn.microsoft.com/deployedge/microsoft-edge-organization-branding) page. The BrowserAddProfileEnabled page points to BrowserSignin and RestrictSigninToPattern for restricting profile use further.

## Open questions

- What exactly does "manage credentials" in the new flyout give users access to: saved passwords, account sign-in, or both? Watch the Edge release notes.
- What does "streamlined sign-in" change in how a user adds or signs in to a work profile, and does it interact with RestrictSigninToPattern? Watch the Edge identity documentation on Microsoft Learn.
- Does a custom accent colour set in the Edge management service appear the same way in the redesigned flyout header?
- Which desktop platforms received the redesign, given that the roadmap lists Web only?

<!-- rationale
risk: Low. Microsoft describes a redesign of an existing menu, with organisation branding preserved, and names no new data access or new action.
cost: Low. The only cost the sources show is helpdesk and communication time; licensing specific to this change is not yet published.
impact: Medium. Every Edge user who opens the profile menu sees the new layout, but Microsoft describes a clearer design rather than a change to what profiles do.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; What's changing; Why it matters / default: The redesigned flyout is on by default and reaches users through normal updates without an administrator step. | Found: Searched: "refreshed profile flyout" "default" "automatically"; read both Stable entries and Edge for Business. Neither feature entry states a default or that no admin action is needed. The overview's automatic visual refresh concerns version 116. | Fix: Set defaultState to "unknown". Remove "with no admin step" from the summary. Replace the automatic-delivery assertions in What's changing and Why it matters with "Microsoft has not explicitly stated the redesign's default state or whether an administrator must enable it." Keep the documented release versions and controlled-rollout qualification.
- [unsupported, major] controls[1].note; Governance controls table / behaviour: Disabling BrowserAddProfileEnabled removes Add profile from the flyout and Settings. | Found: Searched: "profile flyout" "policy" refreshed; read BrowserAddProfileEnabled and the Edge policy index. The reference says users cannot add new profiles from those surfaces, but does not state that the option is removed. | Fix: Replace "disabled removes it from the flyout and Settings" in the note and rendered table with "disabled prevents users from adding new profiles from the Identity flyout menu or the Settings page".
- [contradicted, blocker] Governance controls: custom branding navigation / admin-path: Custom branding is reached through the Organization branding tab in the Customization Settings pivot of a configuration profile. | Found: on the Organization branding tab in the Customization Settings pivot of a configuration profile | Fix: The route starts inside a configuration profile, contrary to the standard's requirement to start at admin-centre navigation. Remove this partial route by replacing the sentence beginning "Custom branding (organisation name" with "Microsoft also documents custom organisation branding through the Microsoft Edge management service on the Organization branding page." Retain its existing link.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters / behaviour: Users can see and select existing browser profiles from the account-picture menu. | Found: Pick an existing profile - Select the profile name. | Fix: Add https://learn.microsoft.com/deployedge/ms-edge-security-conditional-access to sources to support the explanation of selecting profiles from the account-picture menu. | Source: https://learn.microsoft.com/deployedge/ms-edge-security-conditional-access
- [contradicted, minor] front matter: impact; rationale: impact / consistency: Medium impact fits a new layout seen by every Edge user who opens the profile menu. | Found: impact: "medium" impact: Medium. Every Edge user who opens the profile menu sees the new layout | Fix: Set impact to "high" and replace its rationale with "High. The redesigned profile menu affects Edge users across work and personal profiles, rather than a specific role or business unit." The impact scale measures how many people notice, not the seriousness of a visual change.
-->
