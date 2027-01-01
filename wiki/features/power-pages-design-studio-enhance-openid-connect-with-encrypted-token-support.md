---
title: "Power Pages: OpenID Connect sign-in accepts encrypted ID tokens"
slug: "power-pages-design-studio-enhance-openid-connect-with-encrypted-token-support"
roadmapId: 576395
topic: "power-platform"
products: ["Power Pages"]
summary: "Power Pages plans to accept encrypted as well as signed OpenID Connect ID tokens. The roadmap says it is enabled automatically; Learn does not yet document it, so plan for stricter identity providers and watch for settings."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "August CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Power Pages uses Authenticated user capacity subscriptions or the Authenticated user pay-as-you-go meter for authenticated website access. A separate licence or price specific to encrypted-ID-token support is not yet published."
audiences: ["power-platform-admin","security","maker"]
tags: ["power-pages","design-studio","authentication","end-user-authentication","identity-providers","encryption"]
sources:
  - title: "Microsoft 365 Roadmap 576395"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576395"
    kind: "roadmap"
  - title: "Set up an OpenID Connect provider"
    url: "https://learn.microsoft.com/power-pages/security/authentication/openid-provider"
    kind: "learn"
  - title: "Set up an OpenID Connect provider with Microsoft Entra ID"
    url: "https://learn.microsoft.com/power-pages/security/authentication/openid-settings"
    kind: "learn"
  - title: "FAQs about using OpenID Connect in Power Pages"
    url: "https://learn.microsoft.com/power-pages/security/authentication/openid-faqs"
    kind: "learn"
  - title: "Use governance controls to manage site authentication"
    url: "https://learn.microsoft.com/power-pages/security/external-auth-control"
    kind: "learn"
  - title: "Power Platform licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq"
    kind: "learn"
  - title: "Set up site authentication"
    url: "https://learn.microsoft.com/power-pages/security/authentication/configure-site#edit-an-identity-provider"
    kind: "learn"
  - title: "Microsoft Power Platform CLI support for Power Pages"
    url: "https://learn.microsoft.com/power-pages/configure/power-platform-cli"
    kind: "learn"
  - title: "pac pages"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/pages"
    kind: "learn"
  - title: "OpenID Connect provider configuration on a site, including Registration claims mapping and Login claims mapping (Power Platform CLI)"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/pages#pac-pages-upload"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether makers can configure OpenID Connect identity providers on a site"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Products > Power Pages > Settings > Authentication > OpenID Connect > environment > Manage > site preference"
      docs: "https://learn.microsoft.com/power-pages/security/external-auth-control"
    api: null
    note: "Protocol controls are prerelease. They govern OpenID Connect providers on targeted sites; this is a protocol control, not a documented encryption-specific switch."
  - governs: "OpenID Connect provider configuration on a site, including Registration claims mapping and Login claims mapping"
    scope: "site"
    ui:
      surface: "Power Pages design studio"
      path: "Security > Identity providers > provider > Edit configuration > Registration claims mapping / Login claims mapping"
      docs: "https://learn.microsoft.com/power-pages/security/authentication/openid-provider"
    api:
      kind: "pac-cli"
      call: "pac pages upload --path \"<site-folder>\" --modelVersion 2"
      docs: "https://learn.microsoft.com/power-platform/developer/cli/reference/pages#pac-pages-upload"
    note: "Existing settings; Learn documents no encrypted-token option here. The PAC CLI call uploads prepared site configuration, not an encryption-specific switch."
  - governs: "Switch or setting for accepting encrypted ID tokens"
    scope: "site"
    ui: null
    api: null
    note: "Not documented at the time of writing (November 2026)."
confidence: "low"
created: "2026-11-16"
updated: "2026-11-23"
roadmapModified: "2026-10-14T22:53:09"
changes:
  - date: "2026-11-16"
    note: "First briefing: the roadmap item is documented only by its description; no Learn page covers encrypted ID tokens yet."
  - date: "2026-11-16"
    note: "Default state now read as on, from the roadmap's \"Enabled for end users automatically\"; action moved to prepare; admin path completed; the August CY2026 preview question updated."
  - date: "2026-11-16"
    note: "Correction: the provider-configuration row now lists PAC CLI deployment of site configuration (pac pages upload) and names Registration and Login claims mapping."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Correction: narrowed the JWKS statement, said the OpenID Connect governance control is a protocol control that blocks sign-in through that protocol, extended two admin paths, and read licensing as included in Power Pages capacity licensing."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e9ccdb64e1309425151b255b7a859c8e"
