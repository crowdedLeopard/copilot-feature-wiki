---
title: "Microsoft Teams: QR code images from external senders are blurred by default"
slug: "microsoft-teams-qr-code-protection-in-teams-messaging"
roadmapId: 570439
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams now blurs images containing QR codes in messages from external senders until the recipient selects Reveal QR code. It is on by default with no admin switch, so the action is to brief users and the help desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Except for joining Teams meetings anonymously, each user needs a Teams license to use Teams. Microsoft has not published a licensing requirement specific to QR code obscuring at the time of writing (December 2026)."
audiences: ["m365-admin","security","end-user","change-adoption"]
tags: ["teams","threat-detection","user-experience","mobile","external-access"]
sources:
  - title: "QR code obscuring in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/qr-code-obscuring-teams-messages"
    kind: "learn"
  - title: "MC1470410: (Updated) Microsoft Teams: QR code protection for messages from external users"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1470410"
    kind: "message-center"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Microsoft Teams: QR code protection in Teams messaging"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570439"
    kind: "roadmap"
  - title: "Organisation-level external domain list for Teams chat (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Organisation-level external domain list for Teams chat (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/set-cstenantfederationconfiguration"
    kind: "learn"
videos: []
related: ["microsoft-teams-phishing-detection-in-teams-messaging","external-access","microsoft-teams-brand-impersonation-protection-for-teams-calling","microsoft-teams-customize-blocked-file-extensions-for-weaponizable-file-protection","microsoft-teams-facilitator-s-enhanced-protection-skill-can-alert-you-to-potential-scams"]
controls:
  - governs: "Whether QR code obscuring in Teams messages from external users is on"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn states the experience is enabled by default with no admin controls to enable or disable it."
  - governs: "Organisation-level external domain list for Teams chat"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations > Block only specific external domains > Block external domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockedDomains <domain list>"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-cstenantfederationconfiguration"
    note: "A custom external access policy assigned to a user takes precedence over this list; users with no custom policy inherit it. Does not change QR code image display."
confidence: "high"
created: "2026-11-20"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-11-20"
    note: "First briefing: Teams blurs QR code images from external senders by default, with no admin control documented."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after verification: external domain row now notes custom policies take precedence, licensing set to included Teams license, impact raised to high, risk rationale narrowed."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after verification: removed the claim that a tenant cannot tune the behaviour, and restated how custom external access policies relate to the organisation domain list."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-15"
    note: "Status moved to Launched; rollout dates restated from MC1470410, the external access row's note now says how custom policies take precedence, and the tag changed from guest access to Teams external access."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
version: 4
verification:
  status: "verified"
  date: "2026-12-31"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "913cec083cad81bcdf51fbb8dbd39ada"
---

## What's changing

