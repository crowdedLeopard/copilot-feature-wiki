---
title: "Viva Engage: 14 more display languages, including Arabic, Hebrew and Vietnamese"
slug: "microsoft-viva-viva-engage-supports-14-more-languages"
roadmapId: 497243
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage adds 14 display languages that each user picks in their own settings. Nothing for administrators to switch on; tell staff in the affected countries where the setting is."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Viva Engage core experiences come with the Viva Engage Core service plan, which Microsoft lists as coming with Microsoft 365. No licence or charge specific to the new languages is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","display-language","translation","mobile","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 497243"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497243"
    kind: "roadmap"
  - title: "Which languages is Viva Engage available in?"
    url: "https://support.microsoft.com/office/14dd5886-d48d-4d6d-a583-4273a2538540"
    kind: "docs"
  - title: "Configure the Viva Engage tenant"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/configure-viva-engage"
    kind: "learn"
  - title: "Configure conversation settings for the Viva Engage network"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    kind: "learn"
  - title: "Manage Viva Engage users across their lifecycle from Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-viva-engage-users/manage-users-across-their-lifecycle"
    kind: "learn"
  - title: "Microsoft Viva language support"
    url: "https://learn.microsoft.com/viva/viva-language-support"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Manage Viva Engage Core user licenses in Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Language of the system messages Engage generates for the network"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Tenant settings > Language"
      docs: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/configure-viva-engage"
    api: null
    note: "Needs Engage administrator privileges. Sets system messages only, not each user's display language."
  - governs: "Which display languages users may choose in Viva Engage"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents the display language as a per-user setting in Engage Preferences, or the device language on mobile."
  - governs: "Whether users can translate Engage messages into the network's default language"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Tenant settings > Conversation settings > Message translation"
      docs: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    api: null
    note: "Off by default. Existing setting, not specific to the new languages; the network admin must accept Microsoft's translation terms."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-10"
roadmapModified: "2025-06-24T23:15:51"
changes:
  - date: "2026-12-09"
    note: "New briefing: the 14 added Engage languages, where users set them, and the tenant language and message translation settings."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 49 statements contradicted, 8 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Removed unsupported statements that the change reads no new data, is not tied to sign-in, roles or licence assignment, and that nothing acts on a user's behalf; narrowed the risk rationale."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 38 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 39
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "0821cc7c79a0a1ab5e4a3ddc81a5b944"
---

## What's changing

Viva Engage adds 14 languages to the list a user can choose for the Engage interface: Arabic, Vietnamese, Serbian (Latin), Slovak, Croatian, Hebrew, Slovenian, Lithuanian, Estonian, Bulgarian, Latvian, English (United Kingdom), Spanish (Mexico) and French (Canada). The roadmap item states that users choose their preferred language from the drop-down under **Language** in their Viva Engage settings.

Microsoft's support article on Engage languages lists all 14 among 41 languages "available across Viva Engage web, desktop, and mobile (iOS/Android) experiences". It gives the user steps: in the Engage app in Teams, **Settings** > **Preferences** > **Language**; on the web, **Settings** > **Edit Settings** > **Preferences**. On the mobile app, Engage uses the device's language setting.

Microsoft's pages differ on what sets the starting language. The support article says Engage uses the language in the user's account settings when the account is created. The Engage user lifecycle page says Engage takes the Microsoft 365 language when the account is activated and does not pick up later changes made in Microsoft 365 or Microsoft Entra ID. The Viva language support page says Engage uses the language set for Microsoft Teams and falls back to English if that language is not supported.

The roadmap record gives the status as In development, with a target of July CY2025, for general availability in Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS and Web. The support article already lists the languages as available, so the record and Microsoft's documentation disagree at the time of writing (December 2026).

## Why it matters

For organisations with offices that work in these languages, Engage can be used in the local language rather than English or a neighbouring language. That helps adoption of communities and leadership communications among staff who were using Engage in a second language.

The roadmap describes the new languages as a choice each user makes in their settings. The exception is where Engage follows a setting the user already has: on mobile it follows the device language, so a user whose phone is set to one of these languages can expect Engage to appear in it once the language is supported. The likely support load is users finding Engage in a language they did not expect, or not finding the language they set in Microsoft 365, because the lifecycle page says Engage does not pick up Microsoft 365 language changes after activation.

## Risk assessment

**Data exposure**
- The feature changes the language of the Engage interface.

**Security & identity**
- Language is a per-user preference in Engage settings.

**Autonomy & actions**
- **Message translation**, which lets users translate posts into the network's default language, is a separate network setting and is off by default.

**Change & support**
- Microsoft's pages give three different rules for the starting language (account settings at creation, Microsoft 365 language at activation, Teams language). Expect helpdesk calls from users whose Engage language does not match their other apps; the user steps the support article gives are in Engage **Preferences**, and on mobile Engage follows the device language.
- Microsoft Learn documents no administrator setting that limits which display languages users may choose at the time of writing (December 2026).

## Cost and licensing