---

## What's changing

The roadmap item states that Power Pages will accept encrypted ID tokens in addition to signed tokens when a visitor signs in through an OpenID Connect identity provider. An ID token is the security token the provider returns to prove who the user is and to carry claims such as an email address.

The item is listed under the Power Pages design studio. It says the change improves compatibility with identity providers that encrypt tokens, and that existing sign-in flows do not change. Its "Enabled for" line reads "Enabled for end users automatically", which this briefing reads as on by default. That line does not say whether a maker or admin must configure the encryption keys or settings for a given provider.

Microsoft Learn does not describe this feature at the time of writing (November 2026), so its behaviour here is the roadmap's description. The setting's location, supported providers, accepted encryption methods and key handling are not documented. For comparison, the Learn FAQ describes today's signed-token model: Power Pages requires the provider to publish a public JWKS URI endpoint "where the public keys are available to verify the signature of the ID token".

The record lists the status as In development, with a preview targeted for August CY2026 and general availability targeted for December CY2026, for Worldwide (Standard Multi-Tenant) on the Web platform. These are Microsoft's targets. The preview target month has passed and the status still reads In development.

## Why it matters

For tenants whose external identity provider insists on encrypting ID tokens, this decides whether Power Pages can be used for sign-in at all. The roadmap names sensitive, external-facing sites as the target audience.

If nobody acts, existing sign-in is unchanged according to the roadmap. Because the item says it is enabled automatically but documents no setting, the sensible plan is to inventory the sites and providers that might need it, and to confirm with Microsoft's documentation how encryption is configured before relying on it.

## Risk assessment

**Data exposure**

- The roadmap says the change ensures secure claim transmission from the provider to the site. Learn does not say which claims or site data are affected, so assume no new data access until documented.
- Registration claims mapping and Login claims mapping already decide which provider claims reach a contact record. Check they map only what the site needs before connecting a stricter provider.

**Security & identity**

- Encrypted tokens are described as an addition to signed tokens. How a site treats an unencrypted token once a provider is set up for encryption is not documented, so do not assume unencrypted tokens are rejected.
- Where Power Pages holds the decryption key, and who rotates it, is not documented. The current OpenID Connect FAQ requires a public JWKS URI endpoint where the provider publishes keys to verify ID-token signatures.

**Autonomy & actions**

- No change: the roadmap describes authentication only, with no agent or automated action.

**Change & support**

- Learn says changes to a site's authentication settings might take a few minutes to be reflected, so retest sign-in after any provider change.
- Blocking the OpenID Connect protocol in the Power Platform admin center stops users signing in with it. That control is the existing way to restrict the protocol; Learn documents a protocol control, not an encryption-specific switch.

## Cost and licensing

A licence or price specific to this feature is not yet published, and the roadmap record names no licence or meter.

Power Pages as a whole is licensed on capacity: the Power Platform licensing FAQ describes authenticated users per website per month and anonymous users per website per month. It names the Authenticated user capacity subscription and the Authenticated user pay-as-you-go meter for authenticated users. Neither that page nor the roadmap says encrypted tokens change the count or the charge, so treat any effect as Not yet published.

The cost the sources show is indirect: admin and maker time to reconfigure a provider and retest sign-in.

## Scope

- **Product and cloud:** Power Pages, Worldwide (Standard Multi-Tenant), Web, per the roadmap record. Other clouds are not listed on the record.
- **Who is affected:** sites that sign in users through an OpenID Connect provider. The roadmap says "Enabled for end users automatically".
- **Release phase:** the record lists Preview and General Availability, with targets of August CY2026 and December CY2026.
- **Roles and prerequisites:** not documented for this feature.

## Governance guidance

### Before rollout

- Identify sites that use an OpenID Connect provider (design studio > Security > Identity providers) and list those whose provider can encrypt ID tokens.
- Ask each identity provider owner whether it encrypts ID tokens and which key and algorithm settings it expects.
- Check the OpenID Connect authentication governance setting in the Power Platform admin center for the environment that hosts the site, since blocking it stops makers configuring OpenID Connect providers.

### At rollout

- Watch Message center and the Power Pages OpenID Connect articles on Learn for the setting and its documented behaviour before enabling encryption at a provider.
- Test sign-in on a non-production site first, and allow for the few minutes Learn says authentication changes can take to appear.

### After rollout

