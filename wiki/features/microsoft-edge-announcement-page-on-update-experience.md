---
title: "Microsoft Edge: \"What's New\" page for Edge for Business work profiles after major updates"
slug: "microsoft-edge-announcement-page-on-update-experience"
roadmapId: 526798
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge for Business shows users signed in with a Microsoft Entra ID profile a \"What's New\" page after major browser updates, on by default from version 145. Admins who do not want it can turn it off with one policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Microsoft Learn names no licence for this page. The policy page ties it to Microsoft Entra ID profiles, and the Edge for Business page says Edge for Business is enabled by signing in with a Microsoft Entra ID account."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-edge","edge-for-business","group-policy","adoption"]
sources:
  - title: "Microsoft 365 Roadmap 526798"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526798"
    kind: "roadmap"
  - title: "WhatsNewPageForEntraProfilesEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/whatsnewpageforentraprofilesenabled"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
videos: []
related: ["microsoft-edge-smarter-and-faster-update-application","microsoft-edge-v-149-modern-unified-and-updated-look-and-feel"]
controls:
  - governs: "Whether Edge shows the \"What's New\" page to Microsoft Entra ID profiles after major updates"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Control whether an informational webpage for Edge for Business is shown in the new tab after major browser updates"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/whatsnewpageforentraprofilesenabled"
    api:
      kind: "other"
      call: "Registry value WhatsNewPageForEntraProfilesEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/whatsnewpageforentraprofilesenabled"
    note: "Mandatory only; per profile; requires a browser restart. Enabled or not configured shows the page; Disabled hides it. Not applied to MSA profiles. macOS preference key of the same name."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-20T00:00:24"
changes:
  - date: "2026-12-12"
    note: "New briefing: the What's New page is on by default for Entra ID profiles from Edge 145 and is controlled by WhatsNewPageForEntraProfilesEnabled."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 31 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 35
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "7daeacaf1e032797c464905e0880bbb4"
---

## What's changing

Microsoft Edge for Business now opens an informational "What's New" page for work users after a major browser update. Microsoft's release notes say that, starting in Edge 145, Edge for Business shows the page the first time the browser is launched following a major update, to help users understand new features.

The policy reference for `WhatsNewPageForEntraProfilesEnabled` says users with Microsoft Entra ID profiles see the page after major browser updates, and that if the policy is enabled or not configured, Edge shows the page by default. The policy applies only to Microsoft Entra ID profiles, not to personal Microsoft account (MSA) profiles. It was available from Edge version 144 so that administrators could configure it before the change in version 145.

The roadmap item is **Launched**, with a target of February CY2026, for General Availability in the Worldwide (Standard Multi-Tenant) cloud, platform listed as Web. The policy reference lists Windows and macOS (version 144 or later) as supported and Android and iOS as not supported.

## Why it matters

This is a full page that appears unprompted for work users after each major update, so users who have never seen it may ask the service desk whether it is legitimate or whether something has changed on their device. In tenants that already run their own browser communications, it may duplicate or contradict internal guidance about which Edge features are approved.

If nobody acts, the page appears: Microsoft's policy reference says Edge shows it by default when the policy is not configured. The decision is therefore simple and binary: leave it on and tell users to expect it, or disable the policy so that only your own communications introduce new features.

## Risk assessment

**Data exposure**
- No change documented: Microsoft describes the page as informational content about new Edge for Business features, and documents no new data it reads or sends.

**Security & identity**
- The page is aimed at Microsoft Entra ID profiles; the policy reference says the policy does not apply to MSA profiles, so it does not govern personal browser windows.

**Autonomy & actions**
- No change: the page is informational and Microsoft documents no setting it changes on the user's behalf.

**Change & support**
- The page highlights new features, some of which your organisation may have disabled by policy; users may then ask why a feature on the page is missing. Disabling `WhatsNewPageForEntraProfilesEnabled` removes the page.
- The policy does not refresh dynamically: the reference says a browser restart is required, so a change takes effect at the next restart.

## Cost and licensing

