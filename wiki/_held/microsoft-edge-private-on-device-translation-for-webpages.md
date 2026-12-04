---
title: "Microsoft Edge: on-device translation of webpages for chosen language pairs"
slug: "microsoft-edge-private-on-device-translation-for-webpages"
roadmapId: 582260
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge plans to let users download language models and translate webpages on the device for chosen language pairs. Users opt in; admins can use TranslateEnabled now, while the new TranslationAllowedTypes policy is not yet documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. Neither the roadmap item nor the Microsoft Edge for Business page names a licence for Edge translation or for on-device translation."
audiences: ["m365-admin","security","compliance"]
tags: ["microsoft-edge","group-policy","translation"]
sources:
  - title: "Microsoft 365 Roadmap 582260"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582260"
    kind: "roadmap"
  - title: "TranslateEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/translateenabled"
    kind: "learn"
  - title: "User data and privacy in Microsoft Edge"
    url: "https://learn.microsoft.com/legal/microsoft-edge/privacy"
    kind: "learn"
  - title: "Microsoft Edge doesn't offer or complete webpage translation"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-edge/experience/edge-translate-not-working"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
videos: []
related: ["microsoft-edge-allow-users-to-translate-pdf-documents-into-their-preferred-language","group-policy"]
controls:
  - governs: "Whether all built-in Edge translation, including on-device translation, is available"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable Translate"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/translateenabled"
    api:
      kind: "other"
      call: "Registry value TranslateEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/translateenabled"
    note: "Enabled by default when not configured. Per profile; can be mandatory or recommended. The roadmap item names this policy for on-device translation."
  - governs: "Which types of translation users may use (planned TranslationAllowedTypes policy)"
    scope: "other"
    ui: null
    api: null
    note: "Named in the roadmap item; no policy reference page published at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: on-device webpage translation in Edge, with the TranslateEnabled policy and the not-yet-documented TranslationAllowedTypes policy."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "515fac8c9a32ef333685990bb6717c01"
---

## What's changing

Microsoft plans to let Microsoft Edge translate webpages on the user's own device rather than through an online service. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that users choose supported language pairs in Settings > Languages and download the language models, and that for the selected pairs the webpage text and the translated output stay on the device. It names two policies for administrators: the existing **TranslateEnabled** policy and a new **TranslationAllowedTypes** policy.

Today's built-in translation works differently. Microsoft's Edge privacy page says that when a user translates a webpage, Edge sends the text of the page, the to and from languages and a service token to Microsoft Translator over HTTPS, and that the text is processed to remove identifiers and stored for service improvement purposes.

The roadmap item is **In development**, with a target of **February CY2027**, for general availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform. No Message center post has been supplied for it.

## Why it matters

For organisations that restrict webpage translation because page text leaves the device, the roadmap describes a translation path that keeps text local for the pairs a user has downloaded. That may let some tenants relax a blanket TranslateEnabled block, but only once the TranslationAllowedTypes policy is documented and shows how an administrator can allow one kind of translation and not the other.

If nobody acts, the roadmap describes on-device translation as something each user sets up by choosing language pairs, so expect only interested users to try it. Tenants that already disable TranslateEnabled keep all built-in translation off, because the policy page says disabling it turns off all built-in translate features.

## Risk assessment

**Data exposure**
- Cloud translation sends page text to Microsoft Translator, per the Edge privacy page; on-device translation, per the roadmap, keeps text and output on the device for the selected pairs. How Edge handles a page whose language pair has not been downloaded is not described, so confirm before telling users that all translation is local.

**Security & identity**
- No change described: the roadmap mentions no new sign-in, account or permission for this feature.

**Autonomy & actions**
- Language models are downloaded at the user's choice, per the roadmap. Where the models come from, their size and how they are updated are not yet documented, which matters for networks that filter downloads.

**Change & support**
- Users may ask why translation is unavailable where TranslateEnabled is disabled; Microsoft's troubleshooting article tells users to check the policy at edge://policy and ask their IT administrator.

## Cost and licensing

