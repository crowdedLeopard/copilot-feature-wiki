---
title: "Viva Glint: customise the Teams survey notifications"
slug: "microsoft-viva-glint-teams-notification-customization"
roadmapId: 577175
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Glint admins are due to edit the title, message and button label of Teams survey notifications in each language, with a live preview. The roadmap lists Rolling out, target December CY2026; Learn documents the editing and no default is stated."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "per-user"
  notes: "Learn's Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required, with no individual licence assignment. Users need Teams licences to receive Viva Glint notifications in Teams. No licence specific to this feature is published."
audiences: ["m365-admin","change-adoption","service-owner"]
tags: ["viva-glint","teams","survey-notifications"]
sources:
  - title: "Microsoft 365 Roadmap 577175"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577175"
    kind: "roadmap"
  - title: "Use Microsoft Teams for Viva Glint notifications"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-teams"
    kind: "learn"
  - title: "Customize Microsoft Teams survey notifications in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-teams-previews"
    kind: "learn"
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "Viva Glint survey Communications setup"
    url: "https://learn.microsoft.com/viva/glint/setup/program-summary-communications"
    kind: "learn"
  - title: "Customize Viva Glint survey email content"
    url: "https://learn.microsoft.com/viva/glint/setup/email-content-customization"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Use setup policies to manage, install and pin agents and apps for users"
    url: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    kind: "learn"
videos: []
related: ["microsoft-viva-import-hris-data-in-viva-glint-from-microsoft-admin-center"]
controls:
  - governs: "Whether Microsoft Teams is a notification option for the organisation"
    scope: "tenant"
    ui:
      surface: "Viva Glint"
      path: "Configuration > Service Configuration > General Settings > Communications > Microsoft Teams"
      docs: "https://learn.microsoft.com/viva/glint/setup/glint-teams"
    api: null
    note: "Learn describes this as making Teams a notification option overall; each survey program has its own Teams channel setting (next row). It does not govern the new editing."
  - governs: "Whether a survey program sends invites and reminders in Teams"
    scope: "other"
    ui:
      surface: "Viva Glint"
      path: "Configuration > Surveys > Survey Programs > survey > Communications > Channels > Microsoft Teams"
      docs: "https://learn.microsoft.com/viva/glint/setup/glint-teams"
    api: null
    note: "Enable before the survey launches; enabling it after a survey is live sends no Teams notifications. Not available for Always-On surveys."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:11:29"
changes:
  - date: "2026-11-20"
    note: "First briefing: the roadmap plans editable Teams survey notifications for Viva Glint, but Learn still says edits are not supported."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected how the Viva Glint app is installed for Teams users (Manage apps or setup policies) and removed three checklist items that had no controls-table row."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 10 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Corrected: Learn now documents Teams notification editing (where it sits, per-type scope, per-language editing, fallback); replaced the role gap with the Service Admin role and removed resolved open questions."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Corrected the description of the customisation article (no claim about its former contents) and updated status and target to the roadmap's Rolling out, December CY2026."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 68 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-16"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 66
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "a0f2243884671f8b7e9dbe1c39e9d2a5"
---

## What's changing

The roadmap item says Viva Glint admins will be able to customise the Microsoft Teams notifications sent for surveys. Admins would edit the title, message and button label in each survey language and see their changes in a live preview. The roadmap's stated aim is to keep Teams and email messages consistent and in your organisation's voice, so that more employees see the survey and take part.