Microsoft Learn names no licence for this page. The `WhatsNewPageForEntraProfilesEnabled` policy page ties the page to users with Microsoft Entra ID profiles, and the Microsoft Edge for Business page says Edge for Business is enabled by signing in to the browser with a Microsoft Entra ID account; neither page names a licence. No meter is documented for this feature.

The indirect cost is admin time to set the policy, and service desk time if users ask about the page.

## Scope

- **Users:** people signed in to Edge with a Microsoft Entra ID profile (Edge for Business). MSA profiles are excluded, per the policy reference.
- **Versions:** the page starts in Edge 145; the policy can be set from version 144.
- **Platforms:** the policy reference lists Windows and macOS as supported and Android and iOS as not supported. The roadmap record lists the platform as Web.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **When:** after major browser updates, the first time the browser is launched following the update, per the release notes.

## Governance guidance

### Before rollout
- Decide whether work users should see Microsoft's "What's New" page or only your own Edge communications.
- Check which Edge for Business features you block by policy, since the page may describe them.
- Brief the service desk that the page is expected after major Edge updates and is shown to users signed in with Microsoft Entra ID (work) profiles.

### At rollout
- Set `WhatsNewPageForEntraProfilesEnabled` to Disabled through Group Policy (Administrative Templates > Microsoft Edge) or the registry if you do not want the page shown.
- Use the macOS preference key `WhatsNewPageForEntraProfilesEnabled` for managed Macs.

### After rollout
- Confirm on a test device after the next major update that the page appears or stays hidden as intended, remembering that the policy needs a browser restart.
- Review service desk tickets after each major update for questions about the page.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge shows the &quot;What's New&quot; page to Microsoft Entra ID profiles after major updates</strong><br><small>User</small><br><small class="controls__note">Mandatory only; per profile; requires a browser restart. Enabled or not configured shows the page; Disabled hides it. Not applied to MSA profiles. macOS preference key of the same name.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Control whether an informational webpage for Edge for Business is shown in the new tab after major browser updates <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/whatsnewpageforentraprofilesenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value WhatsNewPageForEntraProfilesEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/whatsnewpageforentraprofilesenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The policy is mandatory only: the reference says it cannot be set as a recommended policy. It is per profile, applies only to Microsoft Entra ID profiles, and requires a browser restart to take effect. Enabled and Not configured both show the page; only Disabled suppresses it. On macOS the same setting is the preference key `WhatsNewPageForEntraProfilesEnabled` with a Boolean value.

## Open questions

- Which features does the page highlight, and can administrators preview its content before a major update reaches users? Watch the Edge release notes.
- Does the page reflect features that the organisation has disabled by policy, or does it show the same content to every tenant?
- Which Edge versions count as a "major" update for this page, and does Extended Stable trigger it on the same schedule?

<!-- rationale
risk: Low. Microsoft describes an informational page about new browser features; it documents no new data access or setting change, and one policy turns it off.
cost: Low. The only cost the sources show is admin time to decide on the policy and brief the service desk; Microsoft Learn names no licence for the page itself.
impact: High. Every user with a Microsoft Entra ID profile in Edge on Windows or macOS sees the page after major updates unless the policy is disabled.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: Licensing is unknown because no licence specific to this announcement page is published. | Found: No extra cost with Microsoft 365 plans* ... * Feature availability and functionality may vary by device type, market, and browser version. | Fix: Set licensing.model to included and replace licensing.notes with: 'Microsoft describes Edge for Business as available at no extra cost with Microsoft 365 plans; feature availability and functionality may vary by device type, market, and browser version. The cited Learn pages name no licence specific to this announcement page.' Add https://www.microsoft.com/edge/business to sources. | Source: https://www.microsoft.com/edge/business
- [contradicted, minor] Governance guidance: Before rollout, second bullet / consistency: The checklist asks administrators to take stock of policies blocking other Edge for Business features, but no controls-table row covers those policies. | Found: Check which Edge for Business features you block by policy, since the page may describe them. / The sole controls row governs whether Edge shows the What's New page. | Fix: Remove the Before rollout bullet 'Check which Edge for Business features you block by policy, since the page may describe them.' Do not add control rows.
-->