Licensing for this feature is not yet published: neither the roadmap item nor the [Microsoft Edge for Business](https://learn.microsoft.com/deployedge/microsoft-edge-for-business) page names a licence for Edge translation. No meter is documented for this feature at the time of writing (December 2026).

Indirect costs are admin time to review the TranslateEnabled setting and, once documented, TranslationAllowedTypes, plus any device storage and download bandwidth the language models use, which Microsoft has not yet published.

## Scope

- **Users:** Edge users who choose language pairs in Settings > Languages and download the models, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Platforms:** the record lists Web. The TranslateEnabled policy page lists Windows, macOS, Android and iOS support for that policy; which of these get on-device translation is not stated.
- **Policy scope:** TranslateEnabled can be set as mandatory or recommended and applies per profile, per its policy page.
- **Rollout:** target February CY2027; status In development.

## Governance guidance

### Before rollout
- Check the current TranslateEnabled setting in Group Policy (Administrative Templates > Microsoft Edge > Enable Translate) or the registry value under SOFTWARE\Policies\Microsoft\Edge.
- Decide with privacy and compliance owners whether on-device translation would change any decision to disable cloud translation.
- Watch the Edge policy reference for a TranslationAllowedTypes page before changing TranslateEnabled.

### At rollout
- Read the TranslationAllowedTypes page when published and record which translation types it allows or blocks.
- Test on a pilot device that downloading a language pair and translating a page behaves as the roadmap describes.
- Tell helpdesk staff that users set up on-device translation in Settings > Languages.

### After rollout
- Confirm on managed devices at edge://policy that TranslateEnabled and any TranslationAllowedTypes value apply as intended.
- Confirm with the network team which endpoints serve the language models if users report that language pairs fail to download.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether all built-in Edge translation, including on-device translation, is available</strong><br><small class="controls__note">Enabled by default when not configured. Per profile; can be mandatory or recommended. The roadmap item names this policy for on-device translation.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable Translate <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/translateenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value TranslateEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/translateenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which types of translation users may use (planned TranslationAllowedTypes policy)</strong><br><small class="controls__note">Named in the roadmap item; no policy reference page published at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

TranslateEnabled is the documented control today. Disabling it turns off all built-in translate features, which the roadmap says will include on-device translation; leaving it unconfigured keeps translation enabled and lets users choose whether to use it. It can be set as recommended (users can override) or mandatory, and applies per profile. The roadmap's TranslationAllowedTypes policy is the control that would separate on-device from cloud translation, but Microsoft has published no reference page for it at the time of writing (December 2026). See also [/concepts/group-policy/](/concepts/group-policy/).

## Open questions

- What values will TranslationAllowedTypes accept, and can it allow on-device translation while blocking cloud translation? Watch the Edge policy reference.
- For a language pair the user has not downloaded, does Edge fall back to Microsoft Translator in the cloud? Watch the Edge privacy page.
- How large are the language models, where are they downloaded from, and which endpoints must be allowed? Watch the Edge endpoints allow list.
- Which desktop and mobile platforms and Edge versions get on-device translation? Watch the Edge release notes.

<!-- rationale
risk: Low. For the language pairs a user selects, the roadmap item states that page text and translations stay on the device, and the existing TranslateEnabled policy can switch off all built-in translation.
cost: Low. The only cost the sources show is admin time to decide on policy settings; licensing for this feature is not yet published.
impact: Low. Only users who choose language pairs and download models in Settings > Languages use on-device translation, according to the roadmap item.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[1].governs; Governance controls / applicability: TranslationAllowedTypes controls which translation types users may use and would separate on-device from cloud translation. | Found: Searched: 'TranslationAllowedTypes on-device cloud translation types policy values' and '"Edge" "TranslationAllowedTypes"'; read the roadmap, Edge policy index and TranslateEnabled. The roadmap names the policy but never states its translation types or separation behaviour. | Fix: Replace controls[1].governs and its rendered table label with 'Planned administrator management of on-device translation (TranslationAllowedTypes)'. In Governance controls replace 'The roadmap's TranslationAllowedTypes policy is the control that would separate on-device from cloud translation, but Microsoft has published no reference page for it at the time of writing (December 2026).' with 'The roadmap also names a new TranslationAllowedTypes policy, but its supported translation types and configuration are not yet documented at the time of writing (December 2026).' Keep the ability to allow on-device translation while blocking cloud translation as an open question, not an asserted capability.
-->