Microsoft Learn now documents Teams notification customisation in [Customize Microsoft Teams survey notifications in Viva Glint](https://learn.microsoft.com/viva/glint/setup/glint-teams-previews), and the roadmap lists Rolling out with a December CY2026 target. The [Teams setup page](https://learn.microsoft.com/viva/glint/setup/glint-teams) documents prerequisites and channel settings; the customisation article documents editing. The customisation article documents editing on the Teams tab as well as previewing notifications. Changes apply to the selected notification type, not to other notification types or survey programs. Email content for invites, reminders and results notifications can already be edited, in the Communications section of a survey program's Program Summary ([Customize Viva Glint survey email content](https://learn.microsoft.com/viva/glint/setup/email-content-customization)).

Teams notifications are only sent where admins have enabled Teams in Viva Glint General Settings and in the survey program. Learn says Teams notifications are sent in each user's configured Viva Glint survey language, and in English (en-US) where that language is not supported for Teams notifications. The customisation article refers to [Localized Teams notifications](https://learn.microsoft.com/viva/glint/setup/glint-teams#localized-teams-notifications) for language selection and fallback. Admins use the **Language** dropdown to edit each survey program language; custom content is not automatically translated.

The roadmap record lists the item as Rolling out, with a target date of December CY2026, for Worldwide (Standard Multi-Tenant), on Web, at General Availability. The target is Microsoft's plan, not a commitment.

## Why it matters

For a service owner, the Teams message is the front door to the survey. Learn now documents editing Teams notification content and copying content from the corresponding email notification. If this ships as the roadmap describes, the wording becomes something your communications team owns, in every survey language you use, and a mistake in it reaches every recipient of that survey at once.

Microsoft has not stated what happens on arrival, and no source says existing Teams notifications will change on their own. Plan on the assumption that editing is something an admin chooses to do, and confirm that against the customisation article.

## Risk assessment

**Data exposure**

- No new data access is described. The notifications already go to survey recipients where admins enable Teams, and the roadmap describes editing their text only. Learn says Viva Glint emails do not support hyperlinks or HTML in customised text; whether the same rule applies to Teams text is not stated.

**Security & identity**

- No change is described. The Viva Glint app must be installed for recipients. For central installation, organisations using app-centric management use Manage apps; other organisations can use Teams app setup policies. Wording that looks like a legitimate survey invitation is something recipients will act on, so route any custom wording through your internal communications review.

**Autonomy & actions**

- No change: the roadmap describes manual edits by admins, not automated actions.

**Change & support**

- Wording can differ by language. Teams text follows each user's Viva Glint survey language, so a user whose language is not supported for Teams notifications gets English (en-US). Expect support questions if translations are edited for some languages and not others.
- Cycle-level notification settings take precedence over program-level settings when a notification is enabled or queued at the cycle level, per the communications setup page. Check both before a cycle goes live.
- Enabling Teams after a survey is live sends no Teams notifications, so late changes to the channel will not reach a live survey.

## Cost and licensing

The [Viva Glint licensing page](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) says a Viva Suite or Viva Glint subscription plan is required, and that the number of active licences should be at least the number of active users. It says individual user licence assignment is not required. The [Teams notifications page](https://learn.microsoft.com/viva/glint/setup/glint-teams) adds that users need individual Microsoft Teams licences to receive Viva Glint notifications in Teams.

Microsoft has published no licence, meter or price specific to editing Teams notifications at the time of writing (November 2026). The costs you can plan for are indirect: admin time to write the wording, and translation effort for each survey language you use.

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant) and the Web platform, and does not list GCC. Separately, Learn says Teams notifications for Viva Glint are currently not supported in GCC environments.

For surveys, Learn says Always-On surveys have no Communications section and send no notifications, so Teams messages are not available for that survey type. Teams must be enabled in General Settings and per survey program, and before the survey launches. Learn lists Teams notifications as not supporting 360 feedback notifications or notifications across multiple tenants in a multitenant organisation.

Viva Glint Service Admins have all permissions in the app ([Set up Viva Glint User Roles](https://learn.microsoft.com/viva/glint/setup/set-up-user-roles)); the [Teams customisation article](https://learn.microsoft.com/viva/glint/setup/glint-teams-previews) does not name a separate editing permission.

## Governance guidance

### Before rollout

- Check whether Teams is switched on in Viva Glint General Settings and for which survey programs, using the first two rows of the controls table.
- Agree who in communications will write and approve the title, message and button label for each survey language you use.

### At rollout

- Read the updated Teams notification customisation guidance before editing.
- Switch Teams on for a survey program before the cycle launches; enabling it afterwards sends nothing in Teams.

### After rollout

- Compare a delivered Teams notification with the email for the same survey to check that title, message and button wording match.
- Record any wording that Teams does not accept, and feed it back to your communications owner.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Microsoft Teams is a notification option for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Learn describes this as making Teams a notification option overall; each survey program has its own Teams channel setting (next row). It does not govern the new editing.</small></td><td data-label="Admin UI"><strong>Viva Glint</strong><br>Configuration › Service Configuration › General Settings › Communications › Microsoft Teams <a href="https://learn.microsoft.com/viva/glint/setup/glint-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a survey program sends invites and reminders in Teams</strong><br><small class="controls__note">Enable before the survey launches; enabling it after a survey is live sends no Teams notifications. Not available for Always-On surveys.</small></td><td data-label="Admin UI"><strong>Viva Glint</strong><br>Configuration › Surveys › Survey Programs › survey › Communications › Channels › Microsoft Teams <a href="https://learn.microsoft.com/viva/glint/setup/glint-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn documents the Viva Glint app switches for Teams as notification options at two levels: the organisation (General Settings) and each survey program (Communications). Learn describes no switch for the customisation itself. Edit notification content in Viva Glint at Configuration > Surveys > Survey Programs > program > Communications > Configure Notifications > notification > Teams > Edit ([Customize Microsoft Teams survey notifications in Viva Glint](https://learn.microsoft.com/viva/glint/setup/glint-teams-previews)).

For central installation of the Viva Glint app, organisations using app-centric management use the Manage apps page; other organisations can use Teams app setup policies in the Teams admin center (Teams apps > Setup policies), as the [Teams notifications page](https://learn.microsoft.com/viva/glint/setup/glint-teams) and the [setup policies page](https://learn.microsoft.com/microsoftteams/teams-app-setup-policies) describe. The setup policies page says a Teams Administrator or an admin with a higher role can manage these policies.

Microsoft Learn documents no API for these Viva Glint settings at the time of writing (November 2026), so both rows are configured in the Viva Glint app.

## Open questions

- Is the editing available by default when it arrives, or does an admin have to switch it on? Microsoft has not stated the default; watch the Roadmap item and the Viva Glint Learn pages.
- Will the roadmap's December CY2026 target hold for Worldwide, and will Teams notifications and this editing become available in GCC, where Learn currently says Teams notifications are not supported?

<!-- rationale
risk: Low. This changes the wording of notifications that Viva Glint already sends where admins enable Teams, and the roadmap describes no new data access. The default is not stated, so this rates today's behaviour continuing.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription, and Microsoft has published no licence or meter specific to this feature, so the known cost is admin and translation time.
impact: Medium. Recipients of surveys that have Teams notifications enabled would see the new wording, and the admins who run those survey programs do the editing.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: A mistake in custom wording reaches every recipient of that survey at once. | Found: Searched: Viva Glint Teams survey notifications delivery all recipients simultaneously reminders timing. Read glint-teams-previews, glint-teams and program-summary-communications; none states simultaneous delivery to every survey recipient. | Fix: Replace 'and a mistake in it reaches every recipient of that survey at once' with 'so review the wording before saving it'.
- [unsupported, blocker] controls[0].note; Governance controls table / applicability: The organisation-wide Microsoft Teams notification switch does not govern the new editing. | Found: Searched: Viva Glint Teams notification customization General Settings Microsoft Teams toggle editing disabled. Read glint-teams and glint-teams-previews; setup is required before customising, but independence of editing from this switch is not stated. | Fix: Remove 'It does not govern the new editing.' from controls[0].note and the corresponding rendered table note. Retain the supported description that this switch makes Teams a notification option overall and each program has its own Teams channel setting.
-->