- Retest sign-in and Registration claims mapping and Login claims mapping for existing OpenID Connect providers to confirm users still match their contacts.
- Record who owns the decryption key and its rotation once Microsoft documents where it is held.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether makers can configure OpenID Connect identity providers on a site</strong><br><small>Environment</small><br><small class="controls__note">Protocol controls are prerelease. They govern OpenID Connect providers on targeted sites; this is a protocol control, not a documented encryption-specific switch.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Products › Power Pages › Settings › Authentication › OpenID Connect › environment › Manage › site preference <a href="https://learn.microsoft.com/power-pages/security/external-auth-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>OpenID Connect provider configuration on a site, including Registration claims mapping and Login claims mapping</strong><br><small>Site</small><br><small class="controls__note">Existing settings; Learn documents no encrypted-token option here. The PAC CLI call uploads prepared site configuration, not an encryption-specific switch.</small></td><td data-label="Admin UI"><strong>Power Pages design studio</strong><br>Security › Identity providers › provider › Edit configuration › Registration claims mapping / Login claims mapping <a href="https://learn.microsoft.com/power-pages/security/authentication/openid-provider" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform CLI</strong><br><code>pac pages upload --path &quot;&lt;site-folder&gt;&quot; --modelVersion 2</code> <a href="https://learn.microsoft.com/power-platform/developer/cli/reference/pages#pac-pages-upload" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch or setting for accepting encrypted ID tokens</strong><br><small>Site</small><br><small class="controls__note">Not documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No Microsoft page documents a setting for encrypted ID tokens at the time of writing (November 2026), so the third row has no path or command. Searches of Microsoft Learn for an encrypted-token setting, and for a script or API for the authentication governance setting, returned nothing.

The PAC CLI call in the second row uploads prepared website configuration from a local folder, which includes site settings such as a provider's. It is not an encryption-specific switch.

The Power Platform admin center setting decides whether makers can configure OpenID Connect providers at all, through a site preference that Learn describes as all sites in the environment, all sites except specific sites, specific sites, or none of the sites. Learn marks the protocol controls as prerelease. Blocking the protocol stops users signing in through it, so agree the change with site owners first. This is a protocol control, not a documented encryption-specific switch; blocking OpenID Connect prevents sign-in through that protocol.

## Open questions

- Where is encrypted-token support configured (a design studio setting, a site setting or automatic), and does it need any admin action? Watch the Power Pages OpenID Connect articles on Learn.
- Which encryption algorithms and key sources are supported, and where does Power Pages hold the decryption key?
- Will a site that accepts encrypted tokens still accept signed-only tokens from the same provider?
- Is there any licensing or capacity effect for Power Pages authenticated users? Watch Message center for a licensing statement.
- Has the August CY2026 preview shipped, or has Microsoft revised that target? The roadmap still says In development.

<!-- rationale
risk: Low. The roadmap says existing sign-in flows do not change, and the feature accepts a stricter token format; no Microsoft page yet documents any new data access or a way to switch it off.
cost: Low. A licence or price specific to this feature is not yet published; the only cost the sources show is admin and maker time to reconfigure a provider, on top of Power Pages capacity licensing.
impact: Low. Site makers and identity administrators notice it when connecting a provider that encrypts ID tokens; the roadmap says sign-in flows are not changed for existing users.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; Governance guidance: After rollout / behaviour: Registration claims mapping and Login claims mapping map provider claims into contact records. | Found: Use Registration claims mapping to populate values when a contact is created and Login claims mapping to update values when a user signs in. | Fix: Add https://learn.microsoft.com/power-pages/security/authentication/openid-troubleshoot-successful-auth to sources for the statement that Registration claims mapping and Login claims mapping populate contact records. Keep the statement unchanged. | Source: https://learn.microsoft.com/power-pages/security/authentication/openid-troubleshoot-successful-auth
- [supported, minor] controls[1].ui; Governance controls: second row; Governance guidance: Before rollout / admin-path: Provider mappings are reached through design studio Security > Identity providers > provider > Edit configuration > Registration claims mapping / Login claims mapping. | Found: Additional settings in Power Pages ... Registration claims mapping and Login claims mapping | Fix: Replace controls[1].ui.path and its rendered path with 'Security > Manage > Identity providers > provider > More Commands (...) > Edit configuration > Additional settings > Registration claims mapping / Login claims mapping'. Use 'Security > Manage > Identity providers' in the inventory checklist. The already-cited https://learn.microsoft.com/power-pages/security/authentication/configure-site gives Manage and More Commands; openid-provider gives Additional settings and the mappings. These omissions are headings and a more-options menu, not a wrong route. | Source: https://learn.microsoft.com/power-pages/security/authentication/openid-provider
-->