Users need Viva Engage itself. The Engage setup requirements page lists the **Viva Engage Core or Yammer enterprise** service plan, which enables Engage core experiences, as coming with Microsoft 365, and the Engage licence page says a user assigned a bundled Microsoft 365 plan such as Microsoft 365 Enterprise receives a Viva Engage Core licence. The Microsoft Viva service description says Engage is available to all Microsoft 365 or Office 365 enterprise and frontline plan users.

Microsoft publishes no licence, meter or charge specific to the 14 new languages. Indirect cost is limited to updating user guidance and helpdesk notes.

## Scope

- **Users:** Viva Engage users, who need the Viva Engage Core service plan where Engage licensing is enforced.
- **Who chooses:** each user, in their own Engage settings (roadmap item and support article).
- **Roles:** configuring Engage tenant settings, including the system-message language, needs Engage administrator privileges.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Platforms:** Android, Desktop, iOS and Web. On mobile, Engage follows the device language.
- **Release phase:** General Availability, target July CY2025, status In development on the roadmap.

## Governance guidance

### Before rollout
- Check the network's system-message language under Viva Engage admin center > Setup and configuration > Tenant settings > Language, and keep it in the language most of the organisation reads.
- Tell staff in offices that work in the 14 languages where to change their Engage language: in Teams, Settings > Preferences > Language; on the web, Settings > Edit Settings > Preferences.
- Add to helpdesk notes that the Engage mobile app follows the device language, and that Engage does not pick up Microsoft 365 language changes made after a user's account is activated.

### At rollout
- Confirm with a test account that the new languages appear in the Engage language list on the web and in Teams, since the roadmap still shows In development.
- Decide whether to turn on **Message translation** (Tenant settings > Conversation settings) so users can translate posts into the network's default language; the network admin must accept Microsoft's terms first.

### After rollout
- Track helpdesk tickets about Engage appearing in an unexpected language, and point users to their Engage Preferences.
- Watch Message center and the Engage languages support article for changes to the supported language list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Language of the system messages Engage generates for the network</strong><br><small>Tenant</small><br><small class="controls__note">Needs Engage administrator privileges. Sets system messages only, not each user's display language.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Tenant settings › Language <a href="https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/configure-viva-engage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which display languages users may choose in Viva Engage</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents the display language as a per-user setting in Engage Preferences, or the device language on mobile.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can translate Engage messages into the network's default language</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. Existing setting, not specific to the new languages; the network admin must accept Microsoft's translation terms.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Tenant settings › Conversation settings › Message translation <a href="https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents the display language as each user's own choice; the tenant **Language** setting sets only the language of system messages Engage generates for changes to network configuration and app feature operation. Configuring tenant settings needs Engage administrator privileges. **Message translation** needs the network admin to accept a Terms and Services agreement for Microsoft's translation technology. The Microsoft Graph API for Viva Engage covers communities and roles, not these settings, at the time of writing (December 2026).

## Open questions

- Does the tenant **Language** list for system messages include the 14 new languages? Watch the Engage tenant settings page.
- Why does the roadmap item still show In development when the support article lists the languages as available, and has rollout finished for every Worldwide tenant? Watch the roadmap item and Message center.
- In the Engage app in Teams, which wins for these languages: the Teams language or the Engage **Preferences** setting? Microsoft's pages give different rules.
- Will the languages reach tenants outside Worldwide (Standard Multi-Tenant)? Watch the roadmap item.

<!-- rationale
risk: Low. The change adds options to each user's own language setting.
cost: Low. Engage comes with the Viva Engage Core service plan in Microsoft 365 plans; Microsoft publishes nothing separate for the new languages. The only cost is communication and helpdesk time.
impact: Medium. Staff who work in one of the 14 languages notice, usually whole offices in particular countries; everyone else sees only a longer language list.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance guidance: Before rollout / admin-path: In the Engage Teams app, the language-setting route is Settings > Preferences > Language. | Found: Select the three dots next to your profile, and then select Settings in the dropdown menu to open the Account settings tab. On the Preferences tab, to the right of Language, select the live link to switch to your desired language. | Fix: In What's changing and Before rollout, replace the Teams route with: 'In the Viva Engage Teams app, select the three dots next to your profile > Settings > Preferences, then select the live link to the right of Language.' | Source: https://support.microsoft.com/en-us/office/which-languages-is-viva-engage-available-in-14dd5886-d48d-4d6d-a583-4273a2538540
- [supported, minor] What's changing; Governance guidance: Before rollout / admin-path: On Engage web, users reach their language preference through Settings > Edit Settings > Preferences. | Found: Select the Settings button in the left navigation and select Edit Settings. On the Preferences tab, select your preferred language, and then select Edit Settings. | Fix: In What's changing and Before rollout, complete the web instructions as: 'On Viva Engage web, select Settings > Edit Settings > Preferences, then select your preferred language.' | Source: https://support.microsoft.com/en-us/office/which-languages-is-viva-engage-available-in-14dd5886-d48d-4d6d-a583-4273a2538540
-->