Microsoft Teams blurs images that contain QR codes when they arrive in messages from external senders. The user selects **Reveal QR code** to view or scan the image. Microsoft Learn describes this as a precautionary protection that encourages more deliberate interaction with QR code content, which can be used in phishing and fraud attempts ([QR code obscuring in Microsoft Teams](https://learn.microsoft.com/microsoftteams/qr-code-obscuring-teams-messages)).

A blurred image does not mean Teams has judged the QR code to be malicious; Learn and Microsoft's notice both say so. Learn states the experience is enabled by default, applies to QR codes in Teams messages sent by external users and is supported on Teams desktop, web and mobile clients. For users in China on Teams mobile, it applies to messages sent by both internal and external users.

The roadmap record now gives the status as Launched, with a target of October CY2026, for Worldwide (Standard Multi-Tenant), in Targeted Release and General Availability, on Android, Desktop, iOS, Mac and Web. Microsoft's notice MC1470410, last updated 3 November 2026, gives the rollout window: Targeted Release beginning in mid-October 2026 and expected to complete in mid-October 2026, and General Availability (Worldwide) beginning in late October 2026 and expected to complete by end of November 2026. The post sets no act-by date and says no admin action is required before rollout.

## Why it matters

This is a user-facing change that arrived without any administrator action. Users who receive QR code images from external contacts now see them blurred, and some will ask the help desk why an image will not display. Microsoft's notice recommends that administrators tell users that QR code images from external senders may appear blurred, remind them to verify the sender before revealing or scanning, review phishing and QR code awareness material, and update help desk documentation.

The protection is a prompt, not a block: one selection of **Reveal QR code** shows the image. Treat it as a reason to refresh user guidance on QR code phishing, not as a replacement for controls on which external organisations can message your users.

## Risk assessment

**Data exposure**
- No new data access is described. The feature changes how an image from an external sender is displayed until the recipient reveals it.
- A revealed QR code can still lead a user to a phishing or fraud site; Learn describes the blur as precautionary and not a finding that the code is malicious.

**Security & identity**
- The protection applies to QR codes in messages from external senders on desktop, web and mobile. Microsoft does not describe how Teams detects a QR code in an image, so do not treat it as a guarantee that every QR code is blurred.
- Learn states that there are no admin controls to enable or disable the behaviour. The organisation-level external domain list (see the controls table) sets which external domains your users can communicate with; custom external access policies can inherit that list or define a different one for assigned users.

**Autonomy & actions**
- No change: no automatic action is described; the user chooses whether to reveal the image.

**Change & support**
- Expect questions from users who receive legitimate QR codes, such as event or supplier codes, from external contacts and find them blurred.
- Users in China on Teams mobile see the behaviour for internal senders as well, according to the Learn page.

## Cost and licensing

Except for joining Teams meetings anonymously, each user in the organisation must have a Teams license before they can use Teams ([Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access)). Microsoft has not published a licensing requirement specific to QR code obscuring at the time of writing (December 2026). Microsoft's notice says no administrator configuration or policy changes are required.

The cost the sources show is indirect: updating user awareness material and help desk documentation, as Microsoft's notice recommends.

## Scope

**Who is affected.** Microsoft's notice lists organisations that allow communication with external users in Teams, users who receive Teams messages from external senders, and the Teams administrators and support teams that manage external collaboration policies.

**Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant) and the platforms Android, Desktop, iOS, Mac and Web. Learn states support on Teams desktop, web and mobile clients.

**Rollout.** The record's status is Launched, with a target of October CY2026. MC1470410 gives General Availability as expected to complete by end of November 2026, and says the feature will be enabled by default as part of the rollout.

## Governance guidance

### Before rollout
- Tell users that QR code images from external senders may appear blurred, and that a blurred image is not a verdict from Teams that the code is malicious.
- Add the **Reveal QR code** step to help desk documentation, with the advice to verify the sender before revealing or scanning.

### At rollout
- Confirm with a test message from an external account that QR code images now arrive blurred on desktop, web and mobile in your tenant.
- Review the organisation-level external domain list in the Teams admin center (see the external domain row in the controls table) for domains your users should not be receiving messages from at all.

### After rollout
- Track help desk tickets about blurred images from external contacts to find trusted senders whose users need briefing.
- Check the Learn page and Message center for any change to the admin control position, as Learn states none exists at the time of writing (December 2026).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether QR code obscuring in Teams messages from external users is on</strong><br><small>Tenant</small><br><small class="controls__note">Learn states the experience is enabled by default with no admin controls to enable or disable it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Organisation-level external domain list for Teams chat</strong><br><small>Tenant</small><br><small class="controls__note">A custom external access policy assigned to a user takes precedence over this list; users with no custom policy inherit it. Does not change QR code image display.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations › Block only specific external domains › Block external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains &lt;domain list&gt;</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Learn states there are no admin controls to enable or disable QR code obscuring, and the Set-CsTeamsMessagingPolicy reference lists no QR code parameter at the time of writing (December 2026), so the first row has no admin centre path and no API. The external domain row sets the organisation-level external domain list; a custom external access policy assigned to a user takes precedence over the organisation settings, and users with no custom policy inherit them. That row decides who can message your users; it does not change how a QR code image from an allowed external sender is displayed.

## Open questions

- Will Microsoft add an admin control or an allow list for trusted external senders or domains? Learn states none exists at the time of writing (December 2026); watch the Learn page and Message center.
- How does Teams decide that an image contains a QR code, and what happens to images it does not recognise? The Learn page does not say.
- Does "external users" include guests in your tenant as well as people from other organisations? The Learn page and MC1470410 do not define the term.
- Will the behaviour for internal senders, documented for users in China on Teams mobile, extend to other regions? Watch the Learn page.

<!-- rationale
risk: Low. The change adds a protection and Microsoft describes no new data access. What remains is that users can still reveal and scan a QR code from an external sender, and Learn documents no admin control over the behaviour.
cost: Low. The only cost the sources show is admin and help desk time for user communication. Each user needs a Teams license to use Teams, and Microsoft has not published a licensing requirement specific to QR code obscuring.
impact: High. It changes default behaviour for every user who receives an image with a QR code from an external sender, so those users and the help desk will notice; users with no such messages will not.
-->
