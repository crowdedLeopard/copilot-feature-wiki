---
title: "Outlook: new settings to block or load external images"
slug: "outlook-block-external-images-settings-update"
roadmapId: 565862
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web and new Outlook for Windows get settings to block all external content or, if the admin allows, load it by default. The roadmap says the default (safe senders only) is unchanged."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Outlook on the web is included in Exchange Online plans, including Plan 1 and Plan 2. New Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps, such as Business Standard or Business Premium; secondary accounts such as Business Basic or E1 can then be added. No licence or meter specific to this update is documented."
audiences: ["m365-admin","security","end-user"]
tags: ["outlook","exchange","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 565862"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565862"
    kind: "roadmap"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-on-the-web"
    kind: "learn"
  - title: "Feature permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/permissions-exo/feature-permissions"
    kind: "learn"
  - title: "Planning considerations to deploy Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/plan-outlook-deployment"
    kind: "learn"
  - title: "Configure junk email settings on Exchange Online mailboxes"
    url: "https://learn.microsoft.com/defender-office-365/configure-junk-email-settings-on-exo-mailboxes"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Admin allowance for users to load all external content by default"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy> -ExternalContentSettingsAllowed \"LoadWhenSafe\",\"BlockAll\",\"LoadAll\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    note: "Set in the Outlook on the web mailbox policy applied to the user's mailbox; these policies also affect new Outlook for Windows. Including LoadAll enables a user choice rather than selecting it for them."
confidence: "medium"
created: "2026-11-18"
updated: "2026-12-14"
roadmapModified: "2026-11-11T00:52:46"
changes:
  - date: "2026-11-18"
    note: "First briefing for this item: roadmap-described settings to block or load external images; no Learn page or admin control documented yet."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after the independent check: default state now Not stated, licensing now included with the Exchange Online and new Outlook for Windows licence statements, and the admin allowance scope shown as Other."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Corrected after the independent check: Learn documents the settings under Set-OwaMailboxPolicy -ExternalContentSettingsAllowed; added the user path, default options, PowerShell control, user scope and Exchange roles; default state now user-opt-in."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 59
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e2714fccfb5024cb382f3a7be6a72dbd"
---

## What's changing

Outlook on the web and the new Outlook for Windows are getting new settings for loading external images. According to the roadmap item, the new settings let customers block all external content, or load all content by default if the customer admin allows it. The roadmap also says the existing default behaviour does not change: external content loads only for safe senders.

As of December 2026, Microsoft Learn documents these settings under the ExternalContentSettingsAllowed parameter of [Set-OwaMailboxPolicy](https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy#-externalcontentsettingsallowed). In Outlook on the web and new Outlook for Windows, users find these choices at Settings > Mail > Junk email > External content visibility. Users select Always block; administrators control which choices are available through the mailbox policy's ExternalContentSettingsAllowed parameter. Users can select Show when safe or Always block by default. Always allow is unavailable unless the administrator includes LoadAll in ExternalContentSettingsAllowed.

The roadmap record gives the status as Rolling out, the release phase as General Availability, the target date as July CY2026 and the clouds as Worldwide (Standard Multi-Tenant). The record lists the platform as Web; the description also names the new Outlook for Windows. The record was last modified on 2026-11-11.

## Why it matters

External images in HTML email are a privacy and tracking concern. Microsoft's guidance for Outlook for Windows describes senders adding a web beacon, which includes external content such as graphic images, so that opening a message confirms the address is valid. Block-all gives organisations that want stricter handling an option to ask for it; load-all is the opposite direction and is gated by the admin.

If nobody acts, the roadmap says the existing default (load external content only for safe senders) continues. Treat that as the wiki's reading of the roadmap text, not a Learn-documented default. The practical work is to decide whether to include LoadAll in ExternalContentSettingsAllowed before users ask for Always allow.

## Risk assessment

**Data exposure**
- Loading all external content by default would let images fetched from external servers load for every sender, not only safe senders. The roadmap makes this available only if the customer admin allows it. Include LoadAll in ExternalContentSettingsAllowed to make Always allow available to users covered by the policy; this enables a user choice rather than selecting it for them.
- Block-all narrows exposure compared with the stated default, because external content from safe senders would no longer load either. Users select Always block; administrators control which choices are available through the mailbox policy's ExternalContentSettingsAllowed parameter.

**Security & identity**
- No change to sign-in, roles or identity is described in the roadmap text.
- Microsoft's Outlook deployment guidance says junk senders often add a web beacon in HTML email that includes external content, such as graphic images. That is the exposure the load-all option reopens for users who choose it.

**Autonomy & actions**
- No change: the roadmap describes display settings for images, not an agent or automated action.

**Change & support**
- Users who switch to block-all may report missing images in newsletters and notifications; prepare a help desk answer.
- The roadmap description mixes tenses ("now support will support"), so confirm in your own tenant whether the settings have reached users before announcing them.

## Cost and licensing

Outlook on the web is included in Exchange Online plans, including Plan 1 and Plan 2, according to the [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description). New Outlook for Windows requires a plan that includes the desktop versions of the Microsoft 365 apps, such as Business Standard or Business Premium; once an account has a qualifying licence, secondary accounts such as Business Basic or E1 can be added ([licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options)).

The roadmap record names no licence, meter or price for this settings update, and no licence or meter specific to it is documented at the time of writing (November 2026).

The only cost the sources show is indirect: admin time to decide the stance and help desk time for users who see blocked images.

## Scope

- **Clients:** Outlook on the web and the new Outlook for Windows, per the roadmap description. The record's platform field lists Web only.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant). Other clouds are not listed on the roadmap item.
- **Rollout:** status Rolling out, release phase General Availability, target date July CY2026, as the record gives them. Microsoft has not published a per-tenant rollout schedule on Learn.
- **Users and roles:** managing Outlook on the web mailbox policies requires Organization Management or Recipient Management, or an equivalent custom role group or management role ([Feature permissions in Exchange Online](https://learn.microsoft.com/exchange/permissions-exo/feature-permissions)).
- **Default:** the roadmap says existing default behaviour is not changed.

## Governance guidance

### Before rollout
- Include LoadAll in ExternalContentSettingsAllowed only in the mailbox policies whose users should be able to choose Always allow; this enables a user choice rather than selecting it for them.
- Decide whether your organisation wants users able to load all external content by default, and record the decision for security and compliance reviewers.
- Brief the help desk that a block-all setting would hide images in messages from safe senders too.

### At rollout
- Open Outlook on the web and the new Outlook for Windows with a test mailbox and look for the new external image settings.
- Test a newsletter-style message from a safe sender and from an unknown sender under each setting that appears.

### After rollout
- Watch the Microsoft 365 Roadmap item and Message center for changes to these settings, and update the decision when they appear.
- Collect help desk tickets about missing or unexpectedly loaded images and use them to decide on communication to users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin allowance for users to load all external content by default</strong><br><small>User</small><br><small class="controls__note">Set in the Outlook on the web mailbox policy applied to the user's mailbox; these policies also affect new Outlook for Windows. Including LoadAll enables a user choice rather than selecting it for them.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy&gt; -ExternalContentSettingsAllowed &quot;LoadWhenSafe&quot;,&quot;BlockAll&quot;,&quot;LoadAll&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Include LoadAll in ExternalContentSettingsAllowed to make Always allow available to users covered by the policy; this enables a user choice rather than selecting it for them. The Set-OwaMailboxPolicy reference lists ExternalImageProxyEnabled, which sets whether external images load through the Outlook external image proxy; it is not described as the setting for blocking external content or loading it by default, so it is not shown as this feature's control.

Safe senders are managed separately. The Learn page on junk email settings says users can configure their safelist collection in Outlook or Outlook on the web by default, and that admins can use Set-MailboxJunkEmailConfiguration to configure it on a user's mailbox. The roadmap says the existing default depends on safe senders, so that list decides which senders' images load under the default.

## Open questions

- Will administrators be able to set which external content options are available in the Exchange admin center, or only through Set-OwaMailboxPolicy? Watch the Exchange Online and new Outlook policy pages on Microsoft Learn.
- Is any licence or meter specific to this settings update published? The pages on licences for Outlook on the web and new Outlook for Windows name none for it.
- Does the roadmap's Web platform entry mean the settings reach the new Outlook for Windows at the same time as Outlook on the web?

<!-- rationale
risk: Low. The roadmap says existing default behaviour is not changed, and Always allow is unavailable unless the administrator includes LoadAll in ExternalContentSettingsAllowed.
cost: Low. The only cost the sources show is admin and help desk time; no licence or meter for this feature is published, and the roadmap record names none.
impact: Low. The roadmap says existing default behaviour is unchanged, so most users see no difference until they choose a new setting themselves.
-->
