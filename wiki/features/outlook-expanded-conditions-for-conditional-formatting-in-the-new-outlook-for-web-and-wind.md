---
title: "Outlook: more conditions for conditional formatting of email in new Outlook for Windows and Outlook on the web"
slug: "outlook-expanded-conditions-for-conditional-formatting-in-the-new-outlook-for-web-and-wind"
roadmapId: 503551
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows and Outlook on the web can highlight email by size, read status, attachments, flags, categories or importance. It is a user-chosen display option; Microsoft documents no admin control for it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "New Outlook for Windows with a work account needs a plan that includes the desktop Microsoft 365 apps; Business Basic gives the web and mobile versions of Outlook. Microsoft publishes no licence or price specific to these formatting conditions."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","user-experience","personalisation"]
sources:
  - title: "Microsoft 365 Roadmap 503551"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503551"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
videos: []
related: ["outlook-calendar-conditional-formatting-in-new-outlook","outlook-instantly-find-rules-quick-steps-and-more-by-name"]
controls:
  - governs: "Tenant or mailbox-policy switch for conditional formatting in new Outlook and Outlook on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-30T23:01:43"
changes:
  - date: "2026-12-10"
    note: "New briefing: more conditional formatting conditions for email in new Outlook and Outlook on the web, launched, with no documented admin control."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 41
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "920a173f7e89fb59caf6e6ec3c71eb58"
---

## What's changing

Conditional formatting in new Outlook for Windows and Outlook on the web gains more conditions, so users can highlight email by message size, read or unread status, whether it has attachments, flag settings, categories or importance. The roadmap item says these rules make it easier to spot important messages at a glance and to organise folders visually.

Microsoft Learn does not describe this feature in detail at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The release notes for Outlook for Windows (new) record, under April 17, 2026, that "Conditional formatting now includes additional conditions and formatting options in Settings". That entry does not list the conditions, so it cannot be matched to this roadmap item with certainty. The roadmap describes options that users apply to their own mail, and the release notes place them in Settings.

The roadmap record lists the item as Launched, General Availability, with a target of January CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. No Message center post was supplied for this item.

## Why it matters

For administrators this is a support and expectations change, not a governance one. The roadmap and the release notes describe options users apply in their own Settings, and neither says that any formatting is applied to existing mail without a user choosing it.

Microsoft Learn documents no setting that turns conditional formatting off or limits its conditions at the time of writing (December 2026), so the practical work is communication: a short note for the help desk and for users moving to new Outlook for Windows.

## Risk assessment

**Data exposure**
- No change described: the conditions (size, read status, attachments, flags, categories, importance) are properties of messages already in the user's mailbox, and the roadmap describes only how they are highlighted.

**Security & identity**
- No change described: the roadmap item mentions no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- The roadmap describes formatting rules that change how messages look; it describes no rule actions such as moving, deleting or forwarding mail. Inbox rules that act on mail are a separate feature with their own mailbox-policy setting.

**Change & support**
- No admin control is documented to stage or withhold the new conditions, so expect help-desk questions about why messages appear in unexpected colours, and point users to their own formatting rules first.

## Cost and licensing

**Licence.** Microsoft's page "Understand licensing in new Outlook for Windows" says that to use the Outlook for Windows desktop app, classic or new, with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. The same page says the Business Basic plan provides the web and mobile versions of Outlook. The new conditions are options inside new Outlook and Outlook on the web, so they come under the licence the user already needs for that client.

**Meter.** Microsoft publishes no licence, price or meter specific to these conditional formatting conditions at the time of writing (December 2026).

**Indirect costs.** Help-desk time and updates to user guidance.

## Scope

- **Users:** users of new Outlook for Windows and Outlook on the web, per the roadmap title.
- **Licences:** a plan that includes the desktop Microsoft 365 apps for new Outlook for Windows. Microsoft's licensing page says users with a Microsoft 365 for frontline workers licence are required to use the web and mobile versions of Outlook.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop and Web, as the record lists them.
- **Release phase:** General Availability, status Launched, target January CY2026.
- **Roles:** Microsoft Learn documents no admin role or setting for this feature at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Confirm in a pilot mailbox, in new Outlook for Windows and Outlook on the web, which of the conditions named on the roadmap appear in Settings.
- Prepare a short help-desk note explaining that message highlighting comes from each user's own conditional formatting rules.

### At rollout
- Add the new conditions to adoption material for users moving from classic Outlook to new Outlook for Windows.
- Check whether rules a user creates in Outlook on the web also appear in new Outlook for Windows for the same mailbox.

### After rollout
- Review help-desk tickets about unexpected message colours and update the guidance.
- Recheck the Set-OwaMailboxPolicy reference for a conditional formatting parameter if the organisation needs to restrict the feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or mailbox-policy switch for conditional formatting in new Outlook and Outlook on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no administrator control for conditional formatting at the time of writing (December 2026). The features list for Outlook on the web mailbox policies in the Exchange admin center has no conditional formatting entry, and the Set-OwaMailboxPolicy reference lists no parameter for it. The Inbox Rules feature in that list governs inbox rules, which are a different feature.

## Open questions

- Is the April 17, 2026 release-notes entry for additional conditional formatting conditions the release of this roadmap item? Watch the release notes for Outlook for Windows (new).
- Do conditional formatting rules created in new Outlook or Outlook on the web carry over to classic Outlook or Outlook mobile for the same mailbox? Watch for a support article on conditional formatting in new Outlook.
- Will Microsoft add a mailbox-policy or Cloud Policy setting for conditional formatting? Watch the Set-OwaMailboxPolicy reference and Message center.

<!-- rationale
risk: Low. The new conditions change how messages are highlighted in a user's own message list; the roadmap describes no new data access, sharing or action on messages.
cost: Low. It comes with the licence new Outlook for Windows already needs; the only cost the sources show is help-desk and guidance time. No feature-specific licence or price is published.
impact: Low. Only users who choose to build conditional formatting rules with the new conditions notice the change.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; summary; rationale: impact / default: The capability is user-opt-in: users choose and configure their formatting rules. | Found: Select **+ Add rule**. Enter a name for your rule. Under **Condition**, choose a condition and enter any required details. | Fix: Add 'Use Conditional formatting rules to change incoming messages in Outlook' at https://support.microsoft.com/en-us/office/use-conditional-formatting-rules-to-change-incoming-messages-in-outlook-4efbf993-fb00-4f2c-9a3f-78e64e4455ec to sources; cite it for user-created rules, Settings and display-only behaviour. Keep defaultState as user-opt-in. | Source: https://support.microsoft.com/en-us/office/use-conditional-formatting-rules-to-change-incoming-messages-in-outlook-4efbf993-fb00-4f2c-9a3f-78e64e4455ec
- [supported, minor] front matter: licensing.model; Cost and licensing: Licence; rationale: cost / licensing: The licensing model is included under the licence already required for the Outlook client. | Found: a Business Standard or Business Premium plan provides access to a Microsoft 365 email address and the desktop versions of Outlook and other Microsoft 365 apps. | Fix: Keep model included. Add to licensing.notes and the Licence paragraph: 'Microsoft's conditional-formatting support article says it is only available to individuals using a work or school account with a qualifying Microsoft 365 subscription.' Cite https://support.microsoft.com/en-us/office/use-conditional-formatting-rules-to-change-incoming-messages-in-outlook-4efbf993-fb00-4f2c-9a3f-78e64e4455ec. Narrow 'no licence specific to these conditions' to 'no separate licence specific to the expanded conditions is published'; do not imply that personal-account client entitlement establishes feature eligibility. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
-->
